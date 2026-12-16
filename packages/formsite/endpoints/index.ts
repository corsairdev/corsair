import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { FormsiteContext } from '..';
import {
	formsiteDir,
	formsiteHost,
	formsiteRequest,
	projectForm,
	projectForms,
	projectHooks,
	projectItems,
	projectResults,
} from '../client';
import {
	EmptyInput,
	FormDirInput,
	FormOutput,
	FormsOutput,
	HooksOutput,
	ItemsOutput,
	ResultsInput,
	ResultsOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	FormsiteContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: FormsiteContext,
	args: Omit<Parameters<typeof formsiteRequest<T>>[0], 'key' | 'base'>,
): Promise<T> {
	return formsiteRequest<T>({
		...args,
		key: ctx.key,
		base: formsiteHost(ctx.options?.server),
	});
}

function userDir(ctx: FormsiteContext): string {
	return formsiteDir(ctx.options?.userDir ?? '', 'user_dir');
}

const listForms: Endpoint<typeof EmptyInput, typeof FormsOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: `/api/v2/${userDir(ctx)}/forms`,
	});
	return FormsOutput.parse(projectForms(body));
};

const getForm: Endpoint<typeof FormDirInput, typeof FormOutput> = async (
	ctx,
	raw,
) => {
	const parsed = FormDirInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: `/api/v2/${userDir(ctx)}/forms/${formsiteDir(parsed.form_dir, 'form_dir')}`,
	});
	return FormOutput.parse(projectForm(body));
};

const listItems: Endpoint<typeof FormDirInput, typeof ItemsOutput> = async (
	ctx,
	raw,
) => {
	const parsed = FormDirInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: `/api/v2/${userDir(ctx)}/forms/${formsiteDir(parsed.form_dir, 'form_dir')}/items`,
	});
	return ItemsOutput.parse(projectItems(body));
};

const listResults: Endpoint<typeof ResultsInput, typeof ResultsOutput> = async (
	ctx,
	raw,
) => {
	const parsed = ResultsInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: `/api/v2/${userDir(ctx)}/forms/${formsiteDir(parsed.form_dir, 'form_dir')}/results`,
		query: {
			limit: parsed.limit === undefined ? undefined : String(parsed.limit),
			page: parsed.page === undefined ? undefined : String(parsed.page),
			after_date: parsed.after_date,
			before_date: parsed.before_date,
			after_id: parsed.after_id,
			before_id: parsed.before_id,
			sort_id: parsed.sort_id,
			sort_direction: parsed.sort_direction,
		},
	});
	return ResultsOutput.parse(projectResults(body));
};

const listWebhooks: Endpoint<typeof FormDirInput, typeof HooksOutput> = async (
	ctx,
	raw,
) => {
	const parsed = FormDirInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: `/api/v2/${userDir(ctx)}/forms/${formsiteDir(parsed.form_dir, 'form_dir')}/webhooks`,
	});
	return HooksOutput.parse(projectHooks(body));
};

export const formsiteEndpointsNested = {
	forms: { list: listForms, get: getForm },
	items: { list: listItems },
	results: { list: listResults },
	webhooks: { list: listWebhooks },
} as const;
