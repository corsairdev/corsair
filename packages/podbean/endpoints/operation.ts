import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { request } from '../client';
import type { PodbeanContext } from '../index';

type Risk = 'read' | 'write' | 'destructive';
// The client handles fields shared by different validated request shapes.
export type Call = {
	id: string;
	method: string;
	path: string;
	mode: string;
	write: boolean;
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
		PodbeanContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const checked = input.safeParse(args);
		if (!checked.success) {
			const issue = checked.error.issues[0];
			const field =
				issue?.path.join('.') ||
				(issue?.code === 'unrecognized_keys' ? issue.keys[0] : 'request');
			throw new Error('Invalid Podbean input at ' + field);
		}
		const write = riskLevel !== 'read';
		const result = await request(ctx.key, {
			id,
			method,
			path,
			mode,
			write,
			args: checked.data,
		}).catch(async (error: unknown) => {
			// Core renews reads. A rejected change must wait for a new user action.
			if (write && error instanceof ApiError && error.status === 401) {
				await (
					ctx as { _forgetRejectedToken?: () => Promise<string> }
				)._forgetRejectedToken?.();
			}
			throw error;
		});
		const value = output.safeParse(result);
		if (!value.success)
			throw new Error(
				'Invalid Podbean response for ' +
					id +
					(write ? '. Check the outcome before retrying.' : ''),
			);
		return value.data;
	};
	return { input, output, description, riskLevel, endpoint };
}
