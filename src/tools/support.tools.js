let ticketCounter = 1000;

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