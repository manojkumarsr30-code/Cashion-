# Cashion Cloud Kitchen

A complete customer-facing Next.js App Router website.

## Run locally

```powershell
cd D:\Cloud
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production

```powershell
cd D:\Cloud
npm run lint
npm run build
npm start
```

## Environment

Copy `.env.example` to `.env.local`, then replace both placeholders:

```text
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
GOOGLE_APPS_SCRIPT_TOKEN=YOUR_LONG_RANDOM_SECRET
```

Do not expose either value through `NEXT_PUBLIC_` or browser code.

## Google Apps Script setup

1. Open https://script.google.com/
2. Create a new project.
3. Paste the complete contents of `Code.gs`.
4. Open **Project Settings**.
5. Add Script Property `GOOGLE_APPS_SCRIPT_TOKEN` with the same value used in `.env.local`.
6. Run `testEmailAuthorization` once and authorize MailApp.
7. Deploy → **New deployment** → **Web app**.
8. Execute as **Me**. The production `/exec` endpoint must be reachable by the Next.js server without a Google sign-in; `/dev` test URLs are restricted to script editors and must not be used by the app.
9. Copy the `/exec` deployment URL into `GOOGLE_APPS_SCRIPT_URL`.
10. Restart the Next.js server.

The Apps Script URL is not secret, but the Script Property token is. This app sends that token only from the server, and `Code.gs` checks it before processing an order. Making the web app reachable without Google sign-in means anyone can reach the endpoint; only use the **Anyone** access setting if that exposure is acceptable and the token is long, random, and kept private. If public reachability is not acceptable or the deployment does not offer that access setting, do not weaken the deployment; this integration needs a Google-authenticated server-to-server design instead.

The Apps Script sends confirmation emails only. It does not use Google Sheets and does not retain permanent order data.

If order submission returns a 502, check the Apps Script **Executions** log for the failed processing stage. After changing `Code.gs`, edit the web app deployment and publish a new version. Run `testEmailAuthorization` and authorize MailApp if the failure occurs while sending the confirmation email.

## Data and credentials needed

This build does not invent business contact, FSSAI, GST, or certificate information. Supply those details when available:

- Phone number
- Email address
- Business delivery address
- FSSAI number, licence type, registration address and validity
- GSTIN, registered name/address and applicable invoicing information
- A real Apps Script deployment URL
- A secure Apps Script token
