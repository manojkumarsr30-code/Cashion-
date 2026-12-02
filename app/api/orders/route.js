import { NextResponse } from "next/server";
import { menuItems } from "@/lib/menu";

export const runtime = "nodejs";

const recentOrderIds = new Map();
const safeUpstreamMessages = new Set([
  "Request body is required.",
  "Email integration token is not configured.",
  "Unauthorized request.",
  "Invalid order ID.",
  "Invalid customer name.",
  "Invalid Indian mobile number.",
  "Invalid email address.",
  "Invalid PIN code.",
  "Only Cash on Delivery is accepted.",
  "Missing required delivery field.",
  "Cart items are required.",
  "Invalid order item.",
  "Invalid item amount.",
  "Invalid subtotal.",
  "Invalid tax amount.",
  "Invalid delivery charge.",
  "Invalid discount.",
  "Invalid total amount.",
  "The order service is busy. Please try again.",
  "Unable to process this order safely.",
]);
const safeUpstreamStages = new Set([
  "parse_request",
  "load_token",
  "validate_order",
  "acquire_lock",
  "check_duplicate",
  "build_confirmation",
  "send_confirmation_email",
  "record_order",
]);
const safeUpstreamErrorCodes = new Set([
  "ORDER_PROCESSING_FAILED",
  "MAIL_AUTHORIZATION_REQUIRED",
  "MAIL_QUOTA_EXCEEDED",
  "MAIL_RECIPIENT_INVALID",
  "MAIL_RECIPIENT_RESTRICTED",
  "MAIL_SEND_FAILED",
]);

function digits(value) {
  return typeof value === "string" ? value.replace(/\D/g, "") : "";
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
}

function isDeployedAppsScriptUrl(value) {
  try {
    const endpoint = new URL(value);
    return endpoint.protocol === "https:"
      && endpoint.hostname === "script.google.com"
      && /^\/macros\/s\/[^/]+\/exec$/.test(endpoint.pathname)
      && !endpoint.search
      && !endpoint.hash;
  } catch {
    return false;
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const required = ["customerName","phone","email","doorNumber","street","address","district","state","pincode","items"];
    for (const field of required) {
      if (!body[field] || (typeof body[field] === "string" && !body[field].trim())) {
        return NextResponse.json({ success: false, message: `Missing required field: ${field}` }, { status: 400 });
      }
    }
    if (!/^[A-Za-z][A-Za-z\s.'-]{1,79}$/.test(body.customerName.trim())) {
      return NextResponse.json({ success: false, message: "Enter a valid customer name." }, { status: 400 });
    }
    if (!/^[6-9]\d{9}$/.test(digits(body.phone))) {
      return NextResponse.json({ success: false, message: "Enter a valid 10-digit Indian mobile number." }, { status: 400 });
    }
    if (!validateEmail(body.email)) {
      return NextResponse.json({ success: false, message: "Enter a valid email address." }, { status: 400 });
    }
    if (!/^\d{6}$/.test(String(body.pincode))) {
      return NextResponse.json({ success: false, message: "Enter a valid six-digit PIN code." }, { status: 400 });
    }
    if (body.paymentMethod !== "COD") {
      return NextResponse.json({ success: false, message: "Cash on Delivery is the only accepted payment method." }, { status: 400 });
    }
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ success: false, message: "Cart is empty." }, { status: 400 });
    }

    const items = body.items.map((cartItem) => {
      const menuItem = menuItems.find((row) => row.id === cartItem.id);
      if (!menuItem) throw new Error("One or more cart items are invalid.");
      if (!Number.isInteger(cartItem.quantity) || cartItem.quantity < 1 || cartItem.quantity > 20) throw new Error("Cart quantities must be whole numbers from 1 to 20.");
      return {
        name: menuItem.name,
        quantity: cartItem.quantity,
        price: menuItem.price,
        lineTotal: menuItem.price * cartItem.quantity,
        customization: String(cartItem.customization || "As prepared").slice(0, 100),
      };
    });
    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const deliveryCharges = subtotal < 499 ? 40 : 0;
    const discount = subtotal >= 999 ? Math.round(subtotal * 0.1) : 0;
    const taxAmount = 0;
    const totalAmount = subtotal + taxAmount + deliveryCharges - discount;

    const orderId = /^CCK-\d{4}-\d{6}$/.test(body.orderId || "") ? body.orderId : `CCK-${new Date().getFullYear()}-${String(Date.now()).slice(-6).padStart(6, "0")}`;
    if (recentOrderIds.has(orderId)) {
      return NextResponse.json({ success: true, duplicate: true, orderId, message: "This order was already submitted." }, { status: 200 });
    }

    const url = process.env.GOOGLE_APPS_SCRIPT_URL;
    const token = process.env.GOOGLE_APPS_SCRIPT_TOKEN;
    if (!url || !token || url.includes("YOUR_DEPLOYMENT_ID") || token.includes("YOUR_LONG_RANDOM")) {
      return NextResponse.json({ success: false, message: "Order email integration is not configured. Add the Apps Script URL and token to server environment variables." }, { status: 503 });
    }
    if (!isDeployedAppsScriptUrl(url)) {
      return NextResponse.json({ success: false, message: "Order confirmation endpoint must be a deployed Google Apps Script /exec URL." }, { status: 503 });
    }

    const validatedOrder = {
      token,
      orderId,
      customerName: body.customerName.trim(),
      phone: digits(body.phone),
      email: body.email.trim().toLowerCase(),
      doorNumber: String(body.doorNumber).trim(),
      street: String(body.street).trim(),
      address: String(body.address).trim(),
      landmark: String(body.landmark || "").trim(),
      district: String(body.district).trim(),
      state: String(body.state).trim(),
      pincode: String(body.pincode).trim(),
      items,
      subtotal,
      taxAmount,
      deliveryCharges,
      discount,
      totalAmount,
      paymentMethod: "COD",
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    let response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(validatedOrder),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }
    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch { data = null; }
    if (!response.ok || !data?.success) {
      const message = safeUpstreamMessages.has(data?.message)
        ? data.message
        : "The order confirmation service could not accept this order.";
      const diagnostic = data?.diagnostic?.version === 1 ? data.diagnostic : null;
      const stage = diagnostic && safeUpstreamStages.has(diagnostic.stage) ? diagnostic.stage : "not_provided";
      const errorName = diagnostic && typeof diagnostic.errorName === "string" && /^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(diagnostic.errorName)
        ? diagnostic.errorName
        : "not_provided";
      const errorCode = diagnostic && safeUpstreamErrorCodes.has(diagnostic.errorCode)
        ? diagnostic.errorCode
        : "not_provided";
      console.error("[orders] Confirmation service rejected the request", {
        status: response.status,
        contentType: response.headers.get("content-type"),
        validJson: data !== null,
        success: data?.success === true,
        message,
        diagnosticVersion: diagnostic ? diagnostic.version : "not_provided",
        stage,
        errorName,
        errorCode,
      });
      return NextResponse.json({ success: false, message }, { status: 502 });
    }
    recentOrderIds.set(orderId, Date.now());
    setTimeout(() => recentOrderIds.delete(orderId), 10 * 60 * 1000);
    return NextResponse.json({ success: true, orderId, subtotal, taxAmount, deliveryCharges, discount, totalAmount, message: "Order submitted successfully." });
  } catch (error) {
    if (error.name === "AbortError") return NextResponse.json({ success: false, message: "The order confirmation service timed out." }, { status: 504 });
    return NextResponse.json({ success: false, message: error.message || "Unable to process the order." }, { status: 400 });
  }
}
