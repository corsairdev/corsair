import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { HoldedContext } from '../index';
import { protectHoldedWebhookOutput } from '../privacy';

const resource = z.looseObject({ id: z.string().min(1) });
const stock = z.looseObject({
	productId: z.string().min(1),
	warehouseId: z.string().min(1),
});
type HoldedEvent = z.infer<typeof resource> | z.infer<typeof stock>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function eventName(headers: RawWebhookRequest['headers']) {
	return header(headers, 'x-holded-webhook-event');
}

export function holdedWebhookMatcher({ headers }: RawWebhookRequest) {
	const event = eventName(headers);
	return event !== undefined && supportedEvents.has(event);
}

export function holdedTenantMatch(request: RawWebhookRequest) {
	if (!holdedWebhookMatcher(request)) return null;
	const externalId = header(request.headers, 'x-holded-webhook-account-id');
	return externalId ? { linkType: 'webhook_account_id', externalId } : null;
}

function validSignature(
	raw: string | undefined,
	received: string | undefined,
	secret: string,
) {
	if (!raw || !secret || !received || !/^sha256=[0-9a-f]{64}$/i.test(received))
		return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(raw).digest(),
		Buffer.from(received.slice(7), 'hex'),
	);
}

function register(event: string, description: string) {
	const payload = event === 'stock.update' ? stock : resource;
	const handler: CorsairWebhook<HoldedContext, HoldedEvent, HoldedEvent> = {
		match: ({ headers }) => eventName(headers) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified) {
				if (
					!validSignature(
						request.rawBody,
						header(request.headers, 'x-holded-webhook-signature'),
						ctx.key,
					)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Holded webhook signature',
					};
				}
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_account_id?.(),
				);
				const account =
					stored ||
					((ctx.tenantId ?? 'default') === 'default'
						? ctx.options.webhookAccountId
						: undefined);
				if (
					!account ||
					account !== header(request.headers, 'x-holded-webhook-account-id')
				) {
					return {
						success: false,
						statusCode: 403,
						error: 'Holded webhook account does not match this tenant',
					};
				}
			}
			const parsed = payload.safeParse(
				protectHoldedWebhookOutput(
					request.payload,
					event.startsWith('contact.'),
				),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Holded webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
	return { handler, schema: { description, payload, response: payload } };
}

const supportedEvents = new Set([
	'contact.create',
	'contact.update',
	'contact.delete',
	'creditnote.create',
	'creditnote.update',
	'creditnote.delete',
	'creditnote.approve',
	'estimate.create',
	'estimate.update',
	'estimate.delete',
	'invoice.create',
	'invoice.update',
	'invoice.delete',
	'invoice.approve',
	'payment.create',
	'payment.update',
	'payment.delete',
	'product.create',
	'product.update',
	'product.delete',
	'proform.create',
	'proform.update',
	'proform.delete',
	'purchaseorder.create',
	'purchaseorder.update',
	'purchaseorder.delete',
	'purchaserefund.create',
	'purchaserefund.update',
	'purchaserefund.delete',
	'purchaserefund.approve',
	'purchase.create',
	'purchase.update',
	'purchase.delete',
	'purchase.approve',
	'receiptnote.create',
	'receiptnote.update',
	'receiptnote.delete',
	'receiptnote.approve',
	'receipt.create',
	'receipt.update',
	'receipt.delete',
	'salesorder.create',
	'salesorder.update',
	'salesorder.delete',
	'salesreceipt.create',
	'salesreceipt.update',
	'salesreceipt.delete',
	'salesreceipt.approve',
	'service.create',
	'service.update',
	'service.delete',
	'stock.update',
	'warehouse.create',
	'warehouse.update',
	'warehouse.delete',
	'waybill.create',
	'waybill.update',
	'waybill.delete',
]);

