// Mock database for learning purposes
const orders = [
    {
        id: "ORD101",
        customerId: "USER01",
        status: "Shipped",
        expectedDelivery: "2026-12-03"
    },
    {
        id: "ORD102",
        customerId: "USER02",
        status: "Processing",
        expectedDelivery: "2026-12-05"
    }
];
export function getOrderStatus({ orderId, customerId }) {
    const order = orders.find(
        (item) =>
            item.id === orderId &&
            item.customerId === customerId
    );

    if (!order) {
        return {
            success: false,
            message: "Order not found"
        };
    }

    return {
        success: true,
        order
    };
}