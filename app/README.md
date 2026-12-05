# Ecommerce QA Lab

Local practice website for manual testing and beginner Playwright JavaScript training.

## Run

Node.js is already installed. No dependency installation is required.

```bash
cd "/Volumes/Automation Projects/Automation/Demo Website/Ecommerce-QA-Lab"
npm start
```

Open http://localhost:3000. Stop with Control+C.

Practice account: `admin@local.com` / `Admin123#`.

## Scope
Login and logout, protected hash routes, live case-insensitive product-name search, cart quantities 1–5, delivery validation, order review, simulated order placement and confirmation. Prices are INR, shipping is free, and there is no tax or discount. Invalid credentials use native browser alerts; required fields use inline messages.

## Practice state
Authentication is stored in sessionStorage for the current tab. Cart, search, delivery, and confirmation are held in memory and reset on a full refresh. Logout clears cart and delivery. This is a browser-only training simulation, not production authentication or payment processing. There is no backend order history. Unique order IDs are generated on successful placement.

## Automation
No Playwright tests or framework have been generated: the learner writes them during training. Accessible labels and selected data-testid attributes are provided. Use a new browser context for each independent test.

## Check source syntax
```bash
npm run check
```
