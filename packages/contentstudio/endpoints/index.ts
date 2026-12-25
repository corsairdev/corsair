import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { ContentstudioContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	contentstudioEndpointInputSchemas as inputs,
	contentstudioEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out.
const reason = (issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter((name) =>
		/^[A-Za-z][A-Za-z_]{1,40}$/.test(name),
	);
	return names.length
		? ' It does not take ' + names.slice(0, 5).join(', ') + '.'
		: '';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ContentstudioContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid ContentStudio ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty ContentStudio ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'ContentStudio accepted ' +
						id +
						', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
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

const account = { get: operation('account.get') };
const workspaces = {
	list: operation('workspaces.list'),
	create: operation('workspaces.create'),
	update: operation('workspaces.update'),
	setPublishing: operation('workspaces.setPublishing'),
	delete: operation('workspaces.delete'),
	getSettings: operation('workspaces.getSettings'),
	getLimits: operation('workspaces.getLimits'),
	pausePosting: operation('workspaces.pausePosting'),
	resumePosting: operation('workspaces.resumePosting'),
};
const accounts = {
	list: operation('accounts.list'),
	createConnectLink: operation('accounts.createConnectLink'),
	disconnect: operation('accounts.disconnect'),
};
const queue = {
	get: operation('queue.get'),
	replace: operation('queue.replace'),
	addSlot: operation('queue.addSlot'),
	removeSlot: operation('queue.removeSlot'),
	getOptimalTimes: operation('queue.getOptimalTimes'),
};
const posts = {
	list: operation('posts.list'),
	get: operation('posts.get'),
	create: operation('posts.create'),
	createDraft: operation('posts.createDraft'),
	update: operation('posts.update'),
	delete: operation('posts.delete'),
	review: operation('posts.review'),
	listComments: operation('posts.listComments'),
	addComment: operation('posts.addComment'),
	listFacebookBackgrounds: operation('posts.listFacebookBackgrounds'),
};
const labels = {
	list: operation('labels.list'),
	create: operation('labels.create'),
	update: operation('labels.update'),
	delete: operation('labels.delete'),
};
const campaigns = {
	list: operation('campaigns.list'),
	create: operation('campaigns.create'),
	update: operation('campaigns.update'),
	delete: operation('campaigns.delete'),
};
const categories = {
	list: operation('categories.list'),
	get: operation('categories.get'),
	create: operation('categories.create'),
	update: operation('categories.update'),
	delete: operation('categories.delete'),
	listSlots: operation('categories.listSlots'),
	addSlot: operation('categories.addSlot'),
	updateSlot: operation('categories.updateSlot'),
	deleteSlot: operation('categories.deleteSlot'),
};
const media = {
	list: operation('media.list'),
	addFromUrl: operation('media.addFromUrl'),
	setArchived: operation('media.setArchived'),
	move: operation('media.move'),
	delete: operation('media.delete'),
	listFolders: operation('media.listFolders'),
	createFolder: operation('media.createFolder'),
	renameFolder: operation('media.renameFolder'),
	deleteFolder: operation('media.deleteFolder'),
};
const approvalWorkflows = {
	list: operation('approvalWorkflows.list'),
	get: operation('approvalWorkflows.get'),
	create: operation('approvalWorkflows.create'),
	update: operation('approvalWorkflows.update'),
	setDefault: operation('approvalWorkflows.setDefault'),
	removeDefault: operation('approvalWorkflows.removeDefault'),
	delete: operation('approvalWorkflows.delete'),
	getJob: operation('approvalWorkflows.getJob'),
};
const shareLinks = {
	list: operation('shareLinks.list'),
	get: operation('shareLinks.get'),
	reveal: operation('shareLinks.reveal'),
	create: operation('shareLinks.create'),
	update: operation('shareLinks.update'),
	delete: operation('shareLinks.delete'),
	sendInvitations: operation('shareLinks.sendInvitations'),
};
const team = {
	list: operation('team.list'),
	invite: operation('team.invite'),
	update: operation('team.update'),
	getAccounts: operation('team.getAccounts'),
	setAccounts: operation('team.setAccounts'),
	remove: operation('team.remove'),
};
const rssAutomations = {
	list: operation('rssAutomations.list'),
	get: operation('rssAutomations.get'),
	checkFeed: operation('rssAutomations.checkFeed'),
	create: operation('rssAutomations.create'),
	update: operation('rssAutomations.update'),
	setActive: operation('rssAutomations.setActive'),
	pullNow: operation('rssAutomations.pullNow'),
	listPosts: operation('rssAutomations.listPosts'),
	listHistory: operation('rssAutomations.listHistory'),
	delete: operation('rssAutomations.delete'),
};
const evergreenAutomations = {
	list: operation('evergreenAutomations.list'),
	get: operation('evergreenAutomations.get'),
	create: operation('evergreenAutomations.create'),
	addPosts: operation('evergreenAutomations.addPosts'),
	setActive: operation('evergreenAutomations.setActive'),
	delete: operation('evergreenAutomations.delete'),
};
const inbox = {
	search: operation('inbox.search'),
	getSummary: operation('inbox.getSummary'),
	updateItems: operation('inbox.updateItems'),
	markRead: operation('inbox.markRead'),
	listMessages: operation('inbox.listMessages'),
	sendMessage: operation('inbox.sendMessage'),
	listNotes: operation('inbox.listNotes'),
	addNote: operation('inbox.addNote'),
	listComments: operation('inbox.listComments'),
	addComment: operation('inbox.addComment'),
	sendPrivateReply: operation('inbox.sendPrivateReply'),
	hideComment: operation('inbox.hideComment'),
	showComment: operation('inbox.showComment'),
	deleteComment: operation('inbox.deleteComment'),
	setReviewReply: operation('inbox.setReviewReply'),
	deleteReviewReply: operation('inbox.deleteReviewReply'),
	getContact: operation('inbox.getContact'),
	listTags: operation('inbox.listTags'),
	createTag: operation('inbox.createTag'),
	addTags: operation('inbox.addTags'),
	removeTag: operation('inbox.removeTag'),
};
const ai = {
	listImageModels: operation('ai.listImageModels'),
	generateImage: operation('ai.generateImage'),
	listVideoModels: operation('ai.listVideoModels'),
	estimateVideo: operation('ai.estimateVideo'),
	generateVideo: operation('ai.generateVideo'),
	listCarouselTemplates: operation('ai.listCarouselTemplates'),
	estimateCarousel: operation('ai.estimateCarousel'),
	generateCarousel: operation('ai.generateCarousel'),
	listJobs: operation('ai.listJobs'),
	getJob: operation('ai.getJob'),
	cancelJob: operation('ai.cancelJob'),
};
const brand = {
	get: operation('brand.get'),
	update: operation('brand.update'),
};
const analytics = {
	getSummary: operation('analytics.getSummary'),
	getAudienceGrowth: operation('analytics.getAudienceGrowth'),
	getEngagement: operation('analytics.getEngagement'),
	getImpressions: operation('analytics.getImpressions'),
	getPublishingBehaviour: operation('analytics.getPublishingBehaviour'),
	getDemographics: operation('analytics.getDemographics'),
	getAudienceLocation: operation('analytics.getAudienceLocation'),
	getHashtags: operation('analytics.getHashtags'),
	listTopPosts: operation('analytics.listTopPosts'),
	getPost: operation('analytics.getPost'),
	getReels: operation('analytics.getReels'),
	getInstagramStories: operation('analytics.getInstagramStories'),
	listTopTweets: operation('analytics.listTopTweets'),
	getTweet: operation('analytics.getTweet'),
	getPin: operation('analytics.getPin'),
	listTopPins: operation('analytics.listTopPins'),
	getYouTubeVideo: operation('analytics.getYouTubeVideo'),
	getYouTubeWatchTime: operation('analytics.getYouTubeWatchTime'),
	getBusinessReviews: operation('analytics.getBusinessReviews'),
	getCampaignSummary: operation('analytics.getCampaignSummary'),
	listCampaignPosts: operation('analytics.listCampaignPosts'),
};
const ads = {
	listAccounts: operation('ads.listAccounts'),
	getSummary: operation('ads.getSummary'),
	listCampaigns: operation('ads.listCampaigns'),
	listAds: operation('ads.listAds'),
	getPerformanceOverTime: operation('ads.getPerformanceOverTime'),
	listKeywords: operation('ads.listKeywords'),
};
const competitors = {
	search: operation('competitors.search'),
	listReports: operation('competitors.listReports'),
	getReport: operation('competitors.getReport'),
	createReport: operation('competitors.createReport'),
	updateReport: operation('competitors.updateReport'),
	deleteReport: operation('competitors.deleteReport'),
	compare: operation('competitors.compare'),
	getFollowerGrowth: operation('competitors.getFollowerGrowth'),
	listTopPosts: operation('competitors.listTopPosts'),
};
const analyticsLinks = {
	list: operation('analyticsLinks.list'),
	create: operation('analyticsLinks.create'),
	delete: operation('analyticsLinks.delete'),
};
const reports = {
	list: operation('reports.list'),
	listOptions: operation('reports.listOptions'),
	get: operation('reports.get'),
	create: operation('reports.create'),
	delete: operation('reports.delete'),
};
const reportSchedules = {
	list: operation('reportSchedules.list'),
	get: operation('reportSchedules.get'),
	create: operation('reportSchedules.create'),
	setActive: operation('reportSchedules.setActive'),
	runNow: operation('reportSchedules.runNow'),
	delete: operation('reportSchedules.delete'),
};
const webhookEndpoints = {
	listEventTypes: operation('webhookEndpoints.listEventTypes'),
	list: operation('webhookEndpoints.list'),
	create: operation('webhookEndpoints.create'),
	update: operation('webhookEndpoints.update'),
	delete: operation('webhookEndpoints.delete'),
};

export const endpoints = {
	account,
	workspaces,
	accounts,
	queue,
	posts,
	labels,
	campaigns,
	categories,
	media,
	approvalWorkflows,
	shareLinks,
	team,
	rssAutomations,
	evergreenAutomations,
	inbox,
	ai,
	brand,
	analytics,
	ads,
	competitors,
	analyticsLinks,
	reports,
	reportSchedules,
	webhookEndpoints,
};
