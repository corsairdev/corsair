import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import {
	canUseDefaults,
	responseBytes,
	scrubOutput,
	send,
	storedValue,
} from '../client';
import type { FavroContext } from '../index';

const noContent = z.object({
	ok: z.literal(true),
	status: z.literal(204),
	responseVerified: z.literal(true),
});
const unverified = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path
				.slice(0, 1)
				.filter(
					(part) =>
						typeof part === 'number' ||
						/^[a-z_\[\]-]{1,64}$/.test(String(part)),
				);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	const text = Buffer.from(bytes).toString('utf8');
	return text.trim() ? JSON.parse(text) : undefined;
}

function isProviderFailure(value: unknown): boolean {
	if (typeof value !== 'object' || !value || Array.isArray(value)) return false;
	const { success, error } = value as Record<string, unknown>;
	return (
		success === false || success === 0 || success === '0' || Boolean(error)
	);
}

type EndpointResult<Level extends Risk, Output> = Level extends 'read'
	? Output
	: Output | z.output<typeof unverified>;

function operation<
	Input extends z.ZodType,
	Output extends z.ZodType,
	Level extends Risk,
>(
	id: string,
	riskLevel: Level,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request,
) {
	const output = (
		riskLevel === 'read' ? documented : z.union([documented, unverified])
	) as Level extends 'read'
		? Output
		: z.ZodUnion<readonly [Output, typeof unverified]>;
	const endpoint: CorsairEndpoint<
		FavroContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof unverified>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Favro input for ${id}. ${issueSummary(valid.error)}`,
			);
		const [savedEmail, savedOrg] = await Promise.all([
			storedValue(() => ctx.keys?.get_api_email?.()),
			storedValue(() => ctx.keys?.get_organization_id?.()),
		]);
		const defaults =
			!savedEmail && !savedOrg && canUseDefaults(ctx) ? ctx.options : undefined;
		const email = savedEmail || defaults?.email;
		const organizationId = savedOrg || defaults?.organizationId;
		const request = wire(valid.data);
		const response = await send(
			{ key: ctx.key, email: email ?? '', organizationId },
			request,
		);
		const authorization = Buffer.from(`${email}:${ctx.key}`).toString('base64');
		const sentSecret = request.body?.secret;
		const secrets = [
			ctx.key,
			authorization,
			...(typeof sentSecret === 'string' ? [sentSecret] : []),
		];
		let data: unknown;
		let readable = true;
		try {
			data = scrubOutput(await decode(response), secrets);
			if (
				request.paginated &&
				data &&
				typeof data === 'object' &&
				!Array.isArray(data)
			) {
				const backendIdentifier = response.headers.get(
					'X-Favro-Backend-Identifier',
				);
				data = { ...data, backendIdentifier: backendIdentifier || undefined };
			}
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'Favro response exceeds the 25 MiB limit'
						? error.message
						: 'The Favro response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		// Only an actual 204 on a route documented as bodiless confirms a
		// write without a provider result. Never trust receipt fields on the wire.
		const parsed = documented.safeParse(
			Object.is(documented, noContent)
				? readable && data === undefined && response.status === 204
					? { ok: true, status: 204, responseVerified: true }
					: undefined
				: data,
		);
		let result: z.output<Output> | z.output<typeof unverified>;
		if (isProviderFailure(data)) {
			throw new Error(`Favro ${id} returned a failure result`);
		}
		if (parsed.success) {
			result = parsed.data;
		} else if (riskLevel !== 'read') {
			result = {
				ok: true,
				status: response.status,
				responseVerified: false,
				...(data === undefined
					? {}
					: { response: scrubOutput(data, secrets, true) }),
			};
		} else if (data === undefined) {
			throw new Error(`Favro ${id} returned an empty response body`);
		} else {
			throw new Error(
				`Favro ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return {
		endpoint: endpoint as CorsairEndpoint<
			FavroContext,
			z.input<Input>,
			EndpointResult<Level, z.output<Output>>
		>,
		input,
		output,
		riskLevel,
		description,
	};
}

const id = z.string().regex(/^[A-Za-z0-9_-]+$/);
const text = z.string();
const backend = z.string().regex(/^[!-~]{1,256}$/);
const jsonFields = z.record(z.string(), z.json());
const member = z
	.strictObject({
		userId: id.optional(),
		email: z.email().optional(),
		role: text.optional(),
		delete: z.boolean().optional(),
	})
	.refine((value) => !!(value.userId || value.email), {
		message: 'Provide a userId or email',
	});
const taskInput = z.strictObject({
	name: text,
	completed: z.boolean().optional(),
	position: z.number().optional(),
});
const taskListInput = z.strictObject({
	name: text,
	position: z.number().optional(),
	tasks: z.array(taskInput).optional(),
});
const favroAttachment = z.strictObject({
	itemCommonId: id,
	type: z.enum(['card', 'backlog', 'board']),
});
const dependency = z.strictObject({
	cardId: id,
	isBefore: z.boolean().optional(),
});
const customField = z.strictObject({
	customFieldId: id,
	value: z
		.union([text, z.number(), z.boolean(), z.array(id), z.null()])
		.optional(),
	total: z.number().optional(),
	color: text.optional(),
	members: jsonFields.optional(),
	tags: jsonFields.optional(),
	timeline: jsonFields.optional(),
	link: jsonFields.optional(),
	addUserReports: jsonFields.optional(),
	updateUserReports: jsonFields.optional(),
	removeUserReports: jsonFields.optional(),
});
const webhookOptions = z.strictObject({
	columnIds: z.array(id).optional(),
	notifications: z
		.array(
			z.enum([
				'Card created',
				'Card committed',
				'Card moved',
				'Card updated',
				'Card removed',
				'Comment added',
				'Comment changed',
				'Comment removed',
			]),
		)
		.optional(),
});
function pageOf<Entity extends z.ZodType>(entity: Entity) {
	return z.looseObject({
		requestId: id,
		entities: z.array(entity),
		page: z.int().nonnegative(),
		pages: z.int().nonnegative(),
		limit: z.int().positive(),
		backendIdentifier: backend.optional(),
	});
}
function paginationRules(requiredFilters: readonly string[]) {
	return (
		value: { requestId?: string; page?: number; backendIdentifier?: string },
		ctx: z.RefinementCtx,
	) => {
		const continuing =
			value.requestId !== undefined ||
			value.page !== undefined ||
			value.backendIdentifier !== undefined;
		if (
			continuing &&
			(!value.requestId || value.page === undefined || !value.backendIdentifier)
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['requestId'],
				message: 'Supply requestId, page and backendIdentifier together',
			});
		}
		if (!continuing) {
			for (const filter of requiredFilters) {
				if ((value as Record<string, unknown>)[filter] === undefined)
					ctx.addIssue({
						code: 'custom',
						path: [filter],
						message: 'This field is required on the first page',
					});
			}
		}
	};
}

