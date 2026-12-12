import { z } from 'zod';
import { OPNFORM_API_BASE, tryGetStoredKey } from './client';
import type { OpnFormContext, OpnFormKeyBuilderContext } from './index';

const signingMap = z.record(
	z.string().regex(/^[1-9]\d*$/),
	z.strictObject({
		secret: z.string().min(12),
		headers: z.record(z.string(), z.string().max(255)).optional(),
	}),
);

export type OpnFormWebhookSigning = z.input<typeof signingMap>;

type Settings = Pick<OpnFormKeyBuilderContext, 'keys' | 'options'> & {
	tenantId?: string;
};

export async function webhookSettings(
	ctx: Settings,
): Promise<OpnFormWebhookSigning> {
	const stored = await tryGetStoredKey(() => ctx.keys?.get_webhook_signing());
	if (!stored) {
		const fallback =
			(ctx.tenantId ?? 'default') === 'default'
				? ctx.options.webhookSigning
				: undefined;
		return signingMap.parse(fallback ?? {});
	}
	try {
		return signingMap.parse(JSON.parse(stored));
	} catch {
		throw new Error('The stored OpnForm webhook signing settings are invalid.');
	}
}

export async function apiOrigin(ctx: OpnFormContext): Promise<string> {
	const stored = await tryGetStoredKey(() => ctx.keys?.get_api_origin());
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.apiOrigin
			: undefined;
	const origin = stored || configured;
	if (!origin) return OPNFORM_API_BASE;
	try {
		const url = new URL(origin);
		if (
			url.protocol === 'https:' &&
			!url.username &&
			!url.password &&
			!url.search &&
			!url.hash &&
			url.pathname === '/'
		) {
			return url.origin;
		}
	} catch {
		// Do not put any connection setting in a parsing error.
	}
	throw new Error('The OpnForm API origin must be an HTTPS origin.');
}
