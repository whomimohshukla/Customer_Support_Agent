import { ai, MODEL } from "../config/gemini.js";

import { getOrderStatus } from "../tools/order.tools.js";

import {
    createSupportTicket,
    requestRefundReview
} from "../tools/support.tools.js";

// 1. Describe available tools to Gemini
const toolDefinitions = [
    {
        type: "function",
        name: "get_order_status",
        description: "Get an order's status for an authenticated customer.",
        parameters: {
            type: "object",
            properties: {
                orderId: {
                    type: "string",
                    description: "The order ID"
                },
                customerId: {
                    type: "string",
                    description: "The authenticated customer ID"
                }
            },
            required: ["orderId", "customerId"]
        }
    },
    {
        type: "function",
        name: "create_support_ticket",
        description: "Create a support ticket for a customer issue.",
        parameters: {
            type: "object",
            properties: {
                issue: { type: "string" },
                customerId: { type: "string" }
            },
            required: ["issue", "customerId"]
        }
    },
    {
        type: "function",
        name: "request_refund_review",
        description: "Submit a refund request for human review. Does not issue a refund.",
        parameters: {
            type: "object",
            properties: {
                orderId: { type: "string" },
                reason: { type: "string" }
            },
            required: ["orderId", "reason"]
        }
    }
];

// 2. Map tool names to actual JavaScript functions
const toolRegistry = {
    get_order_status: getOrderStatus,
    create_support_ticket: createSupportTicket,
    request_refund_review: requestRefundReview
};

const MAX_ROUNDS = 5;
const MAX_TOOL_CALLS = 8;

export async function runSupportAgent({
    message,
    authenticatedCustomerId
}) {
    let input = `
    You are a professional customer support agent.

    Customer ID: ${authenticatedCustomerId}

    Rules:
    - Be polite and concise.
    - Use tools to retrieve order information.
    - Never invent order information.
    - Only access orders belonging to this customer.
    - Never claim a refund was issued.
    - Refund requests must go for human review.
    - If information is missing, ask the customer.

    Customer message:
    ${message}
  `;

    let previousInteractionId = null;
    let interaction;

    let totalToolCalls = 0;

    for (let round = 0; round < MAX_ROUNDS; round++) {
        interaction = await ai.interactions.create({
            model: MODEL,
            input,
            tools: toolDefinitions,
            ...(previousInteractionId
                ? { previous_interaction_id: previousInteractionId }
                : {})
        });

        const functionResults = [];

        for (const step of interaction.steps ?? []) {
            if (step.type !== "function_call") {
                continue;
            }

            totalToolCalls++;

            if (totalToolCalls > MAX_TOOL_CALLS) {
                throw new Error("Maximum tool-call limit exceeded");
            }

            const tool = toolRegistry[step.name];

            if (!tool) {
                throw new Error(`Unknown tool: ${step.name}`);
            }

            // Validate arguments before executing tools
            const args = step.arguments;

            if (!args || typeof args !== "object") {
                throw new Error("Invalid tool arguments");
            }

            // Never trust model-provided customer identity
            const trustedArgs = {
                ...args,
                customerId: authenticatedCustomerId
            };

            let result;

            try {
                result = await tool(trustedArgs);
            } catch (error) {
                result = {
                    success: false,
                    message: "Tool execution failed"
                };
            }

            functionResults.push({
                type: "function_result",
                name: step.name,
                call_id: step.id,
                result: [
                    {
                        type: "text",
                        text: JSON.stringify(result)
                    }
                ]
            });
        }

        // No tool calls means the agent has finished
        if (functionResults.length === 0) {
            return interaction.output_text;
        }

        // Continue the same interaction with tool results
        input = functionResults;
        previousInteractionId = interaction.id;
    }

    throw new Error("Agent stopped: maximum rounds reached");
}

