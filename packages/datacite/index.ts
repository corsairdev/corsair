import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { dataciteEndpoints } from './endpoints';
import type { DataCiteOperation } from './endpoints/types';
import {
	DataCiteEndpointInputSchemas,
	DataCiteEndpointOutputSchemas,
	memberInputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DataCiteSchema } from './schema';

export { DataCiteEndpointInputSchemas, DataCiteEndpointOutputSchemas };
export type {
	DataCiteEndpointInputs,
	DataCiteEndpointOutputs,
	DataCiteOperation,
} from './endpoints/types';

export const dataciteAuthConfig = {
	api_key: { account: ['repository_id', 'password'] },
} as const satisfies PluginAuthConfig;

export type DataCitePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** DataCite repository API key, used as the Basic username with an empty password. */
	key?: string;
	/** Alternatively, supply both the repository account ID and password. */
	repositoryId?: string;
	password?: string;
	hooks?: DataCitePlugin<DataCitePluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof dataciteEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type DataCiteContext = CorsairPluginContext<
	typeof DataCiteSchema,
	DataCitePluginOptions,
	undefined,
	typeof dataciteAuthConfig
>;
export type DataCiteBoundEndpoints = BindEndpoints<typeof dataciteEndpoints>;
export type DataCitePlugin<T extends DataCitePluginOptions> = CorsairPlugin<
	'datacite',
	typeof DataCiteSchema,
	typeof dataciteEndpoints,
	{},
	T,
	'api_key',
	typeof dataciteAuthConfig
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;
const meta = {
	'account.check': read(
		'Check production repository credentials through the authenticated MDS API. Discard the DOI list.',
	),
	'dois.getMember': read(
		'Read a DOI using repository credentials, including drafts and registered records.',
	),
	'dois.searchMember': read(
		'Search the Member API with a DOI state filter. Use clientId to restrict results to a repository.',
	),
	'dois.activities': read(
		'Inspect the public change history of a DOI, including changes to its URL and metadata.',
	),
	'dois.createDraft': write(
		'Reserve a draft DOI without registering it. Supply either a full DOI or an assigned prefix for a random suffix.',
	),
	'dois.create': destructive(
		'Permanently register a new DOI with complete metadata. The publish event also makes its metadata public.',
	),
	'dois.update': write(
		'Replace selected DOI metadata properties or its landing page. A missing DOI may be created as a draft.',
	),
	'dois.register': destructive(
		'Permanently register a draft DOI without making the metadata findable. DataCite can create a missing DOI.',
	),
	'dois.publish': destructive(
		'Make a draft or registered DOI publicly findable, including a previously hidden DOI. Registration is permanent.',
	),
	'dois.hide': write(
		'Hide a findable DOI from public discovery. Its registered name continues to resolve.',
	),
	'dois.deleteDraft': destructive(
		'Permanently delete a draft record. DataCite refuses to delete registered or findable DOIs.',
	),
	'dois.get': read(
		'Read a findable DOI, its creators, resource type, related identifiers, rights and usage counts.',
	),
	'dois.search': read(
		'Search published records with field expressions, resource types, dates, repositories or citation and usage thresholds.',
	),
	'clients.get': read('Read one repository and its public relationships.'),
	'clients.search': read(
		'Search repositories by name, provider, creation year or software.',
	),
	'prefixes.clients': read(
		'Find prefix assignments for a repository or identify linked repositories by prefix.',
	),
	'providers.get': read(
		'Read one member or consortium and its public relationships.',
	),
	'providers.search': read(
		'Search member organizations by name, consortium or creation year.',
	),
	'prefixes.providers': read(
		'Find prefix assignments for a member or consortium or identify linked members by prefix.',
	),
	'prefixes.get': read('Read one DOI prefix and its public relationships.'),
	'prefixes.list': read(
		'List DOI prefixes by creation year and repository assignment.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof dataciteEndpoints>;

type Schemas = {
	[K in DataCiteOperation]: {
		input: (typeof DataCiteEndpointInputSchemas)[K];
		output: (typeof DataCiteEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const dataciteEndpointSchemas = Object.fromEntries(
	(Object.keys(DataCiteEndpointInputSchemas) as DataCiteOperation[]).map(
		(id) => [
			id,
			{
				input: DataCiteEndpointInputSchemas[id],
				output: DataCiteEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof dataciteEndpoints>;

async function saved(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw new Error('Could not read DataCite credentials');
	}
}

export function datacite<const T extends DataCitePluginOptions>(
	incoming: DataCitePluginOptions & T = {} as DataCitePluginOptions & T,
): DataCitePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'datacite',
		authConfig: dataciteAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<DataCitePluginOptions, typeof dataciteAuthConfig>,
			source,
		) => {
			if (
				source !== 'endpoint' ||
				(ctx.meteredOperationId &&
					!Object.hasOwn(memberInputs, ctx.meteredOperationId))
			)
				return '';
			const [storedKey, storedId, storedPassword] = await Promise.all([
				saved(() => ctx.keys?.get_api_key?.()),
				saved(() => ctx.keys?.get_repository_id?.()),
				saved(() => ctx.keys?.get_password?.()),
			]);
			if (storedKey != null && (storedId != null || storedPassword != null))
				throw new Error(
					'Conflicting DataCite credentials. Remove the old API key or repository login before reconnecting.',
				);
			const fallback =
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false &&
				storedId == null &&
				storedPassword == null;
			// Stored repository credentials take precedence over a default API key.
			const key = storedKey ?? (fallback ? options.key : undefined);
			if (key != null) {
				if (!key || /[:\s]/.test(key))
					throw new AuthMissingError('datacite', 'api_key');
				return Buffer.from(key + ':', 'utf8').toString('base64');
			}
			const repository =
				storedId ?? (fallback ? options.repositoryId : undefined);
			const password =
				storedPassword ?? (fallback ? options.password : undefined);
			if (
				!repository ||
				!/^[a-z0-9_-]+\.[a-z0-9_-]+$/i.test(repository) ||
				!password?.trim() ||
				/[\r\n]/.test(password)
			)
				throw new AuthMissingError('datacite', 'api_key');
			return Buffer.from(repository + ':' + password, 'utf8').toString(
				'base64',
			);
		},
		schema: DataCiteSchema,
		options,
		hooks: options.hooks,
		endpoints: dataciteEndpoints,
		webhooks: {},
		endpointSchemas: dataciteEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
