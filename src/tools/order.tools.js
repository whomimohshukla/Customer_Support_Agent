// Mock database for learning purposes
const orders = [
	{
		id: "ORD101",
		customerId: "USER01",
		status: "Shipped",
		expectedDelivery: "2026-12-03",
	},
	{
		id: "ORD102",
		customerId: "USER02",
		status: "Processing",
		expectedDelivery: "2026-12-05",
	},
	{
		id: "ORD103",
		customerId: "USER01",
		status: "Delivered",
		expectedDelivery: "2026-11-30",
	},
	{
		id: "ORD104",
		customerId: "USER03",
		status: "Cancelled",
		expectedDelivery: null,
	},
];

// this function simlates fetching the status of an order based on the provided order ID and customer ID. It returns a mock response indicating whether the order was found and its details if it was.
export function getOrderStatus({ orderId, customerId }) {
	// Find the order in the mock database that matches the provided order ID and customer ID
	const order = orders.find(
		(item) => item.id === orderId && item.customerId === customerId,
	);

	// If the order is not found, return a failure response
	if (!order) {
		return {
			success: false,
			message: "Order not found",
		};
	}

	// If the order is found, return a success response with the order details
	return {
		success: true,
		order,
	};
}
