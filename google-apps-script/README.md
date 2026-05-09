# Solera Google Apps Script Setup

This gives you a free lead tracker and automatic reply using your Google account.

## What it does

- receives enquiries from the website
- saves each lead into Google Sheets
- sends an automatic reply to the client
- sends an internal summary to `info.soleralab@gmail.com`

## Setup

1. Create a new Google Sheet called `Solera Leads`.
2. Open `Extensions` -> `Apps Script`.
3. Replace the default code with [Code.gs](C:/Users/asus/OneDrive/Escritorio/Solera/google-apps-script/Code.gs).
4. Save the project.
5. Click `Deploy` -> `New deployment`.
6. Choose `Web app`.
7. Execute as: `Me`
8. Who has access: `Anyone`
9. Deploy and authorize the script.
10. Copy the web app URL.

## Then connect the website

Replace the form `action` in [index.html](C:/Users/asus/OneDrive/Escritorio/Solera/web/index.html) with your Apps Script web app URL.

At that point:
- the website form submits to your Google Sheet
- the client receives an automatic reply
- you receive an internal email summary

## Sheet columns created automatically

- Date received
- Name
- Email
- Event type
- Event date
- Guests
- Location
- Service style
- Dietary requirements
- Message
- Status
- Next follow-up
