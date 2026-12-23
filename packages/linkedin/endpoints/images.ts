import { logEventFromContext } from 'corsair/core';
import { LinkedInAPIError, makeAuthenticatedLinkedInRequest } from '../client';
import type { LinkedInEndpoints } from '../index';
import type { RestliQuery } from '../restli';
import { encodeUrnPath, restliList } from '../restli';
import type { LinkedInEndpointOutputs } from './types';

/** LinkedIn's BATCH_GET response: results, statuses and errors keyed by URN. */
export type BatchGetResponse<T> = {
	results?: Record<string, T>;
	statuses?: Record<string, number>;
	errors?: Record<string, Record<string, unknown>>;
};

/**
 * Lists the entities a BATCH_GET found, in the order they were asked for,
 * next to LinkedIn's own results/statuses/errors maps.
 */
export function withBatchElements<T>(
	urns: ReadonlyArray<string>,
	response: BatchGetResponse<T>,
): BatchGetResponse<T> & { elements: T[] } {
	const results = response.results ?? {};
	const elements = urns
		.map((urn) => results[urn])
		.filter((entity): entity is T => entity !== undefined);
	return { ...response, elements };
}

/** Query for the media-library finder by ad account (images and videos). */
export function associatedAccountQuery(input: {
	associated_account?: string;
	start?: number;
	count?: number;
}): RestliQuery {
	return {
		q: 'associatedAccount',
		associatedAccount: input.associated_account,
		start: input.start,
		count: input.count,
	};
}

export const getImage: LinkedInEndpoints['GetImage'] = async (ctx, input) => {
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetImage']
	>(`/rest/images/${encodeUrnPath(input.image_urn)}`, ctx, {
		method: 'GET',
	});

	await logEventFromContext(
		ctx,
		'linkedin.images.get',
		{ ...input },
		'completed',
	);
	return result;
};

export const getImages: LinkedInEndpoints['GetImages'] = async (ctx, input) => {
	let result: LinkedInEndpointOutputs['GetImages'];

	if (input.urns && input.urns.length > 0) {
		const urns = input.urns;
		// BATCH_GET: /rest/images?ids=List(urn%3Ali%3Aimage%3A...,...)
		const batch = await makeAuthenticatedLinkedInRequest<
			BatchGetResponse<LinkedInEndpointOutputs['GetImage']>
		>('/rest/images', ctx, {
			method: 'GET',
			query: { ids: restliList(urns) },
		});
		result = withBatchElements(urns, batch);
	} else {
		// LinkedIn has no finder by member or organization owner; the schema
		// refine catches this first, the check covers direct handler calls.
		if (!input.associated_account) {
			throw new LinkedInAPIError(
				'getImages requires a non-empty urns list or associated_account (LinkedIn has no finder by owner)',
			);
		}
		result = await makeAuthenticatedLinkedInRequest<
			LinkedInEndpointOutputs['GetImages']
		>('/rest/images', ctx, {
			method: 'GET',
			query: associatedAccountQuery(input),
		});
	}

	await logEventFromContext(
		ctx,
		'linkedin.images.list',
		{ ...input },
		'completed',
	);
	return result;
};

async function initializeUpload(
	ctx: Parameters<LinkedInEndpoints['InitializeImageUpload']>[0],
	owner: string,
): Promise<LinkedInEndpointOutputs['InitializeImageUpload']> {
	return makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['InitializeImageUpload']
	>('/rest/images?action=initializeUpload', ctx, {
		method: 'POST',
		body: { initializeUploadRequest: { owner } },
	});
}

export const initializeImageUpload: LinkedInEndpoints['InitializeImageUpload'] =
	async (ctx, input) => {
		const result = await initializeUpload(ctx, input.owner);

		await logEventFromContext(
			ctx,
			'linkedin.images.initializeUpload',
			{ ...input },
			'completed',
		);
		return result;
	};

export const registerImageUpload: LinkedInEndpoints['RegisterImageUpload'] =
	async (ctx, input) => {
		// Formerly the Assets API registerUpload call. LinkedIn's Images API
		// replaces it for images, and the Posts API only takes the
		// urn:li:image URNs it returns, so this is now the same call as
		// images.initializeUpload.
		const result = await initializeUpload(ctx, input.owner);

		await logEventFromContext(
			ctx,
			'linkedin.images.registerUpload',
			{ ...input },
			'completed',
		);
		return result;
	};
