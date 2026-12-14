import type {
	AuthTypes,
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
import { tryGetStoredKey } from './client';
import { planlyEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PlanlySchema } from './schema';

export type PlanlyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Planly API key sent as a bearer token. */
	key?: string;
	hooks?: InternalPlanlyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof planlyEndpointsNested>;
};

export const planlyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PlanlyContext = CorsairPluginContext<
	typeof PlanlySchema,
	PlanlyPluginOptions,
	undefined,
	typeof planlyAuthConfig
>;

export type PlanlyKeyBuilderContext = KeyBuilderContext<
	PlanlyPluginOptions,
	typeof planlyAuthConfig
>;

const ids = [
	'credits.get',
	'prompts.complete',
	'channels.list',
	'media.start',
	'media.import',
	'media.list',
	'media.delete',
	'groups.list',
	'schedules.list',
	'teams.create',
	'teams.list',
	'teams.get',
	'teams.edit',
	'teams.delete',
	'teams.users',
] as const;

export const planlyEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof planlyEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const planlyEndpointMeta = {
	'credits.get': read('Read remaining AI credits for a team'),
	'prompts.complete': destructive(
		'Complete a text prompt with team AI credits',
	),
	'channels.list': read('List connected channels for a team'),
	'media.start': write('Start a media upload and return its id'),
	'media.import': write('Import media from an HTTPS URL'),
	'media.list': read('List media files for a team'),
	'media.delete': destructive('Delete media files by id'),
	'groups.list': read('List schedule groups for a team'),
	'schedules.list': read('List schedules for a team'),
	'teams.create': write('Create a team'),
	'teams.list': read('List teams on the account'),
	'teams.get': read('Read one team'),
	'teams.edit': write('Rename a team'),
	'teams.delete': destructive('Delete a team'),
	'teams.users': read('List members of a team'),
} as const satisfies RequiredPluginEndpointMeta<typeof planlyEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BasePlanlyPlugin<T extends PlanlyPluginOptions> = CorsairPlugin<
	'planly',
	typeof PlanlySchema,
	typeof planlyEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof planlyAuthConfig
>;

export type InternalPlanlyPlugin = BasePlanlyPlugin<PlanlyPluginOptions>;
export type ExternalPlanlyPlugin<T extends PlanlyPluginOptions> =
	BasePlanlyPlugin<T>;

export function planly<const T extends PlanlyPluginOptions>(
	incomingOptions: PlanlyPluginOptions & T = {} as PlanlyPluginOptions & T,
): ExternalPlanlyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'planly',
		authConfig: planlyAuthConfig,
		schema: PlanlySchema,
		options,
		hooks: options.hooks,
		endpoints: planlyEndpointsNested,
		webhooks: {},
		endpointMeta: planlyEndpointMeta,
		endpointSchemas: planlyEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: PlanlyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The configured key belongs to the default account: a tenant or an
			// explicitly selected account must use its own stored key.
			if (
				(ctx.tenantId ?? 'default') === 'default' &&
				!ctx.hasExplicitAccount &&
				options.key?.trim()
			) {
				return options.key.trim();
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('planly', 'api_key');
		},
	} satisfies InternalPlanlyPlugin;
}
