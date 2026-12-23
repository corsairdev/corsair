import type { HubConfigInput } from '../../hub';
import type {
	CorsairSingleTenantClient,
	CorsairTenantWrapper,
	WithTenantOptions,
} from '../client';
import type { CorsairManageNamespace } from '../management';
import type { ConnectLink } from '../management/types';
import type { CorsairIntegration, CorsairPlugin } from '../plugins';
import { buildCloudClient } from './client';
import type { CloudTransport } from './http';
import { cloudRequest, stripTrailingSlashes } from './http';
import type { CreateCloudConnectLinkInput } from './manage';
import { buildCloudManagement } from './manage';
import { CLOUD_ROUTES } from './routes';
import {
	assertCloudUrlSecure,
	cloudUrlFromKey,
	managementUrlFromBase,
	projectSlugFromKey,
} from './url';
import type { V1Transport } from './v1/http';
import type { CloudInstancePlane } from './v1/instance';
import { buildInstancePlane } from './v1/instance';
import type { CloudProjectPlane } from './v1/project';
import { buildProjectPlane } from './v1/project';

const CLOUD_SINGLE_TENANT_ID = 'default';

const NO_MANAGEMENT_URL =
	'corsairCloud: the management API needs a ck_cloud_<slug>.<secret> key, or an explicit `managementUrl`.';

// Probes that must not throw, or a diagnostic touching the object replaces the
// caller's own error with this one: awaiting it, logging it, interpolating it,
// or feature-testing a property.
const PROBE_KEYS = new Set<PropertyKey>([
	'then',
	'catch',
	'finally',
	'toString',
	'toJSON',
	'valueOf',
	'constructor',
	'inspect',
	Symbol.toPrimitive,
	Symbol.toStringTag,
	Symbol.iterator,
	Symbol.asyncIterator,
]);

// A key with no project slug can still make per-op calls, but nothing can
// address the management API. Throwing on first use names the fix; refusing at
// construction would break a client that only ever makes calls.
function unreachableManagement<T>(target: object = {}): T {
	return new Proxy(target, {
		get(obj, prop, receiver) {
			if (Reflect.has(obj, prop)) return Reflect.get(obj, prop, receiver);
			if (PROBE_KEYS.has(prop)) return undefined;
			throw new Error(NO_MANAGEMENT_URL);
		},
	}) as T;
}

function deferredCloudError(name: string): never {
	throw new Error(`"${name}" is not available in cloud mode (deferred)`);
}

function resolveCloudBaseUrl(hub: HubConfigInput | undefined): string {
	const baseUrl = hub?.baseUrl?.trim() || process.env.CORSAIR_CLOUD_URL?.trim();
	if (!baseUrl) {
		throw new Error(
			'Cloud mode (ck_cloud_ key) requires a base URL — set hub.baseUrl or CORSAIR_CLOUD_URL.',
		);
	}
	assertCloudUrlSecure(baseUrl);
	return baseUrl;
}

// A ck_cloud_ key alone isn't enough to enter cloud-client mode: the hosted
// runtime itself holds one (it's the cloud VM) but never sets a base URL. A
// real cloud client always has somewhere to call.
export function hasCloudBaseUrl(hub: HubConfigInput | undefined): boolean {
	return !!(hub?.baseUrl?.trim() || process.env.CORSAIR_CLOUD_URL?.trim());
}

