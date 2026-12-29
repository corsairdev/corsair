import { logEventFromContext } from 'corsair/core';
import { makeNotionRequest } from '../client';
import type { NotionEndpoints } from '../index';
import type { NotionEndpointOutputs } from './types';

import { workspaceInputs, workspaceOutputs } from './workspace-schemas';

const version = '2026-12-01';

export const databasesListDataSources: NotionEndpoints['databasesListDataSources'] =
	async (ctx, rawInput) => {
		const input = workspaceInputs.databasesListDataSources.parse(rawInput);
		const result = await makeNotionRequest<{
			data_sources: NotionEndpointOutputs['databasesListDataSources'];
		}>(`v1/databases/${encodeURIComponent(input.database_id)}`, ctx.key, {
			version,
			method: 'GET',
		});
		const output = workspaceOutputs.databasesListDataSources.parse(
			result.data_sources,
		);
		await logEventFromContext(
			ctx,
			'notion.databases.listDataSources',
			{ database_id: input.database_id },
			'completed',
		);
		return output;
	};

export const dataSourcesSearch: NotionEndpoints['dataSourcesSearch'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.dataSourcesSearch.parse(rawInput);
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesSearch']
	>(`v1/search`, ctx.key, {
		version,
		method: 'POST',
		body: { ...input, filter: { property: 'object', value: 'data_source' } },
	});
	const output = workspaceOutputs.dataSourcesSearch.parse(result);
	await logEventFromContext(ctx, 'notion.dataSources.search', {}, 'completed');
	return output;
};

export const dataSourcesGet: NotionEndpoints['dataSourcesGet'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.dataSourcesGet.parse(rawInput);
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesGet']
	>(`v1/data_sources/${encodeURIComponent(input.data_source_id)}`, ctx.key, {
		version,
		method: 'GET',
	});
	const output = workspaceOutputs.dataSourcesGet.parse(result);
	await logEventFromContext(
		ctx,
		'notion.dataSources.get',
		{ data_source_id: input.data_source_id },
		'completed',
	);
	return output;
};

export const dataSourcesQuery: NotionEndpoints['dataSourcesQuery'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.dataSourcesQuery.parse(rawInput);
	const { data_source_id, filter_properties, ...params } = input;
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesQuery']
	>(`v1/data_sources/${encodeURIComponent(data_source_id)}/query`, ctx.key, {
		version,
		method: 'POST',
		query: { filter_properties },
		body: params,
	});
	const output = workspaceOutputs.dataSourcesQuery.parse(result);
	await logEventFromContext(
		ctx,
		'notion.dataSources.query',
		{ data_source_id: input.data_source_id },
		'completed',
	);
	return output;
};

export const dataSourcesCreate: NotionEndpoints['dataSourcesCreate'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.dataSourcesCreate.parse(rawInput);
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesCreate']
	>(`v1/data_sources`, ctx.key, { version, method: 'POST', body: input });
	const output = workspaceOutputs.dataSourcesCreate.parse(result);
	await logEventFromContext(ctx, 'notion.dataSources.create', {}, 'completed');
	return output;
};

export const dataSourcesUpdate: NotionEndpoints['dataSourcesUpdate'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.dataSourcesUpdate.parse(rawInput);
	const { data_source_id, ...params } = input;
	const result = await makeNotionRequest<
		NotionEndpointOutputs['dataSourcesUpdate']
	>(`v1/data_sources/${encodeURIComponent(data_source_id)}`, ctx.key, {
		version,
		method: 'PATCH',
		body: params,
	});
	const output = workspaceOutputs.dataSourcesUpdate.parse(result);
	await logEventFromContext(
		ctx,
		'notion.dataSources.update',
		{ data_source_id: input.data_source_id },
		'completed',
	);
	return output;
};

