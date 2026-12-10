import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { MailercloudContext } from '..';
import {
	mailercloudRequest,
	mailerId,
	projectContacts,
	projectNamed,
	projectPlan,
} from '../client';
import {
	ContactsOutput,
	CreateListInput,
	CreatePropertyInput,
	EmptyInput,
	NamedOutput,
	OkOutput,
	PlanOutput,
	PropertyIdInput,
	SearchInput,
	UpdatePropertyInput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	MailercloudContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: MailercloudContext,
	args: Omit<Parameters<typeof mailercloudRequest<T>>[0], 'key' | 'base'>,
): Promise<T> {
	return mailercloudRequest<T>({
		...args,
		key: ctx.key,
		base: 'https://cloudapi.mailercloud.com/v1',
	});
}

const createList: Endpoint<typeof CreateListInput, typeof NamedOutput> = async (
	ctx,
	raw,
) => {
	const parsed = CreateListInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: '/list',
		body: { name: parsed.name, list_type: 1 },
	});
	return NamedOutput.parse(projectNamed(body));
};

const createProperty: Endpoint<
	typeof CreatePropertyInput,
	typeof NamedOutput
> = async (ctx, raw) => {
	const parsed = CreatePropertyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: '/contact/property',
		body: { name: parsed.name, type: parsed.type },
	});
	return NamedOutput.parse(projectNamed(body));
};

const updateProperty: Endpoint<
	typeof UpdatePropertyInput,
	typeof NamedOutput
> = async (ctx, raw) => {
	const parsed = UpdatePropertyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'PATCH',
		path: `/contact/property/${mailerId(parsed.property_id, 'property_id')}`,
		body: {
			name: parsed.name,
			...(parsed.description ? { description: parsed.description } : {}),
		},
	});
	return NamedOutput.parse(projectNamed(body));
};

const deleteProperty: Endpoint<
	typeof PropertyIdInput,
	typeof OkOutput
> = async (ctx, raw) => {
	const parsed = PropertyIdInput.parse(raw);
	await call<unknown>(ctx, {
		method: 'DELETE',
		path: `/contact/property/${mailerId(parsed.property_id, 'property_id')}`,
	});
	return OkOutput.parse({ ok: true });
};

const searchContacts: Endpoint<
	typeof SearchInput,
	typeof ContactsOutput
> = async (ctx, raw) => {
	const parsed = SearchInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: `/contact/search/${mailerId(parsed.list_id, 'list_id')}`,
		body: {
			...(parsed.limit === undefined ? {} : { limit: parsed.limit }),
			...(parsed.page === undefined ? {} : { page: parsed.page }),
			...(parsed.search ? { search: parsed.search } : {}),
		},
	});
	return ContactsOutput.parse(projectContacts(body));
};

const getPlan: Endpoint<typeof EmptyInput, typeof PlanOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/client/plan',
	});
	return PlanOutput.parse(projectPlan(body));
};

export const mailercloudEndpointsNested = {
	lists: { create: createList },
	properties: {
		create: createProperty,
		update: updateProperty,
		delete: deleteProperty,
	},
	contacts: { search: searchContacts },
	plan: { get: getPlan },
} as const;
