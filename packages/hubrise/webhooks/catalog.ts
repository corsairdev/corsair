import { event } from './index';

const catalogs_create = event('catalog', 'create');
const catalogs_delete = event('catalog', 'delete');
const catalogs_update = event('catalog', 'update');
const customers_create = event('customer', 'create');
const customers_update = event('customer', 'update');
const customerLists_create = event('customer_list', 'create');
const customerLists_delete = event('customer_list', 'delete');
const customerLists_update = event('customer_list', 'update');
const deliveries_create = event('delivery', 'create');
const deliveries_update = event('delivery', 'update');
const ownDeliveries_create = event('own_order_delivery', 'create');
const ownDeliveries_update = event('own_order_delivery', 'update');
const inventory_patch = event('inventory', 'patch');
const inventory_update = event('inventory', 'update');
const locations_update = event('location', 'update');
const orders_create = event('order', 'create');
const orders_update = event('order', 'update');
const ownOrders_update = event('own_order', 'update');
export const webhooks = {
	catalogs: {
		created: catalogs_create.webhook,
		deleted: catalogs_delete.webhook,
		updated: catalogs_update.webhook,
	},
	customers: {
		created: customers_create.webhook,
		updated: customers_update.webhook,
	},
	customerLists: {
		created: customerLists_create.webhook,
		deleted: customerLists_delete.webhook,
		updated: customerLists_update.webhook,
	},
	deliveries: {
		created: deliveries_create.webhook,
		updated: deliveries_update.webhook,
	},
	ownDeliveries: {
		created: ownDeliveries_create.webhook,
		updated: ownDeliveries_update.webhook,
	},
	inventory: {
		patched: inventory_patch.webhook,
		updated: inventory_update.webhook,
	},
	locations: { updated: locations_update.webhook },
	orders: { created: orders_create.webhook, updated: orders_update.webhook },
	ownOrders: { updated: ownOrders_update.webhook },
} as const;
export const webhookSchemas = {
	'catalogs.created': { payload: catalogs_create.payload },
	'catalogs.deleted': { payload: catalogs_delete.payload },
	'catalogs.updated': { payload: catalogs_update.payload },
	'customers.created': { payload: customers_create.payload },
	'customers.updated': { payload: customers_update.payload },
	'customerLists.created': { payload: customerLists_create.payload },
	'customerLists.deleted': { payload: customerLists_delete.payload },
	'customerLists.updated': { payload: customerLists_update.payload },
	'deliveries.created': { payload: deliveries_create.payload },
	'deliveries.updated': { payload: deliveries_update.payload },
	'ownDeliveries.created': { payload: ownDeliveries_create.payload },
	'ownDeliveries.updated': { payload: ownDeliveries_update.payload },
	'inventory.patched': { payload: inventory_patch.payload },
	'inventory.updated': { payload: inventory_update.payload },
	'locations.updated': { payload: locations_update.payload },
	'orders.created': { payload: orders_create.payload },
	'orders.updated': { payload: orders_update.payload },
	'ownOrders.updated': { payload: ownOrders_update.payload },
};