export const dataSourcesListTemplates: NotionEndpoints['dataSourcesListTemplates'] =
	async (ctx, rawInput) => {
		const input = workspaceInputs.dataSourcesListTemplates.parse(rawInput);
		const { data_source_id, ...params } = input;
		const result = await makeNotionRequest<
			NotionEndpointOutputs['dataSourcesListTemplates']
		>(
			`v1/data_sources/${encodeURIComponent(data_source_id)}/templates`,
			ctx.key,
			{ version, method: 'GET', query: params },
		);
		const output = workspaceOutputs.dataSourcesListTemplates.parse(result);
		await logEventFromContext(
			ctx,
			'notion.dataSources.listTemplates',
			{ data_source_id: input.data_source_id },
			'completed',
		);
		return output;
	};

export const dataSourcesCreatePage: NotionEndpoints['dataSourcesCreatePage'] =
	async (ctx, rawInput) => {
		const input = workspaceInputs.dataSourcesCreatePage.parse(rawInput);
		const { data_source_id, ...params } = input;
		const result = await makeNotionRequest<
			NotionEndpointOutputs['dataSourcesCreatePage']
		>(`v1/pages`, ctx.key, {
			version,
			method: 'POST',
			body: { ...params, parent: { type: 'data_source_id', data_source_id } },
		});
		const output = workspaceOutputs.dataSourcesCreatePage.parse(result);
		if (ctx.db.pages) {
			try {
				await ctx.db.pages.upsertByEntityId(output.id, {
					...output,
					parent_type: 'data_source_id',
					parent_id: data_source_id,
					properties_json: JSON.stringify(output.properties),
				});
			} catch {
				console.warn('Failed to save the created Notion page locally.');
			}
		}

		await logEventFromContext(
			ctx,
			'notion.dataSources.createPage',
			{},
			'completed',
		);
		return output;
	};

export const commentsGet: NotionEndpoints['commentsGet'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.commentsGet.parse(rawInput);
	const result = await makeNotionRequest<NotionEndpointOutputs['commentsGet']>(
		`v1/comments/${encodeURIComponent(input.comment_id)}`,
		ctx.key,
		{ version, method: 'GET' },
	);
	const output = workspaceOutputs.commentsGet.parse(result);
	await logEventFromContext(
		ctx,
		'notion.comments.get',
		{ comment_id: input.comment_id },
		'completed',
	);
	return output;
};

export const commentsList: NotionEndpoints['commentsList'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.commentsList.parse(rawInput);
	const result = await makeNotionRequest<NotionEndpointOutputs['commentsList']>(
		`v1/comments`,
		ctx.key,
		{ version, method: 'GET', query: input },
	);
	const output = workspaceOutputs.commentsList.parse(result);
	await logEventFromContext(ctx, 'notion.comments.list', {}, 'completed');
	return output;
};

export const commentsCreate: NotionEndpoints['commentsCreate'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.commentsCreate.parse(rawInput);
	const result = await makeNotionRequest<
		NotionEndpointOutputs['commentsCreate']
	>(`v1/comments`, ctx.key, { version, method: 'POST', body: input });
	const output = workspaceOutputs.commentsCreate.parse(result);
	await logEventFromContext(ctx, 'notion.comments.create', {}, 'completed');
	return output;
};

export const commentsUpdate: NotionEndpoints['commentsUpdate'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.commentsUpdate.parse(rawInput);
	const { comment_id, ...params } = input;
	const result = await makeNotionRequest<
		NotionEndpointOutputs['commentsUpdate']
	>(`v1/comments/${encodeURIComponent(comment_id)}`, ctx.key, {
		version,
		method: 'PATCH',
		body: params,
	});
	const output = workspaceOutputs.commentsUpdate.parse(result);
	await logEventFromContext(
		ctx,
		'notion.comments.update',
		{ comment_id: input.comment_id },
		'completed',
	);
	return output;
};

export const commentsDelete: NotionEndpoints['commentsDelete'] = async (
	ctx,
	rawInput,
) => {
	const input = workspaceInputs.commentsDelete.parse(rawInput);
	const result = await makeNotionRequest<
		NotionEndpointOutputs['commentsDelete']
	>(`v1/comments/${encodeURIComponent(input.comment_id)}`, ctx.key, {
		version,
		method: 'DELETE',
	});
	const output = workspaceOutputs.commentsDelete.parse(result);
	await logEventFromContext(
		ctx,
		'notion.comments.delete',
		{ comment_id: input.comment_id },
		'completed',
	);
	return output;
};
