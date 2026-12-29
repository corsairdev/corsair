import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { Base44Context } from '../index';
import { routes } from './routes';
import {
	base44EndpointInputSchemas as inputs,
	base44EndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// An unexpected field is named when it looks like a field name. An email address or a sentence never is.
function where(issue?: z.core.$ZodIssue) {
	const extra =
		issue?.code === 'unrecognized_keys' ? issue.keys.slice(0, 1) : [];
	return place([...(issue?.path ?? []), ...extra])
		.filter(
			(part) =>
				typeof part === 'number' || /^[A-Za-z_][\w-]{0,63}$/.test(String(part)),
		)
		.join('.');
}
// An undefined field was left out. Sent on, it could clear a saved value, or turn a filter into every record.
function defined<T>(value: T): T {
	if (Array.isArray(value)) return value.map(defined) as T;
	// Files and other objects with a class stay as they are.
	if (
		!value ||
		typeof value !== 'object' ||
		![Object.prototype, null].includes(Object.getPrototypeOf(value))
	)
		return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, part]) => part !== undefined)
			.map(([name, part]) => [name, defined(part)]),
	) as T;
}
// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['metadata', 'data', 'query', 'secrets']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return end < 0 ? path : path.slice(0, end + 1);
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<Base44Context, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(defined(args));
		if (!input.success)
			throw new Error(
				'Invalid Base44 ' +
					id +
					' input at ' +
					(where(input.error.issues[0]) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Base44 ' + id + ' response.'
					: 'Base44 accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	apps: {
		list: operation('apps.list'),
		get: operation('apps.get'),
		create: operation('apps.create'),
		build: operation('apps.build'),
		update: operation('apps.update'),
		updateAccess: operation('apps.updateAccess'),
		checkDelete: operation('apps.checkDelete'),
		remove: operation('apps.remove'),
		restore: operation('apps.restore'),
		remix: operation('apps.remix'),
		getRemixRequirements: operation('apps.getRemixRequirements'),
		deploy: operation('apps.deploy'),
		unpublish: operation('apps.unpublish'),
		requestDeploy: operation('apps.requestDeploy'),
		deployBuiltSite: operation('apps.deployBuiltSite'),
		getPreviewUrl: operation('apps.getPreviewUrl'),
		exportCode: operation('apps.exportCode'),
		getApiReference: operation('apps.getApiReference'),
		setLogo: operation('apps.setLogo'),
		generateLogo: operation('apps.generateLogo'),
		setSocialImage: operation('apps.setSocialImage'),
		setSlug: operation('apps.setSlug'),
	},
	folders: {
		list: operation('folders.list'),
		create: operation('folders.create'),
		update: operation('folders.update'),
		remove: operation('folders.remove'),
		addApps: operation('folders.addApps'),
		removeApp: operation('folders.removeApp'),
	},
	chat: {
		send: operation('chat.send'),
		answer: operation('chat.answer'),
		list: operation('chat.list'),
		stop: operation('chat.stop'),
		undo: operation('chat.undo'),
		editAndResend: operation('chat.editAndResend'),
		getQueue: operation('chat.getQueue'),
		updateQueued: operation('chat.updateQueued'),
		removeQueued: operation('chat.removeQueued'),
		clearQueue: operation('chat.clearQueue'),
		reorderQueue: operation('chat.reorderQueue'),
		pauseQueue: operation('chat.pauseQueue'),
		resumeQueue: operation('chat.resumeQueue'),
	},
	checkpoints: {
		list: operation('checkpoints.list'),
		getFiles: operation('checkpoints.getFiles'),
		create: operation('checkpoints.create'),
		restore: operation('checkpoints.restore'),
		retryBuild: operation('checkpoints.retryBuild'),
	},
	branches: {
		list: operation('branches.list'),
		get: operation('branches.get'),
		getSyncStatus: operation('branches.getSyncStatus'),
		create: operation('branches.create'),
		updateFromMain: operation('branches.updateFromMain'),
		merge: operation('branches.merge'),
		remove: operation('branches.remove'),
		setMainProtection: operation('branches.setMainProtection'),
	},
	code: {
		listFiles: operation('code.listFiles'),
		getFile: operation('code.getFile'),
		getFiles: operation('code.getFiles'),
		search: operation('code.search'),
		saveFile: operation('code.saveFile'),
		removeFile: operation('code.removeFile'),
		editFile: operation('code.editFile'),
		runCommand: operation('code.runCommand'),
	},
	functions: {
		list: operation('functions.list'),
		getLogs: operation('functions.getLogs'),
		deploy: operation('functions.deploy'),
		remove: operation('functions.remove'),
	},
	secrets: {
		list: operation('secrets.list'),
		set: operation('secrets.set'),
		remove: operation('secrets.remove'),
	},
	entities: {
		list: operation('entities.list'),
		get: operation('entities.get'),
		create: operation('entities.create'),
		replace: operation('entities.replace'),
		remove: operation('entities.remove'),
	},
	records: {
		list: operation('records.list'),
		count: operation('records.count'),
		get: operation('records.get'),
		aggregate: operation('records.aggregate'),
		create: operation('records.create'),
		createMany: operation('records.createMany'),
		upsert: operation('records.upsert'),
		importCsv: operation('records.importCsv'),
		update: operation('records.update'),
		updateMany: operation('records.updateMany'),
		updateWhere: operation('records.updateWhere'),
		remove: operation('records.remove'),
		removeWhere: operation('records.removeWhere'),
		listDeleted: operation('records.listDeleted'),
		restore: operation('records.restore'),
		purge: operation('records.purge'),
	},
	dataHistory: {
		getStatus: operation('dataHistory.getStatus'),
		list: operation('dataHistory.list'),
		getSnapshot: operation('dataHistory.getSnapshot'),
		restore: operation('dataHistory.restore'),
		getRestore: operation('dataHistory.getRestore'),
	},
	users: {
		list: operation('users.list'),
		count: operation('users.count'),
		get: operation('users.get'),
		setRole: operation('users.setRole'),
		remove: operation('users.remove'),
		invite: operation('users.invite'),
		provision: operation('users.provision'),
		deprovision: operation('users.deprovision'),
	},
	collaborators: {
		list: operation('collaborators.list'),
		remove: operation('collaborators.remove'),
	},
	accessRequests: {
		list: operation('accessRequests.list'),
		decide: operation('accessRequests.decide'),
	},
	groupShares: {
		list: operation('groupShares.list'),
		create: operation('groupShares.create'),
		update: operation('groupShares.update'),
		remove: operation('groupShares.remove'),
	},
	ownership: {
		getPending: operation('ownership.getPending'),
		check: operation('ownership.check'),
		start: operation('ownership.start'),
		transferToMember: operation('ownership.transferToMember'),
		cancel: operation('ownership.cancel'),
	},
	workflows: {
		list: operation('workflows.list'),
		get: operation('workflows.get'),
		validate: operation('workflows.validate'),
		create: operation('workflows.create'),
		update: operation('workflows.update'),
		archive: operation('workflows.archive'),
		restore: operation('workflows.restore'),
		setStatus: operation('workflows.setStatus'),
		run: operation('workflows.run'),
		listAllRuns: operation('workflows.listAllRuns'),
		listRuns: operation('workflows.listRuns'),
		getRun: operation('workflows.getRun'),
		cancelRun: operation('workflows.cancelRun'),
		getStats: operation('workflows.getStats'),
		listVersions: operation('workflows.listVersions'),
		getVersion: operation('workflows.getVersion'),
	},
	domains: {
		list: operation('domains.list'),
		get: operation('domains.get'),
		checkAvailability: operation('domains.checkAvailability'),
		listDnsRecords: operation('domains.listDnsRecords'),
		add: operation('domains.add'),
		link: operation('domains.link'),
		refreshStatus: operation('domains.refreshStatus'),
		unlink: operation('domains.unlink'),
		setRedirect: operation('domains.setRedirect'),
		remove: operation('domains.remove'),
		listRegistrations: operation('domains.listRegistrations'),
		setAutoRenew: operation('domains.setAutoRenew'),
	},
	redirects: {
		list: operation('redirects.list'),
		create: operation('redirects.create'),
		update: operation('redirects.update'),
		remove: operation('redirects.remove'),
	},
	emailDomains: {
		list: operation('emailDomains.list'),
		enable: operation('emailDomains.enable'),
		update: operation('emailDomains.update'),
		replace: operation('emailDomains.replace'),
		retry: operation('emailDomains.retry'),
		disable: operation('emailDomains.disable'),
	},
	emails: {
		list: operation('emails.list'),
		get: operation('emails.get'),
		getStats: operation('emails.getStats'),
		previewSystem: operation('emails.previewSystem'),
		customizeSystem: operation('emails.customizeSystem'),
		sendTest: operation('emails.sendTest'),
		remove: operation('emails.remove'),
	},
	analytics: {
		listEvents: operation('analytics.listEvents'),
		listProperties: operation('analytics.listProperties'),
		query: operation('analytics.query'),
		getTimeseries: operation('analytics.getTimeseries'),
		getBreakdown: operation('analytics.getBreakdown'),
		getUserStats: operation('analytics.getUserStats'),
	},
	seo: {
		getSettings: operation('seo.getSettings'),
		getScore: operation('seo.getScore'),
		getLastScan: operation('seo.getLastScan'),
		scan: operation('seo.scan'),
		fix: operation('seo.fix'),
		updateSettings: operation('seo.updateSettings'),
		updatePage: operation('seo.updatePage'),
		getSearchPerformance: operation('seo.getSearchPerformance'),
		getKeywordIdeas: operation('seo.getKeywordIdeas'),
		getCompetitorGap: operation('seo.getCompetitorGap'),
		getTopResults: operation('seo.getTopResults'),
	},
	security: {
		getScan: operation('security.getScan'),
		scan: operation('security.scan'),
		ignoreFinding: operation('security.ignoreFinding'),
		restoreFinding: operation('security.restoreFinding'),
		fixAccessRules: operation('security.fixAccessRules'),
		getHeaders: operation('security.getHeaders'),
		updateHeaders: operation('security.updateHeaders'),
	},
	sso: { get: operation('sso.get'), update: operation('sso.update') },
	assets: {
		list: operation('assets.list'),
		create: operation('assets.create'),
		upload: operation('assets.upload'),
		import: operation('assets.import'),
		rename: operation('assets.rename'),
		remove: operation('assets.remove'),
	},
	media: {
		listModels: operation('media.listModels'),
		generateImages: operation('media.generateImages'),
		generateVideo: operation('media.generateVideo'),
		getVideo: operation('media.getVideo'),
		generateSpeech: operation('media.generateSpeech'),
		generateMusic: operation('media.generateMusic'),
	},
	comments: {
		list: operation('comments.list'),
		create: operation('comments.create'),
		reply: operation('comments.reply'),
		resolve: operation('comments.resolve'),
		reopen: operation('comments.reopen'),
		update: operation('comments.update'),
		removeReply: operation('comments.removeReply'),
		removeThread: operation('comments.removeThread'),
	},
	github: {
		getConnection: operation('github.getConnection'),
		listOrganizations: operation('github.listOrganizations'),
		connect: operation('github.connect'),
		disconnect: operation('github.disconnect'),
		pull: operation('github.pull'),
		push: operation('github.push'),
		resolveConflicts: operation('github.resolveConflicts'),
		setAutoSync: operation('github.setAutoSync'),
	},
	connectors: {
		list: operation('connectors.list'),
		getStatus: operation('connectors.getStatus'),
		getFields: operation('connectors.getFields'),
		start: operation('connectors.start'),
		disconnect: operation('connectors.disconnect'),
	},
	payments: {
		getStripeStatus: operation('payments.getStripeStatus'),
		installStripe: operation('payments.installStripe'),
		removeStripe: operation('payments.removeStripe'),
		listProducts: operation('payments.listProducts'),
		getProduct: operation('payments.getProduct'),
		createProduct: operation('payments.createProduct'),
		updateProduct: operation('payments.updateProduct'),
		listPrices: operation('payments.listPrices'),
		createPrice: operation('payments.createPrice'),
		updatePrice: operation('payments.updatePrice'),
		getAnalytics: operation('payments.getAnalytics'),
		listTopCustomers: operation('payments.listTopCustomers'),
		listTransactions: operation('payments.listTransactions'),
		getTransaction: operation('payments.getTransaction'),
		exportTransactions: operation('payments.exportTransactions'),
		refund: operation('payments.refund'),
		getWixStatus: operation('payments.getWixStatus'),
		listWixPayouts: operation('payments.listWixPayouts'),
		getWixPayout: operation('payments.getWixPayout'),
		setWixTestMode: operation('payments.setWixTestMode'),
	},
	agents: {
		list: operation('agents.list'),
		get: operation('agents.get'),
		create: operation('agents.create'),
		replace: operation('agents.replace'),
		remove: operation('agents.remove'),
		listConversations: operation('agents.listConversations'),
		getConversation: operation('agents.getConversation'),
		getUsage: operation('agents.getUsage'),
		listMemories: operation('agents.listMemories'),
	},
	superagents: {
		create: operation('superagents.create'),
		listConversations: operation('superagents.listConversations'),
		openConversation: operation('superagents.openConversation'),
		getConversation: operation('superagents.getConversation'),
		send: operation('superagents.send'),
		listMemories: operation('superagents.listMemories'),
		removeMemory: operation('superagents.removeMemory'),
	},
	members: {
		list: operation('members.list'),
		setRole: operation('members.setRole'),
		setCreditLimit: operation('members.setCreditLimit'),
		setDefaultCreditLimit: operation('members.setDefaultCreditLimit'),
		remove: operation('members.remove'),
		invite: operation('members.invite'),
		resendInvitation: operation('members.resendInvitation'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		listMembers: operation('groups.listMembers'),
		addMembers: operation('groups.addMembers'),
		removeMembers: operation('groups.removeMembers'),
	},
	skills: {
		list: operation('skills.list'),
		get: operation('skills.get'),
		create: operation('skills.create'),
		update: operation('skills.update'),
		remove: operation('skills.remove'),
	},
	brands: {
		list: operation('brands.list'),
		get: operation('brands.get'),
		replace: operation('brands.replace'),
		remove: operation('brands.remove'),
		setDefault: operation('brands.setDefault'),
	},
	billing: {
		get: operation('billing.get'),
		listPlans: operation('billing.listPlans'),
	},
};
