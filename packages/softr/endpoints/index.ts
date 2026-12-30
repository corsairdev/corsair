import type { SoftrContext } from '..';
import {
	projectDatabases,
	projectFields,
	projectRecords,
	projectTables,
	projectViews,
	softrDescription,
	softrFields,
	softrFieldType,
	softrId,
	softrLimit,
	softrName,
	softrOffset,
	softrQuery,
	softrRequest,
} from '../client';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

function keyOf(ctx: SoftrContext): string {
	return ctx.key;
}

const handlers = {
	databases: {
		list: async (ctx: SoftrContext) =>
			projectDatabases(
				await softrRequest({
					method: 'GET',
					path: '/databases',
					key: keyOf(ctx),
				}),
			),
		get: async (ctx: SoftrContext, input: { database_id: string }) => {
			const databaseId = softrId(input.database_id, 'database_id');
			return projectDatabases(
				await softrRequest({
					method: 'GET',
					path: `/databases/${databaseId}`,
					key: keyOf(ctx),
				}),
			);
		},
		create: async (
			ctx: SoftrContext,
			input: { workspace_id: string; name: string; description?: string },
		) =>
			projectDatabases(
				await softrRequest({
					method: 'POST',
					path: '/databases',
					key: keyOf(ctx),
					body: {
						workspaceId: softrId(input.workspace_id, 'workspace_id'),
						name: softrName(input.name),
						description: softrDescription(input.description),
					},
				}),
			),
		update: async (
			ctx: SoftrContext,
			input: { database_id: string; name?: string; description?: string },
		) => {
			const name = input.name === undefined ? undefined : softrName(input.name);
			const description = softrDescription(input.description);
			if (name === undefined && description === undefined) {
				throw new Error('name is invalid');
			}
			return projectDatabases(
				await softrRequest({
					method: 'PUT',
					path: `/databases/${softrId(input.database_id, 'database_id')}`,
					key: keyOf(ctx),
					body: { name, description },
				}),
			);
		},
		delete: async (ctx: SoftrContext, input: { database_id: string }) => {
			await softrRequest({
				method: 'DELETE',
				path: `/databases/${softrId(input.database_id, 'database_id')}`,
				key: keyOf(ctx),
			});
			return { ok: true as const };
		},
	},
	tables: {
		list: async (ctx: SoftrContext, input: { database_id: string }) =>
			projectTables(
				await softrRequest({
					method: 'GET',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables`,
					key: keyOf(ctx),
				}),
			),
		get: async (
			ctx: SoftrContext,
			input: { database_id: string; table_id: string },
		) =>
			projectTables(
				await softrRequest({
					method: 'GET',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}`,
					key: keyOf(ctx),
				}),
			),
		create: async (
			ctx: SoftrContext,
			input: {
				database_id: string;
				name: string;
				description?: string;
				primary_field_name?: string;
			},
		) =>
			projectTables(
				await softrRequest({
					method: 'POST',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables`,
					key: keyOf(ctx),
					body: {
						name: softrName(input.name),
						description: softrDescription(input.description),
						primaryFieldName:
							input.primary_field_name === undefined
								? undefined
								: softrName(input.primary_field_name),
					},
				}),
			),
		update: async (
			ctx: SoftrContext,
			input: {
				database_id: string;
				table_id: string;
				name?: string;
				description?: string;
			},
		) => {
			const name = input.name === undefined ? undefined : softrName(input.name);
			const description = softrDescription(input.description);
			if (name === undefined && description === undefined) {
				throw new Error('name is invalid');
			}
			return projectTables(
				await softrRequest({
					method: 'PUT',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}`,
					key: keyOf(ctx),
					body: { name, description },
				}),
			);
		},
		delete: async (
			ctx: SoftrContext,
			input: { database_id: string; table_id: string; force?: boolean },
		) => {
			await softrRequest({
				method: 'DELETE',
				path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}`,
				key: keyOf(ctx),
				query: input.force ? { force: true } : undefined,
			});
			return { ok: true as const };
		},
		views: async (
			ctx: SoftrContext,
			input: { database_id: string; table_id: string },
		) =>
			projectViews(
				await softrRequest({
					method: 'GET',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/views`,
					key: keyOf(ctx),
				}),
			),
	},
	fields: {
		get: async (
			ctx: SoftrContext,
			input: { database_id: string; table_id: string; field_id: string },
		) =>
			projectFields(
				await softrRequest({
					method: 'GET',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/fields/${softrId(input.field_id, 'field_id')}`,
					key: keyOf(ctx),
				}),
			),
		create: async (
			ctx: SoftrContext,
			input: {
				database_id: string;
				table_id: string;
				name: string;
				type: string;
			},
		) =>
			projectFields(
				await softrRequest({
					method: 'POST',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/fields`,
					key: keyOf(ctx),
					body: {
						name: softrName(input.name),
						type: softrFieldType(input.type),
					},
				}),
			),
		update: async (
			ctx: SoftrContext,
			input: {
				database_id: string;
				table_id: string;
				field_id: string;
				name?: string;
				type?: string;
			},
		) => {
			const name = input.name === undefined ? undefined : softrName(input.name);
			const type =
				input.type === undefined ? undefined : softrFieldType(input.type);
			if (name === undefined && type === undefined) {
				throw new Error('name is invalid');
			}
			return projectFields(
				await softrRequest({
					method: 'PUT',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/fields/${softrId(input.field_id, 'field_id')}`,
					key: keyOf(ctx),
					body: { name, type },
				}),
			);
		},
		delete: async (
			ctx: SoftrContext,
			input: { database_id: string; table_id: string; field_id: string },
		) => {
			await softrRequest({
				method: 'DELETE',
				path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/fields/${softrId(input.field_id, 'field_id')}`,
				key: keyOf(ctx),
			});
			return { ok: true as const };
		},
	},
	records: {
		list: async (
			ctx: SoftrContext,
			input: {
				database_id: string;
				table_id: string;
				limit?: number;
				offset?: number;
				view_id?: string;
			},
		) =>
			projectRecords(
				await softrRequest({
					method: 'GET',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/records`,
					key: keyOf(ctx),
					query: {
						limit: softrLimit(input.limit),
						offset: softrOffset(input.offset),
						viewId: input.view_id
							? softrId(input.view_id, 'view_id')
							: undefined,
					},
				}),
				keyOf(ctx),
			),
		get: async (
			ctx: SoftrContext,
			input: { database_id: string; table_id: string; record_id: string },
		) =>
			projectRecords(
				await softrRequest({
					method: 'GET',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/records/${softrId(input.record_id, 'record_id')}`,
					key: keyOf(ctx),
				}),
				keyOf(ctx),
			),
		create: async (
			ctx: SoftrContext,
			input: {
				database_id: string;
				table_id: string;
				fields: { key: string; value: string | number | boolean }[];
			},
		) =>
			projectRecords(
				await softrRequest({
					method: 'POST',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/records`,
					key: keyOf(ctx),
					body: { fields: softrFields(input.fields) },
				}),
				keyOf(ctx),
			),
		update: async (
			ctx: SoftrContext,
			input: {
				database_id: string;
				table_id: string;
				record_id: string;
				fields: { key: string; value: string | number | boolean }[];
			},
		) =>
			projectRecords(
				await softrRequest({
					method: 'PATCH',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/records/${softrId(input.record_id, 'record_id')}`,
					key: keyOf(ctx),
					body: { fields: softrFields(input.fields) },
				}),
				keyOf(ctx),
			),
		delete: async (
			ctx: SoftrContext,
			input: { database_id: string; table_id: string; record_id: string },
		) => {
			await softrRequest({
				method: 'DELETE',
				path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/records/${softrId(input.record_id, 'record_id')}`,
				key: keyOf(ctx),
			});
			return { ok: true as const };
		},
		search: async (
			ctx: SoftrContext,
			input: {
				database_id: string;
				table_id: string;
				field_id: string;
				query: string;
				limit?: number;
				offset?: number;
			},
		) =>
			projectRecords(
				await softrRequest({
					method: 'POST',
					path: `/databases/${softrId(input.database_id, 'database_id')}/tables/${softrId(input.table_id, 'table_id')}/records/search`,
					key: keyOf(ctx),
					body: {
						filter: {
							condition: {
								operator: 'CONTAINS',
								leftSide: softrId(input.field_id, 'field_id'),
								rightSide: softrQuery(input.query),
							},
						},
						paging: {
							offset: softrOffset(input.offset),
							limit: softrLimit(input.limit),
						},
					},
				}),
				keyOf(ctx),
			),
	},
} as const;

type Handler = (ctx: SoftrContext, input: unknown) => Promise<unknown>;

// Handlers receive the caller's raw input and return a projection of the
// provider's JSON, so both sides are parsed here against the declared schemas.
function withSchemas<T extends Record<string, Record<string, unknown>>>(
	nested: T,
): T {
	const checked: Record<string, Record<string, Handler>> = {};
	for (const [group, operations] of Object.entries(nested)) {
		const wrapped: Record<string, Handler> = {};
		for (const [name, handler] of Object.entries(operations)) {
			const id = `${group}.${name}` as keyof typeof EndpointInputSchemas;
			const input = EndpointInputSchemas[id];
			const output = EndpointOutputSchemas[id];
			wrapped[name] = async (ctx, raw) =>
				output.parse(await (handler as Handler)(ctx, input.parse(raw ?? {})));
		}
		checked[group] = wrapped;
	}
	return checked as T;
}

export const softrEndpointsNested = withSchemas(handlers);
