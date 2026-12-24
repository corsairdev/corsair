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
} as const;
