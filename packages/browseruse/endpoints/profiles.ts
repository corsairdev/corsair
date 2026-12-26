import { logEventFromContext } from 'corsair/core';
import { requestBrowserUse } from '../client';
import type { BrowserUseSaveContext } from './save';
import { browserUseLogContext } from './save';
import type { BrowserUseEndpointInputs } from './types';
import {
	ProfilesCreateInputSchema,
	ProfilesCreateOutputSchema,
	ProfilesDeleteInputSchema,
	ProfilesDeleteOutputSchema,
	ProfilesGetInputSchema,
	ProfilesGetOutputSchema,
	ProfilesListInputSchema,
	ProfilesListOutputSchema,
	ProfilesUpdateInputSchema,
	ProfilesUpdateOutputSchema,
} from './types';

const profilePath = (id: string) => `/profiles/${encodeURIComponent(id)}`;

/** A profile keeps cookies and localStorage, so a login made in one browser carries into later browsers and runs. */
export async function profilesCreate(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['profilesCreate'],
) {
	const body = ProfilesCreateInputSchema.parse(input);
	const raw = await requestBrowserUse('/profiles', ctx.key, {
		method: 'POST',
		body,
	});
	const profile = ProfilesCreateOutputSchema.parse(raw);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.profiles.create',
		{},
		'completed',
	);
	return profile;
}

export async function profilesGet(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['profilesGet'],
) {
	const { id } = ProfilesGetInputSchema.parse(input);
	const raw = await requestBrowserUse(profilePath(id), ctx.key);
	const profile = ProfilesGetOutputSchema.parse(raw);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.profiles.get',
		{},
		'completed',
	);
	return profile;
}

export async function profilesList(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['profilesList'],
) {
	const query = ProfilesListInputSchema.parse(input);
	const raw = await requestBrowserUse('/profiles', ctx.key, { query });
	const page = ProfilesListOutputSchema.parse(raw);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.profiles.list',
		{},
		'completed',
	);
	return page;
}

export async function profilesUpdate(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['profilesUpdate'],
) {
	const { id, ...body } = ProfilesUpdateInputSchema.parse(input);
	const raw = await requestBrowserUse(profilePath(id), ctx.key, {
		method: 'PATCH',
		body,
	});
	const profile = ProfilesUpdateOutputSchema.parse(raw);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.profiles.update',
		{},
		'completed',
	);
	return profile;
}

/** Answers 204 with no body. A profile a browser is using answers 409. */
export async function profilesDelete(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['profilesDelete'],
) {
	const { id } = ProfilesDeleteInputSchema.parse(input);
	await requestBrowserUse(profilePath(id), ctx.key, { method: 'DELETE' });
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.profiles.delete',
		{},
		'completed',
	);
	return ProfilesDeleteOutputSchema.parse({ id, deleted: true });
}