const contactsCreated = register(
	'contact.create',
	'Sent when a new contact is created in Holded.',
);
const contactsUpdated = register(
	'contact.update',
	'Sent when an existing contact is updated in Holded.',
);
const contactsDeleted = register(
	'contact.delete',
	'Sent when a contact is deleted in Holded.',
);
const creditNotesCreated = register(
	'creditnote.create',
	'Sent when a new credit note is created in Holded.',
);
const creditNotesUpdated = register(
	'creditnote.update',
	'Sent when an existing credit note is updated in Holded.',
);
const creditNotesDeleted = register(
	'creditnote.delete',
	'Sent when a credit note is deleted in Holded.',
);
const creditNotesApproved = register(
	'creditnote.approve',
	'Sent when a credit note is approved (moved out of draft) in Holded.',
);
const estimatesCreated = register(
	'estimate.create',
	'Sent when a new estimate is created in Holded.',
);
const estimatesUpdated = register(
	'estimate.update',
	'Sent when an existing estimate is updated in Holded.',
);
const estimatesDeleted = register(
	'estimate.delete',
	'Sent when an estimate is deleted in Holded.',
);
const invoicesCreated = register(
	'invoice.create',
	'Sent when a new invoice is created in Holded.',
);
const invoicesUpdated = register(
	'invoice.update',
	'Sent when an existing invoice is updated in Holded.',
);
const invoicesDeleted = register(
	'invoice.delete',
	'Sent when an invoice is deleted in Holded.',
);
const invoicesApproved = register(
	'invoice.approve',
	'Sent when an invoice is approved (moved out of draft) in Holded.',
);
const paymentsCreated = register(
	'payment.create',
	'Sent when a new payment is created in Holded.',
);
const paymentsUpdated = register(
	'payment.update',
	'Sent when an existing payment is updated in Holded.',
);
const paymentsDeleted = register(
	'payment.delete',
	'Sent when a payment is deleted in Holded.',
);
const productsCreated = register(
	'product.create',
	'Sent when a new product is created in Holded.',
);
const productsUpdated = register(
	'product.update',
	'Sent when an existing product is updated in Holded.',
);
const productsDeleted = register(
	'product.delete',
	'Sent when a product is deleted (moved to trash) in Holded.',
);
const proformasCreated = register(
	'proform.create',
	'Sent when a new proforma invoice is created in Holded.',
);
const proformasUpdated = register(
	'proform.update',
	'Sent when an existing proforma invoice is updated in Holded.',
);
const proformasDeleted = register(
	'proform.delete',
	'Sent when a proforma invoice is deleted in Holded.',
);
const purchaseOrdersCreated = register(
	'purchaseorder.create',
	'Sent when a new purchase order is created in Holded.',
);
const purchaseOrdersUpdated = register(
	'purchaseorder.update',
	'Sent when an existing purchase order is updated in Holded.',
);
const purchaseOrdersDeleted = register(
	'purchaseorder.delete',
	'Sent when a purchase order is deleted in Holded.',
);
const purchaseRefundsCreated = register(
	'purchaserefund.create',
	'Sent when a new purchase refund is created in Holded.',
);
const purchaseRefundsUpdated = register(
	'purchaserefund.update',
	'Sent when an existing purchase refund is updated in Holded.',
);
const purchaseRefundsDeleted = register(
	'purchaserefund.delete',
	'Sent when a purchase refund is deleted in Holded.',
);
const purchaseRefundsApproved = register(
	'purchaserefund.approve',
	'Sent when a purchase refund is approved (moved out of draft) in Holded.',
);
const purchasesCreated = register(
	'purchase.create',
	'Sent when a new purchase is created in Holded.',
);
const purchasesUpdated = register(
	'purchase.update',
	'Sent when an existing purchase is updated in Holded.',
);
const purchasesDeleted = register(
	'purchase.delete',
	'Sent when a purchase is deleted in Holded.',
);
const purchasesApproved = register(
	'purchase.approve',
	'Sent when a purchase is approved (moved out of draft) in Holded.',
);
const receiptNotesCreated = register(
	'receiptnote.create',
	'Sent when a new receipt note is created in Holded.',
);
const receiptNotesUpdated = register(
	'receiptnote.update',
	'Sent when an existing receipt note is updated in Holded.',
);
const receiptNotesDeleted = register(
	'receiptnote.delete',
	'Sent when a receipt note is deleted in Holded.',
);
const receiptNotesApproved = register(
	'receiptnote.approve',
	'Sent when a receipt note is approved (moved out of draft) in Holded.',
);
const receiptsCreated = register(
	'receipt.create',
	'Sent when a new receipt is created in Holded.',
);
const receiptsUpdated = register(
	'receipt.update',
	'Sent when an existing receipt is updated in Holded.',
);
const receiptsDeleted = register(
	'receipt.delete',
	'Sent when a receipt is deleted in Holded.',
);
const salesOrdersCreated = register(
	'salesorder.create',
	'Sent when a new sales order is created in Holded.',
);
const salesOrdersUpdated = register(
	'salesorder.update',
	'Sent when an existing sales order is updated in Holded.',
);
const salesOrdersDeleted = register(
	'salesorder.delete',
	'Sent when a sales order is deleted in Holded.',
);
const salesReceiptsCreated = register(
	'salesreceipt.create',
	'Sent when a new sales receipt is created in Holded.',
);
const salesReceiptsUpdated = register(
	'salesreceipt.update',
	'Sent when an existing sales receipt is updated in Holded.',
);
const salesReceiptsDeleted = register(
	'salesreceipt.delete',
	'Sent when a sales receipt is deleted in Holded.',
);
const salesReceiptsApproved = register(
	'salesreceipt.approve',
	'Sent when a sales receipt is approved (moved out of draft) in Holded.',
);
const servicesCreated = register(
	'service.create',
	'Sent when a new service is created in Holded.',
);
const servicesUpdated = register(
	'service.update',
	'Sent when an existing service is updated in Holded.',
);
const servicesDeleted = register(
	'service.delete',
	'Sent when a service is deleted in Holded.',
);
const stockUpdated = register(
	'stock.update',
	'Sent when stock is updated for a product variant in Holded.',
);
const warehousesCreated = register(
	'warehouse.create',
	'Sent when a new warehouse is created in Holded.',
);
const warehousesUpdated = register(
	'warehouse.update',
	'Sent when an existing warehouse is updated in Holded.',
);
const warehousesDeleted = register(
	'warehouse.delete',
	'Sent when a warehouse is deleted in Holded.',
);
const waybillsCreated = register(
	'waybill.create',
	'Sent when a new waybill is created in Holded.',
);
const waybillsUpdated = register(
	'waybill.update',
	'Sent when an existing waybill is updated in Holded.',
);
const waybillsDeleted = register(
	'waybill.delete',
	'Sent when a waybill is deleted in Holded.',
);

