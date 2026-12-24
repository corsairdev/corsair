import type { CorsairEndpoint } from 'corsair/core';

import type { z } from 'zod';
import { request } from '../client';
import type { SpreakerContext } from '../index';

type Risk = 'read' | 'write' | 'destructive';
// The client handles fields shared by different validated request shapes.
export type Call = {
	id: string;
	method: string;
	path: string;
	mode: string;
	write: boolean;
	// Each route validates a different object before passing its fields to this shared client.
	args: Record<string, unknown>;
};
export function operation<I extends z.ZodObject, O extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	method: string,
	path: string,
	input: I,
	output: O,
	description: string,
	mode: string,
) {
	const endpoint: CorsairEndpoint<
		SpreakerContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const checked = input.safeParse(args);
		if (!checked.success) {
			const issue = checked.error.issues[0];
			const field =
				issue?.path.join('.') ||
				(issue?.code === 'unrecognized_keys' ? issue.keys[0] : 'request');
			throw new Error('Invalid Spreaker input at ' + field);
		}
		const write = riskLevel !== 'read';
		// Core renews reads. Writes retry only the Spreaker request that rejected authentication.
		const refresh = (
			ctx as SpreakerContext & { _refreshAuth?: () => Promise<string> }
		)._refreshAuth;
		const result = await request(
			ctx.key,
			{ id, method, path, mode, write, args: checked.data },
			write ? refresh : undefined,
		);
		const value = output.safeParse(result);
		if (!value.success)
			throw new Error(
				'Invalid Spreaker response for ' +
					id +
					(write ? '. Check the outcome before retrying.' : ''),
			);
		return value.data;
	};
	return { input, output, description, riskLevel, endpoint };
}