// The cloud manage namespace covers what the VM's HTTP surface exposes today
// (tenants, connectionStatus, permissions.get, connect.createLink, disconnect).
// The rest of CorsairManageNamespace is cast in, not implemented: plugins.list,
// connect.resolve/oauthCallback stay a deferred track.
function buildCloudManageNamespace(
	transport: CloudTransport,
	multiTenancy: boolean,
): CorsairManageNamespace {
	const cloud = buildCloudManagement(transport);
	return {
		ok: () => deferredCloudError('manage.ok'),
		tenants: cloud.tenants,
		plugins: {
			list: () => deferredCloudError('manage.plugins.list'),
			get: () => deferredCloudError('manage.plugins.get'),
		},
		connectionStatus: {
			get: (query?: { tenantId?: string }) => {
				const tenantId = query?.tenantId || undefined;
				if (!tenantId && multiTenancy) {
					throw new Error(
						'connectionStatus.get requires a tenantId in multi-tenant mode',
					);
				}
				return cloud.connectionStatus.get({
					tenantId: tenantId ?? CLOUD_SINGLE_TENANT_ID,
				});
			},
		},
		permissions: cloud.permissions,
		connect: {
			createLink: cloud.connect.createLink,
			resolve: () => deferredCloudError('manage.connect.resolve'),
			oauthCallback: () => deferredCloudError('manage.connect.oauthCallback'),
		},
		disconnect: cloud.disconnect,
		accounts: cloud.accounts,
	} as unknown as CorsairManageNamespace;
}

// Assemble the cloud surface over a resolved transport. `plugins` is optional:
// present keeps the typed client (createCorsair auto-detect), absent gives the
// dynamic client (corsairCloud). keys/permissions are local-only concepts,
// deferred in cloud mode.
function buildCloudSurface<Plugins extends readonly CorsairPlugin[]>(
	transport: CloudTransport,
	opts: { multiTenancy: boolean; plugins?: Plugins },
): CorsairSingleTenantClient<Plugins> | CorsairTenantWrapper<Plugins> {
	const manage = buildCloudManageNamespace(transport, opts.multiTenancy);

	if (opts.multiTenancy) {
		return {
			withTenant: (tenantId: string, options?: WithTenantOptions) => {
				if (!tenantId) {
					throw new Error(
						'corsair.withTenant(tenantId): tenantId must be a non-empty string',
					);
				}
				refuseCloudConnectLinks(options);
				return buildCloudClient(opts.plugins, {
					transport,
					tenantId,
					accounts: options?.accounts,
				});
			},
			get keys(): never {
				return deferredCloudError('keys');
			},
			get permissions(): never {
				return deferredCloudError('permissions');
			},
			manage,
		};
	}

	const client = buildCloudClient(opts.plugins, {
		transport,
		tenantId: CLOUD_SINGLE_TENANT_ID,
	});

	// `client` is a Proxy whose own keys are empty — Object.assign would flatten
	// it to nothing, so overlay `manage`/`keys`/`permissions` via a forwarding
	// Proxy instead of copying properties.
	const overlay: Record<string, unknown> = {
		manage,
		get keys(): never {
			return deferredCloudError('keys');
		},
		get permissions(): never {
			return deferredCloudError('permissions');
		},
	};
	const singleTenant = new Proxy(client as object, {
		get(target, prop, receiver) {
			if (typeof prop === 'string' && prop in overlay) {
				return Reflect.get(overlay, prop, receiver);
			}
			return Reflect.get(target, prop, receiver);
		},
	});
	return singleTenant as unknown as CorsairSingleTenantClient<Plugins>;
}

/**
 * `createCorsair` for a `ck_cloud_` key: every plugin call is an HTTP request
 * to the Corsair Cloud VM instead of running in-process.
 */
export function buildCloudCorsair<Plugins extends readonly CorsairPlugin[]>(
	config: CorsairIntegration<Plugins>,
): CorsairSingleTenantClient<Plugins> | CorsairTenantWrapper<Plugins> {
	return buildCloudSurface(
		{
			baseUrl: resolveCloudBaseUrl(config.hub),
			apiKey: config.hub!.projectApiKey,
		},
		{ multiTenancy: !!config.multiTenancy, plugins: config.plugins },
	);
}

