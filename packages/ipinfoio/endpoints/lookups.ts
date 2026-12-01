import { logEventFromContext } from 'corsair/core';
import type { IpinfoIoEndpoints } from '..';
import { makeIpinfoIoRequest } from '../client';
import {
	IpinfoIoEndpointInputSchemas,
	IpinfoIoEndpointOutputSchemas,
} from './types';

const lookupPath = (ip: string | undefined, tier: 'lite' | 'lookup') =>
	`/${tier}/${encodeURIComponent(ip ?? 'me')}`;

export const liteLookup: IpinfoIoEndpoints['liteLookup'] = async (
	ctx,
	input,
) => {
	const parsedInput = IpinfoIoEndpointInputSchemas.liteLookup.parse(input);
	const response = await makeIpinfoIoRequest(
		lookupPath(parsedInput.ip, 'lite'),
		ctx.key,
	);
	const parsed = IpinfoIoEndpointOutputSchemas.liteLookup.parse(response);
	await logEventFromContext(
		ctx,
		'ipinfoio.lite.lookup',
		{ tier: 'lite' },
		'completed',
	);
	return parsed;
};

export const liteField: IpinfoIoEndpoints['liteField'] = async (ctx, input) => {
	const parsedInput = IpinfoIoEndpointInputSchemas.liteField.parse(input);
	const path = `${lookupPath(parsedInput.ip, 'lite')}/${parsedInput.field}`;
	const response = await makeIpinfoIoRequest<string>(path, ctx.key);
	const parsed = IpinfoIoEndpointOutputSchemas.liteField.parse(response);
	await logEventFromContext(
		ctx,
		'ipinfoio.lite.field',
		{ tier: 'lite', field: parsedInput.field },
		'completed',
	);
	return parsed;
};

export const liteBatch: IpinfoIoEndpoints['liteBatch'] = async (ctx, input) => {
	const parsedInput = IpinfoIoEndpointInputSchemas.liteBatch.parse(input);
	const response = await makeIpinfoIoRequest('/batch/lite', ctx.key, {
		method: 'POST',
		body: parsedInput.ips,
	});
	const result = IpinfoIoEndpointOutputSchemas.liteBatch.safeParse(response);
	if (!result.success) {
		throw new Error('Invalid IPinfo Lite batch response');
	}
	const parsed = result.data;
	await logEventFromContext(
		ctx,
		'ipinfoio.lite.batch',
		{ tier: 'lite', count: parsedInput.ips.length },
		'completed',
	);
	return parsed;
};

export const coreLookup: IpinfoIoEndpoints['coreLookup'] = async (
	ctx,
	input,
) => {
	const parsedInput = IpinfoIoEndpointInputSchemas.coreLookup.parse(input);
	const response = await makeIpinfoIoRequest(
		lookupPath(parsedInput.ip, 'lookup'),
		ctx.key,
	);
	const parsed = IpinfoIoEndpointOutputSchemas.coreLookup.parse(response);
	await logEventFromContext(
		ctx,
		'ipinfoio.core.lookup',
		{ tier: 'core' },
		'completed',
	);
	return parsed;
};

export const plusLookup: IpinfoIoEndpoints['plusLookup'] = async (
	ctx,
	input,
) => {
	const parsedInput = IpinfoIoEndpointInputSchemas.plusLookup.parse(input);
	const response = await makeIpinfoIoRequest(
		lookupPath(parsedInput.ip, 'lookup'),
		ctx.key,
	);
	const parsed = IpinfoIoEndpointOutputSchemas.plusLookup.parse(response);
	await logEventFromContext(
		ctx,
		'ipinfoio.plus.lookup',
		{ tier: 'plus' },
		'completed',
	);
	return parsed;
};

export const maxLookup: IpinfoIoEndpoints['maxLookup'] = async (ctx, input) => {
	const parsedInput = IpinfoIoEndpointInputSchemas.maxLookup.parse(input);
	const response = await makeIpinfoIoRequest(
		lookupPath(parsedInput.ip, 'lookup'),
		ctx.key,
	);
	const parsed = IpinfoIoEndpointOutputSchemas.maxLookup.parse(response);
	await logEventFromContext(
		ctx,
		'ipinfoio.max.lookup',
		{ tier: 'max' },
		'completed',
	);
	return parsed;
};
