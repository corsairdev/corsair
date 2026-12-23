import { z } from 'zod';
import { operation } from './operation';

// Records can include account-specific fields beyond those in the examples.
const text = z.string().min(1),
	id = z.union([text, z.int()]),
	num = z.union([z.number(), text]),
	flag = z.boolean();

import { FileInputSchema } from 'corsair/http';

const resource = z.looseObject({
	id,
	type: text,
	attributes: z
		.looseObject({ title: z.string().nullish(), status: z.string().nullish() })
		.nullish(),
});
const one = z.looseObject({ data: resource });
const many = z.looseObject({
	data: resource.array(),
	meta: z
		.looseObject({ currentPage: num.nullish(), totalPages: num.nullish() })
		.nullish(),
});
const destination = z.url().refine((v) => new URL(v).password !== '***');

export const operations = {
	'account.get': operation(
		'account.get',
		'read',
		'GET',
		'',
		z.strictObject({}),
		one,
		'Get authenticated user.',
		'',
	),
	'analytics.show': operation(
		'analytics.show',
		'read',
		'GET',
		'/analytics/:id',
		z.strictObject({
			id: id,
			start_date: z.string().optional(),
			end_date: z.string().optional(),
		}),
		one,
		'Get show analytics.',
		'',
	),
	'analytics.episodes': operation(
		'analytics.episodes',
		'read',
		'GET',
		'/analytics/:id/episodes',
		z.strictObject({
			id: id,
			start_date: z.string().optional(),
			end_date: z.string().optional(),
		}),
		one,
		'Get all episode analytics.',
		'',
	),
	'analytics.episode': operation(
		'analytics.episode',
		'read',
		'GET',
		'/analytics/episodes/:id',
		z.strictObject({
			id: id,
			start_date: z.string().optional(),
			end_date: z.string().optional(),
		}),
		one,
		'Get single episode analytics.',
		'',
	),
	'episodes.list': operation(
		'episodes.list',
		'read',
		'GET',
		'/episodes',
		z.strictObject({
			show_id: id.optional(),
			query: z.string().optional(),
			status: z.enum(['draft', 'scheduled', 'published']).optional(),
			order: z.string().optional(),
			page: num.optional(),
			per: num.optional(),
		}),
		many,
		'Get episodes.',
		'',
	),
	'episodes.get': operation(
		'episodes.get',
		'read',
		'GET',
		'/episodes/:id',
		z.strictObject({ id: id }),
		one,
		'Get an episode.',
		'',
	),
	'media.upload': operation(
		'media.upload',
		'write',
		'GET',
		'/episodes/authorize_upload',
		z.strictObject({ file: FileInputSchema }),
		one,
		'Upload audio or video and return the hosted URL for an episode.',
		'upload',
	),
	'episodes.create': operation(
		'episodes.create',
		'write',
		'POST',
		'/episodes',
		z.strictObject({
			show_id: id,
			audio_url: z.string().optional(),
			transcript_text: z.string().optional(),
			author: z.string().optional(),
			description: z.string().optional(),
			explicit: flag.optional(),
			image_url: z.string().optional(),
			video_thumbnail_url: z.string().optional(),
			keywords: z.string().optional(),
			number: num.optional(),
			season: num.optional(),
			summary: z.string().optional(),
			type: z.string().optional(),
			title: z.string().optional(),
			alternate_url: z.string().optional(),
			video_url: z.string().optional(),
			youtube_url: z.string().optional(),
			email_notifications: flag.optional(),
			increment_number: flag.optional(),
		}),
		one,
		'Create a draft episode. Use episodes.publish to release it.',
		'episode',
	),
	'episodes.update': operation(
		'episodes.update',
		'destructive',
		'PATCH',
		'/episodes/:id',
		z.strictObject({
			id: id,
			audio_url: z.string().optional(),
			transcript_text: z.string().optional(),
			author: z.string().optional(),
			description: z.string().optional(),
			explicit: flag.optional(),
			image_url: z.string().optional(),
			video_thumbnail_url: z.string().optional(),
			keywords: z.string().optional(),
			number: num.optional(),
			season: num.optional(),
			summary: z.string().optional(),
			type: z.string().optional(),
			title: z.string().optional(),
			alternate_url: z.string().optional(),
			video_url: z.string().optional(),
			youtube_url: z.string().optional(),
			email_notifications: flag.optional(),
		}),
		one,
		'Update an episode including media replacement and notification preferences.',
		'episode',
	),
	'episodes.publish': operation(
		'episodes.publish',
		'destructive',
		'PATCH',
		'/episodes/:id/publish',
		z.strictObject({
			id: id,
			status: z.enum(['draft', 'scheduled', 'published']),
			published_at: z.string().optional(),
		}),
		one,
		'Publish, schedule, or unpublish an episode.',
		'episode',
	),
	'shows.list': operation(
		'shows.list',
		'read',
		'GET',
		'/shows',
		z.strictObject({
			private: flag.optional(),
			query: z.string().optional(),
			page: num.optional(),
			per: num.optional(),
		}),
		many,
		'Get shows.',
		'',
	),
	'shows.get': operation(
		'shows.get',
		'read',
		'GET',
		'/shows/:id',
		z.strictObject({ id: id }),
		one,
		'Get a show.',
		'',
	),
	'shows.update': operation(
		'shows.update',
		'write',
		'PATCH',
		'/shows/:id',
		z.strictObject({
			id: id,
			author: z.string().optional(),
			category: z.string().optional(),
			copyright: z.string().optional(),
			description: z.string().optional(),
			explicit: flag.optional(),
			image_url: z.string().optional(),
			keywords: z.string().optional(),
			language: z.string().optional(),
			owner_email: z.string().optional(),
			secondary_category: z.string().optional(),
			show_type: z.string().optional(),
			title: z.string().optional(),
			time_zone: z.string().optional(),
			website: z.string().optional(),
		}),
		one,
		'Update a show.',
		'show',
	),
	'subscribers.list': operation(
		'subscribers.list',
		'read',
		'GET',
		'/subscribers',
		z.strictObject({
			show_id: id,
			query: z.string().optional(),
			activated: flag.optional(),
			page: num.optional(),
			per: num.optional(),
		}),
		many,
		'Get a list of subscribers.',
		'',
	),
	'subscribers.get': operation(
		'subscribers.get',
		'read',
		'GET',
		'/subscribers/:id',
		z.strictObject({ id: id }),
		one,
		'Retrieve a single private podcast subscriber.',
		'',
	),
	'subscribers.create': operation(
		'subscribers.create',
		'destructive',
		'POST',
		'/subscribers',
		z.strictObject({
			show_id: id,
			email: z.email(),
			skip_welcome_email: flag.optional(),
		}),
		one,
		'Create a single subscriber and grant access. Sends a welcome email unless disabled.',
		'',
	),
	'subscribers.createBatch': operation(
		'subscribers.createBatch',
		'destructive',
		'POST',
		'/subscribers/batch',
		z.strictObject({
			show_id: id,
			emails: z.email().array().min(1),
			skip_welcome_email: flag.optional(),
		}),
		many,
		'Create multiple subscribers and grant access. Sends a welcome email unless disabled.',
		'',
	),
	'subscribers.update': operation(
		'subscribers.update',
		'destructive',
		'PATCH',
		'/subscribers/:id',
		z.strictObject({ id: id, email: z.email() }),
		one,
		'Update a single subscriber.',
		'subscriber',
	),
	'subscribers.deleteByEmail': operation(
		'subscribers.deleteByEmail',
		'destructive',
		'DELETE',
		'/subscribers',
		z.strictObject({ show_id: id, email: z.email() }),
		one,
		'Delete a single subscriber by email address.',
		'',
	),
	'subscribers.delete': operation(
		'subscribers.delete',
		'destructive',
		'DELETE',
		'/subscribers/:id',
		z.strictObject({ id: id }),
		one,
		'Delete a single subscriber by ID.',
		'',
	),
	'webhooks.list': operation(
		'webhooks.list',
		'read',
		'GET',
		'/webhooks',
		z.strictObject({ show_id: id }),
		many,
		'Get webhooks.',
		'',
	),
	'webhooks.subscribe': operation(
		'webhooks.subscribe',
		'destructive',
		'POST',
		'/webhooks',
		z.strictObject({
			event_name: z.enum([
				'episode_created',
				'episode_published',
				'subscriber_created',
				'subscriber_deleted',
			]),
			show_id: id,
			url: destination,
		}),
		one,
		'Subscribe to webhook for this show.',
		'',
	),
	'webhooks.unsubscribe': operation(
		'webhooks.unsubscribe',
		'destructive',
		'DELETE',
		'/webhooks/:id',
		z.strictObject({ id: id }),
		one,
		'Unsubscribe from webhook for this show.',
		'',
	),
	'episodes.editDetails': operation(
		'episodes.editDetails',
		'write',
		'PATCH',
		'/episodes/:id',
		z.strictObject({
			id,
			title: text.optional(),
			description: z.string().optional(),
			summary: z.string().optional(),
			author: z.string().optional(),
			transcript_text: z.string().optional(),
		}),
		one,
		'Edit episode text without changing media or notifications.',
		'episode',
	),
};
export const transistorEndpoints = {
	account: { get: operations['account.get'].endpoint },
	analytics: {
		show: operations['analytics.show'].endpoint,
		episodes: operations['analytics.episodes'].endpoint,
		episode: operations['analytics.episode'].endpoint,
	},
	episodes: {
		list: operations['episodes.list'].endpoint,
		get: operations['episodes.get'].endpoint,
		create: operations['episodes.create'].endpoint,
		update: operations['episodes.update'].endpoint,
		publish: operations['episodes.publish'].endpoint,
		editDetails: operations['episodes.editDetails'].endpoint,
	},
	media: { upload: operations['media.upload'].endpoint },
	shows: {
		list: operations['shows.list'].endpoint,
		get: operations['shows.get'].endpoint,
		update: operations['shows.update'].endpoint,
	},
	subscribers: {
		list: operations['subscribers.list'].endpoint,
		get: operations['subscribers.get'].endpoint,
		create: operations['subscribers.create'].endpoint,
		createBatch: operations['subscribers.createBatch'].endpoint,
		update: operations['subscribers.update'].endpoint,
		deleteByEmail: operations['subscribers.deleteByEmail'].endpoint,
		delete: operations['subscribers.delete'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		subscribe: operations['webhooks.subscribe'].endpoint,
		unsubscribe: operations['webhooks.unsubscribe'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const transistorEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const transistorEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const transistorEndpointInputSchemas = project('input');
export const transistorEndpointOutputSchemas = project('output');
