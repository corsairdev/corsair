/**
 * Shipday REST API integration: orders, pickup orders, carriers, and on-demand
 * dispatch are queried and mutated directly against Shipday on every call.
 * No local database entities are stored.
 */
export const ShipdaySchema = {
	version: '1.0.0',
	entities: {},
} as const;
