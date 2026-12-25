import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Unchecked } from '../client';
import { send, withRenewal } from '../client';
import type { HardcoverContext } from '../index';
import { routes } from './routes';
import {
	hardcoverEndpointInputSchemas as inputs,
	hardcoverEndpointOutputSchemas as outputs,
} from './types';

const shared = 'lists.addBookToShared';
const input = inputs[shared];
const output = outputs[shared];
const name = 'lists.addBook';
const description =
	'Put a book on a list of yours that only you can see. It checks that just before it adds the book, so do not share the list at the same moment. For a list that others can see, use lists.addBookToShared. Hardcover also writes an entry in your journal and does not say who can see that one.';
export const listMeta = {
	[name]: { description, riskLevel: 'write' as const },
};
export const listSchemas = { [name]: { input, output } };

/** Adding to a shared list publishes the book, so the list has to be private. */
export const addBook: CorsairEndpoint<
	HardcoverContext,
	z.input<typeof input>,
	z.output<typeof output>
> = async (ctx, args) => {
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid Hardcover ' +
				name +
				' input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const { list_id } = parsed.data.body;
	const reply: Unchecked = await withRenewal(ctx, 'write', async (key) => {
		const [list] = outputs['lists.get'].parse(
			await send(key, 'lists.get', { list_id, limit: 1 }, routes['lists.get']),
		);
		if (!list)
			throw new Error(
				'Hardcover ' +
					name +
					' changed nothing: you have no list ' +
					list_id +
					'.',
			);
		if (list.privacy_setting_id !== 3)
			throw new Error(
				'Hardcover ' +
					name +
					' changed nothing: others can see this list. Use lists.addBookToShared.',
			);
		return send(key, name, parsed.data, {
			...routes[shared],
			riskLevel: 'write',
		});
	});
	const checked = output.safeParse(reply);
	if (!checked.success)
		throw new Error(
			'Hardcover accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	return checked.data;
};
