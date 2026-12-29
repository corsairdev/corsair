import { makeSentryRequest } from '../client';
import type { SentryContext } from '../index';
import {
	alertWorkflowsGet,
	alertWorkflowsList,
	deploysList,
	ownershipGet,
} from './triage';
import { SentryEndpointOutputSchemas as outputs } from './types';

const key = process.env.SENTRY_PERSONAL_TOKEN;
// These handlers only use the key and event logger. A database-free context skips event persistence.
const ctx = {
	key: key ?? '',
	$getAccountId: async () => 'test-account',
} as SentryContext;
if (!key)
	console.warn(
		'Skipping Sentry live reads because SENTRY_PERSONAL_TOKEN is missing.',
	);
const liveTest = key ? it : it.skip;
liveTest(
	'validates triage reads against the connected organization',
	async () => {
		const orgs = await makeSentryRequest<Array<{ slug: string }>>(
			'organizations/',
			key!,
		);
		const organizationSlug = process.env.SENTRY_ORG ?? orgs[0]?.slug;
		if (!organizationSlug)
			throw new Error('Set SENTRY_ORG to the test organization slug.');
		const orgPath = 'organizations/' + encodeURIComponent(organizationSlug);
		const projects = await makeSentryRequest<Array<{ slug: string }>>(
			orgPath + '/projects/',
			key!,
		);
		const projectSlug = process.env.SENTRY_PROJECT ?? projects[0]?.slug;
		if (!projectSlug)
			throw new Error(
				'The test organization needs a project for ownership.get.',
			);
		outputs.ownershipGet.parse(
			await ownershipGet(ctx, { organizationSlug, projectSlug }),
		);
		const workflows = outputs.alertWorkflowsList.parse(
			await alertWorkflowsList(ctx, { organizationSlug, perPage: 1 }),
		);
		if (workflows.items[0])
			outputs.alertWorkflowsGet.parse(
				await alertWorkflowsGet(ctx, {
					organizationSlug,
					workflowId: workflows.items[0].id,
				}),
			);
		const releases = await makeSentryRequest<Array<{ version: string }>>(
			orgPath + '/releases/',
			key!,
		);
		if (releases[0])
			outputs.deploysList.parse(
				await deploysList(ctx, {
					organizationSlug,
					version: releases[0].version,
				}),
			);
	},
);
