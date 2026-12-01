# Customer Support Agent

A small JavaScript customer-support agent powered by the Google Gemini API. It can look up mock order information, create an in-memory support ticket, and submit a refund request for human review.

## Requirements

- Node.js 22 or later
- A Google Gemini API key

## Setup

From the project directory, install the dependencies:

```bash
npm install
```

Add your Gemini API key to the root `.env` file:

```env
GEMINI_API_KEY=your_api_key_here
```

The `.env` file is loaded relative to the project, so you can run the app from the project directory or another working directory.

## Run

From the project directory:

```bash
node src/index.js
```

The current example asks for the status of order `ORD101` for customer `USER01`. Running the agent makes a request to the Gemini API.

## Available tools

- **Order lookup:** Finds an order only when both the order ID and authenticated customer ID match the mock order data.
- **Support ticket:** Creates a ticket with an in-memory ID. Tickets are not saved after the process exits.
- **Refund review:** Creates a pending human-review request; it does not issue a refund.

Order data and support actions are mock implementations in `src/tools/`. Replace them with persistent, authenticated services before using this project with real customer data.

## Project structure

```text
src/
├── agent/
│   └── support.agent.js
├── config/
│   └── gemini.js
├── tools/
│   ├── order.tools.js
│   └── support.tools.js
└── index.js
```
