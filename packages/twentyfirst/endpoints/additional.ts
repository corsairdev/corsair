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
const uploadFile = z.object({
	filename: z.string().min(1),
	base64: z.base64(),
	contentType: z.string().optional(),
});
function formValue(value: unknown): unknown {
	const file = uploadFile.safeParse(value);
	if (!file.success) return value;
	const { base64, filename, contentType } = file.data;
	return new File([Buffer.from(base64, 'base64')], filename, {
		type: contentType,
	});
}
function toFormData(body: Record<string, unknown> | undefined) {
	return Object.fromEntries(
		Object.entries(body ?? {}).map(([key, value]) => [
			key,
			Array.isArray(value) ? value.map(formValue) : formValue(value),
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
			id: z.string().optional(),
			email: z.string().optional(),
			displayName: z.string().optional(),
		})
		.optional(),
	team: z
		.looseObject({
			id: z.string().optional(),
			name: z.string().optional(),
			slug: z.string().optional(),
			hasGithub: z.boolean().optional(),
		})
		.nullable()
		.optional(),
	plan: z.string().optional(),
	requestsRemaining: z.number().int().optional(),
});
const outputLibrarySummary = z.looseObject({
	id: z.string().optional(),
	name: z.string().optional(),
	slug: z.string().optional(),
	description: z.string().nullable().optional(),
	displayName: z.string().nullable().optional(),
	logoUrl: z.string().nullable().optional(),
	websiteUrl: z.string().nullable().optional(),
	githubUrl: z.string().nullable().optional(),
	twitterUrl: z.string().nullable().optional(),
	isPublicPage: z.boolean().optional(),
	scope: z
		.union([
			z.looseObject({ kind: z.literal('personal').optional() }),
			z.looseObject({
				kind: z.literal('team').optional(),
				teamId: z.string().optional(),
			}),
		])
		.optional(),
	componentCount: z.number().int().optional(),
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
	file_index: z.number().int(),
	preview_index: z.number().int().optional(),
	preview_dark_index: z.number().int().optional(),
	video_index: z.number().int().optional(),
	video_dark_index: z.number().int().optional(),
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
	visibility: inputComponentVisibility.optional(),
	submit_for_featuring: z.boolean().optional(),
	registry_slug: z.string().optional(),
	website_url: z.string().optional(),
	tags: z.array(z.string()).max(5).optional(),
	demos: z.array(inputPublishDemo),
});
const outputComponentVisibility = z.string();
const outputPublishResult = z.looseObject({
	success: z.boolean().optional(),
	component_id: z.number().int().optional(),
	is_new: z.boolean().optional(),
	username: z.string().optional(),
	slug: z.string().optional(),
	url: z.string().optional(),
	visibility: outputComponentVisibility.optional(),
	install_ref: z.string().optional(),
	demos: z.array(z.looseObject({})).optional(),
	duration_ms: z.number().int().optional(),
});
const outputTemplateListItem = z.looseObject({
	id: z.number().int().optional(),
	slug: z.string().optional(),
	name: z.string().optional(),
	description: z.string().nullable().optional(),
	status: z.string().optional(),
	website_preview_url: z.string().optional(),
	preview_url: z.string().optional(),
	video_url: z.string().nullable().optional(),
	payment_url: z.string().nullable().optional(),
	price: z.number().optional(),
	url: z.string().optional(),
});
const outputBentoBlock = z.looseObject({
	type: z.string(),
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
	ref: z.string().optional(),
	kind: z.literal('component').optional(),
	id: z.number().int().optional(),
	name: z.string().optional(),
	slug: z.string().optional(),
	status: z.string().optional(),
	visibility: outputComponentVisibility.optional(),
	reviewStatus: z.string().optional(),
	demoCount: z.number().int().optional(),
	updatedAt: z.string().optional(),
	editorUrl: z.string().optional(),
	canEdit: z.boolean().optional(),
	canEditCode: z.boolean().optional(),
});
const outputComponentWorkspaceDraft = z.looseObject({
	ref: z.string().optional(),
	kind: z.literal('draft').optional(),
	id: z.string().optional(),
	name: z.string().optional(),
	status: z.string().optional(),
	editorUrl: z.string().optional(),
	updatedAt: z.string().optional(),
});
const outputCliDraftStatus = z.looseObject({
	state: z.string().optional(),
	draft_id: z.string().optional(),
	sandbox_id: z.string().optional(),
	editor_url: z.string().optional(),
	status_url: z.string().optional(),
	review_url: z.string().optional(),
	component_id: z.number().int().optional(),
	url: z.string().optional(),
	install_ref: z.string().optional(),
	message: z.string().optional(),
	retryable: z.boolean().optional(),
});

