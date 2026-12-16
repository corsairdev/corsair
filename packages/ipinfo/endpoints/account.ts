import { asRecord } from 'corsair/core';
import type { IpinfoEndpoints } from '..';
import { call } from './call';
import {
	IpinfoEndpointInputSchemas,
	IpinfoEndpointOutputSchemas,
} from './types';

export const getQuota: IpinfoEndpoints['accountGetQuota'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'account.getQuota',
			input: IpinfoEndpointInputSchemas.accountGetQuota,
			output: IpinfoEndpointOutputSchemas.accountGetQuota,
		},
		input,
		() => ({
			host: 'legacy',
			method: 'GET',
			path: '/me',
		}),
		{
			// `/me` echoes the API token in the JSON body; strip it before returning
			// so credentials never surface in tool outputs or logs.
			shape: (raw) => {
				const record = asRecord(raw);
				if (!record) return raw;
				const { token: _token, ...rest } = record;
				return rest;
			},
			log: (_parsed, result) => ({
				month: result.requests.month ?? undefined,
				limit: result.requests.limit ?? undefined,
				remaining: result.requests.remaining ?? undefined,
			}),
		},
	);
