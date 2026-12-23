import type { z } from 'zod';
import * as catalog from './schemas/catalog';
import * as orders from './schemas/orders';

export * from './schemas/catalog';
export * from './schemas/common';
export * from './schemas/orders';

export const GoodyEndpointInputSchemas = {
	// Order Batches (6)
	orderBatchesList: orders.OrderBatchesListInputSchema,
	orderBatchesGet: orders.OrderBatchesGetInputSchema,
	orderBatchesCreate: orders.OrderBatchesCreateInputSchema,
	orderBatchesCalculatePrice: orders.OrderBatchesCalculatePriceInputSchema,
	orderBatchesGetOrders: orders.OrderBatchesGetOrdersInputSchema,
	orderBatchesGetRecipients: orders.OrderBatchesGetRecipientsInputSchema,

	// Orders (4)
	ordersList: orders.OrdersListInputSchema,
	ordersGet: orders.OrdersGetInputSchema,
	ordersCancel: orders.OrdersCancelInputSchema,
	ordersUpdateExpiration: orders.OrdersUpdateExpirationInputSchema,

	// Brands (1)
	brandsList: catalog.BrandsListInputSchema,

	// Products (2)
	productsList: catalog.ProductsListInputSchema,
	productsGet: catalog.ProductsGetInputSchema,

	// Payment Methods (1)
	paymentMethodsList: catalog.PaymentMethodsListInputSchema,

	// Commerce User Payment Methods (1)
	commerceUserPaymentMethodsCreate:
		catalog.CommerceUserPaymentMethodCreateInputSchema,

	// Workspaces (1)
	workspacesList: catalog.WorkspacesListInputSchema,

	// Cards (1)
	cardsList: catalog.CardsListInputSchema,

	// Collections (2)
	collectionsList: catalog.CollectionsListInputSchema,
	collectionsGet: catalog.CollectionsGetInputSchema,

	// Order Activities (1)
	orderActivitiesList: orders.OrderActivitiesListInputSchema,

	// Current User (1)
	currentUserGet: catalog.CurrentUserGetInputSchema,
} as const;

export const GoodyEndpointOutputSchemas = {
	// Order Batches (6)
	orderBatchesList: orders.OrderBatchesListOutputSchema,
	orderBatchesGet: orders.OrderBatchesGetOutputSchema,
	orderBatchesCreate: orders.OrderBatchesCreateOutputSchema,
	orderBatchesCalculatePrice: orders.OrderBatchesCalculatePriceOutputSchema,
	orderBatchesGetOrders: orders.OrderBatchesGetOrdersOutputSchema,
	orderBatchesGetRecipients: orders.OrderBatchesGetRecipientsOutputSchema,

	// Orders (4)
	ordersList: orders.OrdersListOutputSchema,
	ordersGet: orders.OrdersGetOutputSchema,
	ordersCancel: orders.OrdersCancelOutputSchema,
	ordersUpdateExpiration: orders.OrdersUpdateExpirationOutputSchema,

	// Brands (1)
	brandsList: catalog.BrandsListOutputSchema,

	// Products (2)
	productsList: catalog.ProductsListOutputSchema,
	productsGet: catalog.ProductsGetOutputSchema,

	// Payment Methods (1)
	paymentMethodsList: catalog.PaymentMethodsListOutputSchema,

	// Commerce User Payment Methods (1)
	commerceUserPaymentMethodsCreate:
		catalog.CommerceUserPaymentMethodCreateOutputSchema,

	// Workspaces (1)
	workspacesList: catalog.WorkspacesListOutputSchema,

	// Cards (1)
	cardsList: catalog.CardsListOutputSchema,

	// Collections (2)
	collectionsList: catalog.CollectionsListOutputSchema,
	collectionsGet: catalog.CollectionsGetOutputSchema,

	// Order Activities (1)
	orderActivitiesList: orders.OrderActivitiesListOutputSchema,

	// Current User (1)
	currentUserGet: catalog.CurrentUserGetOutputSchema,
} as const;

export type GoodyEndpointKey = keyof typeof GoodyEndpointInputSchemas;

export type GoodyEndpointInputs = {
	[K in GoodyEndpointKey]: z.input<(typeof GoodyEndpointInputSchemas)[K]>;
};

export type GoodyEndpointOutputs = {
	[K in GoodyEndpointKey]: z.output<(typeof GoodyEndpointOutputSchemas)[K]>;
};
