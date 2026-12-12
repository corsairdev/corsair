// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'channels.list': define(
		'GET',
		'/channels',
		{},
		z.union([
			z.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							acknowledgment_enabled: z.boolean().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					)
					.nullish(),
				message: z.string().nullish(),
			}),
			z.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					acknowledgment_enabled: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		]),
		{},
	),
	'channels.get': define(
		'GET',
		'/channels/{channelId}',
		{ channelId: z.uuid() },
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					acknowledgment_enabled: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			message: z.string().nullish(),
			success: z.boolean().nullish(),
		}),
		{},
	),
	'channels.create': define(
		'POST',
		'/channels',
		{
			body: z.strictObject({
				name: z.string().min(1),
				description: z.string().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					acknowledgment_enabled: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			message: z.string().nullish(),
			success: z.boolean().nullish(),
		}),
		{ body: 'body' },
	),
	'channels.update': define(
		'PUT',
		'/channels/{channelId}',
		{
			channelId: z.uuid(),
			body: z.strictObject({
				name: z.string().min(1),
				description: z.string().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					acknowledgment_enabled: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			message: z.string().nullish(),
			success: z.boolean().nullish(),
		}),
		{ body: 'body' },
	),
	'channels.delete': define(
		'DELETE',
		'/channels/{channelId}',
		{ channelId: z.uuid() },
		z.looseObject({
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'notifications.send': define(
		'POST',
		'/notifications/send',
		{
			body: z.strictObject({
				channel_id: z.uuid(),
				content: z.string().min(1),
				acknowledgment_required: z.boolean().optional(),
			}),
		},
		z.looseObject({
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
} as const;
export const endpoints = {
	channels: {
		list: operations['channels.list'].endpoint,
		get: operations['channels.get'].endpoint,
		create: operations['channels.create'].endpoint,
		update: operations['channels.update'].endpoint,
		delete: operations['channels.delete'].endpoint,
	},
	notifications: {
		send: operations['notifications.send'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'channels.list': {
		input: operations['channels.list'].input,
		output: operations['channels.list'].output,
	},
	'channels.get': {
		input: operations['channels.get'].input,
		output: operations['channels.get'].output,
	},
	'channels.create': {
		input: operations['channels.create'].input,
		output: operations['channels.create'].output,
	},
	'channels.update': {
		input: operations['channels.update'].input,
		output: operations['channels.update'].output,
	},
	'channels.delete': {
		input: operations['channels.delete'].input,
		output: operations['channels.delete'].output,
	},
	'notifications.send': {
		input: operations['notifications.send'].input,
		output: operations['notifications.send'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'channels.list': {
		riskLevel: 'read',
		description: 'List the channels available to the API token.',
	},
	'channels.get': {
		riskLevel: 'read',
		description: 'Get a channel by its UUID.',
	},
	'channels.create': {
		riskLevel: 'write',
		description:
			'Create a notification channel with a name and optional description.',
	},
	'channels.update': {
		riskLevel: 'write',
		description: 'Change a channel name or description.',
	},
	'channels.delete': {
		riskLevel: 'destructive',
		description: 'Delete the notification channel identified by its UUID.',
	},
	'notifications.send': {
		riskLevel: 'destructive',
		description:
			'Send a push notification to the channel subscribers. Paid plans support acknowledgment and may retry delivery up to five times.',
	},
} as const;
