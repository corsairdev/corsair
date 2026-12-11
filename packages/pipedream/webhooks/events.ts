import { z } from 'zod';

// Pipedream trigger webhooks: each delivery is one event a deployed trigger
// emitted, sent as it was emitted (https://pipedream.com/docs/connect/webhooks,
// "Trigger webhooks"). Its shape is the trigger's own (a new row, an issue,
// an HTTP request), so the payload keeps every field.

/**
 * `triggers.event`: an event a deployed trigger emitted, delivered to the
 * trigger's webhook URL or the project's default one.
 */
export const pipedreamTriggerEventPayload = z.union([
	z.record(z.string(), z.unknown()),
	z.array(z.unknown()),
]);

export type PipedreamTriggerEventPayload = z.output<
	typeof pipedreamTriggerEventPayload
>;
