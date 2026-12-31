import { logEventFromContext } from 'corsair/core';
import type { RizamoContext } from '../index';

const IDS = ['id', 'profileId', 'accountId', 'status', 'queue'] as const;

/**
 * Logs a call: its ids and the names of the fields it sent. Never their values:
 * a post's text and links are the customer's.
 */
export async function logCall(
	ctx: RizamoContext,
	operation: string,
	input: object = {},
): Promise<void> {
	const sent = Object.entries(input).filter(([, value]) => value !== undefined);
	const ids = sent.filter(([name]) =>
		(IDS as readonly string[]).includes(name),
	);
	await logEventFromContext(
		ctx,
		`rizamo.${operation}`,
		{ ...Object.fromEntries(ids), fields: sent.map(([name]) => name) },
		'completed',
	);
}
