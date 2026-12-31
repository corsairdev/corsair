// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';
import {
	acknowledgment,
	files,
	flag,
	id,
	job,
	page,
	perPage,
	project,
	requiredText,
	shot,
	tags,
	text,
	timestamp,
	user,
} from './shapes';

const operations = {
	'users.getCurrent': define('GET', '/user', {}, user, {}),
	'shots.list': define(
		'GET',
		'/user/shots',
		{ page: page, per_page: perPage },
		z.array(shot),
		{ query: ['page', 'per_page'] },
	),
	'shots.get': define('GET', '/shots/{id}', { id: id }, shot, {}),
	'shots.create': define(
		'POST',
		'/shots',
		{
			image: files,
			title: requiredText,
			description: text.optional(),
			low_profile: flag.optional(),
			scheduled_for: timestamp.optional(),
			tags: tags.optional(),
			team_id: id.optional(),
			rebound_source_id: id.optional(),
		},
		acknowledgment,
		{
			body: [
				'title',
				'description',
				'low_profile',
				'scheduled_for',
				'tags',
				'team_id',
				'rebound_source_id',
			],
			file: 'image',
		},
	),
	'shots.update': define(
		'PUT',
		'/shots/{id}',
		{
			id: id,
			title: requiredText.optional(),
			description: text.optional(),
			low_profile: flag.optional(),
			scheduled_for: timestamp.optional(),
			tags: tags.optional(),
			team_id: z.union([id, z.literal('')]).optional(),
		},
		shot,
		{
			body: [
				'title',
				'description',
				'low_profile',
				'scheduled_for',
				'tags',
				'team_id',
			],
		},
	),
	'shots.delete': define('DELETE', '/shots/{id}', { id: id }, shot, {}),
	'attachments.create': define(
		'POST',
		'/shots/{shot}/attachments',
		{ shot: id, file: files },
		acknowledgment,
		{ file: 'file' },
	),
	'attachments.delete': define(
		'DELETE',
		'/shots/{shot}/attachments/{id}',
		{ shot: id, id: id },
		acknowledgment,
		{},
	),
	'projects.list': define(
		'GET',
		'/user/projects',
		{ page: page, per_page: perPage },
		z.array(project),
		{ query: ['page', 'per_page'] },
	),
	'projects.create': define(
		'POST',
		'/projects',
		{ name: requiredText, description: text.optional() },
		project,
		{ body: ['name', 'description'] },
	),
	'projects.update': define(
		'PUT',
		'/projects/{id}',
		{ id: id, name: requiredText.optional(), description: text.optional() },
		project,
		{ body: ['name', 'description'] },
	),
	'projects.delete': define(
		'DELETE',
		'/projects/{id}',
		{ id: id },
		project,
		{},
	),
	'jobs.create': define(
		'POST',
		'/jobs',
		{
			organization_name: requiredText,
			title: requiredText,
			location: requiredText,
			link_to_apply: z.url({ protocol: /^https?$/ }),
			description: requiredText,
			active: flag.optional(),
			team: z.union([requiredText, id]).nullable().optional(),
			category: z
				.enum([
					'Graphic Designer',
					'UI/UX Designer',
					'Mobile Designer',
					'Web Designer',
					'Product Designer',
					'Creative Director',
					'Art Director',
					'Interaction Designer',
					'Motion Designer',
					'Illustrator',
					'Animator',
					'Brand Designer',
					'Mobile Developer',
					'Front-end Developer',
					'Other',
				])
				.nullable()
				.optional(),
			role_type: z
				.enum(['full-time', 'part-time', 'freelance', 'contract'])
				.nullable()
				.optional(),
			website: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional(),
			twitter: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional(),
			instagram: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional(),
			facebook: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional(),
			onsite_or_remote: flag.optional(),
			onsite_only: flag.optional(),
			remote_only: flag.optional(),
		},
		job,
		{
			body: [
				'organization_name',
				'title',
				'location',
				'link_to_apply',
				'description',
				'active',
				'team',
				'category',
				'role_type',
				'website',
				'twitter',
				'instagram',
				'facebook',
				'onsite_or_remote',
				'onsite_only',
				'remote_only',
			],
		},
	),
	'jobs.update': define(
		'PUT',
		'/jobs/{id}',
		{
			id: id,
			organization_name: requiredText.optional(),
			title: requiredText.optional(),
			location: requiredText.optional(),
			link_to_apply: z.url({ protocol: /^https?$/ }),
			description: requiredText,
			active: flag.optional(),
			team: z.union([requiredText, id]).nullable().optional(),
			category: z
				.enum([
					'Graphic Designer',
					'UI/UX Designer',
					'Mobile Designer',
					'Web Designer',
					'Product Designer',
					'Creative Director',
					'Art Director',
					'Interaction Designer',
					'Motion Designer',
					'Illustrator',
					'Animator',
					'Brand Designer',
					'Mobile Developer',
					'Front-end Developer',
					'Other',
				])
				.nullable()
				.optional(),
			role_type: z
				.enum(['full-time', 'part-time', 'freelance', 'contract'])
				.nullable()
				.optional(),
			website: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional(),
			twitter: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional(),
			instagram: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional(),
			facebook: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional(),
		},
		job,
		{
			body: [
				'organization_name',
				'title',
				'location',
				'link_to_apply',
				'description',
				'active',
				'team',
				'category',
				'role_type',
				'website',
				'twitter',
				'instagram',
				'facebook',
			],
		},
	),
	'jobs.get': define('GET', '/jobs/{id}', { id: id }, job, {}),
} as const;
export const endpoints = {
	users: {
		getCurrent: operations['users.getCurrent'].endpoint,
	},
	shots: {
		list: operations['shots.list'].endpoint,
		get: operations['shots.get'].endpoint,
		create: operations['shots.create'].endpoint,
		update: operations['shots.update'].endpoint,
		delete: operations['shots.delete'].endpoint,
	},
	attachments: {
		create: operations['attachments.create'].endpoint,
		delete: operations['attachments.delete'].endpoint,
	},
	projects: {
		list: operations['projects.list'].endpoint,
		create: operations['projects.create'].endpoint,
		update: operations['projects.update'].endpoint,
		delete: operations['projects.delete'].endpoint,
	},
	jobs: {
		create: operations['jobs.create'].endpoint,
		update: operations['jobs.update'].endpoint,
		get: operations['jobs.get'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'users.getCurrent': {
		input: operations['users.getCurrent'].input,
		output: operations['users.getCurrent'].output,
	},
	'shots.list': {
		input: operations['shots.list'].input,
		output: operations['shots.list'].output,
	},
	'shots.get': {
		input: operations['shots.get'].input,
		output: operations['shots.get'].output,
	},
	'shots.create': {
		input: operations['shots.create'].input,
		output: operations['shots.create'].output,
	},
	'shots.update': {
		input: operations['shots.update'].input,
		output: operations['shots.update'].output,
	},
	'shots.delete': {
		input: operations['shots.delete'].input,
		output: operations['shots.delete'].output,
	},
	'attachments.create': {
		input: operations['attachments.create'].input,
		output: operations['attachments.create'].output,
	},
	'attachments.delete': {
		input: operations['attachments.delete'].input,
		output: operations['attachments.delete'].output,
	},
	'projects.list': {
		input: operations['projects.list'].input,
		output: operations['projects.list'].output,
	},
	'projects.create': {
		input: operations['projects.create'].input,
		output: operations['projects.create'].output,
	},
	'projects.update': {
		input: operations['projects.update'].input,
		output: operations['projects.update'].output,
	},
	'projects.delete': {
		input: operations['projects.delete'].input,
		output: operations['projects.delete'].output,
	},
	'jobs.create': {
		input: operations['jobs.create'].input,
		output: operations['jobs.create'].output,
	},
	'jobs.update': {
		input: operations['jobs.update'].input,
		output: operations['jobs.update'].output,
	},
	'jobs.get': {
		input: operations['jobs.get'].input,
		output: operations['jobs.get'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'Read the currently authenticated user, their teams, and whether they can publish shots.',
	},
	'shots.list': {
		riskLevel: 'read',
		description:
			'Page through the authenticated user’s own shots. Dribbble’s API has no search and can’t read other people’s shots: to find those, search the web for pages on dribbble.com.',
	},
	'shots.get': {
		riskLevel: 'read',
		description:
			'Fetch a shot owned by the currently authenticated user, including its attachments and publishing details. Someone else’s shot answers 404, even a public one.',
	},
	'shots.create': {
		riskLevel: 'destructive',
		description:
			'Upload and publish a shot, or schedule its publication. Use a GIF, JPG, or PNG at 400 by 300 or 800 by 600 pixels, up to 8 MiB. Poll shots.get with the returned shotId after the upload is accepted.',
	},
	'shots.update': {
		riskLevel: 'destructive',
		description:
			'Edit a shot. Sending tags replaces the existing tag set. Send an empty team_id to remove the team association.',
	},
	'shots.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a shot.',
	},
	'attachments.create': {
		riskLevel: 'destructive',
		description:
			'Attach a file up to 10 MiB to a shot. Dribbble processes the attachment asynchronously.',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		description: 'Delete an attachment from a shot.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'Page through the authenticated user’s projects.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a portfolio project.',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Update a project’s name or description.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description: 'Delete a portfolio project.',
	},
	'jobs.create': {
		riskLevel: 'destructive',
		description:
			'Create a Dribbble job with a partner token. Setting active publishes the listing immediately.',
	},
	'jobs.update': {
		riskLevel: 'destructive',
		description:
			'Edit a partner job listing. Changing active can publish or remove it from search.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Get one job listing. This endpoint requires a Dribbble partner token.',
	},
} as const;
