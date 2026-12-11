import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { SendlaneContext } from '..';
import { listId, projectNamed, projectOne, sendlaneRequest } from '../client';
import {
	CampaignsOutput,
	CreateListInput,
	CreateTagInput,
	EmptyInput,
	FieldsOutput,
	ListIdInput,
	ListsOutput,
	NamedOutput,
	OkOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	SendlaneContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: SendlaneContext,
	args: Omit<Parameters<typeof sendlaneRequest<T>>[0], 'key' | 'base'>,
): Promise<T> {
	return sendlaneRequest<T>({
		...args,
		key: ctx.key,
		base: 'https://api.sendlane.com/v2',
	});
}

const listLists: Endpoint<typeof EmptyInput, typeof ListsOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, { method: 'GET', path: '/lists' });
	return ListsOutput.parse({ lists: projectNamed(body) });
};

const createList: Endpoint<typeof CreateListInput, typeof NamedOutput> = async (
	ctx,
	raw,
) => {
	const parsed = CreateListInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: '/lists',
		body: {
			// Sendlane v2 names the list `name` in the request body.
			name: parsed.list_name,
			...(parsed.description ? { description: parsed.description } : {}),
		},
	});
	return NamedOutput.parse(projectOne(body));
};

const deleteList: Endpoint<typeof ListIdInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = ListIdInput.parse(raw);
	await call<unknown>(ctx, {
		method: 'DELETE',
		path: `/lists/${listId(parsed.list_id)}`,
	});
	return OkOutput.parse({ ok: true });
};

const createTag: Endpoint<typeof CreateTagInput, typeof NamedOutput> = async (
	ctx,
	raw,
) => {
	const parsed = CreateTagInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: '/tags',
		body: { name: parsed.name },
	});
	return NamedOutput.parse(projectOne(body));
};

const listCampaigns: Endpoint<
	typeof EmptyInput,
	typeof CampaignsOutput
> = async (ctx, raw) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, { method: 'GET', path: '/campaigns' });
	return CampaignsOutput.parse({ campaigns: projectNamed(body) });
};

const listFields: Endpoint<typeof EmptyInput, typeof FieldsOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/custom-fields',
	});
	return FieldsOutput.parse({ fields: projectNamed(body) });
};

export const sendlaneEndpointsNested = {
	lists: { list: listLists, create: createList, delete: deleteList },
	tags: { create: createTag },
	campaigns: { list: listCampaigns },
	fields: { list: listFields },
} as const;
