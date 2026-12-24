import { defineOp } from './factory';

export const query = defineOp('queryEcomOrders');
export const bulkUpdate = defineOp('bulkUpdateOrders');
export const bulkUpdateTags = defineOp('bulkUpdateOrderTags');
export const removeTip = defineOp('removeTipFromOrder');
export const bulkDeleteAbandonedCheckouts = defineOp(
	'bulkDeleteAbandonedCheckouts',
);
export const listInvoicesByOrderIds = defineOp('listInvoicesByOrderIds');
export const createFulfillment = defineOp('createOrderFulfillment');
export const updateFulfillment = defineOp('updateOrderFulfillment');
export const listFulfillments = defineOp('listOrderFulfillments');
export const get = defineOp('getOrder');
export const update = defineOp('updateOrder');
export const cancel = defineOp('cancelOrder');
export const addActivities = defineOp('addOrderActivities');
export const deleteFulfillment = defineOp('deleteOrderFulfillment');
export const bulkCreateFulfillments = defineOp('bulkCreateOrderFulfillments');
export const listFulfillmentsByOrderIds = defineOp(
	'listFulfillmentsByOrderIds',
);
export const listTransactions = defineOp('listOrderTransactions');
export const listTransactionsByOrderIds = defineOp(
	'listTransactionsByOrderIds',
);
export const addPayments = defineOp('addOrderPayments');
export const updatePaymentStatus = defineOp('updateOrderPaymentStatus');
export const getRefundability = defineOp('getOrderRefundability');
export const calculateRefund = defineOp('calculateOrderRefund');
export const refundPayments = defineOp('refundOrderPayments');

export const OrdersEndpoints = {
	query,
	bulkUpdate,
	bulkUpdateTags,
	removeTip,
	bulkDeleteAbandonedCheckouts,
	listInvoicesByOrderIds,
	createFulfillment,
	updateFulfillment,
	listFulfillments,
	get,
	update,
	cancel,
	addActivities,
	deleteFulfillment,
	bulkCreateFulfillments,
	listFulfillmentsByOrderIds,
	listTransactions,
	listTransactionsByOrderIds,
	addPayments,
	updatePaymentStatus,
	getRefundability,
	calculateRefund,
	refundPayments,
} as const;