export const holdedWebhooks = {
	contacts: {
		created: contactsCreated.handler,
		updated: contactsUpdated.handler,
		deleted: contactsDeleted.handler,
	},
	creditNotes: {
		created: creditNotesCreated.handler,
		updated: creditNotesUpdated.handler,
		deleted: creditNotesDeleted.handler,
		approved: creditNotesApproved.handler,
	},
	estimates: {
		created: estimatesCreated.handler,
		updated: estimatesUpdated.handler,
		deleted: estimatesDeleted.handler,
	},
	invoices: {
		created: invoicesCreated.handler,
		updated: invoicesUpdated.handler,
		deleted: invoicesDeleted.handler,
		approved: invoicesApproved.handler,
	},
	payments: {
		created: paymentsCreated.handler,
		updated: paymentsUpdated.handler,
		deleted: paymentsDeleted.handler,
	},
	products: {
		created: productsCreated.handler,
		updated: productsUpdated.handler,
		deleted: productsDeleted.handler,
	},
	proformas: {
		created: proformasCreated.handler,
		updated: proformasUpdated.handler,
		deleted: proformasDeleted.handler,
	},
	purchaseOrders: {
		created: purchaseOrdersCreated.handler,
		updated: purchaseOrdersUpdated.handler,
		deleted: purchaseOrdersDeleted.handler,
	},
	purchaseRefunds: {
		created: purchaseRefundsCreated.handler,
		updated: purchaseRefundsUpdated.handler,
		deleted: purchaseRefundsDeleted.handler,
		approved: purchaseRefundsApproved.handler,
	},
	purchases: {
		created: purchasesCreated.handler,
		updated: purchasesUpdated.handler,
		deleted: purchasesDeleted.handler,
		approved: purchasesApproved.handler,
	},
	receiptNotes: {
		created: receiptNotesCreated.handler,
		updated: receiptNotesUpdated.handler,
		deleted: receiptNotesDeleted.handler,
		approved: receiptNotesApproved.handler,
	},
	receipts: {
		created: receiptsCreated.handler,
		updated: receiptsUpdated.handler,
		deleted: receiptsDeleted.handler,
	},
	salesOrders: {
		created: salesOrdersCreated.handler,
		updated: salesOrdersUpdated.handler,
		deleted: salesOrdersDeleted.handler,
	},
	salesReceipts: {
		created: salesReceiptsCreated.handler,
		updated: salesReceiptsUpdated.handler,
		deleted: salesReceiptsDeleted.handler,
		approved: salesReceiptsApproved.handler,
	},
	services: {
		created: servicesCreated.handler,
		updated: servicesUpdated.handler,
		deleted: servicesDeleted.handler,
	},
	stock: { updated: stockUpdated.handler },
	warehouses: {
		created: warehousesCreated.handler,
		updated: warehousesUpdated.handler,
		deleted: warehousesDeleted.handler,
	},
	waybills: {
		created: waybillsCreated.handler,
		updated: waybillsUpdated.handler,
		deleted: waybillsDeleted.handler,
	},
};

