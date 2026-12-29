import { z } from 'zod';

const scope = z.enum(['team', 'mine', 'public']);

const pathSegment = z
	.string()
	.min(1)
	.regex(/^[^/\\]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Expected a single path segment.',
	);

const component = z.looseObject({
	name: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	registry: z.string().nullish(),
	visibility: z.string().nullish(),
	author: z.string().nullish(),
	install_ref: z.string().nullish(),
});

export const TwentyFirstEndpointInputSchemas = {
	getAccount: z.object({}),
	searchComponents: z.object({
		q: z.string().trim().min(1).describe('Search text.'),
		scope: scope
			.optional()
			.describe(
				'public searches the whole registry, team your team library, mine your own components. 21st defaults to team.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Results to return, 1-50 (default 25).'),
	}),
	getInstallPackage: z.object({
		username: z
			.string()
			.transform((value) => value.replace(/^@/, ''))
			.pipe(pathSegment)
			.describe(
				'Author username, optionally prefixed with @ as in install_ref.',
			),
		slug: pathSegment.describe(
			'Component slug, the part after / in install_ref.',
		),
	}),
} as const;

export const TwentyFirstEndpointOutputSchemas = {
	getAccount: z.looseObject({
		user: z
			.looseObject({
				id: z.string().nullish(),
				email: z.string().nullish(),
				displayName: z.string().nullish(),
			})
			.optional(),
		team: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				hasGithub: z.boolean().nullish(),
			})
			.nullish(),
		plan: z.string().nullish(),
		requestsRemaining: z.number().nullish(),
	}),
	searchComponents: z.looseObject({
		query: z.string().nullish(),
		scope: z.string().nullish(),
		results: z.array(
			component.extend({
				url: z.string().nullish(),
				preview_url: z.string().nullish(),
				bundle_html_url: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				updated_at: z.string().nullish(),
				score: z.number().nullish(),
			}),
		),
	}),
	getInstallPackage: component.extend({
		runtime: z.string().min(1).nullish(),
		files: z.array(
			z.looseObject({
				path: z.string().nullish(),
				type: z.string().nullish(),
				content: z.string().nullish(),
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
