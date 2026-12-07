import type { z } from 'zod';
import type { TwentyFirstContext } from '..';
import { requestTwentyFirst } from '../client';
import {
	additionalEndpoints,
	additionalMeta,
	additionalSchemas,
} from './additional';
import {
	TwentyFirstEndpointInputSchemas as inputs,
	TwentyFirstEndpointOutputSchemas as outputs,
} from './types';

async function get(
	ctx: TwentyFirstContext,
	input: z.input<typeof inputs.getAccount>,
) {
	inputs.getAccount.parse(input);
	return requestTwentyFirst(
		ctx.key,
		{ method: 'GET', url: '/me' },
		outputs.getAccount,
	);
}

async function search(
	ctx: TwentyFirstContext,
	input: z.input<typeof inputs.searchComponents>,
) {
	const args = inputs.searchComponents.parse(input);
	return requestTwentyFirst(
		ctx.key,
		{ method: 'GET', url: '/components/search', query: args },
		outputs.searchComponents,
	);
}

async function getInstallPackage(
	ctx: TwentyFirstContext,
	input: z.input<typeof inputs.getInstallPackage>,
) {
	const args = inputs.getInstallPackage.parse(input);
	return requestTwentyFirst(
		ctx.key,
		{ method: 'GET', url: '/components/install/{username}/{slug}', path: args },
		outputs.getInstallPackage,
	);
}

export const endpoints = {
	...additionalEndpoints,
	account: { ...additionalEndpoints.account, get },
	components: { ...additionalEndpoints.components, search, getInstallPackage },
} as const;

export const endpointSchemas = {
	...additionalSchemas,
	'account.get': { input: inputs.getAccount, output: outputs.getAccount },
	'components.search': {
		input: inputs.searchComponents,
		output: outputs.searchComponents,
	},
	'components.getInstallPackage': {
		input: inputs.getInstallPackage,
		output: outputs.getInstallPackage,
	},
} as const;

export const endpointMeta = {
	...additionalMeta,
	'account.get': {
		riskLevel: 'read',
		description:
			'Get the caller’s identity, plan, and remaining request quota.',
	},
	'components.search': {
		riskLevel: 'read',
		description: 'Search the 21st component catalog or your team library.',
	},
	'components.getInstallPackage': {
		riskLevel: 'read',
		description: 'Retrieve component source files and dependency metadata.',
	},
} as const;