export type CorsairCloudConfig = {
	/** The `ck_cloud_<slug>.<secret>` project key, sent as the bearer token. The
	 * base URL is resolved from its slug, so this is the whole prod contract. */
	apiKey: string;
	/** Internal override (dev/testing). Prod resolves the URL from the key. */
	url?: string;
	/** Internal override (dev/testing) for the management API, when hub is not
	 *  behind the same host as the runtime. Prod derives it from `url`. */
	managementUrl?: string;
	/** Pins the management API's response contract to a dated version. */
	apiVersion?: string;
	/** Abort a stalled request after this many ms. Default 30000. */
	timeoutMs?: number;
	fetch?: typeof fetch;
};

// Empty by design: the declaration-merge target the generated types fill.
export interface CorsairCloudRegistry {}

// Ops surface per tenant. The plugin set lives on the VM, so this is dynamic by
// default. Populate CorsairCloudRegistry (plugin id → its api ops type) — via a
// generated `corsair-env.d.ts` from the CLI, or an inline generic — and the same
// call is fully typed, no plugin list passed at runtime. Until then it is `any`
// (not an index signature, which noUncheckedIndexedAccess would make undefined).
type CloudTenantClient<Registry> = [keyof Registry] extends [never]
	? any
	: {
			[K in keyof Registry]: {
				api: Registry[K];
				// Entity names are not in the Registry.
				db: any;
			};
		};

// `<projectBase>/api/corsair` (the per-op transport root) and
// `<projectBase>/instances` (the resolve endpoint) are siblings under the same
// project host — strip the former's suffix to get the shared root.
function projectRootFromBaseUrl(baseUrl: string): string {
	// Trim trailing slashes first: a custom url ending "/api/corsair/" must still
	// strip the suffix, else the resolve hits /api/corsair/instances not /instances.
	const trimmed = stripTrailingSlashes(baseUrl);
	const suffix = '/api/corsair';
	return trimmed.endsWith(suffix) ? trimmed.slice(0, -suffix.length) : trimmed;
}

type ResolvedInstance = { instanceKey: string; url: string };

async function fetchInstanceMap(
	transport: CloudTransport,
): Promise<Map<string, string>> {
	const res = await cloudRequest<{ instances: ResolvedInstance[] }>(
		{ ...transport, baseUrl: projectRootFromBaseUrl(transport.baseUrl) },
		'GET',
		CLOUD_ROUTES.instances,
	);
	const map = new Map<string, string>();
	for (const instance of res.instances) {
		assertCloudUrlSecure(
			instance.url,
			`Instance "${instance.instanceKey}" URL`,
		);
		map.set(instance.instanceKey, instance.url);
	}
	return map;
}

/**
 * The project plane: the project row, its key, its instance rows, the plugin
 * catalogue and the MCP links it has minted. Everything here is true of the
 * project as a whole; working inside one instance is `withInstance(key)`.
 */
export type CorsairCloudManage = CloudProjectPlane & {
	/** @deprecated Tenants belong to an instance. Use
	 *  `withInstance(key).tenants`. Answers from the project's only instance,
	 *  and throws when the project has none or several. */
	tenants: CorsairManageNamespace['tenants'];
	/** @deprecated Permission records belong to an instance. Use
	 *  `withInstance(key).permissions`. Answers from the project's only
	 *  instance, and throws when the project has none or several. */
	permissions: CorsairManageNamespace['permissions'];
};

/**
 * One instance, chosen by its key.
 *
 * Per-op calls go through withTenant to the instance's own runtime URL;
 * everything else is the management API scoped to this instance.
 */
