import { randomUUID } from 'node:crypto';
import type { ApiRequestOptions } from 'corsair/http';
import { z } from 'zod';
import type { TwentyFirstContext } from '..';
import { requestTwentyFirst } from '../client';

const pathSegment = z
	.string()
	.min(1)
	.regex(/^[^/\\]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Expected a single path segment.',
	);
const uploadFile = z
	.object({
		filename: z.string().min(1).describe('File name, e.g. card.tsx.'),
		content: z
			.string()
			.optional()
			.describe('File contents as UTF-8 text (use for source code).'),
		base64: z
			.base64()
			.optional()
			.describe('File contents as base64 (use for images).'),
		contentType: z.string().optional().describe('MIME type, e.g. image/png.'),
	})
	.refine(
		(file) => (file.content === undefined) !== (file.base64 === undefined),
		'Pass exactly one of content or base64.',
	);
type UploadFile = z.output<typeof uploadFile>;

function toFile(file: UploadFile): File {
	const bytes =
		file.base64 !== undefined
			? Buffer.from(file.base64, 'base64')
			: Buffer.from(file.content ?? '', 'utf8');
	return new File([bytes], file.filename, {
		type:
			file.contentType ??
			(file.content !== undefined ? 'text/plain' : 'application/octet-stream'),
	});
}

function libraryFormData(body: Record<string, unknown>) {
	return Object.fromEntries(
		Object.entries(body).map(([key, value]) => [
			key,
			key === 'logo' && value ? toFile(value as UploadFile) : value,
		]),
	);
}

function operation<Input extends z.ZodType, Output>(
	input: Input,
	output: z.ZodType<Output>,
	request: (args: z.output<Input>) => ApiRequestOptions,
) {
	return {
		input,
		output,
		execute: (ctx: TwentyFirstContext, args: z.input<Input>) =>
			requestTwentyFirst(ctx.key, request(input.parse(args)), output),
	};
}

const outputIdentity = z.looseObject({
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
			slug: z.string().nullish(),
			hasGithub: z.boolean().nullish(),
		})
		.nullable()
		.optional(),
	plan: z.string().nullish(),
	requestsRemaining: z.number().int().nullish(),
});
const outputLibrarySummary = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullable().optional(),
	displayName: z.string().nullable().optional(),
	logoUrl: z.string().nullable().optional(),
	websiteUrl: z.string().nullable().optional(),
	githubUrl: z.string().nullable().optional(),
	twitterUrl: z.string().nullable().optional(),
	isPublicPage: z.boolean().nullish(),
	scope: z
		.looseObject({
			kind: z.string().nullish().describe('personal or team'),
			teamId: z.string().nullish(),
		})
		.optional(),
	componentCount: z.number().int().nullish(),
});
const inputComponentVisibility = z.enum([
	'published',
	'private',
	'unlisted',
	'public',
]);
const inputPublishDemo = z.looseObject({
	name: z.string(),
	slug: z.string(),
	file_index: z
		.number()
		.int()
		.describe("0-based index into demoFiles for this demo's code."),
	preview_index: z
		.number()
		.int()
		.optional()
		.describe("0-based index into previewImages for this demo's cover."),
	preview_dark_index: z
		.number()
		.int()
		.optional()
		.describe("0-based index into previewImages for this demo's dark cover."),
	tags: z.array(z.string()).optional(),
	dependencies: z.record(z.string(), z.string()).optional(),
	registry_dependencies: z.array(z.string()).optional(),
});
const inputPublishMetadata = z.looseObject({
	name: z.string(),
	slug: z.string().optional(),
	description: z.string(),
	runtime: z.enum(['react', 'expo']),
	dependencies: z.record(z.string(), z.string()).optional(),
	component_dependencies: z.record(z.string(), z.string()).optional(),
	registry_dependencies: z.array(z.string()).optional(),
	registry: z.enum(['ui', 'hooks', 'blocks', 'icons']),
	license: z.string().optional(),
	visibility: inputComponentVisibility
		.optional()
		.describe(
			'published (default) or private. unlisted and public become published; public also submits for catalog featuring.',
		),
	submit_for_featuring: z.boolean().optional(),
	registry_slug: z.string().optional(),
	website_url: z.string().optional(),
	tags: z.array(z.string()).max(5).optional(),
	demos: z.array(inputPublishDemo),
});
const outputComponentVisibility = z.string();

