import type { ApiRequestOptions } from 'corsair/http';
import type { z } from 'zod';
import { callInfisical } from '../client';
import { infisicalEndpointSchemas as schemas } from './types';

function endpoint<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	schema: { input: I; output: O },
	method: ApiRequestOptions['method'],
	url: string,
	pathKey?: keyof z.output<I> & string,
) {
	return async (
		ctx: Parameters<typeof callInfisical>[0],
		args: z.input<I>,
	): Promise<z.output<O>> => {
		const params = { ...schema.input.parse(args) };
		const path = pathKey ? { [pathKey]: params[pathKey] } : undefined;
		if (pathKey) delete params[pathKey];
		return callInfisical(
			ctx,
			{
				method,
				url,
				path,
				...(method === 'GET'
					? { query: params }
					: { body: params, mediaType: 'application/json' }),
			},
			schema.output,
		);
	};
}

const secrets = '/api/v4/secrets';
const namedSecret = secrets + '/{secretName}';
const folders = '/api/v2/folders';
const folder = folders + '/{folderId}';
const imports = '/api/v2/secret-imports';
const secretImport = imports + '/{secretImportId}';

export const endpoints = {
	secrets: {
		list: endpoint(schemas['secrets.list'], 'GET', secrets),
		get: endpoint(schemas['secrets.get'], 'GET', namedSecret, 'secretName'),
		getById: endpoint(
			schemas['secrets.getById'],
			'GET',
			secrets + '/id/{secretId}',
			'secretId',
		),
		create: endpoint(
			schemas['secrets.create'],
			'POST',
			namedSecret,
			'secretName',
		),
		update: endpoint(
			schemas['secrets.update'],
			'PATCH',
			namedSecret,
			'secretName',
		),
		delete: endpoint(
			schemas['secrets.delete'],
			'DELETE',
			namedSecret,
			'secretName',
		),
	},
	folders: {
		list: endpoint(schemas['folders.list'], 'GET', folders),
		get: endpoint(schemas['folders.get'], 'GET', folder, 'folderId'),
		create: endpoint(schemas['folders.create'], 'POST', folders),
		update: endpoint(schemas['folders.update'], 'PATCH', folder, 'folderId'),
		delete: endpoint(
			schemas['folders.delete'],
			'DELETE',
			folders + '/{folderIdOrName}',
			'folderIdOrName',
		),
	},
	imports: {
		list: endpoint(schemas['imports.list'], 'GET', imports),
		get: endpoint(
			schemas['imports.get'],
			'GET',
			secretImport,
			'secretImportId',
		),
		create: endpoint(schemas['imports.create'], 'POST', imports),
		update: endpoint(
			schemas['imports.update'],
			'PATCH',
			secretImport,
			'secretImportId',
		),
		delete: endpoint(
			schemas['imports.delete'],
			'DELETE',
			secretImport,
			'secretImportId',
		),
	},
};
