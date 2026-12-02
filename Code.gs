/**
 * Cashion Cloud Kitchen - standalone order confirmation email webhook
 * Paste this file into a Google Apps Script project. Do not store secrets here.
 */

function doPost(e) {
  var stage = "parse_request";
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ success: false, message: "Request body is required." });
    }

    var payload = JSON.parse(e.postData.contents);
    stage = "load_token";
    var token = PropertiesService.getScriptProperties().getProperty("GOOGLE_APPS_SCRIPT_TOKEN");
    if (!token) {
      return jsonResponse({ success: false, message: "Email integration token is not configured." });
    }
    if (!payload.token || payload.token !== token) {
      return jsonResponse({ success: false, message: "Unauthorized request." });
    }

    stage = "validate_order";
    var validationError = validateOrder(payload);
    if (validationError) {
      return jsonResponse({ success: false, message: validationError });
    }

    stage = "acquire_lock";
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) {
      return jsonResponse({ success: false, message: "The order service is busy. Please try again." });
    }
    try {
      var properties = PropertiesService.getScriptProperties();
      var duplicateKey = "ORDER_" + payload.orderId;
      stage = "check_duplicate";
      if (properties.getProperty(duplicateKey)) {
        return jsonResponse({ success: true, duplicate: true, orderId: payload.orderId, message: "This order was already submitted." });
      }

      stage = "build_confirmation";
      var html = buildEmailHtml(payload);
      var text = buildEmailText(payload);
      stage = "send_confirmation_email";
      MailApp.sendEmail({
        to: payload.email,
        subject: "Your Order Has Been Placed Successfully – Cashion Cloud Kitchen",
        htmlBody: html,
        body: text,
        name: "Cashion Cloud Kitchen"
      });

      stage = "record_order";
      properties.setProperty(duplicateKey, new Date().toISOString());
      return jsonResponse({ success: true, orderId: payload.orderId, message: "Order confirmation email sent." });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    var errorName = error && typeof error.name === "string" && /^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(error.name) ? error.name : "Error";
    var errorCode = classifyOrderFailure(stage, error);
    Logger.log("Order request failed at stage " + stage + " (" + errorName + ", " + errorCode + ").");
    return jsonResponse({
      success: false,
      message: "Unable to process this order safely.",
      diagnostic: { version: 1, stage: stage, errorName: errorName, errorCode: errorCode }
    });
  }
}

function classifyOrderFailure(stage, error) {
  if (stage !== "send_confirmation_email") return "ORDER_PROCESSING_FAILED";

  var message = String(error && error.message || "").toLowerCase();
  if (/authorization|permission|oauth|scope/.test(message)) return "MAIL_AUTHORIZATION_REQUIRED";
  if (/quota|too many times|daily limit/.test(message)) return "MAIL_QUOTA_EXCEEDED";
  if (/invalid email|invalid recipient|recipient.*invalid/.test(message)) return "MAIL_RECIPIENT_INVALID";
  if (/not allowed|restricted|external recipient|recipient.*policy/.test(message)) return "MAIL_RECIPIENT_RESTRICTED";
  return "MAIL_SEND_FAILED";
}

