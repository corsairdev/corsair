import type { ApiRequestOptions } from 'corsair/http';
import type { z } from 'zod';
import { callInfisical } from '../client';
import { expandedContracts } from './generated';
import type {
	InfisicalEndpointInputs,
	InfisicalEndpointOutputs,
} from './types';
import { infisicalEndpointSchemas as schemas } from './types';
import type { WireFields } from './wire';
import { bindRoute } from './wire';

function endpoint<I extends z.ZodType<WireFields>, O extends z.ZodType>(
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

type Operation = keyof InfisicalEndpointInputs;
type GroupOf<K extends string> = K extends `${infer G}.${string}` ? G : never;
type Endpoints = {
	[G in GroupOf<Operation>]: {
		[K in Operation as K extends `${G}.${infer Method}` ? Method : never]: (
			ctx: Parameters<typeof callInfisical>[0],
			args: InfisicalEndpointInputs[K],
		) => Promise<InfisicalEndpointOutputs[K]>;
	};
};
export const endpoints: Endpoints = {
	secrets: {
		createMany: bindRoute(expandedContracts['secrets.createMany']),
		deleteMany: bindRoute(expandedContracts['secrets.deleteMany']),
		duplicate: bindRoute(expandedContracts['secrets.duplicate']),
		getReferenceDependencies: bindRoute(
			expandedContracts['secrets.getReferenceDependencies'],
		),
		getReferenceTree: bindRoute(expandedContracts['secrets.getReferenceTree']),
		move: bindRoute(expandedContracts['secrets.move']),
		updateMany: bindRoute(expandedContracts['secrets.updateMany']),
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
		move: bindRoute(expandedContracts['folders.move']),
		updateMany: bindRoute(expandedContracts['folders.updateMany']),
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
		getSecrets: bindRoute(expandedContracts['imports.getSecrets']),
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
	environments: {
		create: bindRoute(expandedContracts['environments.create']),
		delete: bindRoute(expandedContracts['environments.delete']),
		get: bindRoute(expandedContracts['environments.get']),
		getBySlug: bindRoute(expandedContracts['environments.getBySlug']),
		restore: bindRoute(expandedContracts['environments.restore']),
		update: bindRoute(expandedContracts['environments.update']),
	},
	rotations: {
		checkCredentials: bindRoute(
			expandedContracts['rotations.checkCredentials'],
		),
		create: bindRoute(expandedContracts['rotations.create']),
		delete: bindRoute(expandedContracts['rotations.delete']),
		get: bindRoute(expandedContracts['rotations.get']),
		getByName: bindRoute(expandedContracts['rotations.getByName']),
		getGeneratedCredentials: bindRoute(
			expandedContracts['rotations.getGeneratedCredentials'],
		),
		list: bindRoute(expandedContracts['rotations.list']),
		listByProvider: bindRoute(expandedContracts['rotations.listByProvider']),
		listOptions: bindRoute(expandedContracts['rotations.listOptions']),
		move: bindRoute(expandedContracts['rotations.move']),
		reconcile: bindRoute(expandedContracts['rotations.reconcile']),
		rotate: bindRoute(expandedContracts['rotations.rotate']),
		update: bindRoute(expandedContracts['rotations.update']),
	},
	syncs: {
		create: bindRoute(expandedContracts['syncs.create']),
		delete: bindRoute(expandedContracts['syncs.delete']),
		get: bindRoute(expandedContracts['syncs.get']),
		getByName: bindRoute(expandedContracts['syncs.getByName']),
		importSecrets: bindRoute(expandedContracts['syncs.importSecrets']),
		list: bindRoute(expandedContracts['syncs.list']),
		listByProvider: bindRoute(expandedContracts['syncs.listByProvider']),
		listOptions: bindRoute(expandedContracts['syncs.listOptions']),
		removeSecrets: bindRoute(expandedContracts['syncs.removeSecrets']),
		sync: bindRoute(expandedContracts['syncs.sync']),
		update: bindRoute(expandedContracts['syncs.update']),
	},
	tags: {
		create: bindRoute(expandedContracts['tags.create']),
		delete: bindRoute(expandedContracts['tags.delete']),
		get: bindRoute(expandedContracts['tags.get']),
		getBySlug: bindRoute(expandedContracts['tags.getBySlug']),
		list: bindRoute(expandedContracts['tags.list']),
		update: bindRoute(expandedContracts['tags.update']),
	},
};
