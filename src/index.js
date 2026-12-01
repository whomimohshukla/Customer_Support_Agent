import { runSupportAgent } from "./agent/support.agent.js";

// Example usage of the support agent
const response = await runSupportAgent({
	message: "Where is my order ORD102?",
	authenticatedCustomerId: "USER02",
});

console.log("Agent:", response);