function validateOrder(payload) {
  if (!payload.orderId || !/^CCK-\d{4}-\d{6}$/.test(payload.orderId)) return "Invalid order ID.";
  if (!payload.customerName || !/^[A-Za-z][A-Za-z\s.'-]{1,79}$/.test(payload.customerName)) return "Invalid customer name.";
  if (!payload.phone || !/^[6-9]\d{9}$/.test(payload.phone)) return "Invalid Indian mobile number.";
  if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return "Invalid email address.";
  if (!payload.pincode || !/^\d{6}$/.test(payload.pincode)) return "Invalid PIN code.";
  if (payload.paymentMethod !== "COD") return "Only Cash on Delivery is accepted.";

  var fields = ["doorNumber","street","address","district","state"];
  for (var i = 0; i < fields.length; i++) {
    if (!payload[fields[i]] || String(payload[fields[i]]).trim() === "") return "Missing required delivery field.";
  }
  if (!Array.isArray(payload.items) || payload.items.length === 0) return "Cart items are required.";

  var subtotal = 0;
  for (var j = 0; j < payload.items.length; j++) {
    var item = payload.items[j];
    if (!item.name || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) return "Invalid order item.";
    if (!Number.isFinite(item.price) || item.price < 0 || !Number.isFinite(item.lineTotal)) return "Invalid item amount.";
    subtotal += item.price * item.quantity;
  }
  if (!Number.isFinite(payload.subtotal) || payload.subtotal !== subtotal) return "Invalid subtotal.";
  if (!Number.isFinite(payload.taxAmount) || payload.taxAmount < 0) return "Invalid tax amount.";
  if (!Number.isFinite(payload.deliveryCharges) || payload.deliveryCharges < 0) return "Invalid delivery charge.";
  if (!Number.isFinite(payload.discount) || payload.discount < 0) return "Invalid discount.";

  var expectedTotal = payload.subtotal + payload.taxAmount + payload.deliveryCharges - payload.discount;
  if (!Number.isFinite(payload.totalAmount) || payload.totalAmount !== expectedTotal) return "Invalid total amount.";
  return "";
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(payload) {
  var itemRows = payload.items.map(function(item) {
    return "<tr>" +
      "<td style=\"padding:12px;border-bottom:1px solid #d4af6a;\">" + escapeHtml(item.name) + "</td>" +
      "<td style=\"padding:12px;border-bottom:1px solid #d4af6a;text-align:center;\">" + escapeHtml(item.quantity) + "</td>" +
      "<td style=\"padding:12px;border-bottom:1px solid #d4af6a;text-align:right;\">₹" + escapeHtml(item.price) + "</td>" +
      "<td style=\"padding:12px;border-bottom:1px solid #d4af6a;text-align:right;\"><strong>₹" + escapeHtml(item.lineTotal) + "</strong></td>" +
      "</tr>";
  }).join("");

  var address = [
    payload.doorNumber,
    payload.street,
    payload.address,
    payload.landmark,
    payload.district,
    payload.state,
    payload.pincode
  ].filter(function(part) { return part && String(part).trim(); }).map(escapeHtml).join(", ");

  return [
    "<div style=\"margin:0;padding:24px;background:#f5efe5;font-family:Arial,sans-serif;color:#123c32;\">",
    "<div style=\"max-width:640px;margin:auto;background:#f5efe5;border-radius:16px;overflow:hidden;border:1px solid #d4af6a;\">",
    "<div style=\"padding:28px;text-align:center;background:#123c32;color:#ffffff;\"><div style=\"font-family:Georgia,serif;font-size:25px;font-weight:bold;letter-spacing:2px;\">CASHION CLOUD KITCHEN</div><div style=\"margin-top:8px;font-size:13px;color:#ffffff;\">Order confirmation</div></div>",
    "<div style=\"padding:28px;\"><h1 style=\"margin:0 0 12px;font-family:Georgia,serif;font-size:30px;color:#123c32;\">Hello " + escapeHtml(payload.customerName) + ",</h1>",
    "<p style=\"line-height:1.7;\">Thank you for reaching out to Cashion Cloud Kitchen! Your order has been placed successfully. We truly appreciate your trust in our products and services. Your order will be delivered soon.</p>",
    "<div style=\"margin:18px 0;padding:14px;border-radius:10px;background:#d4af6a;\"><strong>Order ID:</strong> " + escapeHtml(payload.orderId) + "<br><strong>Payment:</strong> Cash on Delivery (COD)</div>",
    "<table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"border-collapse:collapse;font-size:13px;\"><thead><tr><th style=\"padding:12px;text-align:left;border-bottom:2px solid #d4af6a;\">Item</th><th style=\"padding:12px;text-align:center;border-bottom:2px solid #d4af6a;\">Qty</th><th style=\"padding:12px;text-align:right;border-bottom:2px solid #d4af6a;\">Price</th><th style=\"padding:12px;text-align:right;border-bottom:2px solid #d4af6a;\">Line total</th></tr></thead><tbody>" + itemRows + "</tbody></table>",
    "<table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"240\" align=\"right\" style=\"margin-top:16px;font-size:13px;\"><tr><td style=\"padding:5px 0;\">Subtotal</td><td style=\"padding:5px 0;text-align:right;\">₹" + escapeHtml(payload.subtotal) + "</td></tr><tr><td style=\"padding:5px 0;\">Tax</td><td style=\"padding:5px 0;text-align:right;\">₹" + escapeHtml(payload.taxAmount) + "</td></tr><tr><td style=\"padding:5px 0;\">Delivery</td><td style=\"padding:5px 0;text-align:right;\">₹" + escapeHtml(payload.deliveryCharges) + "</td></tr><tr><td style=\"padding:5px 0;\">Discount</td><td style=\"padding:5px 0;text-align:right;\">₹" + escapeHtml(payload.discount) + "</td></tr><tr><td style=\"padding:10px 0;border-top:2px solid #d4af6a;\"><strong>Total</strong></td><td style=\"padding:10px 0;text-align:right;border-top:2px solid #d4af6a;\"><strong>₹" + escapeHtml(payload.totalAmount) + "</strong></td></tr></table>",
    "<div style=\"clear:both;margin-top:26px;padding-top:18px;border-top:1px solid #d4af6a;\"><strong>Delivery address</strong><br><span style=\"line-height:1.7;color:#123c32;\">" + address + "</span></div>",
    "<p style=\"margin-top:24px;line-height:1.7;\">Thank you for choosing Cashion Cloud Kitchen. We look forward to serving you!</p><p style=\"margin-bottom:0;\">Warm Regards,<br><strong>Cashion Cloud Kitchen</strong></p></div></div></div>"
  ].join("");
}

function buildEmailText(payload) {
  var lines = [
    "Hello " + payload.customerName + ",",
    "",
    "Thank you for reaching out to Cashion Cloud Kitchen!",
    "Your order has been placed successfully. We truly appreciate your trust in our products and services.",
    "Your order will be delivered soon.",
    "",
    "Order ID: " + payload.orderId,
    "Payment method: Cash on Delivery (COD)",
    "Total amount: ₹" + payload.totalAmount,
    "",
    "Items:"
  ];
  payload.items.forEach(function(item) {
    lines.push(item.quantity + " x " + item.name + " - ₹" + item.lineTotal);
  });
  lines.push("", "Delivery address: " + [
    payload.doorNumber, payload.street, payload.address, payload.landmark,
    payload.district, payload.state, payload.pincode
  ].filter(function(part) { return part && String(part).trim(); }).join(", "));
  lines.push("", "Thank you for choosing Cashion Cloud Kitchen. We look forward to serving you!", "", "Warm Regards,", "Cashion Cloud Kitchen");
  return lines.join("\n");
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function testEmailAuthorization() {
  var recipient = Session.getEffectiveUser().getEmail();
  if (!recipient) throw new Error("No authorized email address was found.");
  MailApp.sendEmail(recipient, "Cashion Cloud Kitchen email authorization test", "Email authorization is working.");
}