const accountGetRegistry = operation(z.object({}), outputIdentity, () => ({
	method: 'GET',
	url: '/registry/me',
}));
const teamsGetInviteLink = operation(
	z.object({ refresh: z.enum(['1']).optional() }),
	z.looseObject({
		invite_url: z.string().optional(),
		token: z.string().optional(),
		team_id: z.string().optional(),
		team_name: z.string().optional(),
		rotated: z.boolean().optional(),
		onboarding: z
			.looseObject({
				cli_setup_url: z.string().optional(),
				install_command: z.string().optional(),
			})
			.optional(),
	}),
	(args) => ({
		method: 'GET',
		url: '/team/invite-link',
		query: { refresh: args.refresh },
	}),
);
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
			logo: uploadFile.optional(),
		}),
		slug: pathSegment.pipe(z.string()),
	}),
	z.looseObject({ library: outputLibrarySummary.optional() }),
	(args) => ({
		method: 'PATCH',
		url: '/libraries/{slug}',
		path: { slug: args.slug },
		formData: toFormData(args.body),
	}),
);
const componentsPublish = operation(
	z.object({
		body: z.looseObject({
			metadata: inputPublishMetadata,
			files: z.array(uploadFile).optional(),
		}),
	}),
	outputPublishResult,
	(args) => ({
		method: 'POST',
		url: '/components/publish',
		formData: toFormData(args.body),
	}),
);
const componentsUpdate = operation(
	z.object({
		body: z.looseObject({
			visibility: inputComponentVisibility.optional(),
			description: z.string().nullable().optional(),
			tags: z.array(z.string()).optional(),
		}),
		slug: pathSegment.pipe(z.string()),
	}),
	z.looseObject({
		id: z.number().int().optional(),
		slug: z.string().optional(),
		visibility: outputComponentVisibility.optional(),
		reviewStatus: z.string().optional(),
		updated: z.boolean().optional(),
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
	z.object({ slug: pathSegment.pipe(z.string()) }),
	z.looseObject({
		id: z.number().int().optional(),
		slug: z.string().optional(),
		visibility: z.literal('private').optional(),
		unpublished: z.literal(true).optional(),
		already: z.boolean().optional(),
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
		slug: pathSegment.pipe(z.string()),
	}),
	z.looseObject({
		id: z.number().int().optional(),
		slug: z.string().optional(),
		visibility: outputComponentVisibility.optional(),
		reviewStatus: z.string().optional(),
		updated: z.boolean().optional(),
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
		id: z.number().int().optional(),
		slug: z.string().optional(),
		url: z.string().optional(),
		status: z.literal('draft').optional(),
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
		id: z.number().int().optional(),
		updated: z.boolean().optional(),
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
		id: z.number().int().optional(),
		deleted: z.literal(true).optional(),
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
		id: z.string().optional(),
		slug: z.string().optional(),
		url: z.string().optional(),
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
	z.looseObject({ id: z.string().optional(), updated: z.boolean().optional() }),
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
		id: z.string().optional(),
		unpublished: z.literal(true).optional(),
		already: z.boolean().optional(),
	}),
	(args) => ({ method: 'DELETE', url: '/themes/{id}', path: { id: args.id } }),
);
const profileGet = operation(
	z.object({}),
	z.looseObject({
		enabled: z.boolean().optional(),
		blocks: z.array(outputBentoBlock).optional(),
		warnings: z.array(z.string()).optional(),
	}),
	() => ({ method: 'GET', url: '/profile' }),
);
const profileReplaceBento = operation(
	z.object({
		body: z.union([
			z.looseObject({ blocks: z.array(inputBentoBlock).optional() }),
			z.looseObject({ clear: z.literal(true).optional() }),
			z.looseObject({ enabled: z.boolean().optional() }),
		]),
	}),
	z.looseObject({
		enabled: z.boolean().optional(),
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
	z.looseObject({ url: z.string().optional() }),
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
				remaining: z.number().int().optional(),
				limit: z.number().int().optional(),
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
		body: z.looseObject({
			metadata: inputPublishMetadata,
			draftRequestId: z.uuid(),
			files: z.array(uploadFile).optional(),
		}),
	}),
	outputCliDraftStatus,
	(args) => ({
		method: 'POST',
		url: '/components/drafts',
		formData: toFormData(args.body),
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
	z.object({ draftId: pathSegment.pipe(z.string()) }),
	outputPublishResult,
	(args) => ({
		method: 'POST',
		url: '/components/drafts/{draftId}/publish',
		path: { draftId: args.draftId },
	}),
);
const draftsGetReview = operation(
	z.object({ draftId: pathSegment.pipe(z.string()) }),
	z.looseObject({
		state: z.literal('draft').optional(),
		draftId: z.string().optional(),
		sourceHash: z.string().optional(),
		sourceDigest: z.string().optional(),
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
		body: z.looseObject({ files: z.array(uploadFile).optional() }),
		draftId: pathSegment.pipe(z.string()),
	}),
	z.looseObject({
		state: z.literal('draft').optional(),
		draftId: z.string().optional(),
		sourceHash: z.string().optional(),
		sourceDigest: z.string().optional(),
		changed: z.boolean().optional(),
		requiresRetry: z.boolean().optional(),
		mediaQueued: z.boolean().optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/components/drafts/{draftId}/source',
		path: { draftId: args.draftId },
		formData: toFormData(args.body),
	}),
);

export const additionalEndpoints = {
	account: { getRegistry: accountGetRegistry.execute },
	teams: {
		getInviteLink: teamsGetInviteLink.execute,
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
		riskLevel: 'destructive',
		description: "Get the team's invite link",
	},
	'teams.createInviteLink': {
		riskLevel: 'write',
		description: "Same as GET — create the invite link if it doesn't exist yet",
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
		description: 'Publish a new component, or update an existing one',
	},
	'components.update': {
		riskLevel: 'destructive',
		description: "Update an owned component's visibility, description, or tags",
	},
	'components.unpublish': {
		riskLevel: 'destructive',
		description: 'Unpublish a component',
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
		riskLevel: 'write',
		description: "Replace the caller's bento board",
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
