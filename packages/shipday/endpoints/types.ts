import type { z } from 'zod';
import * as carriers from './schemas/carriers';
import * as onDemand from './schemas/on-demand';
import * as orders from './schemas/orders';
import * as partners from './schemas/partners';
import * as pickupOrders from './schemas/pickup-orders';

export * from './schemas/carriers';
export * from './schemas/common';
export * from './schemas/on-demand';
export * from './schemas/orders';
export * from './schemas/partners';
export * from './schemas/pickup-orders';

export const ShipdayEndpointInputSchemas = {
	// Delivery Orders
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

	// Carriers
	carriersList: carriers.CarriersListInputSchema,
	carriersCreate: carriers.CarriersCreateInputSchema,

	// On-Demand Delivery
	onDemandAvailability: onDemand.OnDemandAvailabilityInputSchema,
	onDemandAssign: onDemand.OnDemandAssignInputSchema,
	ordersGet: orders.OrdersGetInputSchema,
	ordersQuery: orders.OrderQueryInputSchema,
	ordersAssign: orders.OrdersAssignInputSchema,
	ordersDelete: orders.OrdersDeleteInputSchema,
	ordersSetStatus: orders.OrdersSetStatusInputSchema,
	ordersSetReadyToPickup: orders.OrdersSetReadyToPickupInputSchema,
	carriersDelete: carriers.CarriersDeleteInputSchema,
	onDemandListServices: onDemand.OnDemandServicesInputSchema,
	onDemandEstimate: onDemand.OnDemandOrderInputSchema,
	onDemandGetDetails: onDemand.OnDemandOrderInputSchema,
	onDemandCancel: onDemand.OnDemandOrderInputSchema,
	partnersQueryOrders: partners.PartnersQueryOrdersInputSchema,
	partnersListMembers: partners.PartnersListMembersInputSchema,
	partnersListMemberOrders: partners.PartnersListMemberOrdersInputSchema,
} as const;

export const ShipdayEndpointOutputSchemas = {
	// Delivery Orders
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

	// Carriers
	carriersList: carriers.CarriersListOutputSchema,
	carriersCreate: carriers.CarriersCreateOutputSchema,

	// On-Demand Delivery
	onDemandAvailability: onDemand.OnDemandAvailabilityOutputSchema,
	onDemandAssign: onDemand.OnDemandAssignOutputSchema,
	ordersGet: orders.OrdersGetOutputSchema,
	ordersQuery: orders.OrderQueryOutputSchema,
	ordersAssign: orders.OrdersAssignOutputSchema,
	ordersDelete: orders.OrdersDeleteOutputSchema,
	ordersSetStatus: orders.OrdersSetStatusOutputSchema,
	ordersSetReadyToPickup: orders.OrdersSetReadyToPickupOutputSchema,
	carriersDelete: carriers.CarriersDeleteOutputSchema,
	onDemandListServices: onDemand.OnDemandServicesOutputSchema,
	onDemandEstimate: onDemand.OnDemandEstimateOutputSchema,
	onDemandGetDetails: onDemand.OnDemandDetailsOutputSchema,
	onDemandCancel: onDemand.OnDemandCancelOutputSchema,
	partnersQueryOrders: partners.PartnersQueryOrdersOutputSchema,
	partnersListMembers: partners.PartnersListMembersOutputSchema,
	partnersListMemberOrders: partners.PartnersListMemberOrdersOutputSchema,
} as const;

export type ShipdayEndpointKey = keyof typeof ShipdayEndpointInputSchemas;

export type ShipdayEndpointInputs = {
	[K in ShipdayEndpointKey]: z.input<(typeof ShipdayEndpointInputSchemas)[K]>;
};

export type ShipdayEndpointOutputs = {
	[K in ShipdayEndpointKey]: z.output<(typeof ShipdayEndpointOutputSchemas)[K]>;
};
