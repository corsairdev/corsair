import { logEventFromContext } from 'corsair/core';
import { makeResendRequest } from '../client';
import type { ResendBoundEndpoints, ResendEndpoints } from '../index';
import type { ResendEndpointOutputs } from './types';

export const create: ResendEndpoints['domainsCreate'] = async (ctx, input) => {
	const body: Record<string, unknown> = {
		name: input.name,
	};
	if (input.region) body.region = input.region;

	const response = await makeResendRequest<
		ResendEndpointOutputs['domainsCreate']
	>('domains', ctx.key, {
		method: 'POST',
		body,
	});

	if (response.id) {
		const endpoints = ctx.endpoints as ResendBoundEndpoints;
		await endpoints.domains.get({ id: response.id });
	}

	await logEventFromContext(
		ctx,
		'resend.domains.create',
		{ ...input },
		'completed',
	);
	return response;
};

export const get: ResendEndpoints['domainsGet'] = async (ctx, input) => {
	const response = await makeResendRequest<ResendEndpointOutputs['domainsGet']>(
		`domains/${input.id}`,
		ctx.key,
		{
			method: 'GET',
		},
	);

	if (response.id && ctx.db?.domains) {
		try {
			await ctx.db?.domains.upsertByEntityId(response.id, {
				id: response.id,
				name: response.name,
				status: response.status as
					| 'not_started'
					| 'validation'
					| 'scheduled'
					| 'ready'
					| 'error'
					| 'verified'
					| 'pending'
					| 'failed',
				created_at: response.created_at
					? new Date(response.created_at)
					: undefined,
				region: response.region,
			});
		} catch (error) {
			console.warn('Failed to save domain to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'resend.domains.get',
		{ ...input },
		'completed',
	);
	return response;
};

export const list: ResendEndpoints['domainsList'] = async (ctx, input) => {
	const query: Record<string, string | number | undefined> = {};
	if (input?.limit) query.limit = input.limit;
	if (input?.cursor) query.after = input.cursor;

	const response = await makeResendRequest<
		ResendEndpointOutputs['domainsList']
	>('domains', ctx.key, {
		method: 'GET',
		query,
	});

	if (response.data && ctx.db?.domains) {
		try {
			for (const domain of response.data) {
				await ctx.db?.domains.upsertByEntityId(domain.id, {
					id: domain.id,
					name: domain.name,
					status: domain.status as
						| 'not_started'
						| 'validation'
						| 'scheduled'
						| 'ready'
						| 'error'
						| 'verified'
						| 'pending'
						| 'failed',
					created_at: domain.created_at
						? new Date(domain.created_at)
						: undefined,
					region: domain.region,
				});
			}
		} catch (error) {
			console.warn('Failed to save domains to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'resend.domains.list',
		{ ...input },
		'completed',
	);
	return response;
};

export const deleteDomain: ResendEndpoints['domainsDelete'] = async (
	ctx,
	input,
) => {
	const response = await makeResendRequest<
		ResendEndpointOutputs['domainsDelete']
	>(`domains/${input.id}`, ctx.key, {
		method: 'DELETE',
	});

	if (response.deleted && ctx.db?.domains) {
		try {
			await ctx.db?.domains.deleteByEntityId(input.id);
		} catch (error) {
			console.warn('Failed to delete domain from database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'resend.domains.delete',
		{ ...input },
		'completed',
	);
	return response;
};

export const verify: ResendEndpoints['domainsVerify'] = async (ctx, input) => {
	const response = await makeResendRequest<
		ResendEndpointOutputs['domainsVerify']
	>(`domains/${input.id}/verify`, ctx.key, {
		method: 'POST',
		...(input.scope ? { body: { scope: input.scope } } : {}),
	});

	if (response.id) {
		const endpoints = ctx.endpoints as ResendBoundEndpoints;
		await endpoints.domains.get({ id: response.id });
	}

	await logEventFromContext(
		ctx,
		'resend.domains.verify',
		{ ...input },
		'completed',
	);
	return response;
};
