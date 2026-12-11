// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'flipbooks.convert': define(
		'POST',
		'/rest',
		{
			body: z.strictObject({
				pdf: z.url({ protocol: /^https?$/ }),
				client_id: z.string().min(1).optional(),
				template: z.string().min(1).optional(),
				title: z.string().optional(),
				subtitle: z.string().optional(),
				description: z.string().optional(),
				private_note: z.string().optional(),
				tags: z.string().optional(),
				download: z.boolean().optional(),
				full_screen: z.boolean().optional(),
				share: z.boolean().optional(),
				prev_next: z.boolean().optional(),
				show_info: z.boolean().optional(),
				background_color: z
					.string()
					.regex(/^#?[a-f0-9]{6}$/i)
					.optional(),
				logo: z.url({ protocol: /^https?$/ }).optional(),
				page_effect: z
					.enum([
						'magazine',
						'book',
						'album',
						'notebook',
						'slideshow',
						'cards',
						'coverflow',
						'onepage',
						'fade',
					])
					.optional(),
				rtl: z.boolean().optional(),
				url_path: z
					.string()
					.regex(/^[\w-]+$/)
					.optional(),
				url_domain: z
					.string()
					.regex(/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i)
					.optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			thumbnail: z.string().nullish(),
			pdf: z.string().nullish(),
			meta: z
				.looseObject({
					num_pages: z.number().nullish(),
					aspect_ratio: z.number().nullish(),
				})
				.nullish(),
		}),
		{ auth: 'client_id', body: true },
	),
	'flipbooks.convertAsync': define(
		'POST',
		'/async',
		{
			body: z.strictObject({
				pdf: z.url({ protocol: /^https?$/ }),
				client_id: z.string().min(1).optional(),
				template: z.string().min(1).optional(),
				title: z.string().optional(),
				subtitle: z.string().optional(),
				description: z.string().optional(),
				private_note: z.string().optional(),
				tags: z.string().optional(),
				download: z.boolean().optional(),
				full_screen: z.boolean().optional(),
				share: z.boolean().optional(),
				prev_next: z.boolean().optional(),
				show_info: z.boolean().optional(),
				background_color: z
					.string()
					.regex(/^#?[a-f0-9]{6}$/i)
					.optional(),
				logo: z.url({ protocol: /^https?$/ }).optional(),
				page_effect: z
					.enum([
						'magazine',
						'book',
						'album',
						'notebook',
						'slideshow',
						'cards',
						'coverflow',
						'onepage',
						'fade',
					])
					.optional(),
				rtl: z.boolean().optional(),
				url_path: z
					.string()
					.regex(/^[\w-]+$/)
					.optional(),
				url_domain: z
					.string()
					.regex(/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i)
					.optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			thumbnail: z.string().nullish(),
			pdf: z.string().nullish(),
			meta: z
				.looseObject({
					num_pages: z.number().nullish(),
					aspect_ratio: z.number().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
		}),
		{ auth: 'client_id', body: true },
	),
	'flipbooks.get': define(
		'GET',
		'/flipbook-details',
		{ id: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			date: z.string().nullish(),
			title: z.string().nullish(),
			subtitle: z.string().nullish(),
			description: z.string().nullish(),
			private: z.string().nullish(),
			pages: z.number().nullish(),
			tags: z.string().nullish(),
			links: z
				.looseObject({
					custom: z.string().nullish(),
					base: z.string().nullish(),
					thumbnail: z.string().nullish(),
					pdf: z.string().nullish(),
				})
				.nullish(),
			oembed: z.looseObject({}).nullish(),
		}),
		{ auth: 'key', query: ['id'] },
	),
	'flipbooks.list': define(
		'GET',
		'/flipbook-list',
		{},
		z.array(
			z.looseObject({
				id: z.string().nullish(),
				date: z.string().nullish(),
				title: z.string().nullish(),
				subtitle: z.string().nullish(),
				description: z.string().nullish(),
				private: z.string().nullish(),
				pages: z.number().nullish(),
				size: z.number().nullish(),
				links: z
					.looseObject({
						custom: z.string().nullish(),
						base: z.string().nullish(),
						thumbnail: z.string().nullish(),
						pdf: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		{ auth: 'key' },
	),
	'flipbooks.updateDesign': define(
		'PATCH',
		'/flipbook-design',
		{
			body: z.strictObject({
				id: z.string().min(1),
				template: z.string().min(1).optional(),
				title: z.string().optional(),
				subtitle: z.string().optional(),
				description: z.string().optional(),
				private_note: z.string().optional(),
				tags: z.string().optional(),
				download: z.boolean().optional(),
				full_screen: z.boolean().optional(),
				share: z.boolean().optional(),
				prev_next: z.boolean().optional(),
				show_info: z.boolean().optional(),
				background_color: z
					.string()
					.regex(/^#?[a-f0-9]{6}$/i)
					.optional(),
				logo: z.url({ protocol: /^https?$/ }).optional(),
				page_effect: z
					.enum([
						'magazine',
						'book',
						'album',
						'notebook',
						'slideshow',
						'cards',
						'coverflow',
						'onepage',
						'fade',
					])
					.optional(),
				rtl: z.boolean().optional(),
				url_path: z
					.string()
					.regex(/^[\w-]+$/)
					.optional(),
				url_domain: z
					.string()
					.regex(/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i)
					.optional(),
			}),
		},
		z.looseObject({
			success: z.boolean().nullish(),
			code: z.number().nullish(),
			msg: z.string().nullish(),
		}),
		{ auth: 'key', body: true },
	),
	'flipbooks.delete': define(
		'POST',
		'/flipbook-delete',
		{ body: z.strictObject({ id: z.string().min(1) }) },
		z.looseObject({
			success: z.boolean().nullish(),
			code: z.number().nullish(),
			msg: z.string().nullish(),
		}),
		{ auth: 'key', body: true },
	),
	'flipbooks.setPublished': define(
		'POST',
		'/flipbook-publish',
		{ body: z.strictObject({ id: z.string().min(1), published: z.boolean() }) },
		z.looseObject({
			success: z.boolean().nullish(),
			code: z.number().nullish(),
			msg: z.string().nullish(),
			published: z.boolean().nullish(),
		}),
		{ auth: 'key', body: true },
	),
	'bookshelves.list': define(
		'GET',
		'/bookshelf-list',
		{},
		z.array(
			z.looseObject({
				id: z.string().nullish(),
				date: z.string().nullish(),
				title: z.string().nullish(),
				subtitle: z.string().nullish(),
				description: z.string().nullish(),
				flipbook_count: z.number().nullish(),
				links: z
					.looseObject({
						url: z.string().nullish(),
						thumbnail: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		{ auth: 'key' },
	),
	'bookshelves.listFlipbooks': define(
		'GET',
		'/bookshelf-flipbooks',
		{ id: z.string().min(1) },
		z.array(
			z.looseObject({
				id: z.string().nullish(),
				date: z.string().nullish(),
				title: z.string().nullish(),
				subtitle: z.string().nullish(),
				description: z.string().nullish(),
				pages: z.number().nullish(),
				position: z.number().nullish(),
				links: z
					.looseObject({
						custom: z.string().nullish(),
						base: z.string().nullish(),
						thumbnail: z.string().nullish(),
						pdf: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		{ auth: 'key', query: ['id'] },
	),
	'bookshelves.addFlipbook': define(
		'POST',
		'/bookshelf-add',
		{
			body: z.strictObject({
				id: z.string().min(1),
				flipbook_id: z.string().min(1),
				position: z.int().nonnegative().optional(),
			}),
		},
		z.looseObject({
			success: z.boolean().nullish(),
			code: z.number().nullish(),
			msg: z.string().nullish(),
		}),
		{ auth: 'key', body: true },
	),
	'bookshelves.removeFlipbook': define(
		'POST',
		'/bookshelf-remove',
		{
			body: z.strictObject({
				id: z.string().min(1),
				flipbook_id: z.string().min(1),
			}),
		},
		z.looseObject({
			success: z.boolean().nullish(),
			code: z.number().nullish(),
			msg: z.string().nullish(),
		}),
		{ auth: 'key', body: true },
	),
	'flipbooks.updateSocial': define(
		'POST',
		'/flipbook-social',
		{
			body: z.strictObject({
				id: z.string().min(1),
				title: z.string().optional(),
				description: z.string().optional(),
				thumbnail: z.url({ protocol: /^https?$/ }).optional(),
			}),
		},
		z.looseObject({ success: z.boolean().nullish() }),
		{ auth: 'key', body: true },
	),
	'bookshelves.updateSocial': define(
		'POST',
		'/bookshelf-social',
		{
			body: z.strictObject({
				id: z.string().min(1),
				title: z.string().optional(),
				description: z.string().optional(),
				thumbnail: z.url({ protocol: /^https?$/ }).optional(),
			}),
		},
		z.looseObject({ success: z.boolean().nullish() }),
		{ auth: 'key', body: true },
	),
	'access.configure': define(
		'POST',
		'/access-setup',
		{
			body: z
				.strictObject({
					name: z.string().min(1),
					type: z.enum(['flipbook', 'bookshelf']).optional(),
					mode: z.enum(['users', 'everyone', 'disabled']),
					text_user: z.string().optional(),
					text_password: z.string().optional(),
					password: z.string().optional(),
				})
				.refine(
					(input) => input.mode !== 'everyone' || Boolean(input.password),
					{ message: 'Everyone mode requires a password.' },
				),
		},
		z.looseObject({
			success: z.boolean().nullish(),
			code: z.number().nullish(),
			msg: z.string().nullish(),
		}),
		{ auth: 'key', body: true },
	),
	'access.grant': define(
		'POST',
		'/access-add',
		{
			body: z
				.strictObject({
					name: z.string().min(1),
					type: z.enum(['flipbook', 'bookshelf']).optional(),
					access_type: z.enum([
						'user_pass',
						'google',
						'pass_only',
						'otp',
						'email_link',
						'send_code',
						'email_code',
						'webhook_code',
					]),
					user: z.string().optional(),
					password: z.string().optional(),
				})
				.refine(
					(input) =>
						![
							'user_pass',
							'google',
							'email_link',
							'send_code',
							'email_code',
							'webhook_code',
						].includes(input.access_type) || Boolean(input.user),
					{ message: 'This access type requires a user.' },
				)
				.refine(
					(input) =>
						!['user_pass', 'pass_only', 'otp', 'webhook_code'].includes(
							input.access_type,
						) || Boolean(input.password),
					{ message: 'This access type requires a password or callback URL.' },
				)
				.refine(
					(input) =>
						input.access_type !== 'webhook_code' ||
						z.url({ protocol: /^https$/ }).safeParse(input.password).success,
					{ message: 'Webhook codes require an HTTPS callback URL.' },
				),
		},
		z.looseObject({
			success: z.boolean().nullish(),
			code: z.number().nullish(),
			msg: z.string().nullish(),
		}),
		{ auth: 'key', body: true },
	),
	'access.revoke': define(
		'POST',
		'/access-remove',
		{
			body: z
				.strictObject({
					name: z.string().min(1),
					type: z.enum(['flipbook', 'bookshelf']).optional(),
					user: z.string().optional(),
					password: z.string().optional(),
				})
				.refine((input) => Boolean(input.user || input.password), {
					message: 'Supply a user or password.',
				}),
		},
		z.looseObject({
			success: z.boolean().nullish(),
			code: z.number().nullish(),
			msg: z.string().nullish(),
		}),
		{ auth: 'key', body: true },
	),
	'embeds.get': define(
		'GET',
		'/oembed',
		{
			url: z.url({ protocol: /^https?$/ }),
			format: z.enum(['json', 'xml']).optional(),
			maxwidth: z.int().positive().optional(),
			maxheight: z.int().positive().optional(),
		},
		z.union([
			z.looseObject({
				title: z.string().optional(),
				html: z.string().optional(),
				width: z.number().optional(),
				height: z.number().optional(),
			}),
			z.string(),
		]),
		{ query: ['url', 'format', 'maxwidth', 'maxheight'], auth: 'none' },
	),
} as const;
export const endpoints = {
	flipbooks: {
		convert: operations['flipbooks.convert'].endpoint,
		convertAsync: operations['flipbooks.convertAsync'].endpoint,
		get: operations['flipbooks.get'].endpoint,
		list: operations['flipbooks.list'].endpoint,
		updateDesign: operations['flipbooks.updateDesign'].endpoint,
		delete: operations['flipbooks.delete'].endpoint,
		setPublished: operations['flipbooks.setPublished'].endpoint,
		updateSocial: operations['flipbooks.updateSocial'].endpoint,
	},
	bookshelves: {
		list: operations['bookshelves.list'].endpoint,
		listFlipbooks: operations['bookshelves.listFlipbooks'].endpoint,
		addFlipbook: operations['bookshelves.addFlipbook'].endpoint,
		removeFlipbook: operations['bookshelves.removeFlipbook'].endpoint,
		updateSocial: operations['bookshelves.updateSocial'].endpoint,
	},
	access: {
		configure: operations['access.configure'].endpoint,
		grant: operations['access.grant'].endpoint,
		revoke: operations['access.revoke'].endpoint,
	},
	embeds: {
		get: operations['embeds.get'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'flipbooks.convert': {
		input: operations['flipbooks.convert'].input,
		output: operations['flipbooks.convert'].output,
	},
	'flipbooks.convertAsync': {
		input: operations['flipbooks.convertAsync'].input,
		output: operations['flipbooks.convertAsync'].output,
	},
	'flipbooks.get': {
		input: operations['flipbooks.get'].input,
		output: operations['flipbooks.get'].output,
	},
	'flipbooks.list': {
		input: operations['flipbooks.list'].input,
		output: operations['flipbooks.list'].output,
	},
	'flipbooks.updateDesign': {
		input: operations['flipbooks.updateDesign'].input,
		output: operations['flipbooks.updateDesign'].output,
	},
	'flipbooks.delete': {
		input: operations['flipbooks.delete'].input,
		output: operations['flipbooks.delete'].output,
	},
	'flipbooks.setPublished': {
		input: operations['flipbooks.setPublished'].input,
		output: operations['flipbooks.setPublished'].output,
	},
	'bookshelves.list': {
		input: operations['bookshelves.list'].input,
		output: operations['bookshelves.list'].output,
	},
	'bookshelves.listFlipbooks': {
		input: operations['bookshelves.listFlipbooks'].input,
		output: operations['bookshelves.listFlipbooks'].output,
	},
	'bookshelves.addFlipbook': {
		input: operations['bookshelves.addFlipbook'].input,
		output: operations['bookshelves.addFlipbook'].output,
	},
	'bookshelves.removeFlipbook': {
		input: operations['bookshelves.removeFlipbook'].input,
		output: operations['bookshelves.removeFlipbook'].output,
	},
	'flipbooks.updateSocial': {
		input: operations['flipbooks.updateSocial'].input,
		output: operations['flipbooks.updateSocial'].output,
	},
	'bookshelves.updateSocial': {
		input: operations['bookshelves.updateSocial'].input,
		output: operations['bookshelves.updateSocial'].output,
	},
	'access.configure': {
		input: operations['access.configure'].input,
		output: operations['access.configure'].output,
	},
	'access.grant': {
		input: operations['access.grant'].input,
		output: operations['access.grant'].output,
	},
	'access.revoke': {
		input: operations['access.revoke'].input,
		output: operations['access.revoke'].output,
	},
	'embeds.get': {
		input: operations['embeds.get'].input,
		output: operations['embeds.get'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'flipbooks.convert': {
		riskLevel: 'destructive',
		description:
			'Convert a PDF, DOCX, or PPTX from a direct URL and return after conversion finishes.',
	},
	'flipbooks.convertAsync': {
		riskLevel: 'destructive',
		description:
			'Convert a PDF, DOCX, or PPTX from a direct URL and return its current processing state.',
	},
	'flipbooks.get': { riskLevel: 'read', description: 'Get flipbook details.' },
	'flipbooks.list': { riskLevel: 'read', description: 'List flipbooks.' },
	'flipbooks.updateDesign': {
		riskLevel: 'write',
		description: 'Update flipbook design.',
	},
	'flipbooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete flipbook.',
	},
	'flipbooks.setPublished': {
		riskLevel: 'destructive',
		description: 'Publish or unpublish flipbook.',
	},
	'bookshelves.list': { riskLevel: 'read', description: 'List bookshelves.' },
	'bookshelves.listFlipbooks': {
		riskLevel: 'read',
		description: 'List flipbooks in a bookshelf.',
	},
	'bookshelves.addFlipbook': {
		riskLevel: 'write',
		description: 'Add flipbook to bookshelf.',
	},
	'bookshelves.removeFlipbook': {
		riskLevel: 'destructive',
		description: 'Remove flipbook from bookshelf.',
	},
	'flipbooks.updateSocial': {
		riskLevel: 'write',
		description: 'Set social metadata for a flipbook.',
	},
	'bookshelves.updateSocial': {
		riskLevel: 'write',
		description: 'Set social metadata for a bookshelf.',
	},
	'access.configure': {
		riskLevel: 'destructive',
		description: 'Configure the password protection.',
	},
	'access.grant': { riskLevel: 'destructive', description: 'Add user access.' },
	'access.revoke': {
		riskLevel: 'destructive',
		description: 'Remove user access.',
	},
	'embeds.get': {
		riskLevel: 'read',
		description: 'Get the public oEmbed metadata for a Heyzine flipbook.',
	},
} as const;