export type CorsairCloudInstanceHandle<Registry = CorsairCloudRegistry> =
	CloudInstancePlane & {
		withTenant(
			tenantId: string,
			options?: WithTenantOptions,
		): CloudTenantClient<Registry>;
		/** @deprecated Use `connections.list({ tenant })`. */
		connectionStatus: { get(input: { tenantId: string }): Promise<unknown> };
		/** @deprecated Use `connections.delete(integration, tenant)`. */
		disconnect(input: {
			tenantId: string;
			plugin: string;
			account?: string;
			// Deprecated: its result was never typed, and callers ignore it.
		}): Promise<unknown>;
		/** @deprecated Use `connect.createSession`. */
		createConnectLink(input: CreateCloudConnectLinkInput): Promise<ConnectLink>;
		/** A permission record (an approval request) on this instance, by id or
		 *  by its approval token. The management API has no route for these. */
		permissions: CorsairManageNamespace['permissions'];
	};

export type CorsairCloudInstance<Registry = CorsairCloudRegistry> = {
	withInstance(name: string): CorsairCloudInstanceHandle<Registry>;
	manage: CorsairCloudManage;
};

/**
 * Dedicated cloud surface: no plugin list, no kek/db, multi-tenant by default.
 * Dynamic at runtime — `corsair.withInstance(name).withTenant(t).<plugin>.api.<op>(args)`
 * is an HTTP call. There is no implicit default instance: every call names one, so
 * adding a second instance never silently reroutes existing code. Types come from
 * CorsairCloudRegistry (generated by the CLI) or an inline generic, so editor
 * autocomplete works without importing plugins.
 */
