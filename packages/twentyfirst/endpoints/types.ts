import { z } from 'zod';

const scope = z.enum(['team', 'mine', 'public']);
const visibility = z.enum(['published', 'private', 'unlisted', 'public']);

const pathSegment = z
	.string()
	.min(1)
	.regex(/^[^/\\]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Expected a single path segment.',
	);

const component = z.looseObject({
	name: z.string(),
	slug: z.string(),
	description: z.string().nullish(),
	registry: z.string(),
	visibility: visibility.optional(),
	author: z.string().optional(),
	install_ref: z.string(),
});

export const TwentyFirstEndpointInputSchemas = {
	getAccount: z.object({}),
	searchComponents: z.object({
		q: z.string().trim().min(1),
		scope: scope.optional(),
		limit: z.number().int().min(1).max(50).optional(),
	}),
	getInstallPackage: z.object({
		username: z
			.string()
			.transform((value) => value.replace(/^@/, ''))
			.pipe(pathSegment)
			.describe(
				'Author username, optionally prefixed with @ as in install_ref.',
			),
		slug: pathSegment,
	}),
} as const;

export const TwentyFirstEndpointOutputSchemas = {
	getAccount: z.looseObject({
		user: z.looseObject({
			id: z.string(),
			email: z.string().nullish(),
			displayName: z.string().nullish(),
		}),
		team: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				hasGithub: z.boolean().optional(),
			})
			.nullable(),
		plan: z.string(),
		requestsRemaining: z.number().int(),
	}),
	searchComponents: z.looseObject({
		query: z.string(),
		scope,
		results: z.array(
			component.extend({
				url: z.string().optional(),
				preview_url: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				updated_at: z.string().nullish(),
				score: z.number().optional(),
			}),
		),
	}),
	getInstallPackage: component.extend({
		runtime: z.string().min(1).optional(),
		files: z.array(
			z.looseObject({
				path: z.string(),
				type: z.string(),
				content: z.string(),
			}),
		),
		dependencies: z.array(z.string()).optional(),
		registry_dependencies: z.array(z.string()).optional(),
		index_css_url: z.string().nullish(),
		preview: z
			.looseObject({
				bundle_html_url: z.string().nullish(),
				preview_image_url: z.string().nullish(),
			})
			.nullish(),
	}),
} as const;
