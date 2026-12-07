import type { IpinfoEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	IpinfoEndpointInputSchemas,
	IpinfoEndpointOutputSchemas,
} from './types';

function normalizeAsn(value: number | string): string {
	if (typeof value === 'number') {
		return `AS${value}`;
	}
	const upper = value.toUpperCase();
	return upper.startsWith('AS') ? upper : `AS${upper}`;
}

export const get: IpinfoEndpoints['asnGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'asn.get',
			input: IpinfoEndpointInputSchemas.asnGet,
			output: IpinfoEndpointOutputSchemas.asnGet,
		},
		input,
		(parsed) => ({
			host: 'legacy',
			method: 'GET',
			path: `/${segment(normalizeAsn(parsed.asn))}`,
		}),
		{
			log: (_parsed, result) => ({
				asn: result.asn,
				country: result.country ?? undefined,
				prefixCount: result.prefixes?.length ?? 0,
			}),
		},
	);
