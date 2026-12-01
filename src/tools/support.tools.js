let ticketCounter = 1000;


// this function simulates the creation of a support ticket, returning a mock response with a unique ticket ID and the provided issue details.
export function createSupportTicket({ issue, customerId }) {
    ticketCounter++;

    return {
        success: true,
        ticketId: `TICKET-${ticketCounter}`,
        customerId,
        issue,
        status: "Open"
    };
}

// this function simulates a refund request review process, returning a mock response indicating that the refund has not been issued yet and is pending human approval. 
export function requestRefundReview({ orderId, reason }) {
    return {
        success: true,
        requestId: `REF-${Date.now()}`,
        orderId,
        reason,
        status: "Pending human approval",
        message: "Refund has not been issued."
    };
}