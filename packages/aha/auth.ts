import { AuthMissingError } from 'corsair/core';

export const ahaAccountFields = ['domain'] as const;
export type AhaAuthOptions = { domain?: string };

const requestOrigin = Symbol('Aha! request origin');
export type AhaRequestTarget = { [requestOrigin]?: string };

function origin(domain: string): string {
	const label = domain.trim().toLowerCase();
	if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) {
		throw new Error('Enter the company label from your Aha! hostname');
	}
	return `https://${label}.aha.io`;
}

export function bindAhaOrigin(
	ctx: object,
	domain: string | null | undefined,
	requestedDomain?: string,
) {
	if (!domain) throw new AuthMissingError('aha', 'api_key');
	const base = origin(domain);
	if (requestedDomain && base !== origin(requestedDomain)) {
		throw new Error('The stored Aha! API key belongs to a different domain');
	}
	Object.assign(ctx, { [requestOrigin]: base });
}

export function resolveAhaTarget(
	ctx: AhaRequestTarget & {
		key: string;
		options: AhaAuthOptions;
	},
	_host?: string,
) {
	const base =
		ctx[requestOrigin] ?? (ctx.options.domain && origin(ctx.options.domain));
	if (!base) throw new AuthMissingError('aha', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(ctx.key))
		throw new Error('Aha! API key contains invalid header characters');
	return {
		base,
		headers: {
			Authorization: `Bearer ${ctx.key}`,
			'User-Agent': 'Corsair SDK (https://corsair.dev)',
		},
		query: {},
		secrets: [ctx.key],
	};
}
