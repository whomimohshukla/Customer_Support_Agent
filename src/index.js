import { runSupportAgent } from "./agent/support.agent.js";

const response = await runSupportAgent({
  message: "Where is my order ORD101?",
  authenticatedCustomerId: "USER01"
});

console.log("Agent:", response);