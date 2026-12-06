import { logEventFromContext } from 'corsair/core';
import { makeNotionRequest } from '../client';
import type { NotionEndpoints } from '../index';
import type { NotionEndpointOutputs } from './types';

const version = '2026-12-01';

export const databasesListDataSources: NotionEndpoints['databasesListDataSources'] =
	async (ctx, input) => {
		const result = await makeNotionRequest<{
			data_sources: NotionEndpointOutputs['databasesListDataSources'];
		}>(`v1/databases/${encodeURIComponent(input.database_id)}`, ctx.key, {
			version,
			method: 'GET',
		});
		await logEventFromContext(
			ctx,
			'notion.databases.listDataSources',
			{ database_id: input.database_id },
			'completed',
		);
		return result.data_sources;
	};

export const dataSourcesSearch: NotionEndpoints['dataSourcesSearch'] = async (
	ctx,
	input,
) => {
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesSearch']
	>(`v1/search`, ctx.key, {
		version,
		method: 'POST',
		body: { ...input, filter: { property: 'object', value: 'data_source' } },
	});
	await logEventFromContext(ctx, 'notion.dataSources.search', {}, 'completed');
	return result;
};

export const dataSourcesGet: NotionEndpoints['dataSourcesGet'] = async (
	ctx,
	input,
) => {
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesGet']
	>(`v1/data_sources/${encodeURIComponent(input.data_source_id)}`, ctx.key, {
		version,
		method: 'GET',
	});
	await logEventFromContext(
		ctx,
		'notion.dataSources.get',
		{ data_source_id: input.data_source_id },
		'completed',
	);
	return result;
};

export const dataSourcesQuery: NotionEndpoints['dataSourcesQuery'] = async (
	ctx,
	input,
) => {
	const { data_source_id, filter_properties, ...params } = input;
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesQuery']
	>(`v1/data_sources/${encodeURIComponent(data_source_id)}/query`, ctx.key, {
		version,
		method: 'POST',
		query: { filter_properties },
		body: params,
	});
	await logEventFromContext(
		ctx,
		'notion.dataSources.query',
		{ data_source_id: input.data_source_id },
		'completed',
	);
	return result;
};

export const dataSourcesCreate: NotionEndpoints['dataSourcesCreate'] = async (
	ctx,
	input,
) => {
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesCreate']
	>(`v1/data_sources`, ctx.key, { version, method: 'POST', body: input });
	await logEventFromContext(ctx, 'notion.dataSources.create', {}, 'completed');
	return result;
};

export const dataSourcesUpdate: NotionEndpoints['dataSourcesUpdate'] = async (
	ctx,
	input,
) => {
	const { data_source_id, ...params } = input;
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesUpdate']
	>(`v1/data_sources/${encodeURIComponent(data_source_id)}`, ctx.key, {
		version,
		method: 'PATCH',
		body: params,
	});
	await logEventFromContext(
		ctx,
		'notion.dataSources.update',
		{ data_source_id: input.data_source_id },
		'completed',
	);
	return result;
};

export const dataSourcesListTemplates: NotionEndpoints['dataSourcesListTemplates'] =
	async (ctx, input) => {
		const { data_source_id, ...params } = input;
		const result = await makeNotionRequest<
			NotionEndpointOutputs['dataSourcesListTemplates']
		>(
			`v1/data_sources/${encodeURIComponent(data_source_id)}/templates`,
			ctx.key,
			{ version, method: 'GET', query: params },
		);
		await logEventFromContext(
			ctx,
			'notion.dataSources.listTemplates',
			{ data_source_id: input.data_source_id },
			'completed',
		);
		return result;
	};

export const dataSourcesCreatePage: NotionEndpoints['dataSourcesCreatePage'] =
	async (ctx, input) => {
		const { data_source_id, ...params } = input;
		const result = await makeNotionRequest<
			NotionEndpointOutputs['dataSourcesCreatePage']
		>(`v1/pages`, ctx.key, {
			version,
			method: 'POST',
			body: { ...params, parent: { type: 'data_source_id', data_source_id } },
		});
		await logEventFromContext(
			ctx,
			'notion.dataSources.createPage',
			{},
			'completed',
		);
		return result;
	};

export const commentsGet: NotionEndpoints['commentsGet'] = async (
	ctx,
	input,
) => {
	const result = await makeNotionRequest<NotionEndpointOutputs['commentsGet']>(
		`v1/comments/${encodeURIComponent(input.comment_id)}`,
		ctx.key,
		{ version, method: 'GET' },
	);
	await logEventFromContext(
		ctx,
		'notion.comments.get',
		{ comment_id: input.comment_id },
		'completed',
	);
	return result;
};

export const commentsList: NotionEndpoints['commentsList'] = async (
	ctx,
	input,
) => {
	const result = await makeNotionRequest<NotionEndpointOutputs['commentsList']>(
		`v1/comments`,
		ctx.key,
		{ version, method: 'GET', query: input },
	);
	await logEventFromContext(ctx, 'notion.comments.list', {}, 'completed');
	return result;
};

export const commentsCreate: NotionEndpoints['commentsCreate'] = async (
	ctx,
	input,
) => {
	const result = await makeNotionRequest<
		NotionEndpointOutputs['commentsCreate']
	>(`v1/comments`, ctx.key, { version, method: 'POST', body: input });
	await logEventFromContext(ctx, 'notion.comments.create', {}, 'completed');
	return result;
};

export const commentsUpdate: NotionEndpoints['commentsUpdate'] = async (
	ctx,
	input,
) => {
	const { comment_id, ...params } = input;
	const result = await makeNotionRequest<
		NotionEndpointOutputs['commentsUpdate']
	>(`v1/comments/${encodeURIComponent(comment_id)}`, ctx.key, {
		version,
		method: 'PATCH',
		body: params,
	});
	await logEventFromContext(
		ctx,
		'notion.comments.update',
		{ comment_id: input.comment_id },
		'completed',
	);
	return result;
};

export const commentsDelete: NotionEndpoints['commentsDelete'] = async (
	ctx,
	input,
) => {
	const result = await makeNotionRequest<
		NotionEndpointOutputs['commentsDelete']
	>(`v1/comments/${encodeURIComponent(input.comment_id)}`, ctx.key, {
		version,
		method: 'DELETE',
	});
	await logEventFromContext(
		ctx,
		'notion.comments.delete',
		{ comment_id: input.comment_id },
		'completed',
	);
	return result;
};