const operations = {
	'users.list': operation(
		'users.list',
		'read',
		'This endpoint retrieves a paginated list of all users in the organization. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules([])),
		pageOf(
			z.looseObject({
				userId: z.string().nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				organizationRole: z.string().nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/users',
			query: {
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'users.get': operation(
		'users.get',
		'read',
		'This endpoint retrieves a specific user.',
		z.strictObject({ userId: id }),
		z.looseObject({
			userId: z.string().nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			organizationRole: z.string().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/users/${input.userId}`,
			errorPath: '/api/v1/users/{userId}',
		}),
	),
	'organizations.list': operation(
		'organizations.list',
		'read',
		'This endpoint retrieves a paginated list of all organizations shared to the user making the request. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				members: z.boolean().optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules([])),
		pageOf(
			z.looseObject({
				organizationId: z.string().nullish(),
				name: z.string().nullish(),
				thumbnail: z.string().nullish(),
				sharedToUsers: z.array(z.looseObject({})).nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/organizations',
			query: {
				members: input.members,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'organizations.get': operation(
		'organizations.get',
		'read',
		'This endpoint retrieves a specific organization.',
		z.strictObject({ organizationId: id }),
		z.looseObject({
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			thumbnail: z.string().nullish(),
			sharedToUsers: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/organizations/${input.organizationId}`,
			errorPath: '/api/v1/organizations/{organizationId}',
			organization: true,
		}),
	),
	'organizations.create': operation(
		'organizations.create',
		'destructive',
		'This endpoint creates a new organization.',
		z.strictObject({ name: text, shareToUsers: z.array(member).optional() }),
		z.looseObject({
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			thumbnail: z.string().nullish(),
			sharedToUsers: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/organizations',
			body: { name: input.name, shareToUsers: input.shareToUsers },
		}),
	),
	'organizations.update': operation(
		'organizations.update',
		'destructive',
		'This endpoint updates an existing organization.',
		z.strictObject({
			organizationId: id,
			name: text.optional(),
			members: z.array(member).optional(),
			shareToUsers: z.array(member).optional(),
		}),
		z.looseObject({
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			thumbnail: z.string().nullish(),
			sharedToUsers: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/organizations/${input.organizationId}`,
			errorPath: '/api/v1/organizations/{organizationId}',
			body: {
				name: input.name,
				members: input.members,
				shareToUsers: input.shareToUsers,
			},
			organization: true,
		}),
	),
	'collections.list': operation(
		'collections.list',
		'read',
		'This endpoint retrieves a paginated list of all collections shared to the user making the request. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				archived: z.boolean().optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules([])),
		pageOf(
			z.looseObject({
				collectionId: z.string().nullish(),
				organizationId: z.string().nullish(),
				name: z.string().nullish(),
				sharedToUsers: z.array(z.looseObject({})).nullish(),
				publicSharing: z.string().nullish(),
				background: z.string().nullish(),
				archived: z.boolean().nullish(),
				widgetCommonId: z.string().nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/collections',
			query: {
				archived: input.archived,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'collections.get': operation(
		'collections.get',
		'read',
		'This endpoint retrieves a specific collection.',
		z.strictObject({ collectionId: id }),
		z.looseObject({
			collectionId: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			sharedToUsers: z.array(z.looseObject({})).nullish(),
			publicSharing: z.string().nullish(),
			background: z.string().nullish(),
			archived: z.boolean().nullish(),
			widgetCommonId: z.string().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/collections/${input.collectionId}`,
			errorPath: '/api/v1/collections/{collectionId}',
			organization: true,
		}),
	),
	'collections.create': operation(
		'collections.create',
		'destructive',
		'This endpoint creates a new collection.',
		z.strictObject({
			name: text,
			starPage: z.boolean().optional(),
			publicSharing: z.union([z.string(), z.number()]).optional(),
			shareToUsers: z.array(member).optional(),
			background: z.union([z.string(), z.number()]).optional(),
			fullMembersCanAddWidgets: z.boolean().optional(),
		}),
		z.looseObject({
			collectionId: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			sharedToUsers: z.array(z.looseObject({})).nullish(),
			publicSharing: z.string().nullish(),
			background: z.string().nullish(),
			archived: z.boolean().nullish(),
			widgetCommonId: z.string().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/collections',
			body: {
				name: input.name,
				starPage: input.starPage,
				publicSharing: input.publicSharing,
				shareToUsers: input.shareToUsers,
				background: input.background,
				fullMembersCanAddWidgets: input.fullMembersCanAddWidgets,
			},
			organization: true,
		}),
	),
	'collections.update': operation(
		'collections.update',
		'destructive',
		'This endpoint updates an existing collection.',
		z.strictObject({
			collectionId: id,
			name: text.optional(),
			starPage: z.boolean().optional(),
			publicSharing: z.union([z.string(), z.number()]).optional(),
			background: z.union([z.string(), z.number()]).optional(),
			members: z.array(member).optional(),
			shareToUsers: z.array(member).optional(),
			fullMembersCanAddWidgets: z.boolean().optional(),
			archive: z.boolean().optional(),
		}),
		z.looseObject({
			collectionId: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			sharedToUsers: z.array(z.looseObject({})).nullish(),
			publicSharing: z.string().nullish(),
			background: z.string().nullish(),
			archived: z.boolean().nullish(),
			widgetCommonId: z.string().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/collections/${input.collectionId}`,
			errorPath: '/api/v1/collections/{collectionId}',
			body: {
				name: input.name,
				starPage: input.starPage,
				publicSharing: input.publicSharing,
				background: input.background,
				members: input.members,
				shareToUsers: input.shareToUsers,
				fullMembersCanAddWidgets: input.fullMembersCanAddWidgets,
				archive: input.archive,
			},
			organization: true,
		}),
	),
	'collections.delete': operation(
		'collections.delete',
		'destructive',
		'This endpoint deletes a specific collection.',
		z.strictObject({ collectionId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/collections/${input.collectionId}`,
			errorPath: '/api/v1/collections/{collectionId}',
			organization: true,
		}),
	),
	'widgets.list': operation(
		'widgets.list',
		'read',
		'This endpoint retrieves a paginated list of all widgets shared to the user making the request. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				collectionId: id.optional(),
				archived: z.boolean().optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules([])),
		pageOf(
			z.looseObject({
				widgetCommonId: z.string().nullish(),
				organizationId: z.string().nullish(),
				collectionIds: z.array(z.string()).nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				color: z.string().nullish(),
				ownerRole: z.string().nullish(),
				editRole: z.string().nullish(),
				archived: z.boolean().nullish(),
				lanes: z.array(z.looseObject({})).nullish(),
				columns: z.array(z.looseObject({})).nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/widgets',
			query: {
				collectionId: input.collectionId,
				archived: input.archived,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'widgets.get': operation(
		'widgets.get',
		'read',
		'This endpoint retrieves a specific widget.',
		z.strictObject({ widgetCommonId: id }),
		z.looseObject({
			widgetCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			collectionIds: z.array(z.string()).nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			color: z.string().nullish(),
			ownerRole: z.string().nullish(),
			editRole: z.string().nullish(),
			archived: z.boolean().nullish(),
			lanes: z.array(z.looseObject({})).nullish(),
			columns: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/widgets/${input.widgetCommonId}`,
			errorPath: '/api/v1/widgets/{widgetCommonId}',
			organization: true,
		}),
	),
	'widgets.create': operation(
		'widgets.create',
		'destructive',
		'This endpoint creates a new widget.',
		z.strictObject({
			collectionId: id,
			name: text,
			type: z.enum(['board', 'backlog']),
			color: text.optional(),
			ownerRole: text.optional(),
			editRole: text.optional(),
		}),
		z.looseObject({
			widgetCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			collectionIds: z.array(z.string()).nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			color: z.string().nullish(),
			ownerRole: z.string().nullish(),
			editRole: z.string().nullish(),
			archived: z.boolean().nullish(),
			lanes: z.array(z.looseObject({})).nullish(),
			columns: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/widgets',
			body: {
				collectionId: input.collectionId,
				name: input.name,
				type: input.type,
				color: input.color,
				ownerRole: input.ownerRole,
				editRole: input.editRole,
			},
			organization: true,
		}),
	),
	'widgets.update': operation(
		'widgets.update',
		'destructive',
		'This endpoint updates an existing widget.',
		z
			.strictObject({
				widgetCommonId: id,
				name: text.optional(),
				archive: z.boolean().optional(),
				collectionId: id.optional(),
				color: text.optional(),
				ownerRole: text.optional(),
				editRole: text.optional(),
			})
			.refine((value) => value.archive === undefined || !!value.collectionId, {
				path: ['collectionId'],
				message: 'Set collectionId when changing archive state',
			}),
		z.looseObject({
			widgetCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			collectionIds: z.array(z.string()).nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			color: z.string().nullish(),
			ownerRole: z.string().nullish(),
			editRole: z.string().nullish(),
			archived: z.boolean().nullish(),
			lanes: z.array(z.looseObject({})).nullish(),
			columns: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/widgets/${input.widgetCommonId}`,
			errorPath: '/api/v1/widgets/{widgetCommonId}',
			body: {
				name: input.name,
				archive: input.archive,
				collectionId: input.collectionId,
				color: input.color,
				ownerRole: input.ownerRole,
				editRole: input.editRole,
			},
			organization: true,
		}),
	),
	'widgets.delete': operation(
		'widgets.delete',
		'destructive',
		'This endpoint deletes a specific widget. Deleting a widget will also delete any columns, card or\ncomments that exist on the widget.',
		z.strictObject({ widgetCommonId: id, collectionId: id.optional() }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/widgets/${input.widgetCommonId}`,
			errorPath: '/api/v1/widgets/{widgetCommonId}',
			query: { collectionId: input.collectionId },
			organization: true,
		}),
	),
	'columns.list': operation(
		'columns.list',
		'read',
		'This endpoint retrieves a paginated list of all columns that exist on the specified widget. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				widgetCommonId: id.optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules(['widgetCommonId'])),
		pageOf(
			z.looseObject({
				columnId: z.string().nullish(),
				organizationId: z.string().nullish(),
				widgetCommonId: z.string().nullish(),
				name: z.string().nullish(),
				position: z.number().nullish(),
				cardCount: z.number().nullish(),
				timeSum: z.number().nullish(),
				estimationSum: z.number().nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/columns',
			query: {
				widgetCommonId: input.widgetCommonId,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'columns.get': operation(
		'columns.get',
		'read',
		'This endpoint retrieves a specific column.',
		z.strictObject({ columnId: id }),
		z.looseObject({
			columnId: z.string().nullish(),
			organizationId: z.string().nullish(),
			widgetCommonId: z.string().nullish(),
			name: z.string().nullish(),
			position: z.number().nullish(),
			cardCount: z.number().nullish(),
			timeSum: z.number().nullish(),
			estimationSum: z.number().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/columns/${input.columnId}`,
			errorPath: '/api/v1/columns/{columnId}',
			organization: true,
		}),
	),
	'columns.create': operation(
		'columns.create',
		'destructive',
		'This endpoint creates a new column. Columns can only be created on board widgets.',
		z.strictObject({
			widgetCommonId: id,
			name: text,
			position: z.number().optional(),
		}),
		z.looseObject({
			columnId: z.string().nullish(),
			organizationId: z.string().nullish(),
			widgetCommonId: z.string().nullish(),
			name: z.string().nullish(),
			position: z.number().nullish(),
			cardCount: z.number().nullish(),
			timeSum: z.number().nullish(),
			estimationSum: z.number().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/columns',
			body: {
				widgetCommonId: input.widgetCommonId,
				name: input.name,
				position: input.position,
			},
			organization: true,
		}),
	),
	'columns.update': operation(
		'columns.update',
		'destructive',
		'This endpoint updates an existing column.',
		z.strictObject({
			columnId: id,
			name: text.optional(),
			position: z.number().optional(),
		}),
		z.looseObject({
			columnId: z.string().nullish(),
			organizationId: z.string().nullish(),
			widgetCommonId: z.string().nullish(),
			name: z.string().nullish(),
			position: z.number().nullish(),
			cardCount: z.number().nullish(),
			timeSum: z.number().nullish(),
			estimationSum: z.number().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/columns/${input.columnId}`,
			errorPath: '/api/v1/columns/{columnId}',
			body: { name: input.name, position: input.position },
			organization: true,
		}),
	),
	'columns.delete': operation(
		'columns.delete',
		'destructive',
		'This endpoint deletes a specific column. Deleting a column will also delete any cards that exist\nwithin that column.',
		z.strictObject({ columnId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/columns/${input.columnId}`,
			errorPath: '/api/v1/columns/{columnId}',
			organization: true,
		}),
	),
	'cards.list': operation(
		'cards.list',
		'read',
		'This endpoint retrieves a paginated list of all cards shared to the user making the request. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				todoList: z.boolean().optional(),
				todoListCompleted: z.boolean().optional(),
				cardCommonId: id.optional(),
				cardSequentialId: text.optional(),
				widgetCommonId: id.optional(),
				columnId: id.optional(),
				collectionId: id.optional(),
				unique: z.boolean().optional(),
				archived: z.boolean().optional(),
				descriptionFormat: z.enum(['markdown', 'plaintext']).optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
				withSequentialIdText: z.boolean().optional(),
			})
			.superRefine(paginationRules([])),
		pageOf(
			z.looseObject({
				cardId: z.string().nullish(),
				organizationId: z.string().nullish(),
				widgetCommonId: z.string().nullish(),
				columnId: z.string().nullish(),
				name: z.string().nullish(),
				createdByUserId: z.string().nullish(),
				createdAt: z.string().nullish(),
				numComments: z.number().nullish(),
				numCommentsTotal: z.number().nullish(),
				customFields: z.array(z.looseObject({})).nullish(),
				archived: z.boolean().nullish(),
				timeOnBoard: z
					.looseObject({
						time: z.number().nullish(),
						isStopped: z.boolean().nullish(),
					})
					.nullish(),
				timeOnColumns: z
					.looseObject({
						b4d8c6283d9d58f9a39108e7: z.number().nullish(),
						as4d566783d9d58onuf8538f: z.number().nullish(),
					})
					.nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/cards',
			query: {
				todoList: input.todoList,
				todoListCompleted: input.todoListCompleted,
				cardCommonId: input.cardCommonId,
				cardSequentialId: input.cardSequentialId,
				widgetCommonId: input.widgetCommonId,
				columnId: input.columnId,
				collectionId: input.collectionId,
				unique: input.unique,
				archived: input.archived,
				descriptionFormat: input.descriptionFormat,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
				withSequentialIdText: input.withSequentialIdText,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'cards.get': operation(
		'cards.get',
		'read',
		'This endpoint retrieves a specific card.',
		z.strictObject({
			cardId: id,
			descriptionFormat: z.enum(['markdown', 'plaintext']).optional(),
		}),
		z.looseObject({
			cardId: z.string().nullish(),
			organizationId: z.string().nullish(),
			widgetCommonId: z.string().nullish(),
			columnId: z.string().nullish(),
			name: z.string().nullish(),
			createdByUserId: z.string().nullish(),
			createdAt: z.string().nullish(),
			numComments: z.number().nullish(),
			numCommentsTotal: z.number().nullish(),
			customFields: z.array(z.looseObject({})).nullish(),
			archived: z.boolean().nullish(),
			timeOnBoard: z
				.looseObject({
					time: z.number().nullish(),
					isStopped: z.boolean().nullish(),
				})
				.nullish(),
			timeOnColumns: z
				.looseObject({
					b4d8c6283d9d58f9a39108e7: z.number().nullish(),
					as4d566783d9d58onuf8538f: z.number().nullish(),
				})
				.nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/cards/${input.cardId}`,
			errorPath: '/api/v1/cards/{cardId}',
			query: { descriptionFormat: input.descriptionFormat },
			organization: true,
		}),
	),
	'cards.create': operation(
		'cards.create',
		'destructive',
		'This endpoint creates a new card.',
		z
			.strictObject({
				widgetCommonId: id.optional(),
				laneId: id.optional(),
				columnId: id.optional(),
				parentCardId: id.optional(),
				name: text,
				detailedDescription: text.optional(),
				dependencies: z.array(dependency).optional(),
				position: z.number().optional(),
				listPosition: z.number().optional(),
				sheetPosition: z.number().optional(),
				assignmentIds: z.array(text).optional(),
				tags: z.array(text).optional(),
				tagIds: z.array(text).optional(),
				startDate: z.iso
					.datetime({ offset: true })
					.or(z.iso.date())
					.nullable()
					.optional(),
				dueDate: z.iso
					.datetime({ offset: true })
					.or(z.iso.date())
					.nullable()
					.optional(),
				tasklists: z.array(taskListInput).optional(),
				customFields: z.array(customField).optional(),
				descriptionFormat: z.enum(['markdown', 'plaintext']).optional(),
			})
			.refine(
				(value) => value.columnId === undefined || !!value.widgetCommonId,
				{
					path: ['widgetCommonId'],
					message: 'Set widgetCommonId when selecting a column',
				},
			),
		z.looseObject({
			cardId: z.string().nullish(),
			organizationId: z.string().nullish(),
			widgetCommonId: z.string().nullish(),
			columnId: z.string().nullish(),
			name: z.string().nullish(),
			createdByUserId: z.string().nullish(),
			createdAt: z.string().nullish(),
			numComments: z.number().nullish(),
			numCommentsTotal: z.number().nullish(),
			customFields: z.array(z.looseObject({})).nullish(),
			archived: z.boolean().nullish(),
			timeOnBoard: z
				.looseObject({
					time: z.number().nullish(),
					isStopped: z.boolean().nullish(),
				})
				.nullish(),
			timeOnColumns: z
				.looseObject({
					b4d8c6283d9d58f9a39108e7: z.number().nullish(),
					as4d566783d9d58onuf8538f: z.number().nullish(),
				})
				.nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/cards',
			query: { descriptionFormat: input.descriptionFormat },
			body: {
				widgetCommonId: input.widgetCommonId,
				laneId: input.laneId,
				columnId: input.columnId,
				parentCardId: input.parentCardId,
				name: input.name,
				detailedDescription: input.detailedDescription,
				dependencies: input.dependencies,
				position: input.position,
				listPosition: input.listPosition,
				sheetPosition: input.sheetPosition,
				assignmentIds: input.assignmentIds,
				tags: input.tags,
				tagIds: input.tagIds,
				startDate: input.startDate,
				dueDate: input.dueDate,
				tasklists: input.tasklists,
				customFields: input.customFields,
			},
			organization: true,
		}),
	),
	'cards.update': operation(
		'cards.update',
		'destructive',
		'This endpoint updates an existing card. It can also be used to commit a card to another widget by\nspecifying widgetCommonId. See the request parameters for more information.',
		z.strictObject({
			cardId: id,
			name: text.optional(),
			detailedDescription: text.optional(),
			widgetCommonId: id.optional(),
			laneId: id.optional(),
			columnId: id.optional(),
			parentCardId: id.optional(),
			dragMode: z.enum(['commit', 'move']).optional(),
			position: z.number().optional(),
			listPosition: z.number().optional(),
			sheetPosition: z.number().optional(),
			addAssignmentIds: z.array(text).optional(),
			removeAssignmentIds: z.array(text).optional(),
			completeAssignments: z.array(text).optional(),
			addTags: z.array(text).optional(),
			addTagIds: z.array(text).optional(),
			addDependencies: z.array(dependency).optional(),
			removeDependencies: z.array(id).optional(),
			removeTags: z.array(text).optional(),
			removeTagIds: z.array(text).optional(),
			startDate: z.iso
				.datetime({ offset: true })
				.or(z.iso.date())
				.nullable()
				.optional(),
			dueDate: z.iso
				.datetime({ offset: true })
				.or(z.iso.date())
				.nullable()
				.optional(),
			addTasklists: z.array(taskListInput).optional(),
			removeAttachments: z.array(text).optional(),
			customFields: z.array(customField).optional(),
			addFavroAttachments: z.array(favroAttachment).optional(),
			removeFavroAttachmentIds: z.array(favroAttachment).optional(),
			archive: z.boolean().optional(),
			descriptionFormat: z.enum(['markdown', 'plaintext']).optional(),
		}),
		z.looseObject({
			cardId: z.string().nullish(),
			organizationId: z.string().nullish(),
			widgetCommonId: z.string().nullish(),
			columnId: z.string().nullish(),
			name: z.string().nullish(),
			createdByUserId: z.string().nullish(),
			createdAt: z.string().nullish(),
			numComments: z.number().nullish(),
			numCommentsTotal: z.number().nullish(),
			customFields: z.array(z.looseObject({})).nullish(),
			archived: z.boolean().nullish(),
			timeOnBoard: z
				.looseObject({
					time: z.number().nullish(),
					isStopped: z.boolean().nullish(),
				})
				.nullish(),
			timeOnColumns: z
				.looseObject({
					b4d8c6283d9d58f9a39108e7: z.number().nullish(),
					as4d566783d9d58onuf8538f: z.number().nullish(),
				})
				.nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/cards/${input.cardId}`,
			errorPath: '/api/v1/cards/{cardId}',
			query: { descriptionFormat: input.descriptionFormat },
			body: {
				name: input.name,
				detailedDescription: input.detailedDescription,
				widgetCommonId: input.widgetCommonId,
				laneId: input.laneId,
				columnId: input.columnId,
				parentCardId: input.parentCardId,
				dragMode: input.dragMode,
				position: input.position,
				listPosition: input.listPosition,
				sheetPosition: input.sheetPosition,
				addAssignmentIds: input.addAssignmentIds,
				removeAssignmentIds: input.removeAssignmentIds,
				completeAssignments: input.completeAssignments,
				addTags: input.addTags,
				addTagIds: input.addTagIds,
				addDependencies: input.addDependencies,
				removeDependencies: input.removeDependencies,
				removeTags: input.removeTags,
				removeTagIds: input.removeTagIds,
				startDate: input.startDate,
				dueDate: input.dueDate,
				addTasklists: input.addTasklists,
				removeAttachments: input.removeAttachments,
				customFields: input.customFields,
				addFavroAttachments: input.addFavroAttachments,
				removeFavroAttachmentIds: input.removeFavroAttachmentIds,
				archive: input.archive,
			},
			organization: true,
		}),
	),
	'cards.delete': operation(
		'cards.delete',
		'destructive',
		'This endpoint deletes a specific card.',
		z.strictObject({ cardId: id, everywhere: z.boolean().optional() }),
		z.array(z.string()),
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/cards/${input.cardId}`,
			errorPath: '/api/v1/cards/{cardId}',
			query: { everywhere: input.everywhere },
			organization: true,
		}),
	),
	'dependencies.list': operation(
		'dependencies.list',
		'read',
		'This endpoint retrieves all the dependencies of a card.',
		z.strictObject({ cardId: id }),
		z.looseObject({
			cardId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			dependencies: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/cards/${input.cardId}/dependencies`,
			errorPath: '/api/v1/cards/{cardId}/dependencies',
			organization: true,
		}),
	),
	'dependencies.add': operation(
		'dependencies.add',
		'destructive',
		'This endpoint adds new dependencies to a card.',
		z.strictObject({ cardId: id, dependencies: z.array(dependency) }),
		z.looseObject({
			cardId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			dependencies: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: `/api/v1/cards/${input.cardId}/dependencies`,
			errorPath: '/api/v1/cards/{cardId}/dependencies',
			body: { dependencies: input.dependencies },
			organization: true,
		}),
	),
	'dependencies.replace': operation(
		'dependencies.replace',
		'destructive',
		'This endpoint removes all previous dependencies and sets the new dependencies to a card.',
		z.strictObject({ cardId: id, dependencies: z.array(dependency) }),
		z.looseObject({
			cardId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			dependencies: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/cards/${input.cardId}/dependencies`,
			errorPath: '/api/v1/cards/{cardId}/dependencies',
			body: { dependencies: input.dependencies },
			organization: true,
		}),
	),
	'dependencies.update': operation(
		'dependencies.update',
		'destructive',
		'This endpoint updates a specific dependency of a card',
		z.strictObject({
			cardId: id,
			dependencyCardId: id,
			isBefore: z.boolean().optional(),
		}),
		z.looseObject({
			cardId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			dependencies: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'PATCH',
			path: `/api/v1/cards/${input.cardId}/dependencies/${input.dependencyCardId}`,
			errorPath: '/api/v1/cards/{cardId}/dependencies/{dependencyCardId}',
			body: { isBefore: input.isBefore },
			organization: true,
		}),
	),
	'dependencies.remove': operation(
		'dependencies.remove',
		'destructive',
		'This endpoint deletes a concrete card dependency.',
		z.strictObject({ cardId: id, dependencyCardId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/cards/${input.cardId}/dependencies/${input.dependencyCardId}`,
			errorPath: '/api/v1/cards/{cardId}/dependencies/{dependencyCardId}',
			organization: true,
		}),
	),
	'dependencies.clear': operation(
		'dependencies.clear',
		'destructive',
		'This endpoint deletes all the dependencies of a card.',
		z.strictObject({ cardId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/cards/${input.cardId}/dependencies`,
			errorPath: '/api/v1/cards/{cardId}/dependencies',
			organization: true,
		}),
	),
	'activities.list': operation(
		'activities.list',
		'read',
		'This endpoint retrieves a paginated list of all activities of card to the user making the request. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				cardId: id,
				since: z.iso.datetime({ offset: true }).optional(),
				until: z.iso.datetime({ offset: true }).optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules([])),
		pageOf(
			z.looseObject({
				type: z.string().nullish(),
				source: z.string().nullish(),
				cardId: z.string().nullish(),
				cardCommonKey: z.string().nullish(),
				cardName: z.string().nullish(),
				organizationId: z.string().nullish(),
				time: z.string().nullish(),
				byUserId: z.string().nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: `/api/v1/cards/${input.cardId}/activities`,
			errorPath: '/api/v1/cards/{cardId}/activities',
			query: {
				since: input.since,
				until: input.until,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'tags.list': operation(
		'tags.list',
		'read',
		'This endpoint retrieves a paginated list of all tags that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				name: text.optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules([])),
		pageOf(
			z.looseObject({
				tagId: z.string().nullish(),
				organizationId: z.string().nullish(),
				name: z.string().nullish(),
				color: z.string().nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/tags',
			query: {
				name: input.name,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'tags.get': operation(
		'tags.get',
		'read',
		'This endpoint retrieves a specific tag.',
		z.strictObject({ tagId: id }),
		z.looseObject({
			tagId: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/tags/${input.tagId}`,
			errorPath: '/api/v1/tags/{tagId}',
			organization: true,
		}),
	),
	'tags.create': operation(
		'tags.create',
		'destructive',
		'Create an organization tag that can be assigned to cards.',
		z.strictObject({ name: text, color: text.optional() }),
		z.looseObject({
			tagId: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/tags',
			body: { name: input.name, color: input.color },
			organization: true,
		}),
	),
	'tags.update': operation(
		'tags.update',
		'destructive',
		'This endpoint updates an existing tag.',
		z.strictObject({
			tagId: id,
			name: text.optional(),
			color: text.optional(),
		}),
		z.looseObject({
			tagId: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/tags/${input.tagId}`,
			errorPath: '/api/v1/tags/{tagId}',
			body: { name: input.name, color: input.color },
			organization: true,
		}),
	),
	'tags.delete': operation(
		'tags.delete',
		'destructive',
		'This endpoint deletes a specific tag.',
		z.strictObject({ tagId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/tags/${input.tagId}`,
			errorPath: '/api/v1/tags/{tagId}',
			organization: true,
		}),
	),
	'tasks.list': operation(
		'tasks.list',
		'read',
		'This endpoint retrieves a paginated list of all card tasks that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				cardCommonId: id.optional(),
				taskListId: id.optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules(['cardCommonId'])),
		pageOf(
			z.looseObject({
				taskId: z.string().nullish(),
				taskListId: z.string().nullish(),
				organizationId: z.string().nullish(),
				cardCommonId: z.string().nullish(),
				name: z.string().nullish(),
				completed: z.boolean().nullish(),
				position: z.number().nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/tasks',
			query: {
				cardCommonId: input.cardCommonId,
				taskListId: input.taskListId,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'tasks.get': operation(
		'tasks.get',
		'read',
		'This endpoint retrieves a specific task.',
		z.strictObject({ taskId: id }),
		z.looseObject({
			taskId: z.string().nullish(),
			taskListId: z.string().nullish(),
			organizationId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			name: z.string().nullish(),
			completed: z.boolean().nullish(),
			position: z.number().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/tasks/${input.taskId}`,
			errorPath: '/api/v1/tasks/{taskId}',
			organization: true,
		}),
	),
	'tasks.create': operation(
		'tasks.create',
		'destructive',
		'This endpoint creates a new task on a card.',
		z.strictObject({
			taskListId: id,
			name: text,
			position: z.number().optional(),
			completed: z.boolean().optional(),
		}),
		z.looseObject({
			taskId: z.string().nullish(),
			taskListId: z.string().nullish(),
			organizationId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			name: z.string().nullish(),
			completed: z.boolean().nullish(),
			position: z.number().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/tasks',
			body: {
				taskListId: input.taskListId,
				name: input.name,
				position: input.position,
				completed: input.completed,
			},
			organization: true,
		}),
	),
	'tasks.update': operation(
		'tasks.update',
		'destructive',
		'This endpoint updates an existing task.',
		z.strictObject({
			taskId: id,
			name: text.optional(),
			position: z.number().optional(),
			completed: z.boolean().optional(),
		}),
		z.looseObject({
			taskId: z.string().nullish(),
			taskListId: z.string().nullish(),
			organizationId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			name: z.string().nullish(),
			completed: z.boolean().nullish(),
			position: z.number().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/tasks/${input.taskId}`,
			errorPath: '/api/v1/tasks/{taskId}',
			body: {
				name: input.name,
				position: input.position,
				completed: input.completed,
			},
			organization: true,
		}),
	),
	'tasks.delete': operation(
		'tasks.delete',
		'destructive',
		'This endpoint deletes a specific task.',
		z.strictObject({ taskId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/tasks/${input.taskId}`,
			errorPath: '/api/v1/tasks/{taskId}',
			organization: true,
		}),
	),
	'taskLists.list': operation(
		'taskLists.list',
		'read',
		'This endpoint retrieves a paginated list of all card task lists that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				cardCommonId: id.optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules(['cardCommonId'])),
		pageOf(
			z.looseObject({
				taskListId: z.string().nullish(),
				organizationId: z.string().nullish(),
				cardCommonId: z.string().nullish(),
				description: z.string().nullish(),
				position: z.number().nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/tasklists',
			query: {
				cardCommonId: input.cardCommonId,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'taskLists.get': operation(
		'taskLists.get',
		'read',
		'This endpoint retrieves a specific task list.',
		z.strictObject({ taskListId: id }),
		z.looseObject({
			taskListId: z.string().nullish(),
			organizationId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			description: z.string().nullish(),
			position: z.number().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/tasklists/${input.taskListId}`,
			errorPath: '/api/v1/tasklists/{taskListId}',
			organization: true,
		}),
	),
	'taskLists.create': operation(
		'taskLists.create',
		'destructive',
		'This endpoint creates a new task list on a card.',
		z.strictObject({
			cardCommonId: id,
			name: text,
			position: z.number().optional(),
			tasks: z.array(taskInput).optional(),
		}),
		z.looseObject({
			taskListId: z.string().nullish(),
			organizationId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			description: z.string().nullish(),
			position: z.number().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/tasklists',
			body: {
				cardCommonId: input.cardCommonId,
				name: input.name,
				position: input.position,
				tasks: input.tasks,
			},
			organization: true,
		}),
	),
	'taskLists.update': operation(
		'taskLists.update',
		'destructive',
		'This endpoint updates an existing task list.',
		z.strictObject({
			taskListId: id,
			name: text.optional(),
			position: z.number().optional(),
		}),
		z.looseObject({
			taskListId: z.string().nullish(),
			organizationId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			description: z.string().nullish(),
			position: z.number().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/tasklists/${input.taskListId}`,
			errorPath: '/api/v1/tasklists/{taskListId}',
			body: { name: input.name, position: input.position },
			organization: true,
		}),
	),
	'taskLists.delete': operation(
		'taskLists.delete',
		'destructive',
		'This endpoint deletes a specific task list.',
		z.strictObject({ taskListId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/tasklists/${input.taskListId}`,
			errorPath: '/api/v1/tasklists/{taskListId}',
			organization: true,
		}),
	),
	'comments.list': operation(
		'comments.list',
		'read',
		'This endpoint retrieves a paginated list of all comments that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				cardCommonId: id.optional(),
				threadId: id.optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules(['cardCommonId'])),
		pageOf(
			z.looseObject({
				commentId: z.string().nullish(),
				cardCommonId: z.string().nullish(),
				organizationId: z.string().nullish(),
				threadId: z.string().nullish(),
				threadResolved: z.boolean().nullish(),
				userId: z.string().nullish(),
				comment: z.string().nullish(),
				created: z.string().nullish(),
				lastUpdated: z.string().nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/comments',
			query: {
				cardCommonId: input.cardCommonId,
				threadId: input.threadId,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'comments.get': operation(
		'comments.get',
		'read',
		'This endpoint retrieves a specific comment.',
		z.strictObject({ commentId: id }),
		z.looseObject({
			commentId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			threadId: z.string().nullish(),
			threadResolved: z.boolean().nullish(),
			userId: z.string().nullish(),
			comment: z.string().nullish(),
			created: z.string().nullish(),
			lastUpdated: z.string().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/comments/${input.commentId}`,
			errorPath: '/api/v1/comments/{commentId}',
			organization: true,
		}),
	),
	'comments.create': operation(
		'comments.create',
		'destructive',
		'This endpoint creates a new comment on a card.',
		z.strictObject({
			cardCommonId: id,
			comment: text,
			threadId: id.optional(),
		}),
		z.looseObject({
			commentId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			threadId: z.string().nullish(),
			threadResolved: z.boolean().nullish(),
			userId: z.string().nullish(),
			comment: z.string().nullish(),
			created: z.string().nullish(),
			lastUpdated: z.string().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/comments',
			body: {
				cardCommonId: input.cardCommonId,
				comment: input.comment,
				threadId: input.threadId,
			},
			organization: true,
		}),
	),
	'comments.update': operation(
		'comments.update',
		'destructive',
		'This endpoint updates an existing comment.',
		z.strictObject({
			commentId: id,
			comment: text.optional(),
			removeAttachments: z.array(text).optional(),
		}),
		z.looseObject({
			commentId: z.string().nullish(),
			cardCommonId: z.string().nullish(),
			organizationId: z.string().nullish(),
			threadId: z.string().nullish(),
			threadResolved: z.boolean().nullish(),
			userId: z.string().nullish(),
			comment: z.string().nullish(),
			created: z.string().nullish(),
			lastUpdated: z.string().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/comments/${input.commentId}`,
			errorPath: '/api/v1/comments/{commentId}',
			body: {
				comment: input.comment,
				removeAttachments: input.removeAttachments,
			},
			organization: true,
		}),
	),
	'comments.delete': operation(
		'comments.delete',
		'destructive',
		'This endpoint deletes a specific comment.',
		z.strictObject({ commentId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/comments/${input.commentId}`,
			errorPath: '/api/v1/comments/{commentId}',
			organization: true,
		}),
	),
	'customFields.list': operation(
		'customFields.list',
		'read',
		'This endpoint retrieves a paginated list of all custom fields that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				enabled: z.boolean().optional(),
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules([])),
		pageOf(
			z.looseObject({
				customFieldId: z.string().nullish(),
				type: z.string().nullish(),
				organizationId: z.string().nullish(),
				name: z.string().nullish(),
				enabled: z.boolean().nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/customfields',
			query: {
				enabled: input.enabled,
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'customFields.get': operation(
		'customFields.get',
		'read',
		'This endpoint retrieves a specific custom field.',
		z.strictObject({ customfieldId: id }),
		z.looseObject({
			customFieldId: z.string().nullish(),
			type: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/customfields/${input.customfieldId}`,
			errorPath: '/api/v1/customfields/{customfieldId}',
			organization: true,
		}),
	),
	'groups.list': operation(
		'groups.list',
		'read',
		'This endpoint retrieves a paginated list of all groups that exist on organization. Use the returned requestId and backendIdentifier with page to continue.',
		z
			.strictObject({
				limit: z.int().min(1).max(100).optional(),
				requestId: id.optional(),
				page: z.int().nonnegative().optional(),
				backendIdentifier: backend.optional(),
			})
			.superRefine(paginationRules([])),
		pageOf(
			z.looseObject({
				groupId: z.string().nullish(),
				organizationId: z.string().nullish(),
				name: z.string().nullish(),
				creatorUserId: z.string().nullish(),
				memberCount: z.number().nullish(),
				members: z.array(z.looseObject({})).nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/groups',
			query: {
				limit: input.limit,
				requestId: input.requestId,
				page: input.page,
			},
			organization: true,
			paginated: true,
			backend: input.backendIdentifier,
		}),
	),
	'groups.get': operation(
		'groups.get',
		'read',
		'This endpoint retrieves a specific group.',
		z.strictObject({ groupId: id }),
		z.looseObject({
			groupId: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			creatorUserId: z.string().nullish(),
			memberCount: z.number().nullish(),
			members: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/api/v1/groups/${input.groupId}`,
			errorPath: '/api/v1/groups/{groupId}',
			organization: true,
		}),
	),
	'groups.create': operation(
		'groups.create',
		'destructive',
		'This endpoint creates a new group.',
		z.strictObject({ name: text, members: z.array(member).optional() }),
		z.looseObject({
			groupId: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			creatorUserId: z.string().nullish(),
			memberCount: z.number().nullish(),
			members: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/groups',
			body: { name: input.name, members: input.members },
			organization: true,
		}),
	),
	'groups.update': operation(
		'groups.update',
		'destructive',
		'This endpoint updates an existing group.',
		z.strictObject({
			groupId: id,
			name: text.optional(),
			members: z.array(member).optional(),
		}),
		z.looseObject({
			groupId: z.string().nullish(),
			organizationId: z.string().nullish(),
			name: z.string().nullish(),
			creatorUserId: z.string().nullish(),
			memberCount: z.number().nullish(),
			members: z.array(z.looseObject({})).nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/api/v1/groups/${input.groupId}`,
			errorPath: '/api/v1/groups/{groupId}',
			body: { name: input.name, members: input.members },
			organization: true,
		}),
	),
	'groups.delete': operation(
		'groups.delete',
		'destructive',
		'This endpoint deletes a specific group.',
		z.strictObject({ groupId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/groups/${input.groupId}`,
			errorPath: '/api/v1/groups/{groupId}',
			organization: true,
		}),
	),
	'webhooks.list': operation(
		'webhooks.list',
		'read',
		'This endpoint retrieves a list of all configured webhooks (of a specific widget if widgetCommonId parameter is provided).',
		z.strictObject({ widgetCommonId: id.optional() }),
		z.array(
			z.looseObject({
				webhookId: z.string().nullish(),
				widgetCommonId: z.string().nullish(),
				name: z.string().nullish(),
				postToUrl: z.string().nullish(),
				options: z
					.looseObject({
						columnId: z.string().nullish(),
						notifications: z.array(z.json()).nullish(),
					})
					.nullish(),
			}),
		),
		(input) => ({
			method: 'GET',
			path: '/api/v1/webhooks',
			query: { widgetCommonId: input.widgetCommonId },
			organization: true,
		}),
	),
	'webhooks.create': operation(
		'webhooks.create',
		'destructive',
		'This endpoint creates a new webhook.',
		z.strictObject({
			widgetCommonId: id,
			name: text,
			postToUrl: z.url({ protocol: /^https$/ }),
			secret: text,
			options: webhookOptions.optional(),
		}),
		z.looseObject({
			webhookId: z.string().nullish(),
			widgetCommonId: z.string().nullish(),
			name: z.string().nullish(),
			postToUrl: z.string().nullish(),
			options: z
				.looseObject({
					columnId: z.string().nullish(),
					notifications: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: '/api/v1/webhooks',
			body: {
				widgetCommonId: input.widgetCommonId,
				name: input.name,
				postToUrl: input.postToUrl,
				secret: input.secret,
				options: input.options,
			},
			organization: true,
		}),
	),
	'webhooks.delete': operation(
		'webhooks.delete',
		'destructive',
		'This endpoint deletes a specific webhook.',
		z.strictObject({ webhookId: id }),
		noContent,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/webhooks/${input.webhookId}`,
			errorPath: '/api/v1/webhooks/{webhookId}',
			organization: true,
		}),
	),
} as const;
export const favroEndpoints = {
	users: {
		list: operations['users.list'].endpoint,
		get: operations['users.get'].endpoint,
	},
	organizations: {
		list: operations['organizations.list'].endpoint,
		get: operations['organizations.get'].endpoint,
		create: operations['organizations.create'].endpoint,
		update: operations['organizations.update'].endpoint,
	},
	collections: {
		list: operations['collections.list'].endpoint,
		get: operations['collections.get'].endpoint,
		create: operations['collections.create'].endpoint,
		update: operations['collections.update'].endpoint,
		delete: operations['collections.delete'].endpoint,
	},
	widgets: {
		list: operations['widgets.list'].endpoint,
		get: operations['widgets.get'].endpoint,
		create: operations['widgets.create'].endpoint,
		update: operations['widgets.update'].endpoint,
		delete: operations['widgets.delete'].endpoint,
	},
	columns: {
		list: operations['columns.list'].endpoint,
		get: operations['columns.get'].endpoint,
		create: operations['columns.create'].endpoint,
		update: operations['columns.update'].endpoint,
		delete: operations['columns.delete'].endpoint,
	},
	cards: {
		list: operations['cards.list'].endpoint,
		get: operations['cards.get'].endpoint,
		create: operations['cards.create'].endpoint,
		update: operations['cards.update'].endpoint,
		delete: operations['cards.delete'].endpoint,
	},
	dependencies: {
		list: operations['dependencies.list'].endpoint,
		add: operations['dependencies.add'].endpoint,
		replace: operations['dependencies.replace'].endpoint,
		update: operations['dependencies.update'].endpoint,
		remove: operations['dependencies.remove'].endpoint,
		clear: operations['dependencies.clear'].endpoint,
	},
	activities: { list: operations['activities.list'].endpoint },
	tags: {
		list: operations['tags.list'].endpoint,
		get: operations['tags.get'].endpoint,
		create: operations['tags.create'].endpoint,
		update: operations['tags.update'].endpoint,
		delete: operations['tags.delete'].endpoint,
	},
	tasks: {
		list: operations['tasks.list'].endpoint,
		get: operations['tasks.get'].endpoint,
		create: operations['tasks.create'].endpoint,
		update: operations['tasks.update'].endpoint,
		delete: operations['tasks.delete'].endpoint,
	},
	taskLists: {
		list: operations['taskLists.list'].endpoint,
		get: operations['taskLists.get'].endpoint,
		create: operations['taskLists.create'].endpoint,
		update: operations['taskLists.update'].endpoint,
		delete: operations['taskLists.delete'].endpoint,
	},
	comments: {
		list: operations['comments.list'].endpoint,
		get: operations['comments.get'].endpoint,
		create: operations['comments.create'].endpoint,
		update: operations['comments.update'].endpoint,
		delete: operations['comments.delete'].endpoint,
	},
	customFields: {
		list: operations['customFields.list'].endpoint,
		get: operations['customFields.get'].endpoint,
	},
	groups: {
		list: operations['groups.list'].endpoint,
		get: operations['groups.get'].endpoint,
		create: operations['groups.create'].endpoint,
		update: operations['groups.update'].endpoint,
		delete: operations['groups.delete'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		create: operations['webhooks.create'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
type OperationField = keyof Operations[OperationId];

// Object.entries loses the relationship between each operation and its fields.
// Each projection keeps the original operation ID and copies only its own fields.
function projectFields<K extends OperationField>(...fields: K[]) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [
			name,
			Object.fromEntries(fields.map((field) => [field, op[field]])),
		]),
	) as { [Id in OperationId]: Pick<Operations[Id], K> };
}

function projectField<K extends OperationField>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as { [Id in OperationId]: Operations[Id][K] };
}

export const favroEndpointSchemas = projectFields('input', 'output');
export const favroEndpointMeta = projectFields('riskLevel', 'description');
export const favroEndpointInputSchemas = projectField('input');
export const favroEndpointOutputSchemas = projectField('output');