// 21st's publish, draft and source routes read the same multipart form that
// its CLI sends: metadata as a JSON string, the component in component_code,
// demos in demo_files (PublishDemo.file_index points into them) and cover
// images in preview_images (preview_index points into them). The published
// OpenAPI file names a single "files" field; the live API rejects it with
// "Missing 'component_code' file".
const componentSource = {
	metadata: inputPublishMetadata,
	componentCode: uploadFile.describe(
		'The component source file, e.g. { filename: "card.tsx", content: "export function Card() {…}" }.',
	),
	demoFiles: z
		.array(uploadFile)
		.optional()
		.describe(
			'Demo source files. Each demo in metadata.demos points at one with file_index (0-based).',
		),
	previewImages: z
		.array(uploadFile)
		.optional()
		.describe(
			'Optional cover images. Demos point at them with preview_index. Without one, 21st generates a cover.',
		),
	expectedComponentId: z
		.number()
		.int()
		.optional()
		.describe(
			'Fail instead of creating a new component if the slug does not resolve to this id.',
		),
};
type ComponentSource = {
	metadata: unknown;
	componentCode: UploadFile;
	demoFiles?: UploadFile[];
	previewImages?: UploadFile[];
	expectedComponentId?: number;
	draftRequestId?: string;
};
function componentFormData(body: ComponentSource) {
	return {
		metadata: JSON.stringify(body.metadata),
		component_code: toFile(body.componentCode),
		demo_files: body.demoFiles?.map(toFile),
		preview_images: body.previewImages?.map(toFile),
		expected_component_id:
			body.expectedComponentId === undefined
				? undefined
				: String(body.expectedComponentId),
		draft_request_id: body.draftRequestId,
	};
}
const outputPublishResult = z.looseObject({
	success: z.boolean().nullish(),
	component_id: z.number().int().nullish(),
	is_new: z.boolean().nullish(),
	username: z.string().nullish(),
	slug: z.string().nullish(),
	url: z.string().nullish(),
	visibility: outputComponentVisibility.optional(),
	install_ref: z.string().nullish(),
	demos: z.array(z.looseObject({})).optional(),
	duration_ms: z.number().int().nullish(),
});
const outputTemplateListItem = z.looseObject({
	id: z.number().int().nullish(),
	slug: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().optional(),
	status: z.string().nullish(),
	website_preview_url: z.string().nullish(),
	preview_url: z.string().nullish(),
	video_url: z.string().nullable().optional(),
	payment_url: z.string().nullable().optional(),
	price: z.number().nullish(),
	url: z.string().nullish(),
});
const outputBentoBlock = z.looseObject({
	type: z.string(),
	demoId: z.string().nullish(),
	refId: z.string().nullish(),
	url: z.string().nullish(),
	headline: z.string().nullish(),
	body: z.string().nullish(),
	email: z.string().nullish(),
	cta: z.string().nullish(),
	text: z.string().nullish(),
	mediaUrl: z.string().nullish(),
	w: z.number().int().nullish(),
	h: z.number().int().nullish(),
});
const inputBentoBlock = z.looseObject({
	type: z.enum([
		'component',
		'social',
		'hire',
		'pro',
		'support',
		'note',
		'image',
		'divider',
		'ascii',
		'template',
		'theme',
		'gradient',
		'library',
	]),
	demoId: z.string().optional(),
	refId: z.string().optional(),
	url: z.string().optional(),
	headline: z.string().optional(),
	body: z.string().optional(),
	email: z.string().optional(),
	cta: z.string().optional(),
	text: z.string().optional(),
	mediaUrl: z.string().optional(),
	w: z.number().int().optional(),
	h: z.number().int().optional(),
});
const outputComponentWorkspaceComponent = z.looseObject({
	ref: z.string().nullish(),
	kind: z.string().nullish(),
	id: z.number().int().nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	status: z.string().nullish(),
	visibility: outputComponentVisibility.optional(),
	reviewStatus: z.string().nullish(),
	demoCount: z.number().int().nullish(),
	updatedAt: z.string().nullish(),
	editorUrl: z.string().nullish(),
	canEdit: z.boolean().nullish(),
	canEditCode: z.boolean().nullish(),
});
const outputComponentWorkspaceDraft = z.looseObject({
	ref: z.string().nullish(),
	kind: z.string().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	editorUrl: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outputCliDraftStatus = z.looseObject({
	state: z.string().nullish(),
	draft_id: z.string().nullish(),
	sandbox_id: z.string().nullish(),
	editor_url: z.string().nullish(),
	status_url: z.string().nullish(),
	review_url: z.string().nullish(),
	component_id: z.number().int().nullish(),
	url: z.string().nullish(),
	install_ref: z.string().nullish(),
	message: z.string().nullish(),
	retryable: z.boolean().nullish(),
});

const accountGetRegistry = operation(z.object({}), outputIdentity, () => ({
	method: 'GET',
	url: '/registry/me',
}));
const outputInviteLink = z.looseObject({
	invite_url: z.string().nullish(),
	token: z.string().nullish(),
	team_id: z.string().nullish(),
	team_name: z.string().nullish(),
	rotated: z.boolean().nullish(),
	onboarding: z
		.looseObject({
			cli_setup_url: z.string().nullish(),
			install_command: z.string().nullish(),
		})
		.optional(),
});
const teamsGetInviteLink = operation(z.object({}), outputInviteLink, () => ({
	method: 'GET',
	url: '/team/invite-link',
}));
const teamsRotateInviteLink = operation(z.object({}), outputInviteLink, () => ({
	method: 'GET',
	url: '/team/invite-link',
	query: { refresh: '1' },
}));
const teamsCreateInviteLink = operation(
	z.object({}),
	z.json().optional(),
	() => ({
		method: 'POST',
		url: '/team/invite-link',
	}),
);
const librariesList = operation(
	z.object({}),
	z.looseObject({ libraries: z.array(outputLibrarySummary).optional() }),
	() => ({ method: 'GET', url: '/libraries' }),
);
const librariesCreate = operation(
	z.object({
		body: z.looseObject({
			name: z.string(),
			slug: z.string(),
			description: z.string().optional(),
		}),
	}),
	z.looseObject({ library: outputLibrarySummary.optional() }),
	(args) => ({
		method: 'POST',
		url: '/libraries',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const librariesGet = operation(
	z.object({ slug: pathSegment.pipe(z.string()) }),
	z.looseObject({ library: outputLibrarySummary.optional() }),
	(args) => ({
		method: 'GET',
		url: '/libraries/{slug}',
		path: { slug: args.slug },
	}),
);
const librariesUpdate = operation(
	z.object({
		body: z.looseObject({
			name: z.string().optional(),
			description: z.string().optional(),
			display_name: z.string().optional(),
			website_url: z.string().optional(),
			github_url: z.string().optional(),
			twitter_url: z.string().optional(),
			public_page: z.boolean().optional(),
			logo_url: z
				.string()
				.optional()
				.describe('Logo image URL. Use logo instead to upload a file.'),
			logo: uploadFile
				.optional()
				.describe(
					'Logo file as filename + base64 (max 2 MB). Sends the request as multipart.',
				),
		}),
		slug: pathSegment.pipe(z.string()).describe('Library slug.'),
	}),
	z.looseObject({ library: outputLibrarySummary.optional() }),
	(args) =>
		args.body.logo
			? {
					method: 'PATCH',
					url: '/libraries/{slug}',
					path: { slug: args.slug },
					formData: libraryFormData(args.body),
				}
			: {
					method: 'PATCH',
					url: '/libraries/{slug}',
					path: { slug: args.slug },
					body: args.body,
					mediaType: 'application/json',
				},
);
const componentsPublish = operation(
	z.object({
		body: z.object(componentSource),
	}),
	outputPublishResult,
	(args) => ({
		method: 'POST',
		url: '/components/publish',
		formData: componentFormData(args.body),
	}),
);
const componentsUpdate = operation(
	z.object({
		body: z.looseObject({
			visibility: inputComponentVisibility.optional(),
			description: z.string().nullable().optional(),
			tags: z.array(z.string()).optional(),
		}),
		slug: pathSegment
			.pipe(z.string())
			.describe('Component slug or numeric id.'),
	}),
	z.looseObject({
		id: z.number().int().nullish(),
		slug: z.string().nullish(),
		visibility: outputComponentVisibility.optional(),
		reviewStatus: z.string().nullish(),
		updated: z.boolean().nullish(),
	}),
	(args) => ({
		method: 'PATCH',
		url: '/components/{slug}',
		path: { slug: args.slug },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const componentsUnpublish = operation(
	z.object({
		slug: pathSegment
			.pipe(z.string())
			.describe('Component slug or numeric id.'),
	}),
	z.looseObject({
		id: z.number().int().nullish(),
		slug: z.string().nullish(),
		visibility: z.string().nullish(),
		unpublished: z.boolean().nullish(),
		already: z.boolean().nullish(),
	}),
	(args) => ({
		method: 'DELETE',
		url: '/components/{slug}',
		path: { slug: args.slug },
	}),
);
const componentsSubmitReview = operation(
	z.object({
		body: z.looseObject({
			action: z.enum(['submit', 'withdraw', 'resubmit', 'remove_from_catalog']),
		}),
		slug: pathSegment
			.pipe(z.string())
			.describe('Component slug or numeric id.'),
	}),
	z.looseObject({
		id: z.number().int().nullish(),
		slug: z.string().nullish(),
		visibility: outputComponentVisibility.optional(),
		reviewStatus: z.string().nullish(),
		updated: z.boolean().nullish(),
	}),
	(args) => ({
		method: 'POST',
		url: '/components/{slug}/review',
		path: { slug: args.slug },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const templatesPublish = operation(
	z.object({
		body: z.looseObject({
			name: z.string(),
			description: z.string().optional(),
			website_preview_url: z.string(),
			preview_url: z.string(),
			video_url: z.string().optional(),
			payment_url: z.string().optional(),
			price: z.number().min(0).optional(),
			tagIds: z.array(z.number().int()).max(10).optional(),
		}),
	}),
	z.looseObject({
		id: z.number().int().nullish(),
		slug: z.string().nullish(),
		url: z.string().nullish(),
		status: z.string().nullish(),
		template: outputTemplateListItem.optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/templates/publish',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const templatesUpdate = operation(
	z.object({
		body: z.looseObject({
			name: z.string().optional(),
			description: z.string().optional(),
			website_preview_url: z.string().optional(),
			payment_url: z.string().optional(),
			price: z.number().optional(),
			preview_url: z.string().optional(),
			video_url: z.string().optional(),
			tagIds: z.array(z.number().int()).optional(),
		}),
		id: z.number().int(),
	}),
	z.looseObject({
		id: z.number().int().nullish(),
		updated: z.boolean().nullish(),
		template: outputTemplateListItem.optional(),
	}),
	(args) => ({
		method: 'PATCH',
		url: '/templates/{id}',
		path: { id: args.id },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const templatesDelete = operation(
	z.object({ id: z.number().int() }),
	z.looseObject({
		id: z.number().int().nullish(),
		deleted: z.boolean().nullish(),
	}),
	(args) => ({
		method: 'DELETE',
		url: '/templates/{id}',
		path: { id: args.id },
	}),
);
const themesPublish = operation(
	z.object({
		body: z.looseObject({
			name: z.string().max(50),
			css: z.string(),
			tags: z.array(z.string()).optional(),
		}),
	}),
	z.looseObject({
		id: z.string().nullish(),
		slug: z.string().nullish(),
		url: z.string().nullish(),
	}),
	(args) => ({
		method: 'POST',
		url: '/themes/publish',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const themesUpdate = operation(
	z.object({
		body: z.looseObject({
			name: z.string().optional(),
			tags: z.array(z.string()).optional(),
			visibility: z.enum(['public', 'private']).optional(),
		}),
		id: pathSegment.pipe(z.uuid()),
	}),
	z.looseObject({ id: z.string().nullish(), updated: z.boolean().nullish() }),
	(args) => ({
		method: 'PATCH',
		url: '/themes/{id}',
		path: { id: args.id },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const themesUnpublish = operation(
	z.object({ id: pathSegment.pipe(z.uuid()) }),
	z.looseObject({
		id: z.string().nullish(),
		unpublished: z.boolean().nullish(),
		already: z.boolean().nullish(),
	}),
	(args) => ({ method: 'DELETE', url: '/themes/{id}', path: { id: args.id } }),
);
const profileGet = operation(
	z.object({}),
	z.looseObject({
		enabled: z.boolean().nullish(),
		blocks: z.array(outputBentoBlock).optional(),
		warnings: z.array(z.string()).optional(),
	}),
	() => ({ method: 'GET', url: '/profile' }),
);
const profileReplaceBento = operation(
	z.object({
		body: z
			.strictObject({
				blocks: z
					.array(inputBentoBlock)
					.optional()
					.describe('The whole new board, in order.'),
				clear: z.literal(true).optional().describe('Remove every block.'),
				enabled: z.boolean().optional().describe('Show or hide the board.'),
			})
			.refine(
				(body) =>
					body.blocks !== undefined ||
					body.clear !== undefined ||
					body.enabled !== undefined,
				'Pass blocks, clear or enabled.',
			),
	}),
	z.looseObject({
		enabled: z.boolean().nullish(),
		blocks: z.array(outputBentoBlock).optional(),
		warnings: z.array(z.string()).optional(),
	}),
	(args) => ({
		method: 'PUT',
		url: '/profile/bento',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const profileUploadMedia = operation(
	z.object({ body: z.looseObject({ dataUrl: z.string() }) }),
	z.looseObject({ url: z.string().nullish() }),
	(args) => ({
		method: 'POST',
		url: '/profile/media',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const draftsListWorkspaces = operation(
	z.object({
		limit: z.number().int().optional(),
		status: z.enum(['all', 'draft', 'published', 'private']).optional(),
		scope: z.string().optional(),
		componentCursor: z.string().optional(),
		draftCursor: z.string().optional(),
	}),
	z.looseObject({
		components: z
			.looseObject({
				items: z.array(outputComponentWorkspaceComponent).optional(),
				nextCursor: z.string().nullable().optional(),
			})
			.optional(),
		drafts: z
			.looseObject({
				items: z.array(outputComponentWorkspaceDraft).optional(),
				nextCursor: z.string().nullable().optional(),
			})
			.optional(),
		draftAllowance: z
			.looseObject({
				remaining: z.number().int().nullish(),
				limit: z.number().int().nullish(),
			})
			.optional(),
	}),
	(args) => ({
		method: 'GET',
		url: '/component-workspaces',
		query: {
			limit: args.limit,
			status: args.status,
			scope: args.scope,
			component_cursor: args.componentCursor,
			draft_cursor: args.draftCursor,
		},
	}),
);
const draftsCreateRevision = operation(
	z.object({ componentId: z.number().int() }),
	outputCliDraftStatus,
	(args) => ({
		method: 'POST',
		url: '/component-workspaces/{componentId}/revision',
		path: { componentId: args.componentId },
	}),
);
const draftsCreate = operation(
	z.object({
		body: z.object({
			...componentSource,
			draftRequestId: z
				.uuid()
				.optional()
				.describe(
					'Idempotency key: retrying with the same id returns the same draft. Generated when omitted.',
				),
		}),
	}),
	outputCliDraftStatus,
	(args) => ({
		method: 'POST',
		url: '/components/drafts',
		formData: componentFormData({
			...args.body,
			draftRequestId: args.body.draftRequestId ?? randomUUID(),
		}),
	}),
);
const draftsGet = operation(
	z.object({ draftId: pathSegment.pipe(z.string()) }),
	outputCliDraftStatus,
	(args) => ({
		method: 'GET',
		url: '/components/drafts/{draftId}',
		path: { draftId: args.draftId },
	}),
);
const draftsDelete = operation(
	z.object({ draftId: pathSegment.pipe(z.string()) }),
	z.json().optional(),
	(args) => ({
		method: 'DELETE',
		url: '/components/drafts/{draftId}',
		path: { draftId: args.draftId },
	}),
);
const draftsPublish = operation(
	z.object({
		draftId: pathSegment.pipe(z.string()),
		body: z
			.object(componentSource)
			.describe(
				'The same source and metadata the draft holds. 21st checks it against the draft before publishing.',
			),
	}),
	outputPublishResult,
	(args) => ({
		method: 'POST',
		url: '/components/drafts/{draftId}/publish',
		path: { draftId: args.draftId },
		formData: componentFormData(args.body),
	}),
);
const draftsGetReview = operation(
	z.object({ draftId: pathSegment.pipe(z.string()) }),
	z.looseObject({
		state: z.string().nullish(),
		draftId: z.string().nullish(),
		sourceHash: z.string().nullish(),
		sourceDigest: z.string().nullish(),
		component: z.looseObject({}).optional(),
		demos: z.array(z.looseObject({})).optional(),
		media: z.looseObject({}).optional(),
	}),
	(args) => ({
		method: 'GET',
		url: '/components/drafts/{draftId}/review',
		path: { draftId: args.draftId },
	}),
);
const draftsRequestReview = operation(
	z.object({
		body: z.looseObject({ action: z.literal('ensure_media') }),
		draftId: pathSegment.pipe(z.string()),
	}),
	z.json().optional(),
	(args) => ({
		method: 'POST',
		url: '/components/drafts/{draftId}/review',
		path: { draftId: args.draftId },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const draftsUpdateSource = operation(
	z.object({
		body: z.object(componentSource),
		draftId: pathSegment.pipe(z.string()),
	}),
	z.looseObject({
		state: z.string().nullish(),
		draftId: z.string().nullish(),
		sourceHash: z.string().nullish(),
		sourceDigest: z.string().nullish(),
		changed: z.boolean().nullish(),
		requiresRetry: z.boolean().nullish(),
		mediaQueued: z.boolean().nullish(),
	}),
	(args) => ({
		method: 'POST',
		url: '/components/drafts/{draftId}/source',
		path: { draftId: args.draftId },
		formData: componentFormData(args.body),
	}),
);

export const additionalEndpoints = {
	account: { getRegistry: accountGetRegistry.execute },
	teams: {
		getInviteLink: teamsGetInviteLink.execute,
		rotateInviteLink: teamsRotateInviteLink.execute,
		createInviteLink: teamsCreateInviteLink.execute,
	},
	libraries: {
		list: librariesList.execute,
		create: librariesCreate.execute,
		get: librariesGet.execute,
		update: librariesUpdate.execute,
	},
	components: {
		publish: componentsPublish.execute,
		update: componentsUpdate.execute,
		unpublish: componentsUnpublish.execute,
		submitReview: componentsSubmitReview.execute,
	},
	templates: {
		publish: templatesPublish.execute,
		update: templatesUpdate.execute,
		delete: templatesDelete.execute,
	},
	themes: {
		publish: themesPublish.execute,
		update: themesUpdate.execute,
		unpublish: themesUnpublish.execute,
	},
	profile: {
		get: profileGet.execute,
		replaceBento: profileReplaceBento.execute,
		uploadMedia: profileUploadMedia.execute,
	},
	drafts: {
		listWorkspaces: draftsListWorkspaces.execute,
		createRevision: draftsCreateRevision.execute,
		create: draftsCreate.execute,
		get: draftsGet.execute,
		delete: draftsDelete.execute,
		publish: draftsPublish.execute,
		getReview: draftsGetReview.execute,
		requestReview: draftsRequestReview.execute,
		updateSource: draftsUpdateSource.execute,
	},
} as const;
export const additionalSchemas = {
	'account.getRegistry': {
		input: accountGetRegistry.input,
		output: accountGetRegistry.output,
	},
	'teams.getInviteLink': {
		input: teamsGetInviteLink.input,
		output: teamsGetInviteLink.output,
	},
	'teams.rotateInviteLink': {
		input: teamsRotateInviteLink.input,
		output: teamsRotateInviteLink.output,
	},
	'teams.createInviteLink': {
		input: teamsCreateInviteLink.input,
		output: teamsCreateInviteLink.output,
	},
	'libraries.list': {
		input: librariesList.input,
		output: librariesList.output,
	},
	'libraries.create': {
		input: librariesCreate.input,
		output: librariesCreate.output,
	},
	'libraries.get': { input: librariesGet.input, output: librariesGet.output },
	'libraries.update': {
		input: librariesUpdate.input,
		output: librariesUpdate.output,
	},
	'components.publish': {
		input: componentsPublish.input,
		output: componentsPublish.output,
	},
	'components.update': {
		input: componentsUpdate.input,
		output: componentsUpdate.output,
	},
	'components.unpublish': {
		input: componentsUnpublish.input,
		output: componentsUnpublish.output,
	},
	'components.submitReview': {
		input: componentsSubmitReview.input,
		output: componentsSubmitReview.output,
	},
	'templates.publish': {
		input: templatesPublish.input,
		output: templatesPublish.output,
	},
	'templates.update': {
		input: templatesUpdate.input,
		output: templatesUpdate.output,
	},
	'templates.delete': {
		input: templatesDelete.input,
		output: templatesDelete.output,
	},
	'themes.publish': {
		input: themesPublish.input,
		output: themesPublish.output,
	},
	'themes.update': { input: themesUpdate.input, output: themesUpdate.output },
	'themes.unpublish': {
		input: themesUnpublish.input,
		output: themesUnpublish.output,
	},
	'profile.get': { input: profileGet.input, output: profileGet.output },
	'profile.replaceBento': {
		input: profileReplaceBento.input,
		output: profileReplaceBento.output,
	},
	'profile.uploadMedia': {
		input: profileUploadMedia.input,
		output: profileUploadMedia.output,
	},
	'drafts.listWorkspaces': {
		input: draftsListWorkspaces.input,
		output: draftsListWorkspaces.output,
	},
	'drafts.createRevision': {
		input: draftsCreateRevision.input,
		output: draftsCreateRevision.output,
	},
	'drafts.create': { input: draftsCreate.input, output: draftsCreate.output },
	'drafts.get': { input: draftsGet.input, output: draftsGet.output },
	'drafts.delete': { input: draftsDelete.input, output: draftsDelete.output },
	'drafts.publish': {
		input: draftsPublish.input,
		output: draftsPublish.output,
	},
	'drafts.getReview': {
		input: draftsGetReview.input,
		output: draftsGetReview.output,
	},
	'drafts.requestReview': {
		input: draftsRequestReview.input,
		output: draftsRequestReview.output,
	},
	'drafts.updateSource': {
		input: draftsUpdateSource.input,
		output: draftsUpdateSource.output,
	},
} as const;
export const additionalMeta = {
	'account.getRegistry': {
		riskLevel: 'read',
		description:
			"Get the caller's identity for registry/CLI context (includes team slug)",
	},
	'teams.getInviteLink': {
		riskLevel: 'read',
		description:
			"Get the team's invite link. Needs a team API key; a personal key gets 403 no_team.",
	},
	'teams.rotateInviteLink': {
		riskLevel: 'destructive',
		description:
			"Rotate the team's invite link so the old link stops working (team owner only).",
	},
	'teams.createInviteLink': {
		riskLevel: 'write',
		description: "Create the team's invite link if it doesn't exist yet",
	},
	'libraries.list': {
		riskLevel: 'read',
		description: 'List every library (personal and team) the caller can manage',
	},
	'libraries.create': {
		riskLevel: 'write',
		description: 'Create a new library',
	},
	'libraries.get': {
		riskLevel: 'read',
		description: 'Get one manageable library',
	},
	'libraries.update': {
		riskLevel: 'write',
		description: "Edit a library's identity/branding",
	},
	'components.publish': {
		riskLevel: 'destructive',
		description:
			'Publish a new component, or update an existing one. 21st builds it in a sandbox and answers when the build is done (30 publishes per hour).',
	},
	'components.update': {
		riskLevel: 'destructive',
		description: "Update an owned component's visibility, description, or tags",
	},
	'components.unpublish': {
		riskLevel: 'destructive',
		description:
			'Unpublish a component: 21st sets it to private. It is not hard-deleted.',
	},
	'components.submitReview': {
		riskLevel: 'destructive',
		description: 'Move a component through catalog review',
	},
	'templates.publish': {
		riskLevel: 'destructive',
		description: 'Publish a new template listing',
	},
	'templates.update': {
		riskLevel: 'write',
		description: 'Edit a template listing',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description: 'Delete an owned template',
	},
	'themes.publish': {
		riskLevel: 'destructive',
		description: 'Publish a community theme',
	},
	'themes.update': {
		riskLevel: 'destructive',
		description: 'Rename, retag, or change visibility of an owned theme',
	},
	'themes.unpublish': {
		riskLevel: 'destructive',
		description: 'Unpublish an owned theme',
	},
	'profile.get': {
		riskLevel: 'read',
		description: "Get the caller's own bento profile board",
	},
	'profile.replaceBento': {
		riskLevel: 'destructive',
		description:
			"Replace the caller's public bento profile board, clear it, or turn it on or off. The old board is not kept.",
	},
	'profile.uploadMedia': {
		riskLevel: 'write',
		description: 'Upload an image for use in an `image` bento block',
	},
	'drafts.listWorkspaces': {
		riskLevel: 'read',
		description:
			"List the caller's published components and in-progress drafts together",
	},
	'drafts.createRevision': {
		riskLevel: 'destructive',
		description: 'Check out a published component into an editable draft',
	},
	'drafts.create': {
		riskLevel: 'destructive',
		description: 'Create a new draft (spawns a sandbox)',
	},
	'drafts.get': { riskLevel: 'read', description: "Poll a draft's status" },
	'drafts.delete': { riskLevel: 'destructive', description: 'Delete a draft' },
	'drafts.publish': {
		riskLevel: 'destructive',
		description: 'Publish a draft as a real component',
	},
	'drafts.getReview': {
		riskLevel: 'read',
		description: 'Get review context for a draft',
	},
	'drafts.requestReview': {
		riskLevel: 'destructive',
		description: 'Trigger generated cover/video capture for a draft',
	},
	'drafts.updateSource': {
		riskLevel: 'write',
		description: 'Push updated source into an existing draft',
	},
} as const;