export const holdedWebhookSchemas = {
	'contacts.created': contactsCreated.schema,
	'contacts.updated': contactsUpdated.schema,
	'contacts.deleted': contactsDeleted.schema,
	'creditNotes.created': creditNotesCreated.schema,
	'creditNotes.updated': creditNotesUpdated.schema,
	'creditNotes.deleted': creditNotesDeleted.schema,
	'creditNotes.approved': creditNotesApproved.schema,
	'estimates.created': estimatesCreated.schema,
	'estimates.updated': estimatesUpdated.schema,
	'estimates.deleted': estimatesDeleted.schema,
	'invoices.created': invoicesCreated.schema,
	'invoices.updated': invoicesUpdated.schema,
	'invoices.deleted': invoicesDeleted.schema,
	'invoices.approved': invoicesApproved.schema,
	'payments.created': paymentsCreated.schema,
	'payments.updated': paymentsUpdated.schema,
	'payments.deleted': paymentsDeleted.schema,
	'products.created': productsCreated.schema,
	'products.updated': productsUpdated.schema,
	'products.deleted': productsDeleted.schema,
	'proformas.created': proformasCreated.schema,
	'proformas.updated': proformasUpdated.schema,
	'proformas.deleted': proformasDeleted.schema,
	'purchaseOrders.created': purchaseOrdersCreated.schema,
	'purchaseOrders.updated': purchaseOrdersUpdated.schema,
	'purchaseOrders.deleted': purchaseOrdersDeleted.schema,
	'purchaseRefunds.created': purchaseRefundsCreated.schema,
	'purchaseRefunds.updated': purchaseRefundsUpdated.schema,
	'purchaseRefunds.deleted': purchaseRefundsDeleted.schema,
	'purchaseRefunds.approved': purchaseRefundsApproved.schema,
	'purchases.created': purchasesCreated.schema,
	'purchases.updated': purchasesUpdated.schema,
	'purchases.deleted': purchasesDeleted.schema,
	'purchases.approved': purchasesApproved.schema,
	'receiptNotes.created': receiptNotesCreated.schema,
	'receiptNotes.updated': receiptNotesUpdated.schema,
	'receiptNotes.deleted': receiptNotesDeleted.schema,
	'receiptNotes.approved': receiptNotesApproved.schema,
	'receipts.created': receiptsCreated.schema,
	'receipts.updated': receiptsUpdated.schema,
	'receipts.deleted': receiptsDeleted.schema,
	'salesOrders.created': salesOrdersCreated.schema,
	'salesOrders.updated': salesOrdersUpdated.schema,
	'salesOrders.deleted': salesOrdersDeleted.schema,
	'salesReceipts.created': salesReceiptsCreated.schema,
	'salesReceipts.updated': salesReceiptsUpdated.schema,
	'salesReceipts.deleted': salesReceiptsDeleted.schema,
	'salesReceipts.approved': salesReceiptsApproved.schema,
	'services.created': servicesCreated.schema,
	'services.updated': servicesUpdated.schema,
	'services.deleted': servicesDeleted.schema,
	'stock.updated': stockUpdated.schema,
	'warehouses.created': warehousesCreated.schema,
	'warehouses.updated': warehousesUpdated.schema,
	'warehouses.deleted': warehousesDeleted.schema,
	'waybills.created': waybillsCreated.schema,
	'waybills.updated': waybillsUpdated.schema,
	'waybills.deleted': waybillsDeleted.schema,
};
