import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedLinkedInRequest } from '../client';
import type { LinkedInEndpoints } from '../index';
import { encodeUrnPath } from '../restli';
import type { LinkedInEndpointOutputs } from './types';

// A comment URN is urn:li:comment:({thread URN},{comment id}). The thread
// URN is the post the comment lives on.
const COMMENT_URN = /^urn:li:comment:\((urn:li:[^,]+),[^)]+\)$/;

export const createComment: LinkedInEndpoints['CreateComment'] = async (
	ctx,
	input,
) => {
	const body: Record<string, unknown> = {
		actor: input.actor,
		object: input.commented_on_urn,
		message: { text: input.message },
	};

	// A reply targets the parent comment in the URL, while object still names
	// the post that holds the thread and parentComment names the parent.
	const parent = COMMENT_URN.exec(input.commented_on_urn);
	if (parent?.[1]) {
		body.object = parent[1];
		body.parentComment = input.commented_on_urn;
	}

	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['CreateComment']
	>(
		`/rest/socialActions/${encodeUrnPath(input.commented_on_urn)}/comments`,
		ctx,
		{ method: 'POST', body },
	);

	await logEventFromContext(
		ctx,
		'linkedin.comments.create',
		{ ...input },
		'completed',
	);
	return result;
};

export const listComments: LinkedInEndpoints['ListComments'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['ListComments']
	>(`/rest/socialActions/${encodeUrnPath(input.entity_urn)}/comments`, ctx, {
		method: 'GET',
		query: { start: input.start, count: input.count },
	});

	await logEventFromContext(
		ctx,
		'linkedin.comments.list',
		{ ...input },
		'completed',
	);
	return result;
};