export function corsairCloud<Registry = CorsairCloudRegistry>(
	config: CorsairCloudConfig,
): CorsairCloudInstance<Registry> {
	const trimmedKey = config.apiKey?.trim();
	if (!trimmedKey) {
		throw new Error('corsairCloud: apiKey is required');
	}
	const slug = projectSlugFromKey(trimmedKey);
	const baseUrl = config.url?.trim() || cloudUrlFromKey(trimmedKey);
	if (!baseUrl) {
		throw new Error(
			'corsairCloud: could not resolve a URL from apiKey — pass a ck_cloud_<slug>.<secret> key, or set `url` explicitly.',
		);
	}
	assertCloudUrlSecure(baseUrl);
	const transport: CloudTransport = {
		baseUrl,
		apiKey: trimmedKey,
		fetch: config.fetch,
		timeoutMs: config.timeoutMs,
	};

	// A `url` override alone can't place the management API, which is addressed
	// by slug. Deferred to first use so an older flat key still makes op calls.
	// An empty or slash-suffixed override falls through to the derived URL
	// rather than disabling v1 or doubling a slash.
	const managementUrl =
		stripTrailingSlashes(config.managementUrl?.trim() ?? '') || undefined;
	const v1BaseUrl =
		managementUrl ?? (slug ? managementUrlFromBase(baseUrl, slug) : null);
	if (v1BaseUrl) assertCloudUrlSecure(v1BaseUrl, 'Management base URL');
	const v1: V1Transport | null = v1BaseUrl
		? {
				baseUrl: v1BaseUrl,
				apiKey: trimmedKey,
				fetch: config.fetch,
				timeoutMs: config.timeoutMs,
				apiVersion: config.apiVersion,
			}
		: null;

	// One resolve call per corsairCloud() instance, shared across every
	// withInstance() — concurrent callers await the same in-flight promise
	// instead of firing duplicate requests.
	let instancesPromise: Promise<Map<string, string>> | null = null;
	// Replacing only the promise whose map lacked the key keeps a concurrent
	// burst on one refresh.
	function resolveInstances(
		stale?: Promise<Map<string, string>>,
	): Promise<Map<string, string>> {
		if (stale && instancesPromise === stale) instancesPromise = null;
		if (!instancesPromise) {
			instancesPromise = fetchInstanceMap(transport).catch((err) => {
				instancesPromise = null;
				throw err;
			});
		}
		return instancesPromise;
	}

	// A key the cached map doesn't know is resolved once more before it is
	// called missing: an instance created or deployed after the first resolve
	// would otherwise stay unreachable for the process's life.
	async function instanceUrl(name: string): Promise<string> {
		const first = resolveInstances();
		const cached = await first;
		const url = cached.get(name) ?? (await resolveInstances(first)).get(name);
		if (url) return url;
		const available = [...(await resolveInstances()).keys()].join(', ');
		throw new Error(
			`corsairCloud.withInstance("${name}"): no such instance — available: ${available || '(none)'}`,
		);
	}

	// The project URL serves only the instance listing: everything under
	// /<slug>/api/corsair answers 404 there. These two deprecated members
	// predate instances, so they answer from the project's only instance. With
	// several, picking one would read that instance's tenants as the whole
	// project's, so they refuse and name withInstance instead.
	async function soleInstanceUrl(
		member: 'tenants' | 'permissions',
	): Promise<string> {
		const first = resolveInstances();
		let instances = await first;
		// Listed once more before refusing, as instanceUrl does for a missing
		// key: the project may have gained or lost an instance since.
		if (instances.size !== 1) instances = await resolveInstances(first);
		const [only] = instances.values();
		if (instances.size === 1 && only) return only;
		const hint =
			member === 'tenants'
				? 'Tenants belong to an instance: use corsair.withInstance(key).tenants.'
				: 'Permission records belong to an instance: use corsair.withInstance(key).permissions.';
		const count =
			instances.size === 0
				? 'has no instances, so there is nothing to answer'
				: `has ${instances.size} instances (${[...instances.keys()].join(', ')}), so there is no one place to answer`;
		throw new Error(
			`corsairCloud.manage.${member}: this project ${count}. ${hint}`,
		);
	}
	const soleInstance =
		(member: 'tenants' | 'permissions') =>
		async (): Promise<CloudTransport> => ({
			...transport,
			baseUrl: await soleInstanceUrl(member),
		});
	const deprecated = {
		tenants: buildCloudManagement(soleInstance('tenants')).tenants,
		permissions: buildCloudManagement(soleInstance('permissions')).permissions,
	} as Pick<CorsairCloudManage, 'tenants' | 'permissions'>;

	return {
		manage: v1
			? { ...buildProjectPlane(v1), ...deprecated }
			: unreachableManagement<CorsairCloudManage>(deprecated),
		withInstance: (name: string): CorsairCloudInstanceHandle<Registry> => {
			const plane = v1
				? buildInstancePlane(v1, name)
				: unreachableManagement<CloudInstancePlane>();
			const getTransport = async (): Promise<CloudTransport> => ({
				...transport,
				baseUrl: await instanceUrl(name),
			});
			// The runtime's own management routes, kept for the deprecated methods.
			const runtime = buildCloudManagement(getTransport);
			const handle = {
				withTenant(tenantId: string, options?: WithTenantOptions) {
					if (!tenantId) {
						throw new Error(
							'corsair.withTenant(tenantId): tenantId must be a non-empty string',
						);
					}
					refuseCloudConnectLinks(options);
					return buildCloudClient(undefined, {
						transport: getTransport,
						tenantId,
						accounts: options?.accounts,
					}) as CloudTenantClient<Registry>;
				},
				connectionStatus: runtime.connectionStatus,
				disconnect: runtime.disconnect,
				createConnectLink: runtime.connect.createLink,
				permissions: runtime.permissions,
			};
			// Spreading the stand-in would copy its zero own keys and lose the guard.
			return v1
				? { ...plane, ...handle }
				: unreachableManagement<CorsairCloudInstanceHandle<Registry>>(handle);
		},
	};
}

/**
 * connectLinks is a local-client switch. A cloud instance decides whether to
 * mint a link from the caller's role, and nothing here could carry false to
 * it, so asking for it fails loudly instead of being dropped.
 */
function refuseCloudConnectLinks(options?: WithTenantOptions): void {
	if (options?.connectLinks === false) {
		throw new Error(
			'corsair.withTenant: connectLinks applies to local clients; a cloud instance mints no link for a caller that cannot authorize',
		);
	}
}
