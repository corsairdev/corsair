import { logEventFromContext } from 'corsair/core';
import type { ConvexContext, ConvexEndpoints } from '..';
import { ConvexAPIError, makeConvexRequest } from '../client';
import type { ConvexEndpointOutputs } from './types';
import { CONVEX_SUBDOMAIN_PATTERN } from './types';

function normalizeSubdomain(subdomain: string): string {
	const normalized = subdomain.toLowerCase();
	if (!CONVEX_SUBDOMAIN_PATTERN.test(normalized)) {
		throw new ConvexAPIError(
			`Invalid Convex deployment name "${subdomain}": only lowercase letters, digits, hyphens, and dots are allowed`,
			400,
		);
	}
	return normalized;
}

function resolveConvexCloudUrl(raw: string): string {
	let parsed: URL;
	try {
		parsed = new URL(raw);
	} catch {
		throw new ConvexAPIError('Invalid Convex deployment URL', 400);
	}
	if (parsed.protocol !== 'https:') {
		throw new ConvexAPIError('Invalid Convex deployment URL', 400);
	}
	if (parsed.username || parsed.password || parsed.port) {
		throw new ConvexAPIError('Invalid Convex deployment URL', 400);
	}
	if (parsed.search || parsed.hash) {
		throw new ConvexAPIError('Invalid Convex deployment URL', 400);
	}
	const hostname = parsed.hostname.toLowerCase();
	if (!hostname.endsWith('.convex.cloud')) {
		throw new ConvexAPIError('Invalid Convex deployment URL', 400);
	}
	const labels = hostname.slice(0, -'.convex.cloud'.length);
	if (!CONVEX_SUBDOMAIN_PATTERN.test(labels)) {
		throw new ConvexAPIError('Invalid Convex deployment URL', 400);
	}
	const path = parsed.pathname.replace(/\/+$/, '');
	if (path !== '' && path !== '/api') {
		throw new ConvexAPIError('Invalid Convex deployment URL', 400);
	}
	return `https://${hostname}/api`;
}

/** A sign-in through Hub stores no deployment name or deploy key. */
async function storedField(
	ctx: ConvexContext,
	getter: 'get_subdomain' | 'get_deploy_key',
): Promise<string | null | undefined> {
	return ctx.keys && getter in ctx.keys ? ctx.keys[getter]() : undefined;
}

export async function resolveDeploymentUrl(
	ctx: ConvexContext,
	inputSubdomain: string | undefined,
	inputDeploymentUrl?: string,
): Promise<string> {
	if (inputDeploymentUrl) {
		return resolveConvexCloudUrl(inputDeploymentUrl);
	}
	const subdomain =
		inputSubdomain ??
		ctx.options.subdomain ??
		(await storedField(ctx, 'get_subdomain')) ??
		'';
	if (!subdomain) {
		throw new ConvexAPIError(
			'Convex deployment name (subdomain) is required for this call. deployments.list gives the names',
			400,
		);
	}
	return `https://${normalizeSubdomain(subdomain)}.convex.cloud/api`;
}

/**
 * A deploy key when there is one, else the connection's own token: Convex takes
 * team tokens and sign-ins on a deployment too.
 * https://docs.convex.dev/deployment-platform-api
 */
export async function resolveDeployKey(
	ctx: ConvexContext,
	inputDeployKey: string | undefined,
): Promise<string> {
	const deployKey =
		inputDeployKey || (await storedField(ctx, 'get_deploy_key')) || ctx.key;
	if (!deployKey) {
		throw new ConvexAPIError(
			'This call needs access to the deployment: connect Convex, or pass a deploy key in deployKey',
			400,
		);
	}
	return deployKey;
}

export const executeQueryBatch: ConvexEndpoints['executeQueryBatch'] = async (
	ctx,
	input,
) => {
	const baseUrl = await resolveDeploymentUrl(
		ctx,
		input.subdomain,
		input.deploymentUrl,
	);
	const deployKey = await resolveDeployKey(ctx, input.deployKey);

	const response = await makeConvexRequest<
		ConvexEndpointOutputs['executeQueryBatch']
	>('/query_batch', deployKey, {
		method: 'POST',
		baseUrl,
		authScheme: 'convex',
		repeatable: true,
		body: {
			queries: input.queries.map((query) => ({
				path: query.path,
				args: query.args,
				...(query.format ? { format: query.format } : {}),
			})),
		},
	});

	await logEventFromContext(
		ctx,
		'convex.deployment.executeQueryBatch',
		{ queries: input.queries.map((query) => query.path) },
		'completed',
	);
	return response;
};

export const getQueryTimestamp: ConvexEndpoints['queryTimestamp'] = async (
	ctx,
	input,
) => {
	const baseUrl = await resolveDeploymentUrl(
		ctx,
		input.subdomain,
		input.deploymentUrl,
	);
	const deployKey = await resolveDeployKey(ctx, input.deployKey);

	const response = await makeConvexRequest<
		ConvexEndpointOutputs['queryTimestamp']
	>('/query_ts', deployKey, {
		method: 'POST',
		baseUrl,
		authScheme: 'convex',
		repeatable: true,
	});

	await logEventFromContext(
		ctx,
		'convex.deployment.queryTimestamp',
		{ subdomain: input.subdomain },
		'completed',
	);
	return response;
};

export const listLogStreams: ConvexEndpoints['logStreamsList'] = async (
	ctx,
	input,
) => {
	const baseUrl = await resolveDeploymentUrl(
		ctx,
		input.subdomain,
		input.deploymentUrl,
	);
	const deployKey = await resolveDeployKey(ctx, input.deployKey);

	const response = await makeConvexRequest<
		ConvexEndpointOutputs['logStreamsList']
	>('/v1/list_log_streams', deployKey, {
		method: 'GET',
		baseUrl,
		authScheme: 'convex',
	});

	await logEventFromContext(
		ctx,
		'convex.deployment.logStreams',
		{ subdomain: input.subdomain },
		'completed',
	);
	return response;
};

export const DeploymentScopedEndpoints = {
	executeQueryBatch,
	getQueryTimestamp,
	listLogStreams,
} as const;
