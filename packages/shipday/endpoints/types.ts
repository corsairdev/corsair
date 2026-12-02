import type { z } from 'zod';
import * as carriers from './schemas/carriers';
import * as onDemand from './schemas/on-demand';
import * as orders from './schemas/orders';
import * as pickupOrders from './schemas/pickup-orders';

export * from './schemas/carriers';
export * from './schemas/common';
export * from './schemas/on-demand';
export * from './schemas/orders';
export * from './schemas/pickup-orders';

export const ShipdayEndpointInputSchemas = {
	// Delivery Orders (5)
	ordersList: orders.OrdersListInputSchema,
	ordersCreate: orders.OrdersCreateInputSchema,
	ordersUpdate: orders.OrdersUpdateInputSchema,
	ordersProgress: orders.OrdersProgressInputSchema,
	ordersUnassign: orders.OrdersUnassignInputSchema,

	// Pickup Orders (4)
	pickupOrdersCreate: pickupOrders.PickupOrdersCreateInputSchema,
	pickupOrdersGet: pickupOrders.PickupOrdersGetInputSchema,
	pickupOrdersUpdate: pickupOrders.PickupOrdersUpdateInputSchema,
	pickupOrdersDelete: pickupOrders.PickupOrdersDeleteInputSchema,

	// Carriers (2)
	carriersList: carriers.CarriersListInputSchema,
	carriersCreate: carriers.CarriersCreateInputSchema,

	// On-Demand Delivery (2)
	onDemandAvailability: onDemand.OnDemandAvailabilityInputSchema,
	onDemandAssign: onDemand.OnDemandAssignInputSchema,
} as const;

export const ShipdayEndpointOutputSchemas = {
	// Delivery Orders (5)
	ordersList: orders.OrdersListOutputSchema,
	ordersCreate: orders.OrdersCreateOutputSchema,
	ordersUpdate: orders.OrdersUpdateOutputSchema,
	ordersProgress: orders.OrdersProgressOutputSchema,
	ordersUnassign: orders.OrdersUnassignOutputSchema,

	// Pickup Orders (4)
	pickupOrdersCreate: pickupOrders.PickupOrdersCreateOutputSchema,
	pickupOrdersGet: pickupOrders.PickupOrdersGetOutputSchema,
	pickupOrdersUpdate: pickupOrders.PickupOrdersUpdateOutputSchema,
	pickupOrdersDelete: pickupOrders.PickupOrdersDeleteOutputSchema,

	// Carriers (2)
	carriersList: carriers.CarriersListOutputSchema,
	carriersCreate: carriers.CarriersCreateOutputSchema,

	// On-Demand Delivery (2)
	onDemandAvailability: onDemand.OnDemandAvailabilityOutputSchema,
	onDemandAssign: onDemand.OnDemandAssignOutputSchema,
} as const;

export type ShipdayEndpointKey = keyof typeof ShipdayEndpointInputSchemas;

export type ShipdayEndpointInputs = {
	[K in ShipdayEndpointKey]: z.input<(typeof ShipdayEndpointInputSchemas)[K]>;
};

export type ShipdayEndpointOutputs = {
	[K in ShipdayEndpointKey]: z.output<(typeof ShipdayEndpointOutputSchemas)[K]>;
};
