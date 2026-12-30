import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { FourthwallContext } from '../index';
import {
	addDigitalFile,
	fileMeta,
	fileSchemas,
	sendThankYou,
	uploadMedia,
	uploadPostImage,
} from './files';
import { routes } from './routes';
import {
	fourthwallEndpointInputSchemas as inputs,
	fourthwallEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

const place = (issue?: { path: PropertyKey[] }) =>
	issue?.path.map(String).join('.') || 'request';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FourthwallContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Fourthwall ' +
					id +
					' input at ' +
					place(input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Fourthwall ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Fourthwall accepted ' +
						id +
						', but its reply was unexpected at ') +
					place(output.error?.issues[0]) +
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
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

export const endpoints = {
	shop: {
		get: operation('shop.get'),
		getContactInfo: operation('shop.getContactInfo'),
		getProSubscription: operation('shop.getProSubscription'),
		getPublicToken: operation('shop.getPublicToken'),
	},
	dns: { get: operation('dns.get'), validate: operation('dns.validate') },
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		getInventory: operation('products.getInventory'),
		create: operation('products.create'),
		createAndPublish: operation('products.createAndPublish'),
		setState: operation('products.setState'),
		setAvailability: operation('products.setAvailability'),
		archive: operation('products.archive'),
		addImages: operation('products.addImages'),
		removeImages: operation('products.removeImages'),
		removeDigitalFile: operation('products.removeDigitalFile'),
		addDigitalFile: addDigitalFile,
	},
	productTemplates: {
		list: operation('productTemplates.list'),
		get: operation('productTemplates.get'),
		search: operation('productTemplates.search'),
		searchFamilies: operation('productTemplates.searchFamilies'),
		listByCategory: operation('productTemplates.listByCategory'),
	},
	customizations: { create: operation('customizations.create') },
	collections: {
		list: operation('collections.list'),
		get: operation('collections.get'),
		listProducts: operation('collections.listProducts'),
		create: operation('collections.create'),
		update: operation('collections.update'),
		setProducts: operation('collections.setProducts'),
		setAvailability: operation('collections.setAvailability'),
	},
	orders: {
		list: operation('orders.list'),
		get: operation('orders.get'),
		getByFriendlyId: operation('orders.getByFriendlyId'),
		markDownloaded: operation('orders.markDownloaded'),
		markDownloadedByFriendlyId: operation('orders.markDownloadedByFriendlyId'),
	},
	fulfillments: { create: operation('fulfillments.create') },
	carts: { create: operation('carts.create'), get: operation('carts.get') },
	externalOrders: {
		list: operation('externalOrders.list'),
		get: operation('externalOrders.get'),
		preview: operation('externalOrders.preview'),
		create: operation('externalOrders.create'),
		previewCancel: operation('externalOrders.previewCancel'),
		cancel: operation('externalOrders.cancel'),
	},
	promotions: {
		list: operation('promotions.list'),
		get: operation('promotions.get'),
		create: operation('promotions.create'),
		update: operation('promotions.update'),
	},
	donations: {
		list: operation('donations.list'),
		get: operation('donations.get'),
	},
	thankYous: {
		listContributions: operation('thankYous.listContributions'),
		get: operation('thankYous.get'),
		send: sendThankYou,
	},
	mailingList: { list: operation('mailingList.list') },
	gifting: {
		getConfig: operation('gifting.getConfig'),
		setConfig: operation('gifting.setConfig'),
		createCheckout: operation('gifting.createCheckout'),
		getDraw: operation('gifting.getDraw'),
		finishDraw: operation('gifting.finishDraw'),
		getPurchase: operation('gifting.getPurchase'),
	},
	streaming: {
		get: operation('streaming.get'),
		start: operation('streaming.start'),
		end: operation('streaming.end'),
	},
	giveaways: {
		create: operation('giveaways.create'),
		finish: operation('giveaways.finish'),
		setCheckoutOffer: operation('giveaways.setCheckoutOffer'),
		disableCheckoutOffer: operation('giveaways.disableCheckoutOffer'),
	},
	giveawayLinks: {
		list: operation('giveawayLinks.list'),
		get: operation('giveawayLinks.get'),
		create: operation('giveawayLinks.create'),
	},
	samples: {
		getBalance: operation('samples.getBalance'),
		createCheckout: operation('samples.createCheckout'),
	},
	reports: { list: operation('reports.list'), get: operation('reports.get') },
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
	webhookEvents: {
		list: operation('webhookEvents.list'),
		get: operation('webhookEvents.get'),
	},
	members: {
		list: operation('members.list'),
		get: operation('members.get'),
		setAnalyticsTags: operation('members.setAnalyticsTags'),
	},
	tiers: {
		list: operation('tiers.list'),
		get: operation('tiers.get'),
		create: operation('tiers.create'),
		update: operation('tiers.update'),
	},
	posts: {
		list: operation('posts.list'),
		get: operation('posts.get'),
		draftText: operation('posts.draftText'),
		createText: operation('posts.createText'),
		updateText: operation('posts.updateText'),
		draftPoll: operation('posts.draftPoll'),
		createPoll: operation('posts.createPoll'),
		updatePoll: operation('posts.updatePoll'),
		draftImage: operation('posts.draftImage'),
		createImage: operation('posts.createImage'),
		updateImage: operation('posts.updateImage'),
		draftVideoEmbed: operation('posts.draftVideoEmbed'),
		createVideoEmbed: operation('posts.createVideoEmbed'),
		updateVideoEmbed: operation('posts.updateVideoEmbed'),
		draftAudio: operation('posts.draftAudio'),
		createAudio: operation('posts.createAudio'),
		updateAudio: operation('posts.updateAudio'),
		draftVideo: operation('posts.draftVideo'),
		createVideo: operation('posts.createVideo'),
		updateVideo: operation('posts.updateVideo'),
		pin: operation('posts.pin'),
		unpin: operation('posts.unpin'),
		delete: operation('posts.delete'),
		uploadImage: uploadPostImage,
	},
	postTags: {
		list: operation('postTags.list'),
		get: operation('postTags.get'),
		create: operation('postTags.create'),
		update: operation('postTags.update'),
		setPosts: operation('postTags.setPosts'),
		delete: operation('postTags.delete'),
	},
	postSeries: {
		list: operation('postSeries.list'),
		get: operation('postSeries.get'),
		create: operation('postSeries.create'),
		update: operation('postSeries.update'),
		delete: operation('postSeries.delete'),
	},
	media: { uploadImage: uploadMedia },
};
