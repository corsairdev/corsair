import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { SegmetricsContext } from '..';
import {
	contactKey,
	projectProduct,
	segmetricsPrefix,
	segmetricsRequest,
} from '../client';
import {
	ContactInput,
	ContactKeyInput,
	OkOutput,
	ProductInput,
	ProductOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	SegmetricsContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: SegmetricsContext,
	args: Omit<Parameters<typeof segmetricsRequest<T>>[0], 'key' | 'base'>,
): Promise<T> {
	return segmetricsRequest<T>({
		...args,
		key: ctx.key,
		base: 'https://import.segmetrics.io',
	});
}

const saveContact: Endpoint<typeof ContactInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = ContactInput.parse(raw);
	await call<unknown>(ctx, {
		method: 'POST',
		path: `${segmetricsPrefix(ctx.options)}/contact`,
		body: {
			...(parsed.email ? { email: parsed.email } : {}),
			...(parsed.contact_id ? { contact_id: parsed.contact_id } : {}),
			...(parsed.first_name ? { first_name: parsed.first_name } : {}),
			...(parsed.last_name ? { last_name: parsed.last_name } : {}),
		},
	});
	return OkOutput.parse({ ok: true });
};

const deleteContact: Endpoint<typeof ContactKeyInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = ContactKeyInput.parse(raw);
	await call<unknown>(ctx, {
		method: 'DELETE',
		path: `${segmetricsPrefix(ctx.options)}/contact/${contactKey(parsed.contact)}`,
	});
	return OkOutput.parse({ ok: true });
};

const createProduct: Endpoint<
	typeof ProductInput,
	typeof ProductOutput
> = async (ctx, raw) => {
	const parsed = ProductInput.parse(raw);
	if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,64}$/.test(parsed.id)) {
		throw new Error('segmetrics: invalid product id');
	}
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: `${segmetricsPrefix(ctx.options)}/product`,
		body: { id: parsed.id, name: parsed.name },
	});
	return ProductOutput.parse(projectProduct(body));
};

export const segmetricsEndpointsNested = {
	contacts: { save: saveContact, delete: deleteContact },
	products: { create: createProduct },
} as const;
