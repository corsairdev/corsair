import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { GitBookContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		GitBookContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid GitBook input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected GitBook response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const operations = {
	'users.getAuthenticatedUser': operation(
		'Get profile of authenticated user',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				displayName: z.string().nullish(),
				email: z.string().nullish(),
				photoURL: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({ method: 'GET', path: `/v1/user` }),
	),
	'system.getApiInformation': operation(
		'Get API information',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				version: z.string().nullish(),
				build: z.string().nullish(),
			})
			.refine((a) => a['version'] != null),
		(a) => ({ method: 'GET', path: `/v1/` }),
	),
	'users.getUserById': operation(
		'Get a user by its ID',
		'read',
		z.strictObject({
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				displayName: z.string().nullish(),
				email: z.string().nullish(),
				photoURL: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/users/${encodeURIComponent(String(a['userId']))}`,
		}),
	),
	'users.updateUserById': operation(
		'Update a user by its ID',
		'write',
		z.strictObject({
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				displayName: z.string().min(1).optional(),
				photoURL: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				displayName: z.string().nullish(),
				email: z.string().nullish(),
				photoURL: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/users/${encodeURIComponent(String(a['userId']))}`,
			body: a.body,
		}),
	),
	'spaces.getSpaceById': operation(
		'Get full details of a space by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ shareKey: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				emoji: z.string().nullish(),
				visibility: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				deletedAt: z.string().nullish(),
				editMode: z.string().nullish(),
				type: z.string().nullish(),
				mergeRules: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						public: z.string().nullish(),
						icon: z.string().nullish(),
					})
					.nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				language: z.string().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				previousGitSync: z
					.looseObject({
						url: z.string().nullish(),
						projectDirectory: z.string().nullish(),
					})
					.nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				visitorAuth: z.json().nullish(),
				revision: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				comments: z.number().nullish(),
				changeRequests: z.number().nullish(),
				changeRequestsOpen: z.number().nullish(),
				changeRequestsDraft: z.number().nullish(),
				internal_poweredByV2: z.boolean().nullish(),
				internal_singleWebsocket: z.boolean().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						triggerGitSync: z.boolean().nullish(),
						comment: z.boolean().nullish(),
						merge: z.boolean().nullish(),
						review: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaces.updateSpaceById': operation(
		"Update a space's title, icon, or settings",
		'write',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				editMode: z.enum(['live', 'locked']).optional(),
				title: z.string().min(1).optional(),
				defaultLevel: z.json().optional(),
				language: z
					.enum([
						'en',
						'fr',
						'de',
						'es',
						'it',
						'pt',
						'pt-br',
						'ru',
						'ja',
						'zh',
						'zh-tw',
						'yue',
						'ko',
						'ar',
						'hi',
						'nl',
						'pl',
						'tr',
						'sv',
						'no',
						'da',
						'fi',
						'el',
						'cs',
						'hu',
						'ro',
						'th',
						'vi',
						'id',
						'ms',
						'he',
						'uk',
						'sk',
						'bg',
						'hr',
						'lt',
						'lv',
						'et',
						'sl',
						'fr-ca',
						'es-mx',
						'es-419',
						'is',
					])
					.optional(),
				mergeRules: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				emoji: z.string().nullish(),
				visibility: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				deletedAt: z.string().nullish(),
				editMode: z.string().nullish(),
				type: z.string().nullish(),
				mergeRules: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						public: z.string().nullish(),
						icon: z.string().nullish(),
					})
					.nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				language: z.string().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				previousGitSync: z
					.looseObject({
						url: z.string().nullish(),
						projectDirectory: z.string().nullish(),
					})
					.nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				visitorAuth: z.json().nullish(),
				revision: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				comments: z.number().nullish(),
				changeRequests: z.number().nullish(),
				changeRequestsOpen: z.number().nullish(),
				changeRequestsDraft: z.number().nullish(),
				internal_poweredByV2: z.boolean().nullish(),
				internal_singleWebsocket: z.boolean().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						triggerGitSync: z.boolean().nullish(),
						comment: z.boolean().nullish(),
						merge: z.boolean().nullish(),
						review: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}`,
			body: a.body,
		}),
	),
	'spaces.deleteSpaceById': operation(
		'Delete a space',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}`,
			empty: [204, 205],
		}),
	),
	'spaces.duplicateSpace': operation(
		'Create a full copy of a space',
		'write',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				emoji: z.string().nullish(),
				visibility: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				deletedAt: z.string().nullish(),
				editMode: z.string().nullish(),
				type: z.string().nullish(),
				mergeRules: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						public: z.string().nullish(),
						icon: z.string().nullish(),
					})
					.nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				language: z.string().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				previousGitSync: z
					.looseObject({
						url: z.string().nullish(),
						projectDirectory: z.string().nullish(),
					})
					.nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				visitorAuth: z.json().nullish(),
				revision: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				comments: z.number().nullish(),
				changeRequests: z.number().nullish(),
				changeRequestsOpen: z.number().nullish(),
				changeRequestsDraft: z.number().nullish(),
				internal_poweredByV2: z.boolean().nullish(),
				internal_singleWebsocket: z.boolean().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						triggerGitSync: z.boolean().nullish(),
						comment: z.boolean().nullish(),
						merge: z.boolean().nullish(),
						review: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/duplicate`,
		}),
	),
	'spaces.restoreSpace': operation(
		'Restore a recently deleted space from the trash',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				emoji: z.string().nullish(),
				visibility: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				deletedAt: z.string().nullish(),
				editMode: z.string().nullish(),
				type: z.string().nullish(),
				mergeRules: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						public: z.string().nullish(),
						icon: z.string().nullish(),
					})
					.nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				language: z.string().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				previousGitSync: z
					.looseObject({
						url: z.string().nullish(),
						projectDirectory: z.string().nullish(),
					})
					.nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				visitorAuth: z.json().nullish(),
				revision: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				comments: z.number().nullish(),
				changeRequests: z.number().nullish(),
				changeRequestsOpen: z.number().nullish(),
				changeRequestsDraft: z.number().nullish(),
				internal_poweredByV2: z.boolean().nullish(),
				internal_singleWebsocket: z.boolean().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						triggerGitSync: z.boolean().nullish(),
						comment: z.boolean().nullish(),
						merge: z.boolean().nullish(),
						review: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/restore`,
		}),
	),
	'spaces.moveSpace': operation(
		'Move a space to a different collection or position',
		'write',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				parent: z.string().min(1).optional(),
				position: z
					.looseObject({
						before: z.json().optional(),
						after: z.json().optional(),
					})
					.optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				emoji: z.string().nullish(),
				visibility: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				deletedAt: z.string().nullish(),
				editMode: z.string().nullish(),
				type: z.string().nullish(),
				mergeRules: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						public: z.string().nullish(),
						icon: z.string().nullish(),
					})
					.nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				language: z.string().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				previousGitSync: z
					.looseObject({
						url: z.string().nullish(),
						projectDirectory: z.string().nullish(),
					})
					.nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				visitorAuth: z.json().nullish(),
				revision: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				comments: z.number().nullish(),
				changeRequests: z.number().nullish(),
				changeRequestsOpen: z.number().nullish(),
				changeRequestsDraft: z.number().nullish(),
				internal_poweredByV2: z.boolean().nullish(),
				internal_singleWebsocket: z.boolean().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						triggerGitSync: z.boolean().nullish(),
						comment: z.boolean().nullish(),
						merge: z.boolean().nullish(),
						review: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/move`,
			body: a.body,
		}),
	),
	'spaceEmbeds.getEmbedByUrlInSpace': operation(
		'Resolve a URL to an oEmbed object within a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ url: z.string().min(1) }),
		}),
		z
			.looseObject({
				title: z.string().nullish(),
				site: z.string().nullish(),
				icon: z.string().nullish(),
			})
			.refine((a) => a['title'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/embed`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.searchSpaceContent': operation(
		'Full-text search across all pages in a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				query: z.string().min(1),
				page: z.string().min(1).optional(),
				limit: z.number().optional(),
			}),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							path: z.string().nullish(),
							score: z.number().nullish(),
							rank: z.int().nullish(),
							resultType: z.string().nullish(),
							sections: z.array(z.json()).nullish(),
							ancestors: z
								.array(z.looseObject({ title: z.string().nullish() }))
								.nullish(),
							urls: z.looseObject({ app: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/search`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceGit.importGitRepository': operation(
		'Pull content into a space from a connected Git repository',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				url: z.string().min(1),
				ref: z.string().min(1),
				repoCacheID: z.string().min(1).optional(),
				repoTreeURL: z.string().min(1).optional(),
				repoCommitURL: z.string().min(1).optional(),
				repoProjectDirectory: z.string().min(1).optional(),
				timestamp: z.string().min(1).optional(),
				force: z.boolean().optional(),
				standalone: z.boolean().optional(),
				gitInfo: z
					.looseObject({
						provider: z.enum(['github', 'gitlab']).optional(),
						url: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/git/import`,
			body: a.body,
			empty: [204],
		}),
	),
	'spaceGit.exportToGitRepository': operation(
		'Push space content to a connected Git repository',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				url: z.string().min(1),
				ref: z.string().min(1),
				commitMessage: z.string().min(1),
				repoCacheID: z.string().min(1).optional(),
				repoTreeURL: z.string().min(1).optional(),
				repoCommitURL: z.string().min(1).optional(),
				repoProjectDirectory: z.string().min(1).optional(),
				timestamp: z.string().min(1).optional(),
				force: z.boolean().optional(),
				standalone: z.boolean().optional(),
				gitInfo: z
					.looseObject({
						provider: z.enum(['github', 'gitlab']).optional(),
						url: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/git/export`,
			body: a.body,
			empty: [204],
		}),
	),
	'spaceGit.getSpaceGitInfo': operation(
		'Get the Git Sync configuration and status for a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				repoName: z.string().nullish(),
				installationStatus: z.string().nullish(),
				installationProvider: z.string().nullish(),
				integration: z.string().nullish(),
				installationId: z.string().nullish(),
				parentInstallationId: z.string().nullish(),
				url: z.string().nullish(),
				installationProjectDirectory: z.string().nullish(),
				operation: z
					.looseObject({
						state: z.string().nullish(),
						direction: z.string().nullish(),
						startedAt: z.string().nullish(),
						endedAt: z.string().nullish(),
						error: z.string().nullish(),
						errorAction: z
							.looseObject({
								label: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				operationTimeout: z.int().nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['installationId'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/git/info`,
		}),
	),
	'spacePermissions.inviteToSpace': operation(
		'Invite a user or a team to a space',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ role: z.json() }),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/permissions`,
			body: a.body,
			empty: [204],
		}),
	),
	'spacePermissions.updateTeamPermissionInSpace': operation(
		"Update an org team's permission in a space",
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ role: z.json().optional() }),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PATCH',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/permissions/teams/${encodeURIComponent(String(a['teamId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'spacePermissions.removeTeamFromSpace': operation(
		'Remove an org team from a space',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/permissions/teams/${encodeURIComponent(String(a['teamId']))}`,
			empty: [204, 205],
		}),
	),
	'spacePermissions.listUserPermissionsInSpace': operation(
		'List space user permissions',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.string().nullish(),
							origin: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/permissions/users`,
			query: a.query,
			repeat: true,
		}),
	),
	'spacePermissions.updateUserPermissionInSpace': operation(
		'Update space user permissions',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ role: z.json().optional() }),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PATCH',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/permissions/users/${encodeURIComponent(String(a['userId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'spacePermissions.removeUserFromSpace': operation(
		'Remove a space user',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/permissions/users/${encodeURIComponent(String(a['userId']))}`,
			empty: [204, 205],
		}),
	),
	'spacePermissions.listTeamPermissionsInSpace': operation(
		"List an org team's permission in a space",
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.string().nullish(),
							team: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									members: z.int().nullish(),
									spaces: z.number().nullish(),
									createdAt: z.json().nullish(),
									directoryManagedBy: z.string().nullish(),
									permissions: z
										.looseObject({
											admin: z.boolean().nullish(),
											view: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/permissions/teams`,
			query: a.query,
			repeat: true,
		}),
	),
	'storage.createSpaceStorageUpload': operation(
		'Create a signed URL to upload a file to a space',
		'write',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				file: z.looseObject({
					name: z.string(),
					type: z.string(),
					size: z.number(),
				}),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				url: z.string().nullish(),
				key: z.string().nullish(),
				headers: z.json().nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/storage/uploads`,
			body: a.body,
		}),
	),
	'spaceContent.getCurrentRevision': operation(
		'Get the current published content revision of a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					mergedFrom: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					sourceRevision: z.string().nullish(),
					mergedFrom: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.applyTemplateToSpace': operation(
		'Apply a content template to populate a space with initial pages',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				id: z.string().min(1),
				params: z.looseObject({ contentRefs: z.json().optional() }).optional(),
				changeRequestId: z.string().min(1).optional(),
			}),
		}),
		z.object({ status: z.literal([201]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/template`,
			body: a.body,
			empty: [201],
		}),
	),
	'spaceContent.listPages': operation(
		'List all pages in a space with their hierarchy and metadata',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
					tag: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({ pages: z.array(z.json()).nullish() })
			.refine((a) => a['pages'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/pages`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.listTags': operation(
		"List the tags of a space's published content",
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				tags: z
					.array(
						z.looseObject({
							slug: z.string().nullish(),
							label: z.string().nullish(),
							kind: z.string().nullish(),
							parent: z.string().nullish(),
							color: z.string().nullish(),
							emoji: z.string().nullish(),
							icon: z.string().nullish(),
							pageCount: z.int().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['tags'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/tags`,
		}),
	),
	'spaceContent.listFiles': operation(
		'List all uploaded files and assets in a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							contentType: z.string().nullish(),
							downloadURL: z.string().nullish(),
							size: z.number().nullish(),
							dimensions: z
								.looseObject({
									width: z.number().nullish(),
									height: z.number().nullish(),
								})
								.nullish(),
							git: z
								.looseObject({
									oid: z.string().nullish(),
									path: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/files`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getFileById': operation(
		'Get a specific uploaded file from a space by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				contentType: z.string().nullish(),
				downloadURL: z.string().nullish(),
				size: z.number().nullish(),
				dimensions: z
					.looseObject({
						width: z.number().nullish(),
						height: z.number().nullish(),
					})
					.nullish(),
				git: z
					.looseObject({
						oid: z.string().nullish(),
						path: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/files/${encodeURIComponent(String(a['fileId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getPageById': operation(
		'Get a single page from a space by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					'format.markdown.refs': z.enum(['relative', 'stable']).optional(),
					'format.markdown.anchors': z.enum(['custom', 'all']).optional(),
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					urls: z.looseObject({ app: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					description: z.string().nullish(),
					keywords: z.array(z.string()).nullish(),
					tagTitle: z.string().nullish(),
					pages: z.array(z.json()).nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							path: z.string().nullish(),
						})
						.nullish(),
					layout: z
						.looseObject({
							width: z.string().nullish(),
							cover: z.boolean().nullish(),
							coverSize: z.string().nullish(),
							coverMask: z.string().nullish(),
							title: z.boolean().nullish(),
							description: z.boolean().nullish(),
							tableOfContents: z.boolean().nullish(),
							outline: z.boolean().nullish(),
							pagination: z.boolean().nullish(),
							metadata: z.boolean().nullish(),
							tags: z.boolean().nullish(),
							actions: z.boolean().nullish(),
							anchors: z.boolean().nullish(),
						})
						.nullish(),
					cover: z
						.looseObject({
							ref: z.json().nullish(),
							refDark: z.json().nullish(),
							textColor: z.string().nullish(),
							textColorDark: z.string().nullish(),
							yPos: z.number().nullish(),
							height: z.number().nullish(),
						})
						.nullish(),
					variables: z.json().nullish(),
					hidden: z.boolean().nullish(),
					expanded: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					metaLinks: z
						.looseObject({
							canonical: z.json().nullish(),
							alternates: z.array(z.json()).nullish(),
						})
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								tag: z
									.looseObject({
										kind: z.string().nullish(),
										tag: z.string().nullish(),
										space: z.string().nullish(),
									})
									.nullish(),
								primary: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					hidden: z.boolean().nullish(),
					collapsed: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					pages: z.array(z.json()).nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					target: z.json().nullish(),
					href: z.string().nullish(),
					hidden: z.boolean().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					type: z.string().nullish(),
					computed: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/page/${encodeURIComponent(String(a['pageId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.listSpacePageMetaLinks': operation(
		'Get navigation metadata links for a page (previous, next, parent)',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				canonical: z.json().nullish(),
				alternates: z.array(z.json()).nullish(),
			})
			.refine((a) =>
				['canonical', 'alternates'].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/page/${encodeURIComponent(String(a['pageId']))}/meta-links`,
		}),
	),
	'spaceContent.getPageByPath': operation(
		'Get a page from a space by its URL path',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pagePath: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					'format.markdown.refs': z.enum(['relative', 'stable']).optional(),
					'format.markdown.anchors': z.enum(['custom', 'all']).optional(),
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
					metadata: z.boolean().optional(),
					cachedMetadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					urls: z.looseObject({ app: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					description: z.string().nullish(),
					keywords: z.array(z.string()).nullish(),
					tagTitle: z.string().nullish(),
					pages: z.array(z.json()).nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							path: z.string().nullish(),
						})
						.nullish(),
					layout: z
						.looseObject({
							width: z.string().nullish(),
							cover: z.boolean().nullish(),
							coverSize: z.string().nullish(),
							coverMask: z.string().nullish(),
							title: z.boolean().nullish(),
							description: z.boolean().nullish(),
							tableOfContents: z.boolean().nullish(),
							outline: z.boolean().nullish(),
							pagination: z.boolean().nullish(),
							metadata: z.boolean().nullish(),
							tags: z.boolean().nullish(),
							actions: z.boolean().nullish(),
							anchors: z.boolean().nullish(),
						})
						.nullish(),
					cover: z
						.looseObject({
							ref: z.json().nullish(),
							refDark: z.json().nullish(),
							textColor: z.string().nullish(),
							textColorDark: z.string().nullish(),
							yPos: z.number().nullish(),
							height: z.number().nullish(),
						})
						.nullish(),
					variables: z.json().nullish(),
					hidden: z.boolean().nullish(),
					expanded: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					metaLinks: z
						.looseObject({
							canonical: z.json().nullish(),
							alternates: z.array(z.json()).nullish(),
						})
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								tag: z
									.looseObject({
										kind: z.string().nullish(),
										tag: z.string().nullish(),
										space: z.string().nullish(),
									})
									.nullish(),
								primary: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					hidden: z.boolean().nullish(),
					collapsed: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					pages: z.array(z.json()).nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/path/${encodeURIComponent(String(a['pagePath']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getReusableContentById': operation(
		'Get a reusable content block from a space by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			reusableContentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				git: z
					.looseObject({
						oid: z.string().nullish(),
						path: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/reusable-contents/${encodeURIComponent(String(a['reusableContentId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getComputedDocument': operation(
		'Compute and render a document from a structured content source',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ schema: z.enum(['current', 'next']).optional() })
				.optional(),
			body: z.looseObject({ source: z.json(), seed: z.string().min(1) }),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
				nodes: z.array(z.json()).nullish(),
				meta: z.looseObject({ token: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/computed/document`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'spaceContent.getComputedRevision': operation(
		'Compute and render a full revision from a structured content source',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ source: z.json(), seed: z.string().min(1) }),
		}),
		z
			.looseObject({
				pages: z.array(z.json()).nullish(),
				files: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							contentType: z.string().nullish(),
							downloadURL: z.string().nullish(),
							size: z.number().nullish(),
							dimensions: z
								.looseObject({
									width: z.number().nullish(),
									height: z.number().nullish(),
								})
								.nullish(),
							git: z
								.looseObject({
									oid: z.string().nullish(),
									path: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				reusableContents: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							git: z
								.looseObject({
									oid: z.string().nullish(),
									path: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['pages'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/content/computed/revision`,
			body: a.body,
		}),
	),
	'spaceContent.getDocumentById': operation(
		'Get a raw document from a space by its document ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			documentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ schema: z.enum(['current', 'next']).optional() })
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
				nodes: z.array(z.json()).nullish(),
				meta: z.looseObject({ token: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/documents/${encodeURIComponent(String(a['documentId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequests.createChangeRequest': operation(
		'Create a new change request in a space',
		'write',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				subject: z.string().min(1).optional(),
				template: z
					.looseObject({
						id: z.string(),
						params: z
							.looseObject({ contentRefs: z.json().optional() })
							.optional(),
					})
					.optional(),
				description: z
					.looseObject({
						object: z.enum(['document']),
						data: z.looseObject({ schemaVersion: z.int().optional() }),
						nodes: z.array(z.json()).min(1),
						meta: z.looseObject({ token: z.string().optional() }).optional(),
					})
					.optional(),
				siteFindingId: z.string().min(1).optional(),
				siteFindingIds: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				number: z.number().nullish(),
				reverts: z
					.looseObject({
						id: z.string().nullish(),
						number: z.number().nullish(),
					})
					.nullish(),
				revertedBy: z
					.looseObject({
						id: z.string().nullish(),
						number: z.number().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				subject: z.string().nullish(),
				description: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				createdBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				mergedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				mergedAt: z.string().nullish(),
				space: z.string().nullish(),
				revision: z.string().nullish(),
				revisionInitial: z.string().nullish(),
				revisionMergedAncestor: z.string().nullish(),
				revisionMerged: z.string().nullish(),
				comments: z.number().nullish(),
				changeCounts: z
					.looseObject({
						pages: z
							.looseObject({
								added: z.int().nullish(),
								modified: z.int().nullish(),
								deleted: z.int().nullish(),
							})
							.nullish(),
						library: z
							.looseObject({
								added: z.int().nullish(),
								modified: z.int().nullish(),
								deleted: z.int().nullish(),
							})
							.nullish(),
						blocks: z
							.looseObject({
								added: z.int().nullish(),
								modified: z.int().nullish(),
								deleted: z.int().nullish(),
							})
							.nullish(),
						blocksOmittedReason: z.string().nullish(),
					})
					.nullish(),
				siteTopic: z
					.looseObject({
						site: z.string().nullish(),
						topic: z.string().nullish(),
						finding: z.string().nullish(),
					})
					.nullish(),
				siteFinding: z
					.looseObject({
						site: z.string().nullish(),
						finding: z.string().nullish(),
					})
					.nullish(),
				siteFindings: z
					.array(
						z.looseObject({
							site: z.string().nullish(),
							finding: z.string().nullish(),
						}),
					)
					.nullish(),
				styleguide: z
					.looseObject({
						site: z.string().nullish(),
						run: z.string().nullish(),
						changedPages: z.number().nullish(),
						checkedAt: z.string().nullish(),
					})
					.nullish(),
				outdated: z.boolean().nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							ref: z
								.looseObject({
									kind: z.string().nullish(),
									url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
							isSyncing: z.boolean().nullish(),
							expanded: z.json().nullish(),
						}),
					)
					.nullish(),
				urls: z
					.looseObject({
						app: z.string().nullish(),
						location: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests`,
			body: a.body,
		}),
	),
	'changeRequests.listChangeRequestsForSpace': operation(
		'List all change requests for a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					status: z.enum(['draft', 'open', 'archived', 'merged']).optional(),
					creator: z.string().min(1).optional(),
					contributor: z.string().min(1).optional(),
					requestedReviewer: z.string().min(1).optional(),
					topic: z.string().min(1).optional(),
					orderBy: z.enum(['updatedAt', 'createdAt']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							number: z.number().nullish(),
							reverts: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							revertedBy: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							status: z.string().nullish(),
							subject: z.string().nullish(),
							description: z
								.looseObject({
									object: z.string().nullish(),
									data: z
										.looseObject({ schemaVersion: z.int().nullish() })
										.nullish(),
									nodes: z.array(z.json()).nullish(),
									meta: z
										.looseObject({ token: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							mergedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							mergedAt: z.string().nullish(),
							space: z.string().nullish(),
							revision: z.string().nullish(),
							revisionInitial: z.string().nullish(),
							revisionMergedAncestor: z.string().nullish(),
							revisionMerged: z.string().nullish(),
							comments: z.number().nullish(),
							changeCounts: z
								.looseObject({
									pages: z.json().nullish(),
									library: z.json().nullish(),
									blocks: z.json().nullish(),
									blocksOmittedReason: z.string().nullish(),
								})
								.nullish(),
							siteTopic: z
								.looseObject({
									site: z.string().nullish(),
									topic: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFinding: z
								.looseObject({
									site: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFindings: z
								.array(
									z.looseObject({
										site: z.string().nullish(),
										finding: z.string().nullish(),
									}),
								)
								.nullish(),
							styleguide: z
								.looseObject({
									site: z.string().nullish(),
									run: z.string().nullish(),
									changedPages: z.number().nullish(),
									checkedAt: z.json().nullish(),
								})
								.nullish(),
							outdated: z.boolean().nullish(),
							imports: z.array(z.json()).nullish(),
							links: z.array(z.json()).nullish(),
							urls: z
								.looseObject({
									app: z.string().nullish(),
									location: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequests.getChangeRequestById': operation(
		'Get a change request by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				number: z.number().nullish(),
				reverts: z
					.looseObject({
						id: z.string().nullish(),
						number: z.number().nullish(),
					})
					.nullish(),
				revertedBy: z
					.looseObject({
						id: z.string().nullish(),
						number: z.number().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				subject: z.string().nullish(),
				description: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				createdBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				mergedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				mergedAt: z.string().nullish(),
				space: z.string().nullish(),
				revision: z.string().nullish(),
				revisionInitial: z.string().nullish(),
				revisionMergedAncestor: z.string().nullish(),
				revisionMerged: z.string().nullish(),
				comments: z.number().nullish(),
				changeCounts: z
					.looseObject({
						pages: z
							.looseObject({
								added: z.int().nullish(),
								modified: z.int().nullish(),
								deleted: z.int().nullish(),
							})
							.nullish(),
						library: z
							.looseObject({
								added: z.int().nullish(),
								modified: z.int().nullish(),
								deleted: z.int().nullish(),
							})
							.nullish(),
						blocks: z
							.looseObject({
								added: z.int().nullish(),
								modified: z.int().nullish(),
								deleted: z.int().nullish(),
							})
							.nullish(),
						blocksOmittedReason: z.string().nullish(),
					})
					.nullish(),
				siteTopic: z
					.looseObject({
						site: z.string().nullish(),
						topic: z.string().nullish(),
						finding: z.string().nullish(),
					})
					.nullish(),
				siteFinding: z
					.looseObject({
						site: z.string().nullish(),
						finding: z.string().nullish(),
					})
					.nullish(),
				siteFindings: z
					.array(
						z.looseObject({
							site: z.string().nullish(),
							finding: z.string().nullish(),
						}),
					)
					.nullish(),
				styleguide: z
					.looseObject({
						site: z.string().nullish(),
						run: z.string().nullish(),
						changedPages: z.number().nullish(),
						checkedAt: z.string().nullish(),
					})
					.nullish(),
				outdated: z.boolean().nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							ref: z
								.looseObject({
									kind: z.string().nullish(),
									url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
							isSyncing: z.boolean().nullish(),
							expanded: z.json().nullish(),
						}),
					)
					.nullish(),
				urls: z
					.looseObject({
						app: z.string().nullish(),
						location: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}`,
		}),
	),
	'changeRequests.updateChangeRequestById': operation(
		"Update a change request's subject, description, or status",
		'write',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				subject: z.string().min(1).optional(),
				description: z
					.looseObject({
						object: z.enum(['document']),
						data: z.looseObject({ schemaVersion: z.int().optional() }),
						nodes: z.array(z.json()).min(1),
						meta: z.looseObject({ token: z.string().optional() }).optional(),
					})
					.optional(),
				links: z
					.array(
						z.looseObject({
							id: z.string().optional(),
							ref: z.looseObject({ kind: z.enum(['url']), url: z.string() }),
							title: z.string().optional(),
						}),
					)
					.min(1)
					.optional(),
				status: z.enum(['draft', 'open', 'archived']).optional(),
				siteFindingId: z.string().min(1).optional(),
				siteFindingIds: z.array(z.string()).min(1).optional(),
			}),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					number: z.number().nullish(),
					reverts: z
						.looseObject({
							id: z.string().nullish(),
							number: z.number().nullish(),
						})
						.nullish(),
					revertedBy: z
						.looseObject({
							id: z.string().nullish(),
							number: z.number().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					subject: z.string().nullish(),
					description: z
						.looseObject({
							object: z.string().nullish(),
							data: z
								.looseObject({ schemaVersion: z.int().nullish() })
								.nullish(),
							nodes: z.array(z.json()).nullish(),
							meta: z.looseObject({ token: z.string().nullish() }).nullish(),
						})
						.nullish(),
					createdBy: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							displayName: z.string().nullish(),
							email: z.string().nullish(),
							photoURL: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					mergedBy: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							displayName: z.string().nullish(),
							email: z.string().nullish(),
							photoURL: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						})
						.nullish(),
					mergedAt: z.string().nullish(),
					space: z.string().nullish(),
					revision: z.string().nullish(),
					revisionInitial: z.string().nullish(),
					revisionMergedAncestor: z.string().nullish(),
					revisionMerged: z.string().nullish(),
					comments: z.number().nullish(),
					changeCounts: z
						.looseObject({
							pages: z
								.looseObject({
									added: z.int().nullish(),
									modified: z.int().nullish(),
									deleted: z.int().nullish(),
								})
								.nullish(),
							library: z
								.looseObject({
									added: z.int().nullish(),
									modified: z.int().nullish(),
									deleted: z.int().nullish(),
								})
								.nullish(),
							blocks: z
								.looseObject({
									added: z.int().nullish(),
									modified: z.int().nullish(),
									deleted: z.int().nullish(),
								})
								.nullish(),
							blocksOmittedReason: z.string().nullish(),
						})
						.nullish(),
					siteTopic: z
						.looseObject({
							site: z.string().nullish(),
							topic: z.string().nullish(),
							finding: z.string().nullish(),
						})
						.nullish(),
					siteFinding: z
						.looseObject({
							site: z.string().nullish(),
							finding: z.string().nullish(),
						})
						.nullish(),
					siteFindings: z
						.array(
							z.looseObject({
								site: z.string().nullish(),
								finding: z.string().nullish(),
							}),
						)
						.nullish(),
					styleguide: z
						.looseObject({
							site: z.string().nullish(),
							run: z.string().nullish(),
							changedPages: z.number().nullish(),
							checkedAt: z.string().nullish(),
						})
						.nullish(),
					outdated: z.boolean().nullish(),
					imports: z
						.array(
							z.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								startedAt: z.string().nullish(),
								completedAt: z.string().nullish(),
								createdAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
								status: z.string().nullish(),
								reason: z.string().nullish(),
								source: z.json().nullish(),
								target: z
									.looseObject({
										space: z.string().nullish(),
										changeRequest: z.string().nullish(),
										page: z.string().nullish(),
									})
									.nullish(),
								site: z.string().nullish(),
								createdBy: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
								pages: z
									.array(
										z.looseObject({
											id: z.string().nullish(),
											sourceURL: z.string().nullish(),
											type: z.string().nullish(),
											status: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					links: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								ref: z
									.looseObject({
										kind: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
								title: z.string().nullish(),
								isSyncing: z.boolean().nullish(),
								expanded: z.json().nullish(),
							}),
						)
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							location: z.string().nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z.object({ status: z.literal([204]) }),
		]),
		(a) => ({
			method: 'PATCH',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'changeRequests.getChangeRequestAutoMerge': operation(
		"Get a change request's auto-merge status",
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				status: z.string().nullish(),
				armedBy: z.string().nullish(),
				armedByDisplayName: z.string().nullish(),
				reason: z.string().nullish(),
				waitingOn: z.array(z.json()).nullish(),
				armedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/auto-merge`,
		}),
	),
	'changeRequests.enableChangeRequestAutoMerge': operation(
		'Turn on auto-merge for a change request',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				status: z.string().nullish(),
				armedBy: z.string().nullish(),
				armedByDisplayName: z.string().nullish(),
				reason: z.string().nullish(),
				waitingOn: z.array(z.json()).nullish(),
				armedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/auto-merge`,
		}),
	),
	'changeRequests.disableChangeRequestAutoMerge': operation(
		'Turn off auto-merge for a change request',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/auto-merge`,
			empty: [204, 205],
		}),
	),
	'changeRequests.mergeChangeRequest': operation(
		"Merge a change request into the space's live content",
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				revision: z.string().nullish(),
				result: z.string().nullish(),
			})
			.refine((a) => a['revision'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/merge`,
		}),
	),
	'changeRequests.getChangeRequestRevert': operation(
		'Check whether a merged change request can be reverted',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				revertable: z.boolean().nullish(),
				reason: z.string().nullish(),
			})
			.refine((a) => a['revertable'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/revert`,
		}),
	),
	'changeRequests.revertChangeRequest': operation(
		'Create a change request that undoes a merge',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				number: z.number().nullish(),
				reverts: z
					.looseObject({
						id: z.string().nullish(),
						number: z.number().nullish(),
					})
					.nullish(),
				revertedBy: z
					.looseObject({
						id: z.string().nullish(),
						number: z.number().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				subject: z.string().nullish(),
				description: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				createdBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				mergedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				mergedAt: z.string().nullish(),
				space: z.string().nullish(),
				revision: z.string().nullish(),
				revisionInitial: z.string().nullish(),
				revisionMergedAncestor: z.string().nullish(),
				revisionMerged: z.string().nullish(),
				comments: z.number().nullish(),
				changeCounts: z
					.looseObject({
						pages: z
							.looseObject({
								added: z.int().nullish(),
								modified: z.int().nullish(),
								deleted: z.int().nullish(),
							})
							.nullish(),
						library: z
							.looseObject({
								added: z.int().nullish(),
								modified: z.int().nullish(),
								deleted: z.int().nullish(),
							})
							.nullish(),
						blocks: z
							.looseObject({
								added: z.int().nullish(),
								modified: z.int().nullish(),
								deleted: z.int().nullish(),
							})
							.nullish(),
						blocksOmittedReason: z.string().nullish(),
					})
					.nullish(),
				siteTopic: z
					.looseObject({
						site: z.string().nullish(),
						topic: z.string().nullish(),
						finding: z.string().nullish(),
					})
					.nullish(),
				siteFinding: z
					.looseObject({
						site: z.string().nullish(),
						finding: z.string().nullish(),
					})
					.nullish(),
				siteFindings: z
					.array(
						z.looseObject({
							site: z.string().nullish(),
							finding: z.string().nullish(),
						}),
					)
					.nullish(),
				styleguide: z
					.looseObject({
						site: z.string().nullish(),
						run: z.string().nullish(),
						changedPages: z.number().nullish(),
						checkedAt: z.string().nullish(),
					})
					.nullish(),
				outdated: z.boolean().nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							ref: z
								.looseObject({
									kind: z.string().nullish(),
									url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
							isSyncing: z.boolean().nullish(),
							expanded: z.json().nullish(),
						}),
					)
					.nullish(),
				urls: z
					.looseObject({
						app: z.string().nullish(),
						location: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/revert`,
		}),
	),
	'changeRequests.updateChangeRequest': operation(
		'Sync a change request with the latest live space content',
		'write',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				revision: z.string().nullish(),
				result: z.string().nullish(),
			})
			.refine((a) => a['revision'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/update`,
		}),
	),
	'changeRequestsReviews.getReviewsByChangeRequestId': operation(
		'List all formal reviews submitted for a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					outdated: z.boolean().optional(),
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							revision: z.string().nullish(),
							reviewer: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							requestedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							status: z.string().nullish(),
							outdated: z.boolean().nullish(),
							comment: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									postedBy: z.json().nullish(),
									postedAt: z.json().nullish(),
									editedAt: z.json().nullish(),
									reactions: z.json().nullish(),
									replies: z.number().nullish(),
									repliers: z.array(z.json()).nullish(),
									body: z.json().nullish(),
									target: z
										.looseObject({
											node: z
												.looseObject({ id: z.string().nullish() })
												.nullish(),
											tableCell: z.json().nullish(),
											changeRequest: z.string().nullish(),
											review: z.string().nullish(),
											page: z
												.looseObject({ id: z.string().nullish() })
												.nullish(),
											space: z.string().nullish(),
											revision: z.string().nullish(),
										})
										.nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
									permissions: z
										.looseObject({
											view: z.boolean().nullish(),
											edit: z.boolean().nullish(),
											reply: z.boolean().nullish(),
											delete: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/reviews`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestsReviews.submitChangeRequestReview': operation(
		'Submit an approve or request-changes review for a change request',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				status: z.enum(['changes-requested', 'approved']),
				comment: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				revision: z.string().nullish(),
				reviewer: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				requestedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				outdated: z.boolean().nullish(),
				comment: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						postedBy: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								displayName: z.string().nullish(),
								email: z.string().nullish(),
								photoURL: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
							})
							.nullish(),
						postedAt: z.string().nullish(),
						editedAt: z.string().nullish(),
						reactions: z
							.array(
								z.looseObject({
									emoji: z.string().nullish(),
									count: z.number().nullish(),
									users: z
										.array(
											z.looseObject({
												user: z.json().nullish(),
												reactedAt: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						replies: z.number().nullish(),
						repliers: z
							.array(
								z.looseObject({
									updatedAt: z.json().nullish(),
									count: z.int().nullish(),
									user: z.json().nullish(),
								}),
							)
							.nullish(),
						body: z.json().nullish(),
						target: z
							.looseObject({
								node: z.looseObject({ id: z.string().nullish() }).nullish(),
								tableCell: z
									.looseObject({
										record: z.string().nullish(),
										definition: z.string().nullish(),
									})
									.nullish(),
								changeRequest: z.string().nullish(),
								review: z.string().nullish(),
								page: z.looseObject({ id: z.string().nullish() }).nullish(),
								space: z.string().nullish(),
								revision: z.string().nullish(),
							})
							.nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						permissions: z
							.looseObject({
								view: z.boolean().nullish(),
								edit: z.boolean().nullish(),
								reply: z.boolean().nullish(),
								delete: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/reviews`,
			body: a.body,
		}),
	),
	'changeRequestsReviews.getReviewStatsByChangeRequestId': operation(
		'Get review totals for a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ outdated: z.boolean().optional() }).optional(),
		}),
		z
			.looseObject({
				approved: z.number().nullish(),
				'changes-requested': z.number().nullish(),
			})
			.refine((a) => a['approved'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/reviews/stats`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestsReviews.getChangeRequestReviewById': operation(
		'Get a specific review on a change request by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			reviewId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ format: z.enum(['document', 'markdown']).optional() })
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				revision: z.string().nullish(),
				reviewer: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				requestedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				outdated: z.boolean().nullish(),
				comment: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						postedBy: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								displayName: z.string().nullish(),
								email: z.string().nullish(),
								photoURL: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
							})
							.nullish(),
						postedAt: z.string().nullish(),
						editedAt: z.string().nullish(),
						reactions: z
							.array(
								z.looseObject({
									emoji: z.string().nullish(),
									count: z.number().nullish(),
									users: z
										.array(
											z.looseObject({
												user: z.json().nullish(),
												reactedAt: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						replies: z.number().nullish(),
						repliers: z
							.array(
								z.looseObject({
									updatedAt: z.json().nullish(),
									count: z.int().nullish(),
									user: z.json().nullish(),
								}),
							)
							.nullish(),
						body: z.json().nullish(),
						target: z
							.looseObject({
								node: z.looseObject({ id: z.string().nullish() }).nullish(),
								tableCell: z
									.looseObject({
										record: z.string().nullish(),
										definition: z.string().nullish(),
									})
									.nullish(),
								changeRequest: z.string().nullish(),
								review: z.string().nullish(),
								page: z.looseObject({ id: z.string().nullish() }).nullish(),
								space: z.string().nullish(),
								revision: z.string().nullish(),
							})
							.nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						permissions: z
							.looseObject({
								view: z.boolean().nullish(),
								edit: z.boolean().nullish(),
								reply: z.boolean().nullish(),
								delete: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/reviews/${encodeURIComponent(String(a['reviewId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestReviewers.getRequestedReviewersByChangeRequestId': operation(
		'List all users requested to review a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							revision: z.string().nullish(),
							requestedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/requested-reviewers`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestReviewers.requestReviewersForChangeRequest': operation(
		'Send review requests to users for a change request',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				users: z.array(z.string()).min(1),
				subject: z.string().min(1).optional(),
				description: z
					.looseObject({
						object: z.enum(['document']),
						data: z.looseObject({ schemaVersion: z.int().optional() }),
						nodes: z.array(z.json()).min(1),
						meta: z.looseObject({ token: z.string().optional() }).optional(),
					})
					.optional(),
			}),
		}),
		z
			.looseObject({
				users: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							revision: z.string().nullish(),
							requestedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => ['users'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/requested-reviewers`,
			body: a.body,
		}),
	),
	'changeRequestReviewers.removeRequestedReviewerFromChangeRequest': operation(
		'Remove a reviewer from a change request',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/requested-reviewers/${encodeURIComponent(String(a['userId']))}`,
			empty: [204, 205],
		}),
	),
	'changeRequestReviewers.listSuggestedReviewersForChangeRequest': operation(
		'List the users suggested to review a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							displayName: z.string().nullish(),
							email: z.string().nullish(),
							photoURL: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/suggested-reviewers`,
		}),
	),
	'changeRequestConversations.listChangeRequestConversations': operation(
		'List AI agent conversations associated with a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							shared: z.boolean().nullish(),
							changeRequest: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/conversations`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestConversations.updateChangeRequestConversation': operation(
		'Update an AI agent conversation on a change request',
		'write',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			conversationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ title: z.string().min(1) }),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				shared: z.boolean().nullish(),
				changeRequest: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/conversations/${encodeURIComponent(String(a['conversationId']))}`,
			body: a.body,
		}),
	),
	'changeRequestConversations.deleteChangeRequestConversation': operation(
		'Delete an agent conversation',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			conversationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/conversations/${encodeURIComponent(String(a['conversationId']))}`,
			empty: [205],
		}),
	),
	'changeRequestComments.listCommentsInChangeRequest': operation(
		'List all top-level comments in a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					order: z.enum(['asc', 'desc']).optional(),
					format: z.enum(['document', 'markdown']).optional(),
					status: z.enum(['all', 'open', 'resolved']).optional(),
					targetPage: z.string().min(1).optional(),
					authors: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							postedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							postedAt: z.string().nullish(),
							editedAt: z.string().nullish(),
							reactions: z.array(z.json()).nullish(),
							replies: z.number().nullish(),
							repliers: z.array(z.json()).nullish(),
							body: z.json().nullish(),
							target: z
								.looseObject({
									node: z.looseObject({ id: z.string().nullish() }).nullish(),
									tableCell: z.json().nullish(),
									changeRequest: z.string().nullish(),
									review: z.string().nullish(),
									page: z.looseObject({ id: z.string().nullish() }).nullish(),
									space: z.string().nullish(),
									revision: z.string().nullish(),
								})
								.nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									reply: z.boolean().nullish(),
									delete: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestComments.postCommentInChangeRequest': operation(
		'Post a new comment on a change request',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				node: z.string().min(1).optional(),
				page: z.string().min(1).optional(),
				body: z.json(),
				tableCell: z
					.looseObject({ record: z.string(), definition: z.string() })
					.optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				replies: z.number().nullish(),
				repliers: z
					.array(
						z.looseObject({
							updatedAt: z.string().nullish(),
							count: z.int().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				target: z
					.looseObject({
						node: z.looseObject({ id: z.string().nullish() }).nullish(),
						tableCell: z
							.looseObject({
								record: z.string().nullish(),
								definition: z.string().nullish(),
							})
							.nullish(),
						changeRequest: z.string().nullish(),
						review: z.string().nullish(),
						page: z.looseObject({ id: z.string().nullish() }).nullish(),
						space: z.string().nullish(),
						revision: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments`,
			body: a.body,
		}),
	),
	'changeRequestComments.getCommentInChangeRequest': operation(
		'Get a single comment from a change request by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ format: z.enum(['document', 'markdown']).optional() })
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				replies: z.number().nullish(),
				repliers: z
					.array(
						z.looseObject({
							updatedAt: z.string().nullish(),
							count: z.int().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				target: z
					.looseObject({
						node: z.looseObject({ id: z.string().nullish() }).nullish(),
						tableCell: z
							.looseObject({
								record: z.string().nullish(),
								definition: z.string().nullish(),
							})
							.nullish(),
						changeRequest: z.string().nullish(),
						review: z.string().nullish(),
						page: z.looseObject({ id: z.string().nullish() }).nullish(),
						space: z.string().nullish(),
						revision: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments/${encodeURIComponent(String(a['commentId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestComments.deleteCommentInChangeRequest': operation(
		'Delete a change request comment',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments/${encodeURIComponent(String(a['commentId']))}`,
			empty: [204, 205],
		}),
	),
	'changeRequestComments.updateCommentInChangeRequest': operation(
		'Update the content or status of a change request comment',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				resolved: z.boolean().optional(),
				body: z.json().optional(),
				addedReactions: z.array(z.string()).min(1).optional(),
				removedReactions: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				replies: z.number().nullish(),
				repliers: z
					.array(
						z.looseObject({
							updatedAt: z.string().nullish(),
							count: z.int().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				target: z
					.looseObject({
						node: z.looseObject({ id: z.string().nullish() }).nullish(),
						tableCell: z
							.looseObject({
								record: z.string().nullish(),
								definition: z.string().nullish(),
							})
							.nullish(),
						changeRequest: z.string().nullish(),
						review: z.string().nullish(),
						page: z.looseObject({ id: z.string().nullish() }).nullish(),
						space: z.string().nullish(),
						revision: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments/${encodeURIComponent(String(a['commentId']))}`,
			body: a.body,
		}),
	),
	'changeRequestComments.listCommentRepliesInChangeRequest': operation(
		'List all replies to a change request comment',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					format: z.enum(['document', 'markdown']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							postedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							postedAt: z.string().nullish(),
							editedAt: z.string().nullish(),
							reactions: z.array(z.json()).nullish(),
							body: z.json().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									reply: z.boolean().nullish(),
									delete: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestComments.postCommentReplyInChangeRequest': operation(
		'Post a reply to a change request comment',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ format: z.enum(['document', 'markdown']).optional() })
				.optional(),
			body: z.looseObject({ body: z.json() }),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'changeRequestComments.getCommentReplyInChangeRequest': operation(
		'Get a single reply to a change request comment',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentReplyId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ format: z.enum(['document', 'markdown']).optional() })
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies/${encodeURIComponent(String(a['commentReplyId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestComments.updateCommentReplyInChangeRequest': operation(
		'Update the content of a change request comment reply',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentReplyId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				resolved: z.boolean().optional(),
				body: z.json().optional(),
				addedReactions: z.array(z.string()).min(1).optional(),
				removedReactions: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies/${encodeURIComponent(String(a['commentReplyId']))}`,
			body: a.body,
		}),
	),
	'changeRequestComments.deleteCommentReplyInChangeRequest': operation(
		'Delete a change request comment reply',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentReplyId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies/${encodeURIComponent(String(a['commentReplyId']))}`,
			empty: [204, 205],
		}),
	),
	'changeRequestContributors.getContributorsByChangeRequestId': operation(
		'List all users who have made edits to a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							updatedAt: z.string().nullish(),
							count: z.int().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							actionType: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/contributors`,
		}),
	),
	'changeRequestContent.getRevisionOfChangeRequestById': operation(
		'Get the latest content revision of a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					mergedFrom: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					sourceRevision: z.string().nullish(),
					mergedFrom: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/content`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestContent.updateChangeRequestContent': operation(
		'Apply a batch of content changes to a change request',
		'write',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ compat: z.boolean().optional() }).optional(),
			body: z.looseObject({
				expectedRevision: z.string().min(1).optional(),
				changes: z.array(z.json()).min(1),
			}),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					number: z.number().nullish(),
					reverts: z
						.looseObject({
							id: z.string().nullish(),
							number: z.number().nullish(),
						})
						.nullish(),
					revertedBy: z
						.looseObject({
							id: z.string().nullish(),
							number: z.number().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					subject: z.string().nullish(),
					description: z
						.looseObject({
							object: z.string().nullish(),
							data: z
								.looseObject({ schemaVersion: z.int().nullish() })
								.nullish(),
							nodes: z.array(z.json()).nullish(),
							meta: z.looseObject({ token: z.string().nullish() }).nullish(),
						})
						.nullish(),
					createdBy: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							displayName: z.string().nullish(),
							email: z.string().nullish(),
							photoURL: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					mergedBy: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							displayName: z.string().nullish(),
							email: z.string().nullish(),
							photoURL: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						})
						.nullish(),
					mergedAt: z.string().nullish(),
					space: z.string().nullish(),
					revision: z.string().nullish(),
					revisionInitial: z.string().nullish(),
					revisionMergedAncestor: z.string().nullish(),
					revisionMerged: z.string().nullish(),
					comments: z.number().nullish(),
					changeCounts: z
						.looseObject({
							pages: z
								.looseObject({
									added: z.int().nullish(),
									modified: z.int().nullish(),
									deleted: z.int().nullish(),
								})
								.nullish(),
							library: z
								.looseObject({
									added: z.int().nullish(),
									modified: z.int().nullish(),
									deleted: z.int().nullish(),
								})
								.nullish(),
							blocks: z
								.looseObject({
									added: z.int().nullish(),
									modified: z.int().nullish(),
									deleted: z.int().nullish(),
								})
								.nullish(),
							blocksOmittedReason: z.string().nullish(),
						})
						.nullish(),
					siteTopic: z
						.looseObject({
							site: z.string().nullish(),
							topic: z.string().nullish(),
							finding: z.string().nullish(),
						})
						.nullish(),
					siteFinding: z
						.looseObject({
							site: z.string().nullish(),
							finding: z.string().nullish(),
						})
						.nullish(),
					siteFindings: z
						.array(
							z.looseObject({
								site: z.string().nullish(),
								finding: z.string().nullish(),
							}),
						)
						.nullish(),
					styleguide: z
						.looseObject({
							site: z.string().nullish(),
							run: z.string().nullish(),
							changedPages: z.number().nullish(),
							checkedAt: z.string().nullish(),
						})
						.nullish(),
					outdated: z.boolean().nullish(),
					imports: z
						.array(
							z.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								startedAt: z.string().nullish(),
								completedAt: z.string().nullish(),
								createdAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
								status: z.string().nullish(),
								reason: z.string().nullish(),
								source: z.json().nullish(),
								target: z
									.looseObject({
										space: z.string().nullish(),
										changeRequest: z.string().nullish(),
										page: z.string().nullish(),
									})
									.nullish(),
								site: z.string().nullish(),
								createdBy: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
								pages: z
									.array(
										z.looseObject({
											id: z.string().nullish(),
											sourceURL: z.string().nullish(),
											type: z.string().nullish(),
											status: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					links: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								ref: z
									.looseObject({
										kind: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
								title: z.string().nullish(),
								isSyncing: z.boolean().nullish(),
								expanded: z.json().nullish(),
							}),
						)
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							location: z.string().nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					changeRequest: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							number: z.number().nullish(),
							reverts: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							revertedBy: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							status: z.string().nullish(),
							subject: z.string().nullish(),
							description: z
								.looseObject({
									object: z.string().nullish(),
									data: z
										.looseObject({ schemaVersion: z.int().nullish() })
										.nullish(),
									nodes: z.array(z.json()).nullish(),
									meta: z
										.looseObject({ token: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							mergedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							mergedAt: z.string().nullish(),
							space: z.string().nullish(),
							revision: z.string().nullish(),
							revisionInitial: z.string().nullish(),
							revisionMergedAncestor: z.string().nullish(),
							revisionMerged: z.string().nullish(),
							comments: z.number().nullish(),
							changeCounts: z
								.looseObject({
									pages: z
										.looseObject({
											added: z.int().nullish(),
											modified: z.int().nullish(),
											deleted: z.int().nullish(),
										})
										.nullish(),
									library: z
										.looseObject({
											added: z.int().nullish(),
											modified: z.int().nullish(),
											deleted: z.int().nullish(),
										})
										.nullish(),
									blocks: z
										.looseObject({
											added: z.int().nullish(),
											modified: z.int().nullish(),
											deleted: z.int().nullish(),
										})
										.nullish(),
									blocksOmittedReason: z.string().nullish(),
								})
								.nullish(),
							siteTopic: z
								.looseObject({
									site: z.string().nullish(),
									topic: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFinding: z
								.looseObject({
									site: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFindings: z
								.array(
									z.looseObject({
										site: z.string().nullish(),
										finding: z.string().nullish(),
									}),
								)
								.nullish(),
							styleguide: z
								.looseObject({
									site: z.string().nullish(),
									run: z.string().nullish(),
									changedPages: z.number().nullish(),
									checkedAt: z.string().nullish(),
								})
								.nullish(),
							outdated: z.boolean().nullish(),
							imports: z
								.array(
									z.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										startedAt: z.json().nullish(),
										completedAt: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										status: z.string().nullish(),
										reason: z.string().nullish(),
										source: z.json().nullish(),
										target: z.json().nullish(),
										site: z.string().nullish(),
										createdBy: z.string().nullish(),
										urls: z
											.looseObject({ location: z.string().nullish() })
											.nullish(),
										pages: z
											.array(
												z.looseObject({
													id: z.string().nullish(),
													sourceURL: z.string().nullish(),
													type: z.string().nullish(),
													status: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
							links: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										ref: z.json().nullish(),
										title: z.json().nullish(),
										isSyncing: z.boolean().nullish(),
										expanded: z.json().nullish(),
									}),
								)
								.nullish(),
							urls: z
								.looseObject({
									app: z.string().nullish(),
									location: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					changes: z.array(z.json()).nullish(),
					insertedFiles: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					insertedReusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['changeRequest'] != null),
		]),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/content`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'changeRequestContent.listPagesInChangeRequest': operation(
		'List pages in a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
					tag: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({ pages: z.array(z.json()).nullish() })
			.refine((a) => a['pages'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/content/pages`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestContent.listFilesInChangeRequestById': operation(
		'List all files (images/attachments) in a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							contentType: z.string().nullish(),
							downloadURL: z.string().nullish(),
							size: z.number().nullish(),
							dimensions: z
								.looseObject({
									width: z.number().nullish(),
									height: z.number().nullish(),
								})
								.nullish(),
							git: z
								.looseObject({
									oid: z.string().nullish(),
									path: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/content/files`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestContent.getFileInChangeRequestById': operation(
		'Get a specific file in a change request by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				contentType: z.string().nullish(),
				downloadURL: z.string().nullish(),
				size: z.number().nullish(),
				dimensions: z
					.looseObject({
						width: z.number().nullish(),
						height: z.number().nullish(),
					})
					.nullish(),
				git: z
					.looseObject({
						oid: z.string().nullish(),
						path: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/content/files/${encodeURIComponent(String(a['fileId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestContent.getPageInChangeRequestById': operation(
		'Get a page in a change request by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					'format.markdown.refs': z.enum(['relative', 'stable']).optional(),
					'format.markdown.anchors': z.enum(['custom', 'all']).optional(),
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					urls: z.looseObject({ app: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					description: z.string().nullish(),
					keywords: z.array(z.string()).nullish(),
					tagTitle: z.string().nullish(),
					pages: z.array(z.json()).nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							path: z.string().nullish(),
						})
						.nullish(),
					layout: z
						.looseObject({
							width: z.string().nullish(),
							cover: z.boolean().nullish(),
							coverSize: z.string().nullish(),
							coverMask: z.string().nullish(),
							title: z.boolean().nullish(),
							description: z.boolean().nullish(),
							tableOfContents: z.boolean().nullish(),
							outline: z.boolean().nullish(),
							pagination: z.boolean().nullish(),
							metadata: z.boolean().nullish(),
							tags: z.boolean().nullish(),
							actions: z.boolean().nullish(),
							anchors: z.boolean().nullish(),
						})
						.nullish(),
					cover: z
						.looseObject({
							ref: z.json().nullish(),
							refDark: z.json().nullish(),
							textColor: z.string().nullish(),
							textColorDark: z.string().nullish(),
							yPos: z.number().nullish(),
							height: z.number().nullish(),
						})
						.nullish(),
					variables: z.json().nullish(),
					hidden: z.boolean().nullish(),
					expanded: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					metaLinks: z
						.looseObject({
							canonical: z.json().nullish(),
							alternates: z.array(z.json()).nullish(),
						})
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								tag: z
									.looseObject({
										kind: z.string().nullish(),
										tag: z.string().nullish(),
										space: z.string().nullish(),
									})
									.nullish(),
								primary: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					hidden: z.boolean().nullish(),
					collapsed: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					pages: z.array(z.json()).nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					target: z.json().nullish(),
					href: z.string().nullish(),
					hidden: z.boolean().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					type: z.string().nullish(),
					computed: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/content/page/${encodeURIComponent(String(a['pageId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestContent.listChangeRequestPageMetaLinks': operation(
		'Get navigation meta-links (prev/next/parent) for a change request page',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				canonical: z.json().nullish(),
				alternates: z.array(z.json()).nullish(),
			})
			.refine((a) =>
				['canonical', 'alternates'].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/content/page/${encodeURIComponent(String(a['pageId']))}/meta-links`,
		}),
	),
	'changeRequestContent.getReusableContentInChangeRequestById': operation(
		'Get a reusable content block in a change request by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			reusableContentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				git: z
					.looseObject({
						oid: z.string().nullish(),
						path: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/content/reusable-contents/${encodeURIComponent(String(a['reusableContentId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestContent.getChangeRequestChanges': operation(
		'List semantic content changes in a change request vs its base',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ limit: z.number().optional() }).optional(),
		}),
		z
			.looseObject({
				mergedFrom: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						number: z.number().nullish(),
						reverts: z
							.looseObject({
								id: z.string().nullish(),
								number: z.number().nullish(),
							})
							.nullish(),
						revertedBy: z
							.looseObject({
								id: z.string().nullish(),
								number: z.number().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						subject: z.string().nullish(),
						description: z
							.looseObject({
								object: z.string().nullish(),
								data: z
									.looseObject({ schemaVersion: z.int().nullish() })
									.nullish(),
								nodes: z.array(z.json()).nullish(),
								meta: z.looseObject({ token: z.string().nullish() }).nullish(),
							})
							.nullish(),
						createdBy: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								displayName: z.string().nullish(),
								email: z.string().nullish(),
								photoURL: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						mergedBy: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								displayName: z.string().nullish(),
								email: z.string().nullish(),
								photoURL: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
							})
							.nullish(),
						mergedAt: z.string().nullish(),
						space: z.string().nullish(),
						revision: z.string().nullish(),
						revisionInitial: z.string().nullish(),
						revisionMergedAncestor: z.string().nullish(),
						revisionMerged: z.string().nullish(),
						comments: z.number().nullish(),
						changeCounts: z
							.looseObject({
								pages: z
									.looseObject({
										added: z.int().nullish(),
										modified: z.int().nullish(),
										deleted: z.int().nullish(),
									})
									.nullish(),
								library: z
									.looseObject({
										added: z.int().nullish(),
										modified: z.int().nullish(),
										deleted: z.int().nullish(),
									})
									.nullish(),
								blocks: z
									.looseObject({
										added: z.int().nullish(),
										modified: z.int().nullish(),
										deleted: z.int().nullish(),
									})
									.nullish(),
								blocksOmittedReason: z.string().nullish(),
							})
							.nullish(),
						siteTopic: z
							.looseObject({
								site: z.string().nullish(),
								topic: z.string().nullish(),
								finding: z.string().nullish(),
							})
							.nullish(),
						siteFinding: z
							.looseObject({
								site: z.string().nullish(),
								finding: z.string().nullish(),
							})
							.nullish(),
						siteFindings: z
							.array(
								z.looseObject({
									site: z.string().nullish(),
									finding: z.string().nullish(),
								}),
							)
							.nullish(),
						styleguide: z
							.looseObject({
								site: z.string().nullish(),
								run: z.string().nullish(),
								changedPages: z.number().nullish(),
								checkedAt: z.string().nullish(),
							})
							.nullish(),
						outdated: z.boolean().nullish(),
						imports: z
							.array(
								z.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									startedAt: z.json().nullish(),
									completedAt: z.json().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
									status: z.string().nullish(),
									reason: z.string().nullish(),
									source: z.json().nullish(),
									target: z.json().nullish(),
									site: z.string().nullish(),
									createdBy: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
									pages: z
										.array(
											z.looseObject({
												id: z.string().nullish(),
												sourceURL: z.string().nullish(),
												type: z.string().nullish(),
												status: z.string().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						links: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									ref: z.json().nullish(),
									title: z.json().nullish(),
									isSyncing: z.boolean().nullish(),
									expanded: z.json().nullish(),
								}),
							)
							.nullish(),
						urls: z
							.looseObject({
								app: z.string().nullish(),
								location: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				changes: z.array(z.json()).nullish(),
				more: z.number().nullish(),
			})
			.refine((a) => a['changes'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/changes`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequests.getChangeRequestPDF': operation(
		"Get a temporary URL to download a change request's content as PDF",
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					only: z.boolean().optional(),
					page: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({ url: z.string().nullish() })
			.refine((a) => a['url'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/pdf`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getRevisionById': operation(
		'Get a specific historical revision of a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					mergedFrom: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					sourceRevision: z.string().nullish(),
					mergedFrom: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getRevisionSemanticChanges': operation(
		'Get semantic content changes introduced by a revision',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				mergedFrom: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						number: z.number().nullish(),
						reverts: z
							.looseObject({
								id: z.string().nullish(),
								number: z.number().nullish(),
							})
							.nullish(),
						revertedBy: z
							.looseObject({
								id: z.string().nullish(),
								number: z.number().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						subject: z.string().nullish(),
						description: z
							.looseObject({
								object: z.string().nullish(),
								data: z
									.looseObject({ schemaVersion: z.int().nullish() })
									.nullish(),
								nodes: z.array(z.json()).nullish(),
								meta: z.looseObject({ token: z.string().nullish() }).nullish(),
							})
							.nullish(),
						createdBy: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								displayName: z.string().nullish(),
								email: z.string().nullish(),
								photoURL: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						mergedBy: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								displayName: z.string().nullish(),
								email: z.string().nullish(),
								photoURL: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
							})
							.nullish(),
						mergedAt: z.string().nullish(),
						space: z.string().nullish(),
						revision: z.string().nullish(),
						revisionInitial: z.string().nullish(),
						revisionMergedAncestor: z.string().nullish(),
						revisionMerged: z.string().nullish(),
						comments: z.number().nullish(),
						changeCounts: z
							.looseObject({
								pages: z
									.looseObject({
										added: z.int().nullish(),
										modified: z.int().nullish(),
										deleted: z.int().nullish(),
									})
									.nullish(),
								library: z
									.looseObject({
										added: z.int().nullish(),
										modified: z.int().nullish(),
										deleted: z.int().nullish(),
									})
									.nullish(),
								blocks: z
									.looseObject({
										added: z.int().nullish(),
										modified: z.int().nullish(),
										deleted: z.int().nullish(),
									})
									.nullish(),
								blocksOmittedReason: z.string().nullish(),
							})
							.nullish(),
						siteTopic: z
							.looseObject({
								site: z.string().nullish(),
								topic: z.string().nullish(),
								finding: z.string().nullish(),
							})
							.nullish(),
						siteFinding: z
							.looseObject({
								site: z.string().nullish(),
								finding: z.string().nullish(),
							})
							.nullish(),
						siteFindings: z
							.array(
								z.looseObject({
									site: z.string().nullish(),
									finding: z.string().nullish(),
								}),
							)
							.nullish(),
						styleguide: z
							.looseObject({
								site: z.string().nullish(),
								run: z.string().nullish(),
								changedPages: z.number().nullish(),
								checkedAt: z.string().nullish(),
							})
							.nullish(),
						outdated: z.boolean().nullish(),
						imports: z
							.array(
								z.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									startedAt: z.json().nullish(),
									completedAt: z.json().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
									status: z.string().nullish(),
									reason: z.string().nullish(),
									source: z.json().nullish(),
									target: z.json().nullish(),
									site: z.string().nullish(),
									createdBy: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
									pages: z
										.array(
											z.looseObject({
												id: z.string().nullish(),
												sourceURL: z.string().nullish(),
												type: z.string().nullish(),
												status: z.string().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						links: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									ref: z.json().nullish(),
									title: z.json().nullish(),
									isSyncing: z.boolean().nullish(),
									expanded: z.json().nullish(),
								}),
							)
							.nullish(),
						urls: z
							.looseObject({
								app: z.string().nullish(),
								location: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				changes: z.array(z.json()).nullish(),
				more: z.number().nullish(),
			})
			.refine((a) => a['changes'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/changes`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.listPagesInRevisionById': operation(
		'List all pages in a specific historical revision of a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
					tag: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({ pages: z.array(z.json()).nullish() })
			.refine((a) => a['pages'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/pages`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.listFilesInRevisionById': operation(
		'List all files (images, assets) in a specific space revision',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							contentType: z.string().nullish(),
							downloadURL: z.string().nullish(),
							size: z.number().nullish(),
							dimensions: z
								.looseObject({
									width: z.number().nullish(),
									height: z.number().nullish(),
								})
								.nullish(),
							git: z
								.looseObject({
									oid: z.string().nullish(),
									path: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/files`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getFileInRevisionById': operation(
		'Get a specific file from a space revision by its file ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				contentType: z.string().nullish(),
				downloadURL: z.string().nullish(),
				size: z.number().nullish(),
				dimensions: z
					.looseObject({
						width: z.number().nullish(),
						height: z.number().nullish(),
					})
					.nullish(),
				git: z
					.looseObject({
						oid: z.string().nullish(),
						path: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/files/${encodeURIComponent(String(a['fileId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getPageInRevisionById': operation(
		'Get a page from a specific historical revision by its page ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					'format.markdown.refs': z.enum(['relative', 'stable']).optional(),
					'format.markdown.anchors': z.enum(['custom', 'all']).optional(),
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					urls: z.looseObject({ app: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					description: z.string().nullish(),
					keywords: z.array(z.string()).nullish(),
					tagTitle: z.string().nullish(),
					pages: z.array(z.json()).nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							path: z.string().nullish(),
						})
						.nullish(),
					layout: z
						.looseObject({
							width: z.string().nullish(),
							cover: z.boolean().nullish(),
							coverSize: z.string().nullish(),
							coverMask: z.string().nullish(),
							title: z.boolean().nullish(),
							description: z.boolean().nullish(),
							tableOfContents: z.boolean().nullish(),
							outline: z.boolean().nullish(),
							pagination: z.boolean().nullish(),
							metadata: z.boolean().nullish(),
							tags: z.boolean().nullish(),
							actions: z.boolean().nullish(),
							anchors: z.boolean().nullish(),
						})
						.nullish(),
					cover: z
						.looseObject({
							ref: z.json().nullish(),
							refDark: z.json().nullish(),
							textColor: z.string().nullish(),
							textColorDark: z.string().nullish(),
							yPos: z.number().nullish(),
							height: z.number().nullish(),
						})
						.nullish(),
					variables: z.json().nullish(),
					hidden: z.boolean().nullish(),
					expanded: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					metaLinks: z
						.looseObject({
							canonical: z.json().nullish(),
							alternates: z.array(z.json()).nullish(),
						})
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								tag: z
									.looseObject({
										kind: z.string().nullish(),
										tag: z.string().nullish(),
										space: z.string().nullish(),
									})
									.nullish(),
								primary: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					hidden: z.boolean().nullish(),
					collapsed: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					pages: z.array(z.json()).nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					target: z.json().nullish(),
					href: z.string().nullish(),
					hidden: z.boolean().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					type: z.string().nullish(),
					computed: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/page/${encodeURIComponent(String(a['pageId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getPageDocumentInRevisionById': operation(
		'Get the raw document body of a page in a historical revision',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
				nodes: z.array(z.json()).nullish(),
				meta: z.looseObject({ token: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/page/${encodeURIComponent(String(a['pageId']))}/document`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getPageInRevisionByPath': operation(
		'Get a page from a specific historical revision by its URL path',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pagePath: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					'format.markdown.refs': z.enum(['relative', 'stable']).optional(),
					'format.markdown.anchors': z.enum(['custom', 'all']).optional(),
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
					metadata: z.boolean().optional(),
					cachedMetadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					urls: z.looseObject({ app: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					description: z.string().nullish(),
					keywords: z.array(z.string()).nullish(),
					tagTitle: z.string().nullish(),
					pages: z.array(z.json()).nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							path: z.string().nullish(),
						})
						.nullish(),
					layout: z
						.looseObject({
							width: z.string().nullish(),
							cover: z.boolean().nullish(),
							coverSize: z.string().nullish(),
							coverMask: z.string().nullish(),
							title: z.boolean().nullish(),
							description: z.boolean().nullish(),
							tableOfContents: z.boolean().nullish(),
							outline: z.boolean().nullish(),
							pagination: z.boolean().nullish(),
							metadata: z.boolean().nullish(),
							tags: z.boolean().nullish(),
							actions: z.boolean().nullish(),
							anchors: z.boolean().nullish(),
						})
						.nullish(),
					cover: z
						.looseObject({
							ref: z.json().nullish(),
							refDark: z.json().nullish(),
							textColor: z.string().nullish(),
							textColorDark: z.string().nullish(),
							yPos: z.number().nullish(),
							height: z.number().nullish(),
						})
						.nullish(),
					variables: z.json().nullish(),
					hidden: z.boolean().nullish(),
					expanded: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					metaLinks: z
						.looseObject({
							canonical: z.json().nullish(),
							alternates: z.array(z.json()).nullish(),
						})
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								tag: z
									.looseObject({
										kind: z.string().nullish(),
										tag: z.string().nullish(),
										space: z.string().nullish(),
									})
									.nullish(),
								primary: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					hidden: z.boolean().nullish(),
					collapsed: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					pages: z.array(z.json()).nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/path/${encodeURIComponent(String(a['pagePath']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.listRevisionPageMetaLinks': operation(
		'List all meta links (prev/next navigation) for a page in a revision',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				canonical: z.json().nullish(),
				alternates: z.array(z.json()).nullish(),
			})
			.refine((a) =>
				['canonical', 'alternates'].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/page/${encodeURIComponent(String(a['pageId']))}/meta-links`,
		}),
	),
	'changeRequestContent.getPageInChangeRequestByPath': operation(
		'Get a page in a change request by its URL path',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pagePath: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					'format.markdown.refs': z.enum(['relative', 'stable']).optional(),
					'format.markdown.anchors': z.enum(['custom', 'all']).optional(),
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
					metadata: z.boolean().optional(),
					cachedMetadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					urls: z.looseObject({ app: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					description: z.string().nullish(),
					keywords: z.array(z.string()).nullish(),
					tagTitle: z.string().nullish(),
					pages: z.array(z.json()).nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							path: z.string().nullish(),
						})
						.nullish(),
					layout: z
						.looseObject({
							width: z.string().nullish(),
							cover: z.boolean().nullish(),
							coverSize: z.string().nullish(),
							coverMask: z.string().nullish(),
							title: z.boolean().nullish(),
							description: z.boolean().nullish(),
							tableOfContents: z.boolean().nullish(),
							outline: z.boolean().nullish(),
							pagination: z.boolean().nullish(),
							metadata: z.boolean().nullish(),
							tags: z.boolean().nullish(),
							actions: z.boolean().nullish(),
							anchors: z.boolean().nullish(),
						})
						.nullish(),
					cover: z
						.looseObject({
							ref: z.json().nullish(),
							refDark: z.json().nullish(),
							textColor: z.string().nullish(),
							textColorDark: z.string().nullish(),
							yPos: z.number().nullish(),
							height: z.number().nullish(),
						})
						.nullish(),
					variables: z.json().nullish(),
					hidden: z.boolean().nullish(),
					expanded: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					metaLinks: z
						.looseObject({
							canonical: z.json().nullish(),
							alternates: z.array(z.json()).nullish(),
						})
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								tag: z
									.looseObject({
										kind: z.string().nullish(),
										tag: z.string().nullish(),
										space: z.string().nullish(),
									})
									.nullish(),
								primary: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					hidden: z.boolean().nullish(),
					collapsed: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					pages: z.array(z.json()).nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/content/path/${encodeURIComponent(String(a['pagePath']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getReusableContentInRevisionById': operation(
		'Get a reusable content block from a historical revision by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			reusableContentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				git: z
					.looseObject({
						oid: z.string().nullish(),
						path: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/reusable-contents/${encodeURIComponent(String(a['reusableContentId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceContent.getReusableContentDocumentInRevisionById': operation(
		'Get the document body of a reusable content block in a historical revision',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			reusableContentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
				nodes: z.array(z.json()).nullish(),
				meta: z.looseObject({ token: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/reusable-contents/${encodeURIComponent(String(a['reusableContentId']))}/document`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceComments.listCommentsInSpace': operation(
		'List all top-level comments posted on a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					order: z.enum(['asc', 'desc']).optional(),
					status: z.enum(['all', 'open', 'resolved']).optional(),
					format: z.enum(['document', 'markdown']).optional(),
					targetPage: z.string().min(1).optional(),
					authors: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							postedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							postedAt: z.string().nullish(),
							editedAt: z.string().nullish(),
							reactions: z.array(z.json()).nullish(),
							replies: z.number().nullish(),
							repliers: z.array(z.json()).nullish(),
							body: z.json().nullish(),
							target: z
								.looseObject({
									node: z.looseObject({ id: z.string().nullish() }).nullish(),
									tableCell: z.json().nullish(),
									changeRequest: z.string().nullish(),
									review: z.string().nullish(),
									page: z.looseObject({ id: z.string().nullish() }).nullish(),
									space: z.string().nullish(),
									revision: z.string().nullish(),
								})
								.nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									reply: z.boolean().nullish(),
									delete: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceComments.postCommentInSpace': operation(
		'Post a new comment on a space or a specific page',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				node: z.string().min(1).optional(),
				page: z.string().min(1).optional(),
				body: z.json(),
				tableCell: z
					.looseObject({ record: z.string(), definition: z.string() })
					.optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				replies: z.number().nullish(),
				repliers: z
					.array(
						z.looseObject({
							updatedAt: z.string().nullish(),
							count: z.int().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				target: z
					.looseObject({
						node: z.looseObject({ id: z.string().nullish() }).nullish(),
						tableCell: z
							.looseObject({
								record: z.string().nullish(),
								definition: z.string().nullish(),
							})
							.nullish(),
						changeRequest: z.string().nullish(),
						review: z.string().nullish(),
						page: z.looseObject({ id: z.string().nullish() }).nullish(),
						space: z.string().nullish(),
						revision: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments`,
			body: a.body,
		}),
	),
	'spaceComments.getCommentInSpace': operation(
		'Get a single comment from a space by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ format: z.enum(['document', 'markdown']).optional() })
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				replies: z.number().nullish(),
				repliers: z
					.array(
						z.looseObject({
							updatedAt: z.string().nullish(),
							count: z.int().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				target: z
					.looseObject({
						node: z.looseObject({ id: z.string().nullish() }).nullish(),
						tableCell: z
							.looseObject({
								record: z.string().nullish(),
								definition: z.string().nullish(),
							})
							.nullish(),
						changeRequest: z.string().nullish(),
						review: z.string().nullish(),
						page: z.looseObject({ id: z.string().nullish() }).nullish(),
						space: z.string().nullish(),
						revision: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments/${encodeURIComponent(String(a['commentId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceComments.deleteCommentInSpace': operation(
		'Delete a space comment',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments/${encodeURIComponent(String(a['commentId']))}`,
			empty: [204, 205],
		}),
	),
	'spaceComments.updateCommentInSpace': operation(
		'Update the body or status of a space comment',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				resolved: z.boolean().optional(),
				body: z.json().optional(),
				addedReactions: z.array(z.string()).min(1).optional(),
				removedReactions: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				replies: z.number().nullish(),
				repliers: z
					.array(
						z.looseObject({
							updatedAt: z.string().nullish(),
							count: z.int().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				target: z
					.looseObject({
						node: z.looseObject({ id: z.string().nullish() }).nullish(),
						tableCell: z
							.looseObject({
								record: z.string().nullish(),
								definition: z.string().nullish(),
							})
							.nullish(),
						changeRequest: z.string().nullish(),
						review: z.string().nullish(),
						page: z.looseObject({ id: z.string().nullish() }).nullish(),
						space: z.string().nullish(),
						revision: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments/${encodeURIComponent(String(a['commentId']))}`,
			body: a.body,
		}),
	),
	'spaceComment.listCommentRepliesInSpace': operation(
		'List all replies to a comment in a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					format: z.enum(['document', 'markdown']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							postedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							postedAt: z.string().nullish(),
							editedAt: z.string().nullish(),
							reactions: z.array(z.json()).nullish(),
							body: z.json().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									reply: z.boolean().nullish(),
									delete: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceComments.postCommentReplyInSpace': operation(
		'Post a reply to an existing space comment',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ body: z.json() }),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies`,
			body: a.body,
		}),
	),
	'spaceComments.getCommentReplyInSpace': operation(
		'Get a single reply to a space comment by its ID',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentReplyId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ format: z.enum(['document', 'markdown']).optional() })
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies/${encodeURIComponent(String(a['commentReplyId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceComments.updateCommentReplyInSpace': operation(
		'Update the body of a reply to a space comment',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentReplyId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				body: z.json().optional(),
				addedReactions: z.array(z.string()).min(1).optional(),
				removedReactions: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				postedBy: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				postedAt: z.string().nullish(),
				editedAt: z.string().nullish(),
				reactions: z
					.array(
						z.looseObject({
							emoji: z.string().nullish(),
							count: z.number().nullish(),
							users: z
								.array(
									z.looseObject({
										user: z.json().nullish(),
										reactedAt: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				body: z.json().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						reply: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies/${encodeURIComponent(String(a['commentReplyId']))}`,
			body: a.body,
		}),
	),
	'spaceComments.deleteCommentReplyInSpace': operation(
		'Delete a space comment reply',
		'destructive',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			commentReplyId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/comments/${encodeURIComponent(String(a['commentId']))}/replies/${encodeURIComponent(String(a['commentReplyId']))}`,
			empty: [204, 205],
		}),
	),
	'spaceComments.listCommentersInSpace': operation(
		'List all users who have posted comments in a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							role: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							disabled: z.json().nullish(),
							personalAPITokens: z.string().nullish(),
							directoryManagedBy: z.string().nullish(),
							directoryDisplayName: z.string().nullish(),
							joinedAt: z.string().nullish(),
							lastSeenAt: z.string().nullish(),
							sso: z.boolean().nullish(),
							serviceAccount: z.boolean().nullish(),
							spaces: z.number().nullish(),
							teams: z.number().nullish(),
							sites: z.number().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/commenters`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequestComments.listCommentersInChangeRequest': operation(
		'List all users who have commented in a change request',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							role: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							disabled: z.json().nullish(),
							personalAPITokens: z.string().nullish(),
							directoryManagedBy: z.string().nullish(),
							directoryDisplayName: z.string().nullish(),
							joinedAt: z.string().nullish(),
							lastSeenAt: z.string().nullish(),
							sso: z.boolean().nullish(),
							serviceAccount: z.boolean().nullish(),
							spaces: z.number().nullish(),
							teams: z.number().nullish(),
							sites: z.number().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/commenters`,
			query: a.query,
			repeat: true,
		}),
	),
	'spacePermissions.listMembersInSpace': operation(
		'List the organization members who can access a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					search: z.string().min(1).optional(),
					capability: z.enum(['review']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							role: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							disabled: z.json().nullish(),
							personalAPITokens: z.string().nullish(),
							directoryManagedBy: z.string().nullish(),
							directoryDisplayName: z.string().nullish(),
							joinedAt: z.string().nullish(),
							lastSeenAt: z.string().nullish(),
							sso: z.boolean().nullish(),
							serviceAccount: z.boolean().nullish(),
							spaces: z.number().nullish(),
							teams: z.number().nullish(),
							sites: z.number().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/members`,
			query: a.query,
			repeat: true,
		}),
	),
	'spacePermissions.listPermissionsAggregateInSpace': operation(
		'List all space users permissions',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					includeOrigin: z.boolean().optional(),
					role: z
						.enum(['admin', 'create', 'edit', 'review', 'comment', 'read'])
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.string().nullish(),
							origin: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/permissions/aggregate`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceIntegrations.listSpaceIntegrations': operation(
		'List all third-party integrations enabled on a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ search: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							name: z.string().nullish(),
							version: z.number().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							summary: z.string().nullish(),
							previewImages: z.array(z.string()).nullish(),
							target: z.string().nullish(),
							verified: z.boolean().nullish(),
							visibility: z.string().nullish(),
							scopes: z.array(z.json()).nullish(),
							categories: z.array(z.json()).nullish(),
							blocks: z.array(z.json()).nullish(),
							contentSources: z.array(z.json()).nullish(),
							configurations: z
								.looseObject({
									account: z.json().nullish(),
									space: z.json().nullish(),
									site: z.json().nullish(),
								})
								.nullish(),
							externalLinks: z
								.array(
									z.looseObject({
										url: z.json().nullish(),
										label: z.string().nullish(),
									}),
								)
								.nullish(),
							owner: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									createdAt: z.json().nullish(),
									emailDomains: z.json().nullish(),
									hostname: z.json().nullish(),
									type: z.json().nullish(),
									useCase: z.json().nullish(),
									communityType: z.json().nullish(),
									defaultRole: z.json().nullish(),
									defaultContent: z.json().nullish(),
									sso: z.boolean().nullish(),
									ssoPreference: z.boolean().nullish(),
									ssoRequired: z.boolean().nullish(),
									mfa: z.boolean().nullish(),
									allowPersonalAPITokens: z.boolean().nullish(),
									mfaRequired: z.boolean().nullish(),
									ai: z.boolean().nullish(),
									aiPreference: z.boolean().nullish(),
									aiSettings: z.json().nullish(),
									aiPaused: z.boolean().nullish(),
									inviteLinks: z.boolean().nullish(),
									organizationInviteLinks: z.boolean().nullish(),
									auditLogs: z.boolean().nullish(),
									plan: z.json().nullish(),
									billing: z.json().nullish(),
									mergeRules: z.json().nullish(),
									supportCost: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											app: z.string().nullish(),
											logo: z.json().nullish(),
										})
										.nullish(),
									trial: z
										.looseObject({
											status: z.json().nullish(),
											count: z.int().nullish(),
											endDate: z.json().nullish(),
											decision: z.string().nullish(),
										})
										.nullish(),
									customHostname: z.string().nullish(),
									blocked: z
										.looseObject({
											source: z.json().nullish(),
											reason: z.json().nullish(),
										})
										.nullish(),
									permissions: z
										.looseObject({
											view: z.boolean().nullish(),
											access: z.boolean().nullish(),
											admin: z.boolean().nullish(),
											ownTeam: z.boolean().nullish(),
											createContent: z.boolean().nullish(),
											createOpenAPISpec: z.boolean().nullish(),
											viewBilling: z.boolean().nullish(),
											listMembers: z.boolean().nullish(),
											listTeams: z.boolean().nullish(),
											listIntegrations: z.boolean().nullish(),
											listInstallations: z.boolean().nullish(),
											installIntegration: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									icon: z.string().nullish(),
									app: z.string().nullish(),
									assets: z.string().nullish(),
									publicEndpoint: z.string().nullish(),
									publicContentEndpoint: z.string().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({ admin: z.boolean().nullish() })
								.nullish(),
							contentSecurityPolicy: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/integrations`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaceIntegrations.listSpaceIntegrationsBlocks': operation(
		'List all custom content blocks provided by integrations in a space',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.array(
			z.looseObject({
				name: z.string().nullish(),
				blocks: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							icon: z.string().nullish(),
							urlUnfurl: z.array(z.string()).nullish(),
							markdown: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/integration-blocks`,
		}),
	),
	'spaceContent.getSpacePDF': operation(
		'Get a temporary URL to download a space or page as PDF',
		'read',
		z.strictObject({
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					only: z.boolean().optional(),
					page: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({ url: z.string().nullish() })
			.refine((a) => a['url'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spaces/${encodeURIComponent(String(a['spaceId']))}/pdf`,
			query: a.query,
			repeat: true,
		}),
	),
	'collections.getCollectionById': operation(
		'Get a collection by its ID',
		'read',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						create: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}`,
		}),
	),
	'collections.updateCollectionById': operation(
		'Update a collection',
		'write',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				defaultLevel: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						create: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}`,
			body: a.body,
		}),
	),
	'collections.deleteCollectionById': operation(
		'Delete a collection',
		'destructive',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}`,
			empty: [204, 205],
		}),
	),
	'collections.listSpacesInCollectionById': operation(
		'List all collection spaces',
		'read',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							emoji: z.string().nullish(),
							visibility: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							deletedAt: z.string().nullish(),
							editMode: z.string().nullish(),
							type: z.string().nullish(),
							mergeRules: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									published: z.string().nullish(),
									public: z.string().nullish(),
									icon: z.json().nullish(),
								})
								.nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							language: z.string().nullish(),
							gitSync: z
								.looseObject({
									repoName: z.string().nullish(),
									installationStatus: z.json().nullish(),
									installationProvider: z.json().nullish(),
									integration: z.string().nullish(),
									installationId: z.string().nullish(),
									parentInstallationId: z.string().nullish(),
									url: z.string().nullish(),
									installationProjectDirectory: z.string().nullish(),
									operation: z
										.looseObject({
											state: z.json().nullish(),
											direction: z.json().nullish(),
											startedAt: z.json().nullish(),
											endedAt: z.json().nullish(),
											error: z.string().nullish(),
											errorAction: z.json().nullish(),
										})
										.nullish(),
									operationTimeout: z.int().nullish(),
									updatedAt: z.json().nullish(),
								})
								.nullish(),
							previousGitSync: z
								.looseObject({
									url: z.string().nullish(),
									projectDirectory: z.string().nullish(),
								})
								.nullish(),
							imports: z.array(z.json()).nullish(),
							visitorAuth: z.json().nullish(),
							revision: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							comments: z.number().nullish(),
							changeRequests: z.number().nullish(),
							changeRequestsOpen: z.number().nullish(),
							changeRequestsDraft: z.number().nullish(),
							internal_poweredByV2: z.boolean().nullish(),
							internal_singleWebsocket: z.boolean().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									triggerGitSync: z.boolean().nullish(),
									comment: z.boolean().nullish(),
									merge: z.boolean().nullish(),
									review: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/spaces`,
			query: a.query,
			repeat: true,
		}),
	),
	'collections.moveCollection': operation(
		'Move a collection to a new position.',
		'write',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				parent: z.string().min(1).optional(),
				position: z
					.looseObject({
						before: z.json().optional(),
						after: z.json().optional(),
					})
					.optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						create: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/move`,
			body: a.body,
		}),
	),
	'collections.transferCollection': operation(
		'Transfer a collection',
		'destructive',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ organization: z.string().min(1) }),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						create: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/transfer`,
			body: a.body,
		}),
	),
	'collectionPermissions.inviteToCollection': operation(
		'Invite to a collection',
		'destructive',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ role: z.json() }),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/permissions`,
			body: a.body,
			empty: [204],
		}),
	),
	'collectionPermissions.listTeamPermissionsInCollection': operation(
		"List an org team's permission in collection",
		'read',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.string().nullish(),
							team: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									members: z.int().nullish(),
									spaces: z.number().nullish(),
									createdAt: z.json().nullish(),
									directoryManagedBy: z.string().nullish(),
									permissions: z
										.looseObject({
											admin: z.boolean().nullish(),
											view: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/permissions/teams`,
			query: a.query,
			repeat: true,
		}),
	),
	'collectionPermissions.updateTeamPermissionInCollection': operation(
		"Update an org team's permission in a collection",
		'destructive',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ role: z.json().optional() }),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PATCH',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/permissions/teams/${encodeURIComponent(String(a['teamId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'collectionPermissions.removeTeamFromCollection': operation(
		'Remove an org team from a collection',
		'destructive',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/permissions/teams/${encodeURIComponent(String(a['teamId']))}`,
			empty: [204, 205],
		}),
	),
	'collectionPermissions.listUserPermissionsInCollection': operation(
		'List collection user permissions',
		'read',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.string().nullish(),
							origin: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/permissions/users`,
			query: a.query,
			repeat: true,
		}),
	),
	'collectionPermissions.updateUserPermissionInCollection': operation(
		'Update a collection user permission',
		'destructive',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ role: z.json().optional() }),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PATCH',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/permissions/users/${encodeURIComponent(String(a['userId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'collectionPermissions.removeUserFromCollection': operation(
		'Remove a user from a collection',
		'destructive',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/permissions/users/${encodeURIComponent(String(a['userId']))}`,
			empty: [204, 205],
		}),
	),
	'spacePermissions.listPermissionsAggregateInCollection': operation(
		'List all collections users permissions',
		'read',
		z.strictObject({
			collectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					includeOrigin: z.boolean().optional(),
					role: z
						.enum(['admin', 'create', 'edit', 'review', 'comment', 'read'])
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.string().nullish(),
							origin: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/collections/${encodeURIComponent(String(a['collectionId']))}/permissions/aggregate`,
			query: a.query,
			repeat: true,
		}),
	),
	'integrations.listIntegrations': operation(
		'List all public integrations',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					search: z.string().min(1).optional(),
					category: z
						.enum([
							'analytics',
							'collaboration',
							'content',
							'marketing',
							'visitor-auth',
							'other',
						])
						.optional(),
					blockDomain: z.string().min(1).optional(),
					blocks: z.boolean().optional(),
					contentSources: z.boolean().optional(),
					owner: z.string().min(1).optional(),
					scope: z
						.enum([
							'space:content:read',
							'space:content:write',
							'space:metadata:read',
							'space:metadata:write',
							'space:git:sync',
							'page:feedback:read',
							'site:metadata:read',
							'site:views:read',
							'site:script:inject',
							'site:script:cookies',
							'site:visitor:auth',
							'site:visitor:claims',
							'site:url:query',
							'site:adaptive:read',
							'site:adaptive:write',
							'conversations:ingest',
							'openapi:read',
							'openapi:write',
						])
						.optional(),
					target: z.enum(['all', 'site', 'space', 'organization']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							name: z.string().nullish(),
							version: z.number().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							summary: z.string().nullish(),
							previewImages: z.array(z.string()).nullish(),
							target: z.string().nullish(),
							verified: z.boolean().nullish(),
							visibility: z.string().nullish(),
							scopes: z.array(z.json()).nullish(),
							categories: z.array(z.json()).nullish(),
							blocks: z.array(z.json()).nullish(),
							contentSources: z.array(z.json()).nullish(),
							configurations: z
								.looseObject({
									account: z.json().nullish(),
									space: z.json().nullish(),
									site: z.json().nullish(),
								})
								.nullish(),
							externalLinks: z
								.array(
									z.looseObject({
										url: z.json().nullish(),
										label: z.string().nullish(),
									}),
								)
								.nullish(),
							owner: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									createdAt: z.json().nullish(),
									emailDomains: z.json().nullish(),
									hostname: z.json().nullish(),
									type: z.json().nullish(),
									useCase: z.json().nullish(),
									communityType: z.json().nullish(),
									defaultRole: z.json().nullish(),
									defaultContent: z.json().nullish(),
									sso: z.boolean().nullish(),
									ssoPreference: z.boolean().nullish(),
									ssoRequired: z.boolean().nullish(),
									mfa: z.boolean().nullish(),
									allowPersonalAPITokens: z.boolean().nullish(),
									mfaRequired: z.boolean().nullish(),
									ai: z.boolean().nullish(),
									aiPreference: z.boolean().nullish(),
									aiSettings: z.json().nullish(),
									aiPaused: z.boolean().nullish(),
									inviteLinks: z.boolean().nullish(),
									organizationInviteLinks: z.boolean().nullish(),
									auditLogs: z.boolean().nullish(),
									plan: z.json().nullish(),
									billing: z.json().nullish(),
									mergeRules: z.json().nullish(),
									supportCost: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											app: z.string().nullish(),
											logo: z.json().nullish(),
										})
										.nullish(),
									trial: z
										.looseObject({
											status: z.json().nullish(),
											count: z.int().nullish(),
											endDate: z.json().nullish(),
											decision: z.string().nullish(),
										})
										.nullish(),
									customHostname: z.string().nullish(),
									blocked: z
										.looseObject({
											source: z.json().nullish(),
											reason: z.json().nullish(),
										})
										.nullish(),
									permissions: z
										.looseObject({
											view: z.boolean().nullish(),
											access: z.boolean().nullish(),
											admin: z.boolean().nullish(),
											ownTeam: z.boolean().nullish(),
											createContent: z.boolean().nullish(),
											createOpenAPISpec: z.boolean().nullish(),
											viewBilling: z.boolean().nullish(),
											listMembers: z.boolean().nullish(),
											listTeams: z.boolean().nullish(),
											listIntegrations: z.boolean().nullish(),
											listInstallations: z.boolean().nullish(),
											installIntegration: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									icon: z.string().nullish(),
									app: z.string().nullish(),
									assets: z.string().nullish(),
									publicEndpoint: z.string().nullish(),
									publicContentEndpoint: z.string().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({ admin: z.boolean().nullish() })
								.nullish(),
							contentSecurityPolicy: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations`,
			query: a.query,
			repeat: true,
		}),
	),
	'integrations.getIntegrationByName': operation(
		'Get an integration by its name',
		'read',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				name: z.string().nullish(),
				version: z.number().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				summary: z.string().nullish(),
				previewImages: z.array(z.string()).nullish(),
				target: z.string().nullish(),
				verified: z.boolean().nullish(),
				visibility: z.string().nullish(),
				scopes: z.array(z.string()).nullish(),
				categories: z.array(z.string()).nullish(),
				blocks: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							icon: z.string().nullish(),
							urlUnfurl: z.array(z.string()).nullish(),
							markdown: z.json().nullish(),
						}),
					)
					.nullish(),
				contentSources: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							icon: z.string().nullish(),
							configuration: z
								.looseObject({ componentId: z.string().nullish() })
								.nullish(),
						}),
					)
					.nullish(),
				configurations: z
					.looseObject({
						account: z.json().nullish(),
						space: z.json().nullish(),
						site: z.json().nullish(),
					})
					.nullish(),
				externalLinks: z
					.array(
						z.looseObject({
							url: z.string().nullish(),
							label: z.string().nullish(),
						}),
					)
					.nullish(),
				owner: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						title: z.string().nullish(),
						createdAt: z.string().nullish(),
						emailDomains: z.array(z.string()).nullish(),
						hostname: z.string().nullish(),
						type: z.string().nullish(),
						useCase: z.string().nullish(),
						communityType: z.string().nullish(),
						defaultRole: z.json().nullish(),
						defaultContent: z.json().nullish(),
						sso: z.boolean().nullish(),
						ssoPreference: z.boolean().nullish(),
						ssoRequired: z.boolean().nullish(),
						mfa: z.boolean().nullish(),
						allowPersonalAPITokens: z.boolean().nullish(),
						mfaRequired: z.boolean().nullish(),
						ai: z.boolean().nullish(),
						aiPreference: z.boolean().nullish(),
						aiSettings: z
							.looseObject({
								'ai-agent': z.boolean().nullish(),
								'ai-assistant': z.boolean().nullish(),
								'ai-broken-links': z.boolean().nullish(),
								'ai-content-gap': z.boolean().nullish(),
								'ai-insight': z.boolean().nullish(),
								'ai-import': z.boolean().nullish(),
								'ai-platform': z.boolean().nullish(),
								'ai-style-guide': z.boolean().nullish(),
								'ai-translation': z.boolean().nullish(),
								aiCreditAlertThreshold: z.json().nullish(),
								aiCreditPauseEnabled: z.boolean().nullish(),
								aiAlertNotificationAlertId: z.string().nullish(),
								aiPauseNotificationAlertId: z.string().nullish(),
							})
							.nullish(),
						aiPaused: z.boolean().nullish(),
						inviteLinks: z.boolean().nullish(),
						organizationInviteLinks: z.boolean().nullish(),
						auditLogs: z.boolean().nullish(),
						plan: z.string().nullish(),
						billing: z
							.looseObject({
								interval: z.string().nullish(),
								endDate: z.json().nullish(),
								hasPaymentFailed: z.boolean().nullish(),
								canCheckout: z.boolean().nullish(),
								isScheduledToCancel: z.boolean().nullish(),
								pricing: z
									.looseObject({
										members: z
											.looseObject({
												plus_2024: z.json().nullish(),
												pro_2024: z.json().nullish(),
											})
											.nullish(),
										sites: z
											.looseObject({
												premium: z.json().nullish(),
												ultimate: z.json().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								usageAddons: z.json().nullish(),
								minUsers: z.number().nullish(),
								maxUsers: z.number().nullish(),
								minPremiumSites: z.number().nullish(),
								maxPremiumSites: z.number().nullish(),
								minUltimateSites: z.number().nullish(),
								maxUltimateSites: z.number().nullish(),
								paidMembers: z.number().nullish(),
								paidPremiumSites: z.number().nullish(),
								paidUltimateSites: z.number().nullish(),
								canChangeInterval: z.boolean().nullish(),
								canUseSAML: z.boolean().nullish(),
								canUseAI: z.boolean().nullish(),
								creditsBundle: z.json().nullish(),
								aiCreditAllowance: z.json().nullish(),
								aiCreditRollover: z.int().nullish(),
							})
							.nullish(),
						mergeRules: z.json().nullish(),
						supportCost: z.json().nullish(),
						urls: z
							.looseObject({
								location: z.string().nullish(),
								app: z.string().nullish(),
								logo: z.string().nullish(),
							})
							.nullish(),
						trial: z
							.looseObject({
								status: z.string().nullish(),
								count: z.int().nullish(),
								endDate: z.string().nullish(),
								decision: z.string().nullish(),
							})
							.nullish(),
						customHostname: z.string().nullish(),
						blocked: z
							.looseObject({
								source: z.string().nullish(),
								reason: z.string().nullish(),
							})
							.nullish(),
						permissions: z
							.looseObject({
								view: z.boolean().nullish(),
								access: z.boolean().nullish(),
								admin: z.boolean().nullish(),
								ownTeam: z.boolean().nullish(),
								createContent: z.boolean().nullish(),
								createOpenAPISpec: z.boolean().nullish(),
								viewBilling: z.boolean().nullish(),
								listMembers: z.boolean().nullish(),
								listTeams: z.boolean().nullish(),
								listIntegrations: z.boolean().nullish(),
								listInstallations: z.boolean().nullish(),
								installIntegration: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						icon: z.string().nullish(),
						app: z.string().nullish(),
						assets: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				permissions: z.looseObject({ admin: z.boolean().nullish() }).nullish(),
				contentSecurityPolicy: z.json().nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}`,
		}),
	),
	'integrations.publishIntegration': operation(
		'Publish an integration',
		'destructive',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				runtime: z.enum(['v1', 'v2']).optional(),
				icon: z.string().min(1).optional(),
				title: z.string().min(1),
				description: z.string().min(1),
				summary: z.string().min(1).optional(),
				previewImages: z.array(z.string()).min(1).optional(),
				visibility: z.enum(['public', 'private', 'unlisted']).optional(),
				target: z.enum(['all', 'site', 'space', 'organization']).optional(),
				scopes: z
					.array(
						z.enum([
							'space:content:read',
							'space:content:write',
							'space:metadata:read',
							'space:metadata:write',
							'space:git:sync',
							'page:feedback:read',
							'site:metadata:read',
							'site:views:read',
							'site:script:inject',
							'site:script:cookies',
							'site:visitor:auth',
							'site:visitor:claims',
							'site:url:query',
							'site:adaptive:read',
							'site:adaptive:write',
							'conversations:ingest',
							'openapi:read',
							'openapi:write',
						]),
					)
					.min(1),
				categories: z
					.array(
						z.enum([
							'analytics',
							'collaboration',
							'content',
							'marketing',
							'visitor-auth',
							'other',
						]),
					)
					.min(1)
					.optional(),
				blocks: z
					.array(
						z.looseObject({
							id: z.string(),
							title: z.string(),
							description: z.string().optional(),
							icon: z.string().optional(),
							urlUnfurl: z.array(z.string()).min(1).optional(),
							markdown: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
				contentSources: z
					.array(
						z.looseObject({
							id: z.string(),
							title: z.string(),
							description: z.string().optional(),
							icon: z.string().optional(),
							configuration: z.looseObject({ componentId: z.string() }),
						}),
					)
					.min(1)
					.optional(),
				externalLinks: z
					.array(z.looseObject({ url: z.string(), label: z.string() }))
					.min(1)
					.optional(),
				configurations: z
					.looseObject({
						account: z.json().optional(),
						space: z.json().optional(),
						site: z.json().optional(),
					})
					.optional(),
				script: z.string().min(1),
				organization: z.string().min(1),
				secrets: z.json().optional(),
				contentSecurityPolicy: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				name: z.string().nullish(),
				version: z.number().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				summary: z.string().nullish(),
				previewImages: z.array(z.string()).nullish(),
				target: z.string().nullish(),
				verified: z.boolean().nullish(),
				visibility: z.string().nullish(),
				scopes: z.array(z.string()).nullish(),
				categories: z.array(z.string()).nullish(),
				blocks: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							icon: z.string().nullish(),
							urlUnfurl: z.array(z.string()).nullish(),
							markdown: z.json().nullish(),
						}),
					)
					.nullish(),
				contentSources: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							icon: z.string().nullish(),
							configuration: z
								.looseObject({ componentId: z.string().nullish() })
								.nullish(),
						}),
					)
					.nullish(),
				configurations: z
					.looseObject({
						account: z.json().nullish(),
						space: z.json().nullish(),
						site: z.json().nullish(),
					})
					.nullish(),
				externalLinks: z
					.array(
						z.looseObject({
							url: z.string().nullish(),
							label: z.string().nullish(),
						}),
					)
					.nullish(),
				owner: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						title: z.string().nullish(),
						createdAt: z.string().nullish(),
						emailDomains: z.array(z.string()).nullish(),
						hostname: z.string().nullish(),
						type: z.string().nullish(),
						useCase: z.string().nullish(),
						communityType: z.string().nullish(),
						defaultRole: z.json().nullish(),
						defaultContent: z.json().nullish(),
						sso: z.boolean().nullish(),
						ssoPreference: z.boolean().nullish(),
						ssoRequired: z.boolean().nullish(),
						mfa: z.boolean().nullish(),
						allowPersonalAPITokens: z.boolean().nullish(),
						mfaRequired: z.boolean().nullish(),
						ai: z.boolean().nullish(),
						aiPreference: z.boolean().nullish(),
						aiSettings: z
							.looseObject({
								'ai-agent': z.boolean().nullish(),
								'ai-assistant': z.boolean().nullish(),
								'ai-broken-links': z.boolean().nullish(),
								'ai-content-gap': z.boolean().nullish(),
								'ai-insight': z.boolean().nullish(),
								'ai-import': z.boolean().nullish(),
								'ai-platform': z.boolean().nullish(),
								'ai-style-guide': z.boolean().nullish(),
								'ai-translation': z.boolean().nullish(),
								aiCreditAlertThreshold: z.json().nullish(),
								aiCreditPauseEnabled: z.boolean().nullish(),
								aiAlertNotificationAlertId: z.string().nullish(),
								aiPauseNotificationAlertId: z.string().nullish(),
							})
							.nullish(),
						aiPaused: z.boolean().nullish(),
						inviteLinks: z.boolean().nullish(),
						organizationInviteLinks: z.boolean().nullish(),
						auditLogs: z.boolean().nullish(),
						plan: z.string().nullish(),
						billing: z
							.looseObject({
								interval: z.string().nullish(),
								endDate: z.json().nullish(),
								hasPaymentFailed: z.boolean().nullish(),
								canCheckout: z.boolean().nullish(),
								isScheduledToCancel: z.boolean().nullish(),
								pricing: z
									.looseObject({
										members: z
											.looseObject({
												plus_2024: z.json().nullish(),
												pro_2024: z.json().nullish(),
											})
											.nullish(),
										sites: z
											.looseObject({
												premium: z.json().nullish(),
												ultimate: z.json().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								usageAddons: z.json().nullish(),
								minUsers: z.number().nullish(),
								maxUsers: z.number().nullish(),
								minPremiumSites: z.number().nullish(),
								maxPremiumSites: z.number().nullish(),
								minUltimateSites: z.number().nullish(),
								maxUltimateSites: z.number().nullish(),
								paidMembers: z.number().nullish(),
								paidPremiumSites: z.number().nullish(),
								paidUltimateSites: z.number().nullish(),
								canChangeInterval: z.boolean().nullish(),
								canUseSAML: z.boolean().nullish(),
								canUseAI: z.boolean().nullish(),
								creditsBundle: z.json().nullish(),
								aiCreditAllowance: z.json().nullish(),
								aiCreditRollover: z.int().nullish(),
							})
							.nullish(),
						mergeRules: z.json().nullish(),
						supportCost: z.json().nullish(),
						urls: z
							.looseObject({
								location: z.string().nullish(),
								app: z.string().nullish(),
								logo: z.string().nullish(),
							})
							.nullish(),
						trial: z
							.looseObject({
								status: z.string().nullish(),
								count: z.int().nullish(),
								endDate: z.string().nullish(),
								decision: z.string().nullish(),
							})
							.nullish(),
						customHostname: z.string().nullish(),
						blocked: z
							.looseObject({
								source: z.string().nullish(),
								reason: z.string().nullish(),
							})
							.nullish(),
						permissions: z
							.looseObject({
								view: z.boolean().nullish(),
								access: z.boolean().nullish(),
								admin: z.boolean().nullish(),
								ownTeam: z.boolean().nullish(),
								createContent: z.boolean().nullish(),
								createOpenAPISpec: z.boolean().nullish(),
								viewBilling: z.boolean().nullish(),
								listMembers: z.boolean().nullish(),
								listTeams: z.boolean().nullish(),
								listIntegrations: z.boolean().nullish(),
								listInstallations: z.boolean().nullish(),
								installIntegration: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						icon: z.string().nullish(),
						app: z.string().nullish(),
						assets: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				permissions: z.looseObject({ admin: z.boolean().nullish() }).nullish(),
				contentSecurityPolicy: z.json().nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}`,
			body: a.body,
		}),
	),
	'integrations.unpublishIntegration': operation(
		'Unpublish an integration',
		'destructive',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}`,
			empty: [204, 205],
		}),
	),
	'integrations.installIntegration': operation(
		'Install an integration',
		'write',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ organization: z.string().min(1) }),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				space_selection: z.string().nullish(),
				site_selection: z.string().nullish(),
				spaces: z.number().nullish(),
				configuration: z.json().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				externalIds: z.array(z.string()).nullish(),
				target: z.json().nullish(),
				network: z.looseObject({ proxy: z.boolean().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations`,
			body: a.body,
		}),
	),
	'integrations.listIntegrationEvents': operation(
		'List all integration events',
		'read',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							integrationId: z.string().nullish(),
							installationId: z.string().nullish(),
							createdAt: z.string().nullish(),
							payload: z
								.looseObject({
									type: z.string().nullish(),
									eventId: z.string().nullish(),
									installationId: z.string().nullish(),
									siteId: z.string().nullish(),
									spaceId: z.string().nullish(),
									pageId: z.string().nullish(),
									revisionId: z.string().nullish(),
								})
								.nullish(),
							rayId: z.string().nullish(),
							statusCode: z.int().nullish(),
							errorCategory: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/events`,
			query: a.query,
			repeat: true,
		}),
	),
	'integrations.getIntegrationEvent': operation(
		'Get an integration event by its ID',
		'read',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			eventId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				event: z
					.looseObject({
						id: z.string().nullish(),
						integrationId: z.string().nullish(),
						installationId: z.string().nullish(),
						createdAt: z.string().nullish(),
						payload: z
							.looseObject({
								type: z.string().nullish(),
								eventId: z.string().nullish(),
								installationId: z.string().nullish(),
								siteId: z.string().nullish(),
								spaceId: z.string().nullish(),
								pageId: z.string().nullish(),
								revisionId: z.string().nullish(),
							})
							.nullish(),
						rayId: z.string().nullish(),
						statusCode: z.int().nullish(),
						errorCategory: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				trace: z
					.looseObject({
						logs: z
							.array(
								z.looseObject({
									message: z.string().nullish(),
									timestamp: z.json().nullish(),
									level: z.string().nullish(),
								}),
							)
							.nullish(),
						rayId: z.string().nullish(),
						createdAt: z.string().nullish(),
						outcome: z.string().nullish(),
						statusCode: z.int().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['event'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/events/${encodeURIComponent(String(a['eventId']))}`,
		}),
	),
	'integrations.setIntegrationDevelopmentMode': operation(
		'Enable integration dev mode',
		'write',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				tunnelUrl: z.string().min(1),
				all: z.boolean().optional(),
			}),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PUT',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/dev`,
			body: a.body,
			empty: [204],
		}),
	),
	'integrations.disableIntegrationDevelopmentMode': operation(
		'Disable integration dev mode',
		'destructive',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/dev`,
			empty: [205],
		}),
	),
	'integrations.renderIntegrationUIWithGet': operation(
		'Render an integration UI with GET method',
		'read',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ request: z.string().min(1) }),
		}),
		z.union([
			z
				.looseObject({
					type: z.string().nullish(),
					element: z.json().nullish(),
					state: z.json().nullish(),
					props: z.json().nullish(),
					canAccessVisitorClaims: z.boolean().nullish(),
					canAccessUrlQuery: z.boolean().nullish(),
				})
				.refine((a) =>
					[
						'type',
						'element',
						'state',
						'props',
						'canAccessVisitorClaims',
						'canAccessUrlQuery',
					].some((k) => a[k] !== undefined),
				),
			z
				.looseObject({
					type: z.string().nullish(),
					returnValue: z.json().nullish(),
				})
				.refine((a) => a['type'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/render`,
			query: a.query,
			repeat: true,
		}),
	),
	'integrations.renderIntegrationUIWithPost': operation(
		'Render an integration UI with POST method',
		'write',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				componentId: z.string().min(1),
				props: z.json(),
				state: z.json().optional(),
				context: z.json(),
				action: z.json().optional(),
			}),
		}),
		z.union([
			z
				.looseObject({
					type: z.string().nullish(),
					element: z.json().nullish(),
					state: z.json().nullish(),
					props: z.json().nullish(),
					canAccessVisitorClaims: z.boolean().nullish(),
					canAccessUrlQuery: z.boolean().nullish(),
				})
				.refine((a) =>
					[
						'type',
						'element',
						'state',
						'props',
						'canAccessVisitorClaims',
						'canAccessUrlQuery',
					].some((k) => a[k] !== undefined),
				),
			z
				.looseObject({
					type: z.string().nullish(),
					returnValue: z.json().nullish(),
				})
				.refine((a) => a['type'] != null),
		]),
		(a) => ({
			method: 'POST',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/render`,
			body: a.body,
		}),
	),
	'integrations.getIntegrationInstallationById': operation(
		'Get an integration installation by its ID',
		'read',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				space_selection: z.string().nullish(),
				site_selection: z.string().nullish(),
				spaces: z.number().nullish(),
				configuration: z.json().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				externalIds: z.array(z.string()).nullish(),
				target: z.json().nullish(),
				network: z.looseObject({ proxy: z.boolean().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}`,
		}),
	),
	'integrations.updateIntegrationInstallation': operation(
		'Update an integration installation',
		'write',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				externalIds: z.array(z.string()).min(1).optional(),
				configuration: z.json().optional(),
				space_selection: z.enum(['all', 'selected']).optional(),
				site_selection: z.enum(['all', 'selected']).optional(),
				oauthTransaction: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				space_selection: z.string().nullish(),
				site_selection: z.string().nullish(),
				spaces: z.number().nullish(),
				configuration: z.json().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				externalIds: z.array(z.string()).nullish(),
				target: z.json().nullish(),
				network: z.looseObject({ proxy: z.boolean().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}`,
			body: a.body,
		}),
	),
	'integrations.uninstallIntegration': operation(
		'Uninstall an integration',
		'destructive',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}`,
			empty: [204, 205],
		}),
	),
	'integrations.listIntegrationInstallationSpaces': operation(
		'List all space integration installations',
		'read',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					extended: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							integration: z.string().nullish(),
							installation: z.string().nullish(),
							status: z.string().nullish(),
							configuration: z.json().nullish(),
							externalIds: z.array(z.string()).nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									publicEndpoint: z.string().nullish(),
									publicContentEndpoint: z.string().nullish(),
								})
								.nullish(),
							space: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/spaces`,
			query: a.query,
			repeat: true,
		}),
	),
	'organization.installIntegrationOnSpace': operation(
		'Install an integration on a space',
		'write',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ extended: z.boolean().optional() }).optional(),
			body: z.looseObject({ space: z.string().min(1) }),
		}),
		z
			.looseObject({
				integration: z.string().nullish(),
				installation: z.string().nullish(),
				status: z.string().nullish(),
				configuration: z.json().nullish(),
				externalIds: z.array(z.string()).nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				space: z.json().nullish(),
			})
			.refine((a) => a['status'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/spaces`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'integrations.getIntegrationSpaceInstallation': operation(
		'Get an integration space installation',
		'read',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ extended: z.boolean().optional() }).optional(),
		}),
		z
			.looseObject({
				integration: z.string().nullish(),
				installation: z.string().nullish(),
				status: z.string().nullish(),
				configuration: z.json().nullish(),
				externalIds: z.array(z.string()).nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				space: z.json().nullish(),
			})
			.refine((a) => a['status'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/spaces/${encodeURIComponent(String(a['spaceId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'integrations.updateIntegrationSpaceInstallation': operation(
		'Update an integration space installation',
		'write',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ extended: z.boolean().optional() }).optional(),
			body: z.looseObject({
				externalIds: z.array(z.string()).min(1).optional(),
				configuration: z.json().optional(),
				oauthTransaction: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				integration: z.string().nullish(),
				installation: z.string().nullish(),
				status: z.string().nullish(),
				configuration: z.json().nullish(),
				externalIds: z.array(z.string()).nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				space: z.json().nullish(),
			})
			.refine((a) => a['status'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/spaces/${encodeURIComponent(String(a['spaceId']))}`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'integrations.uninstallIntegrationFromSpace': operation(
		'Uninstall an integration from a space',
		'destructive',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/spaces/${encodeURIComponent(String(a['spaceId']))}`,
			empty: [204, 205],
		}),
	),
	'integrations.listIntegrationInstallationSites': operation(
		'List all site integration installations',
		'read',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					extended: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							integration: z.string().nullish(),
							installation: z.string().nullish(),
							status: z.string().nullish(),
							configuration: z.json().nullish(),
							externalIds: z.array(z.string()).nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									publicEndpoint: z.string().nullish(),
									publicContentEndpoint: z.string().nullish(),
								})
								.nullish(),
							site: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/sites`,
			query: a.query,
			repeat: true,
		}),
	),
	'integrations.installIntegrationOnSite': operation(
		'Install an integration on a site',
		'write',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ extended: z.boolean().optional() }).optional(),
			body: z.looseObject({ siteId: z.string().min(1) }),
		}),
		z
			.looseObject({
				integration: z.string().nullish(),
				installation: z.string().nullish(),
				status: z.string().nullish(),
				configuration: z.json().nullish(),
				externalIds: z.array(z.string()).nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				site: z.json().nullish(),
			})
			.refine((a) => a['status'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/sites`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'integrations.getIntegrationSiteInstallation': operation(
		'Get an integration site installation',
		'read',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ extended: z.boolean().optional() }).optional(),
		}),
		z
			.looseObject({
				integration: z.string().nullish(),
				installation: z.string().nullish(),
				status: z.string().nullish(),
				configuration: z.json().nullish(),
				externalIds: z.array(z.string()).nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				site: z.json().nullish(),
			})
			.refine((a) => a['status'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/sites/${encodeURIComponent(String(a['siteId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'integrations.updateIntegrationSiteInstallation': operation(
		'Update an integration site installation',
		'write',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ extended: z.boolean().optional() }).optional(),
			body: z.looseObject({
				externalIds: z.array(z.string()).min(1).optional(),
				configuration: z.json().optional(),
				oauthTransaction: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				integration: z.string().nullish(),
				installation: z.string().nullish(),
				status: z.string().nullish(),
				configuration: z.json().nullish(),
				externalIds: z.array(z.string()).nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						publicEndpoint: z.string().nullish(),
						publicContentEndpoint: z.string().nullish(),
					})
					.nullish(),
				site: z.json().nullish(),
			})
			.refine((a) => a['status'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/sites/${encodeURIComponent(String(a['siteId']))}`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'integrations.uninstallIntegrationFromSite': operation(
		'Uninstall an integration from a site',
		'destructive',
		z.strictObject({
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/integrations/${encodeURIComponent(String(a['integrationName']))}/installations/${encodeURIComponent(String(a['installationId']))}/sites/${encodeURIComponent(String(a['siteId']))}`,
			empty: [204, 205],
		}),
	),
	'organizations.listOrganizationsForAuthenticatedUser': operation(
		'Get the list of organizations for the currently authenticated user',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					sort: z.enum(['lastSeenAt']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							createdAt: z.string().nullish(),
							emailDomains: z.array(z.string()).nullish(),
							hostname: z.string().nullish(),
							type: z.string().nullish(),
							useCase: z.string().nullish(),
							communityType: z.string().nullish(),
							defaultRole: z.json().nullish(),
							defaultContent: z.json().nullish(),
							sso: z.boolean().nullish(),
							ssoPreference: z.boolean().nullish(),
							ssoRequired: z.boolean().nullish(),
							mfa: z.boolean().nullish(),
							allowPersonalAPITokens: z.boolean().nullish(),
							mfaRequired: z.boolean().nullish(),
							ai: z.boolean().nullish(),
							aiPreference: z.boolean().nullish(),
							aiSettings: z
								.looseObject({
									'ai-agent': z.boolean().nullish(),
									'ai-assistant': z.boolean().nullish(),
									'ai-broken-links': z.boolean().nullish(),
									'ai-content-gap': z.boolean().nullish(),
									'ai-insight': z.boolean().nullish(),
									'ai-import': z.boolean().nullish(),
									'ai-platform': z.boolean().nullish(),
									'ai-style-guide': z.boolean().nullish(),
									'ai-translation': z.boolean().nullish(),
									aiCreditAlertThreshold: z.json().nullish(),
									aiCreditPauseEnabled: z.boolean().nullish(),
									aiAlertNotificationAlertId: z.string().nullish(),
									aiPauseNotificationAlertId: z.string().nullish(),
								})
								.nullish(),
							aiPaused: z.boolean().nullish(),
							inviteLinks: z.boolean().nullish(),
							organizationInviteLinks: z.boolean().nullish(),
							auditLogs: z.boolean().nullish(),
							plan: z.string().nullish(),
							billing: z
								.looseObject({
									interval: z.json().nullish(),
									endDate: z.json().nullish(),
									hasPaymentFailed: z.boolean().nullish(),
									canCheckout: z.boolean().nullish(),
									isScheduledToCancel: z.boolean().nullish(),
									pricing: z.json().nullish(),
									usageAddons: z.json().nullish(),
									minUsers: z.number().nullish(),
									maxUsers: z.number().nullish(),
									minPremiumSites: z.number().nullish(),
									maxPremiumSites: z.number().nullish(),
									minUltimateSites: z.number().nullish(),
									maxUltimateSites: z.number().nullish(),
									paidMembers: z.number().nullish(),
									paidPremiumSites: z.number().nullish(),
									paidUltimateSites: z.number().nullish(),
									canChangeInterval: z.boolean().nullish(),
									canUseSAML: z.boolean().nullish(),
									canUseAI: z.boolean().nullish(),
									creditsBundle: z.json().nullish(),
									aiCreditAllowance: z.json().nullish(),
									aiCreditRollover: z.int().nullish(),
								})
								.nullish(),
							mergeRules: z.json().nullish(),
							supportCost: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									logo: z.json().nullish(),
								})
								.nullish(),
							trial: z
								.looseObject({
									status: z.json().nullish(),
									count: z.int().nullish(),
									endDate: z.json().nullish(),
									decision: z.string().nullish(),
								})
								.nullish(),
							customHostname: z.string().nullish(),
							blocked: z
								.looseObject({
									source: z.json().nullish(),
									reason: z.json().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									ownTeam: z.boolean().nullish(),
									createContent: z.boolean().nullish(),
									createOpenAPISpec: z.boolean().nullish(),
									viewBilling: z.boolean().nullish(),
									listMembers: z.boolean().nullish(),
									listTeams: z.boolean().nullish(),
									listIntegrations: z.boolean().nullish(),
									listInstallations: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({ method: 'GET', path: `/v1/orgs`, query: a.query, repeat: true }),
	),
	'organizations.createOrganization': operation(
		'Create an organization',
		'destructive',
		z.strictObject({
			query: z
				.strictObject({
					withDefaultSite: z.boolean().optional(),
					openapiUrl: z.string().min(1).optional(),
				})
				.optional(),
			body: z.looseObject({
				title: z.string().min(1),
				emailDomains: z.array(z.string()).min(1).optional(),
				onboardingPreferences: z
					.looseObject({
						source: z.json(),
						audience: z.json(),
						interests: z
							.array(
								z.enum(['adaptive-content', 'api-docs', 'proactive-agent']),
							)
							.min(1),
					})
					.optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				createdAt: z.string().nullish(),
				emailDomains: z.array(z.string()).nullish(),
				hostname: z.string().nullish(),
				type: z.string().nullish(),
				useCase: z.string().nullish(),
				communityType: z.string().nullish(),
				defaultRole: z.json().nullish(),
				defaultContent: z.json().nullish(),
				sso: z.boolean().nullish(),
				ssoPreference: z.boolean().nullish(),
				ssoRequired: z.boolean().nullish(),
				mfa: z.boolean().nullish(),
				allowPersonalAPITokens: z.boolean().nullish(),
				mfaRequired: z.boolean().nullish(),
				ai: z.boolean().nullish(),
				aiPreference: z.boolean().nullish(),
				aiSettings: z
					.looseObject({
						'ai-agent': z.boolean().nullish(),
						'ai-assistant': z.boolean().nullish(),
						'ai-broken-links': z.boolean().nullish(),
						'ai-content-gap': z.boolean().nullish(),
						'ai-insight': z.boolean().nullish(),
						'ai-import': z.boolean().nullish(),
						'ai-platform': z.boolean().nullish(),
						'ai-style-guide': z.boolean().nullish(),
						'ai-translation': z.boolean().nullish(),
						aiCreditAlertThreshold: z.json().nullish(),
						aiCreditPauseEnabled: z.boolean().nullish(),
						aiAlertNotificationAlertId: z.string().nullish(),
						aiPauseNotificationAlertId: z.string().nullish(),
					})
					.nullish(),
				aiPaused: z.boolean().nullish(),
				inviteLinks: z.boolean().nullish(),
				organizationInviteLinks: z.boolean().nullish(),
				auditLogs: z.boolean().nullish(),
				plan: z.string().nullish(),
				billing: z
					.looseObject({
						interval: z.string().nullish(),
						endDate: z.json().nullish(),
						hasPaymentFailed: z.boolean().nullish(),
						canCheckout: z.boolean().nullish(),
						isScheduledToCancel: z.boolean().nullish(),
						pricing: z
							.looseObject({
								members: z
									.looseObject({
										plus_2024: z.json().nullish(),
										pro_2024: z.json().nullish(),
									})
									.nullish(),
								sites: z
									.looseObject({
										premium: z.json().nullish(),
										ultimate: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						usageAddons: z.json().nullish(),
						minUsers: z.number().nullish(),
						maxUsers: z.number().nullish(),
						minPremiumSites: z.number().nullish(),
						maxPremiumSites: z.number().nullish(),
						minUltimateSites: z.number().nullish(),
						maxUltimateSites: z.number().nullish(),
						paidMembers: z.number().nullish(),
						paidPremiumSites: z.number().nullish(),
						paidUltimateSites: z.number().nullish(),
						canChangeInterval: z.boolean().nullish(),
						canUseSAML: z.boolean().nullish(),
						canUseAI: z.boolean().nullish(),
						creditsBundle: z.json().nullish(),
						aiCreditAllowance: z.json().nullish(),
						aiCreditRollover: z.int().nullish(),
					})
					.nullish(),
				mergeRules: z.json().nullish(),
				supportCost: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						logo: z.string().nullish(),
					})
					.nullish(),
				trial: z
					.looseObject({
						status: z.string().nullish(),
						count: z.int().nullish(),
						endDate: z.string().nullish(),
						decision: z.string().nullish(),
					})
					.nullish(),
				customHostname: z.string().nullish(),
				blocked: z
					.looseObject({
						source: z.string().nullish(),
						reason: z.string().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						ownTeam: z.boolean().nullish(),
						createContent: z.boolean().nullish(),
						createOpenAPISpec: z.boolean().nullish(),
						viewBilling: z.boolean().nullish(),
						listMembers: z.boolean().nullish(),
						listTeams: z.boolean().nullish(),
						listIntegrations: z.boolean().nullish(),
						listInstallations: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
				subscriptionNotice: z
					.looseObject({
						type: z.string().nullish(),
						context: z.string().nullish(),
						commercialStatus: z.string().nullish(),
						message: z.string().nullish(),
						trial: z
							.looseObject({
								status: z.string().nullish(),
								endDate: z.string().nullish(),
								daysRemaining: z.int().nullish(),
							})
							.nullish(),
						canManageBilling: z.boolean().nullish(),
						upgradeUrl: z.string().nullish(),
						pricingUrl: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'organizations.getOrganizationById': operation(
		'Get an organization by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				createdAt: z.string().nullish(),
				emailDomains: z.array(z.string()).nullish(),
				hostname: z.string().nullish(),
				type: z.string().nullish(),
				useCase: z.string().nullish(),
				communityType: z.string().nullish(),
				defaultRole: z.json().nullish(),
				defaultContent: z.json().nullish(),
				sso: z.boolean().nullish(),
				ssoPreference: z.boolean().nullish(),
				ssoRequired: z.boolean().nullish(),
				mfa: z.boolean().nullish(),
				allowPersonalAPITokens: z.boolean().nullish(),
				mfaRequired: z.boolean().nullish(),
				ai: z.boolean().nullish(),
				aiPreference: z.boolean().nullish(),
				aiSettings: z
					.looseObject({
						'ai-agent': z.boolean().nullish(),
						'ai-assistant': z.boolean().nullish(),
						'ai-broken-links': z.boolean().nullish(),
						'ai-content-gap': z.boolean().nullish(),
						'ai-insight': z.boolean().nullish(),
						'ai-import': z.boolean().nullish(),
						'ai-platform': z.boolean().nullish(),
						'ai-style-guide': z.boolean().nullish(),
						'ai-translation': z.boolean().nullish(),
						aiCreditAlertThreshold: z.json().nullish(),
						aiCreditPauseEnabled: z.boolean().nullish(),
						aiAlertNotificationAlertId: z.string().nullish(),
						aiPauseNotificationAlertId: z.string().nullish(),
					})
					.nullish(),
				aiPaused: z.boolean().nullish(),
				inviteLinks: z.boolean().nullish(),
				organizationInviteLinks: z.boolean().nullish(),
				auditLogs: z.boolean().nullish(),
				plan: z.string().nullish(),
				billing: z
					.looseObject({
						interval: z.string().nullish(),
						endDate: z.json().nullish(),
						hasPaymentFailed: z.boolean().nullish(),
						canCheckout: z.boolean().nullish(),
						isScheduledToCancel: z.boolean().nullish(),
						pricing: z
							.looseObject({
								members: z
									.looseObject({
										plus_2024: z.json().nullish(),
										pro_2024: z.json().nullish(),
									})
									.nullish(),
								sites: z
									.looseObject({
										premium: z.json().nullish(),
										ultimate: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						usageAddons: z.json().nullish(),
						minUsers: z.number().nullish(),
						maxUsers: z.number().nullish(),
						minPremiumSites: z.number().nullish(),
						maxPremiumSites: z.number().nullish(),
						minUltimateSites: z.number().nullish(),
						maxUltimateSites: z.number().nullish(),
						paidMembers: z.number().nullish(),
						paidPremiumSites: z.number().nullish(),
						paidUltimateSites: z.number().nullish(),
						canChangeInterval: z.boolean().nullish(),
						canUseSAML: z.boolean().nullish(),
						canUseAI: z.boolean().nullish(),
						creditsBundle: z.json().nullish(),
						aiCreditAllowance: z.json().nullish(),
						aiCreditRollover: z.int().nullish(),
					})
					.nullish(),
				mergeRules: z.json().nullish(),
				supportCost: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						logo: z.string().nullish(),
					})
					.nullish(),
				trial: z
					.looseObject({
						status: z.string().nullish(),
						count: z.int().nullish(),
						endDate: z.string().nullish(),
						decision: z.string().nullish(),
					})
					.nullish(),
				customHostname: z.string().nullish(),
				blocked: z
					.looseObject({
						source: z.string().nullish(),
						reason: z.string().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						ownTeam: z.boolean().nullish(),
						createContent: z.boolean().nullish(),
						createOpenAPISpec: z.boolean().nullish(),
						viewBilling: z.boolean().nullish(),
						listMembers: z.boolean().nullish(),
						listTeams: z.boolean().nullish(),
						listIntegrations: z.boolean().nullish(),
						listInstallations: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}`,
		}),
	),
	'organizations.updateOrganizationById': operation(
		'Update an organization',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				emailDomains: z.array(z.string()).min(1).optional(),
				hostname: z.string().min(1).optional(),
				defaultRole: z.json().optional(),
				defaultContent: z.json().optional(),
				logo: z.json().optional(),
				sso: z.boolean().optional(),
				mfa: z.boolean().optional(),
				allowPersonalAPITokens: z.boolean().optional(),
				ai: z.boolean().optional(),
				aiSettings: z
					.looseObject({
						'ai-agent': z.json().optional(),
						'ai-assistant': z.json().optional(),
						'ai-broken-links': z.json().optional(),
						'ai-content-gap': z.json().optional(),
						'ai-insight': z.json().optional(),
						'ai-import': z.json().optional(),
						'ai-platform': z.json().optional(),
						'ai-style-guide': z.json().optional(),
						'ai-translation': z.json().optional(),
					})
					.optional(),
				inviteLinks: z.boolean().optional(),
				organizationInviteLinks: z.boolean().optional(),
				mergeRules: z.json().optional(),
				supportCost: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				createdAt: z.string().nullish(),
				emailDomains: z.array(z.string()).nullish(),
				hostname: z.string().nullish(),
				type: z.string().nullish(),
				useCase: z.string().nullish(),
				communityType: z.string().nullish(),
				defaultRole: z.json().nullish(),
				defaultContent: z.json().nullish(),
				sso: z.boolean().nullish(),
				ssoPreference: z.boolean().nullish(),
				ssoRequired: z.boolean().nullish(),
				mfa: z.boolean().nullish(),
				allowPersonalAPITokens: z.boolean().nullish(),
				mfaRequired: z.boolean().nullish(),
				ai: z.boolean().nullish(),
				aiPreference: z.boolean().nullish(),
				aiSettings: z
					.looseObject({
						'ai-agent': z.boolean().nullish(),
						'ai-assistant': z.boolean().nullish(),
						'ai-broken-links': z.boolean().nullish(),
						'ai-content-gap': z.boolean().nullish(),
						'ai-insight': z.boolean().nullish(),
						'ai-import': z.boolean().nullish(),
						'ai-platform': z.boolean().nullish(),
						'ai-style-guide': z.boolean().nullish(),
						'ai-translation': z.boolean().nullish(),
						aiCreditAlertThreshold: z.json().nullish(),
						aiCreditPauseEnabled: z.boolean().nullish(),
						aiAlertNotificationAlertId: z.string().nullish(),
						aiPauseNotificationAlertId: z.string().nullish(),
					})
					.nullish(),
				aiPaused: z.boolean().nullish(),
				inviteLinks: z.boolean().nullish(),
				organizationInviteLinks: z.boolean().nullish(),
				auditLogs: z.boolean().nullish(),
				plan: z.string().nullish(),
				billing: z
					.looseObject({
						interval: z.string().nullish(),
						endDate: z.json().nullish(),
						hasPaymentFailed: z.boolean().nullish(),
						canCheckout: z.boolean().nullish(),
						isScheduledToCancel: z.boolean().nullish(),
						pricing: z
							.looseObject({
								members: z
									.looseObject({
										plus_2024: z.json().nullish(),
										pro_2024: z.json().nullish(),
									})
									.nullish(),
								sites: z
									.looseObject({
										premium: z.json().nullish(),
										ultimate: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						usageAddons: z.json().nullish(),
						minUsers: z.number().nullish(),
						maxUsers: z.number().nullish(),
						minPremiumSites: z.number().nullish(),
						maxPremiumSites: z.number().nullish(),
						minUltimateSites: z.number().nullish(),
						maxUltimateSites: z.number().nullish(),
						paidMembers: z.number().nullish(),
						paidPremiumSites: z.number().nullish(),
						paidUltimateSites: z.number().nullish(),
						canChangeInterval: z.boolean().nullish(),
						canUseSAML: z.boolean().nullish(),
						canUseAI: z.boolean().nullish(),
						creditsBundle: z.json().nullish(),
						aiCreditAllowance: z.json().nullish(),
						aiCreditRollover: z.int().nullish(),
					})
					.nullish(),
				mergeRules: z.json().nullish(),
				supportCost: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						logo: z.string().nullish(),
					})
					.nullish(),
				trial: z
					.looseObject({
						status: z.string().nullish(),
						count: z.int().nullish(),
						endDate: z.string().nullish(),
						decision: z.string().nullish(),
					})
					.nullish(),
				customHostname: z.string().nullish(),
				blocked: z
					.looseObject({
						source: z.string().nullish(),
						reason: z.string().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						ownTeam: z.boolean().nullish(),
						createContent: z.boolean().nullish(),
						createOpenAPISpec: z.boolean().nullish(),
						viewBilling: z.boolean().nullish(),
						listMembers: z.boolean().nullish(),
						listTeams: z.boolean().nullish(),
						listIntegrations: z.boolean().nullish(),
						listInstallations: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}`,
			body: a.body,
		}),
	),
	'organizations.listOrganizationAuditEventActions': operation(
		'List organization audit event actions',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							label: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/audit-event-actions`,
		}),
	),
	'organizations.listOrganizationAuditEvents': operation(
		'List organization audit events',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.int().optional(),
					from: z.string().min(1).optional(),
					to: z.string().min(1).optional(),
					action: z.string().min(1).optional(),
					actor: z.string().min(1).optional(),
					target: z.string().min(1).optional(),
					includeFacets: z.boolean().optional(),
					actions: z.array(z.string()).min(1).optional(),
					actors: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				facets: z
					.looseObject({
						actions: z.json().nullish(),
						actors: z.json().nullish(),
					})
					.nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							occurredAt: z.string().nullish(),
							action: z.string().nullish(),
							actor: z
								.looseObject({
									type: z.string().nullish(),
									id: z.string().nullish(),
									label: z.string().nullish(),
									impersonator: z
										.looseObject({
											id: z.string().nullish(),
											label: z.string().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							source: z.string().nullish(),
							target: z
								.looseObject({
									type: z.string().nullish(),
									id: z.string().nullish(),
									label: z.string().nullish(),
								})
								.nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/audit-events`,
			query: a.query,
			repeat: true,
		}),
	),
	'organizations.getOrganizationAuditEvent': operation(
		'Get an organization audit event',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			auditEventId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				occurredAt: z.string().nullish(),
				action: z.string().nullish(),
				actor: z
					.looseObject({
						type: z.string().nullish(),
						id: z.string().nullish(),
						label: z.string().nullish(),
						impersonator: z
							.looseObject({
								id: z.string().nullish(),
								label: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				source: z.string().nullish(),
				target: z
					.looseObject({
						type: z.string().nullish(),
						id: z.string().nullish(),
						label: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				executionId: z.string().nullish(),
				correlationId: z.string().nullish(),
				causedByEventId: z.string().nullish(),
				schemaVersion: z.int().nullish(),
				payload: z.json().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/audit-events/${encodeURIComponent(String(a['auditEventId']))}`,
		}),
	),
	'organizations.listOrganizationStyleguides': operation(
		'List all style guides in an organization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				styleguides: z
					.array(
						z.looseObject({
							space: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									emoji: z.json().nullish(),
									visibility: z.json().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
									deletedAt: z.json().nullish(),
									editMode: z.json().nullish(),
									type: z.string().nullish(),
									mergeRules: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											app: z.string().nullish(),
											published: z.string().nullish(),
											public: z.string().nullish(),
											icon: z.json().nullish(),
										})
										.nullish(),
									organization: z.string().nullish(),
									parent: z.string().nullish(),
									language: z.json().nullish(),
									gitSync: z.json().nullish(),
									previousGitSync: z.json().nullish(),
									imports: z.array(z.json()).nullish(),
									visitorAuth: z.json().nullish(),
									revision: z.string().nullish(),
									defaultLevel: z.json().nullish(),
									comments: z.number().nullish(),
									changeRequests: z.number().nullish(),
									changeRequestsOpen: z.number().nullish(),
									changeRequestsDraft: z.number().nullish(),
									internal_poweredByV2: z.boolean().nullish(),
									internal_singleWebsocket: z.boolean().nullish(),
									permissions: z
										.looseObject({
											view: z.boolean().nullish(),
											access: z.boolean().nullish(),
											admin: z.boolean().nullish(),
											viewInviteLinks: z.boolean().nullish(),
											edit: z.boolean().nullish(),
											triggerGitSync: z.boolean().nullish(),
											comment: z.boolean().nullish(),
											merge: z.boolean().nullish(),
											review: z.boolean().nullish(),
											installIntegration: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							sites: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['styleguides'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/styleguides`,
		}),
	),
	'organizations.listStyleguideTemplates': operation(
		'List all built-in style guide templates',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				templates: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							subtitle: z.string().nullish(),
							emoji: z.string().nullish(),
							markdown: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['templates'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/styleguide-templates`,
		}),
	),
	'organizationMembers.listMembersInOrganizationById': operation(
		'List all organization members',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					order: z.enum(['asc', 'desc']).optional(),
					role: z.json().optional(),
					search: z.string().min(1).optional(),
					sort: z.enum(['joinedAt', 'lastSeenAt', 'name']).optional(),
					hideServiceAccounts: z.boolean().optional(),
					hideDisabled: z
						.array(z.enum(['billing', 'scim', 'admin', 'gitbook']))
						.min(1)
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							role: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							disabled: z.json().nullish(),
							personalAPITokens: z.string().nullish(),
							directoryManagedBy: z.string().nullish(),
							directoryDisplayName: z.string().nullish(),
							joinedAt: z.string().nullish(),
							lastSeenAt: z.string().nullish(),
							sso: z.boolean().nullish(),
							serviceAccount: z.boolean().nullish(),
							spaces: z.number().nullish(),
							teams: z.number().nullish(),
							sites: z.number().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/members`,
			query: a.query,
			repeat: true,
		}),
	),
	'organizationMembers.getMemberInOrganizationById': operation(
		'Get an organization member by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				role: z.json().nullish(),
				user: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				disabled: z.json().nullish(),
				personalAPITokens: z.string().nullish(),
				directoryManagedBy: z.string().nullish(),
				directoryDisplayName: z.string().nullish(),
				joinedAt: z.string().nullish(),
				lastSeenAt: z.string().nullish(),
				sso: z.boolean().nullish(),
				serviceAccount: z.boolean().nullish(),
				spaces: z.number().nullish(),
				teams: z.number().nullish(),
				sites: z.number().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/members/${encodeURIComponent(String(a['userId']))}`,
		}),
	),
	'organizationMembers.updateMemberInOrganizationById': operation(
		'Update an organization member',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				role: z.json().optional(),
				disabled: z.boolean().optional(),
				personalAPITokens: z.enum(['default', 'allow', 'block']).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				role: z.json().nullish(),
				user: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				disabled: z.json().nullish(),
				personalAPITokens: z.string().nullish(),
				directoryManagedBy: z.string().nullish(),
				directoryDisplayName: z.string().nullish(),
				joinedAt: z.string().nullish(),
				lastSeenAt: z.string().nullish(),
				sso: z.boolean().nullish(),
				serviceAccount: z.boolean().nullish(),
				spaces: z.number().nullish(),
				teams: z.number().nullish(),
				sites: z.number().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/members/${encodeURIComponent(String(a['userId']))}`,
			body: a.body,
		}),
	),
	'organizationMembers.removeMemberFromOrganizationById': operation(
		'Remove an organization member or request an organization admin to do it',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202, 204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/members/${encodeURIComponent(String(a['userId']))}`,
			empty: [202, 204, 205],
		}),
	),
	'organizationMembers.updateOrganizationMemberLastSeenAt': operation(
		'Update an organization member last seen at',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({ gitbookVisitorClaims: z.string().nullish() })
			.refine((a) => ['gitbookVisitorClaims'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/ping`,
		}),
	),
	'organizations.getOrganizationSubscription': operation(
		"Get an organization's subscription",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				status: z.string().nullish(),
				plan: z
					.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
					})
					.nullish(),
				trial: z
					.looseObject({
						status: z.string().nullish(),
						endDate: z.string().nullish(),
						daysRemaining: z.int().nullish(),
					})
					.nullish(),
				canManageBilling: z.boolean().nullish(),
				upgradeUrl: z.string().nullish(),
				pricingUrl: z.string().nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/subscription`,
		}),
	),
	'organizationMembers.setUserAsSSOMemberForOrganization': operation(
		'Set a user as an SSO member of an organization',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				role: z.json().nullish(),
				user: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						displayName: z.string().nullish(),
						email: z.string().nullish(),
						photoURL: z.string().nullish(),
						urls: z.looseObject({ location: z.string().nullish() }).nullish(),
					})
					.nullish(),
				disabled: z.json().nullish(),
				personalAPITokens: z.string().nullish(),
				directoryManagedBy: z.string().nullish(),
				directoryDisplayName: z.string().nullish(),
				joinedAt: z.string().nullish(),
				lastSeenAt: z.string().nullish(),
				sso: z.boolean().nullish(),
				serviceAccount: z.boolean().nullish(),
				spaces: z.number().nullish(),
				teams: z.number().nullish(),
				sites: z.number().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/members/${encodeURIComponent(String(a['userId']))}/sso`,
		}),
	),
	'spacePermissions.listContentOverridesForMember': operation(
		"List a member's content access differences",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					site: z.string().min(1).optional(),
					search: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.int().nullish(),
				items: z
					.array(
						z.looseObject({
							content: z
								.looseObject({
									type: z.string().nullish(),
									id: z.string().nullish(),
									title: z.string().nullish(),
								})
								.nullish(),
							permission: z.json().nullish(),
							origin: z.json().nullish(),
							sourceTitle: z.string().nullish(),
							canManage: z.boolean().nullish(),
							canManageSource: z.boolean().nullish(),
							canEdit: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/members/${encodeURIComponent(String(a['userId']))}/content-overrides`,
			query: a.query,
			repeat: true,
		}),
	),
	'spacePermissions.getUserPermissionInContent': operation(
		"Explain a member's content access",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					space: z.string().min(1).optional(),
					collection: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				permission: z.json().nullish(),
				currentPermission: z.json().nullish(),
				origin: z.json().nullish(),
				trail: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							detailsVisible: z.boolean().nullish(),
							permission: z.json().nullish(),
							source: z.string().nullish(),
							contributes: z.boolean().nullish(),
							team: z
								.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['permission'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/members/${encodeURIComponent(String(a['userId']))}/content-permissions`,
			query: a.query,
			repeat: true,
		}),
	),
	'organizationMembers.listSpacesForOrganizationMember': operation(
		'List an organization member space permissions',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					order: z.enum(['asc', 'desc']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.string().nullish(),
							space: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									emoji: z.json().nullish(),
									visibility: z.json().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
									deletedAt: z.json().nullish(),
									editMode: z.json().nullish(),
									type: z.string().nullish(),
									mergeRules: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											app: z.string().nullish(),
											published: z.string().nullish(),
											public: z.string().nullish(),
											icon: z.json().nullish(),
										})
										.nullish(),
									organization: z.string().nullish(),
									parent: z.string().nullish(),
									language: z.json().nullish(),
									gitSync: z.json().nullish(),
									previousGitSync: z.json().nullish(),
									imports: z.array(z.json()).nullish(),
									visitorAuth: z.json().nullish(),
									revision: z.string().nullish(),
									defaultLevel: z.json().nullish(),
									comments: z.number().nullish(),
									changeRequests: z.number().nullish(),
									changeRequestsOpen: z.number().nullish(),
									changeRequestsDraft: z.number().nullish(),
									internal_poweredByV2: z.boolean().nullish(),
									internal_singleWebsocket: z.boolean().nullish(),
									permissions: z
										.looseObject({
											view: z.boolean().nullish(),
											access: z.boolean().nullish(),
											admin: z.boolean().nullish(),
											viewInviteLinks: z.boolean().nullish(),
											edit: z.boolean().nullish(),
											triggerGitSync: z.boolean().nullish(),
											comment: z.boolean().nullish(),
											merge: z.boolean().nullish(),
											review: z.boolean().nullish(),
											installIntegration: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/members/${encodeURIComponent(String(a['userId']))}/spaces`,
			query: a.query,
			repeat: true,
		}),
	),
	'organizationMembers.listTeamsForOrganizationMember': operation(
		'List all organization member teams',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					title: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							team: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									members: z.int().nullish(),
									spaces: z.number().nullish(),
									createdAt: z.json().nullish(),
									directoryManagedBy: z.string().nullish(),
									permissions: z
										.looseObject({
											admin: z.boolean().nullish(),
											view: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							member: z.looseObject({ role: z.json().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/members/${encodeURIComponent(String(a['userId']))}/teams`,
			query: a.query,
			repeat: true,
		}),
	),
	'teams.listTeamsInOrganizationById': operation(
		'List all teams',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					owner: z.string().min(1).optional(),
					title: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							members: z.int().nullish(),
							spaces: z.number().nullish(),
							createdAt: z.string().nullish(),
							directoryManagedBy: z.string().nullish(),
							permissions: z
								.looseObject({
									admin: z.boolean().nullish(),
									view: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams`,
			query: a.query,
			repeat: true,
		}),
	),
	'teams.createOrganizationTeam': operation(
		'Create a team',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1),
				members: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				members: z.int().nullish(),
				spaces: z.number().nullish(),
				createdAt: z.string().nullish(),
				directoryManagedBy: z.string().nullish(),
				permissions: z
					.looseObject({
						admin: z.boolean().nullish(),
						view: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams`,
			body: a.body,
		}),
	),
	'teams.getTeamInOrganizationById': operation(
		'Get a team',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				members: z.int().nullish(),
				spaces: z.number().nullish(),
				createdAt: z.string().nullish(),
				directoryManagedBy: z.string().nullish(),
				permissions: z
					.looseObject({
						admin: z.boolean().nullish(),
						view: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams/${encodeURIComponent(String(a['teamId']))}`,
		}),
	),
	'teams.updateTeamInOrganizationById': operation(
		'Update a team',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ title: z.string().min(1) }),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				members: z.int().nullish(),
				spaces: z.number().nullish(),
				createdAt: z.string().nullish(),
				directoryManagedBy: z.string().nullish(),
				permissions: z
					.looseObject({
						admin: z.boolean().nullish(),
						view: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams/${encodeURIComponent(String(a['teamId']))}`,
			body: a.body,
		}),
	),
	'teams.removeTeamFromOrganizationById': operation(
		'Delete a team',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams/${encodeURIComponent(String(a['teamId']))}`,
			empty: [204, 205],
		}),
	),
	'teamMembers.updateMembersInOrganizationTeam': operation(
		'Updates members of a team',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				add: z.array(z.string()).min(1).optional(),
				memberships: z.json().optional(),
				remove: z.array(z.string()).min(1).optional(),
			}),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams/${encodeURIComponent(String(a['teamId']))}/members`,
			body: a.body,
			empty: [204],
		}),
	),
	'teamMembers.listTeamMembersInOrganizationById': operation(
		'List all team members',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							organization: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									role: z.json().nullish(),
									user: z.json().nullish(),
									disabled: z.json().nullish(),
									personalAPITokens: z.json().nullish(),
									directoryManagedBy: z.string().nullish(),
									directoryDisplayName: z.string().nullish(),
									joinedAt: z.json().nullish(),
									lastSeenAt: z.json().nullish(),
									sso: z.boolean().nullish(),
									serviceAccount: z.boolean().nullish(),
									spaces: z.number().nullish(),
									teams: z.number().nullish(),
									sites: z.number().nullish(),
								})
								.nullish(),
							team: z.looseObject({ role: z.json().nullish() }).nullish(),
							permissions: z
								.looseObject({ view: z.boolean().nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams/${encodeURIComponent(String(a['teamId']))}/members`,
			query: a.query,
			repeat: true,
		}),
	),
	'teamMembers.addMemberToOrganizationTeamById': operation(
		'Add a team member',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({ role: z.enum(['owner', 'member']).optional() })
				.optional(),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams/${encodeURIComponent(String(a['teamId']))}/members/${encodeURIComponent(String(a['userId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'teamMembers.deleteMemberFromOrganizationTeamById': operation(
		'Delete a team member',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams/${encodeURIComponent(String(a['teamId']))}/members/${encodeURIComponent(String(a['userId']))}`,
			empty: [204, 205],
		}),
	),
	'organizationInvites.listOrganizationEmailInvites': operation(
		'List the email invitations waiting for their recipient',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							email: z.string().nullish(),
							role: z.json().nullish(),
							teams: z.array(z.string()).nullish(),
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							expiresAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/invites`,
			query: a.query,
			repeat: true,
		}),
	),
	'organizationInvites.inviteUsersToOrganization': operation(
		'Invite users in an organization',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				emails: z.array(z.json()).min(1),
				role: z.json().optional(),
				teamIds: z.array(z.string()).min(1).optional(),
				content: z
					.looseObject({
						type: z.enum(['site', 'space', 'collection']),
						id: z.string(),
						role: z.enum([
							'admin',
							'create',
							'edit',
							'review',
							'comment',
							'read',
						]),
					})
					.optional(),
				sso: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				users: z.array(z.string()).nullish(),
				invited: z.number().nullish(),
				failedSSOEmails: z.array(z.string()).nullish(),
				pendingConsentEmails: z.array(z.string()).nullish(),
				unverifiedEmails: z.array(z.string()).nullish(),
			})
			.refine((a) => a['users'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/invites`,
			body: a.body,
		}),
	),
	'organizationInvites.resendOrganizationEmailInvite': operation(
		'Send an email invitation again',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			inviteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				email: z.string().nullish(),
				role: z.json().nullish(),
				teams: z.array(z.string()).nullish(),
				createdBy: z.string().nullish(),
				createdAt: z.string().nullish(),
				expiresAt: z.string().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/invites/${encodeURIComponent(String(a['inviteId']))}/resend`,
		}),
	),
	'organizationInvites.listOrganizationInviteLinks': operation(
		'List organization invites',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							role: z.json().nullish(),
							expiresAt: z.string().nullish(),
							allowedDomains: z.array(z.string()).nullish(),
							redundant: z.boolean().nullish(),
							teamInvitation: z
								.looseObject({
									inviter: z.string().nullish(),
									teams: z
										.array(
											z.looseObject({
												id: z.string().nullish(),
												title: z.string().nullish(),
											}),
										)
										.nullish(),
									content: z
										.looseObject({
											type: z.string().nullish(),
											title: z.string().nullish(),
											role: z.json().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/link-invites`,
			query: a.query,
			repeat: true,
		}),
	),
	'organizationInvites.createOrganizationInvite': operation(
		'Create an organization invite',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.json(),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					role: z.json().nullish(),
					expiresAt: z.string().nullish(),
					allowedDomains: z.array(z.string()).nullish(),
					redundant: z.boolean().nullish(),
					teamInvitation: z
						.looseObject({
							inviter: z.string().nullish(),
							teams: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										title: z.string().nullish(),
									}),
								)
								.nullish(),
							content: z
								.looseObject({
									type: z.string().nullish(),
									title: z.string().nullish(),
									role: z.json().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					level: z.json().nullish(),
					redundant: z.boolean().nullish(),
					space: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							emoji: z.string().nullish(),
							visibility: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							deletedAt: z.string().nullish(),
							editMode: z.string().nullish(),
							type: z.string().nullish(),
							mergeRules: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									published: z.string().nullish(),
									public: z.string().nullish(),
									icon: z.string().nullish(),
								})
								.nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							language: z.string().nullish(),
							gitSync: z
								.looseObject({
									repoName: z.string().nullish(),
									installationStatus: z.string().nullish(),
									installationProvider: z.string().nullish(),
									integration: z.string().nullish(),
									installationId: z.string().nullish(),
									parentInstallationId: z.string().nullish(),
									url: z.string().nullish(),
									installationProjectDirectory: z.string().nullish(),
									operation: z
										.looseObject({
											state: z.json().nullish(),
											direction: z.json().nullish(),
											startedAt: z.json().nullish(),
											endedAt: z.json().nullish(),
											error: z.string().nullish(),
											errorAction: z.json().nullish(),
										})
										.nullish(),
									operationTimeout: z.int().nullish(),
									updatedAt: z.string().nullish(),
								})
								.nullish(),
							previousGitSync: z
								.looseObject({
									url: z.string().nullish(),
									projectDirectory: z.string().nullish(),
								})
								.nullish(),
							imports: z
								.array(
									z.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										startedAt: z.json().nullish(),
										completedAt: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										status: z.string().nullish(),
										reason: z.string().nullish(),
										source: z.json().nullish(),
										target: z.json().nullish(),
										site: z.string().nullish(),
										createdBy: z.string().nullish(),
										urls: z
											.looseObject({ location: z.string().nullish() })
											.nullish(),
										pages: z
											.array(
												z.looseObject({
													id: z.string().nullish(),
													sourceURL: z.string().nullish(),
													type: z.string().nullish(),
													status: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
							visitorAuth: z.json().nullish(),
							revision: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							comments: z.number().nullish(),
							changeRequests: z.number().nullish(),
							changeRequestsOpen: z.number().nullish(),
							changeRequestsDraft: z.number().nullish(),
							internal_poweredByV2: z.boolean().nullish(),
							internal_singleWebsocket: z.boolean().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									triggerGitSync: z.boolean().nullish(),
									comment: z.boolean().nullish(),
									merge: z.boolean().nullish(),
									review: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					level: z.json().nullish(),
					redundant: z.boolean().nullish(),
					collection: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									create: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/link-invites`,
			body: a.body,
		}),
	),
	'organizationInvites.getOrganizationInviteLink': operation(
		'Get an organization by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			inviteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					role: z.json().nullish(),
					expiresAt: z.string().nullish(),
					allowedDomains: z.array(z.string()).nullish(),
					redundant: z.boolean().nullish(),
					teamInvitation: z
						.looseObject({
							inviter: z.string().nullish(),
							teams: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										title: z.string().nullish(),
									}),
								)
								.nullish(),
							content: z
								.looseObject({
									type: z.string().nullish(),
									title: z.string().nullish(),
									role: z.json().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					level: z.json().nullish(),
					redundant: z.boolean().nullish(),
					space: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							emoji: z.string().nullish(),
							visibility: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							deletedAt: z.string().nullish(),
							editMode: z.string().nullish(),
							type: z.string().nullish(),
							mergeRules: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									published: z.string().nullish(),
									public: z.string().nullish(),
									icon: z.string().nullish(),
								})
								.nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							language: z.string().nullish(),
							gitSync: z
								.looseObject({
									repoName: z.string().nullish(),
									installationStatus: z.string().nullish(),
									installationProvider: z.string().nullish(),
									integration: z.string().nullish(),
									installationId: z.string().nullish(),
									parentInstallationId: z.string().nullish(),
									url: z.string().nullish(),
									installationProjectDirectory: z.string().nullish(),
									operation: z
										.looseObject({
											state: z.json().nullish(),
											direction: z.json().nullish(),
											startedAt: z.json().nullish(),
											endedAt: z.json().nullish(),
											error: z.string().nullish(),
											errorAction: z.json().nullish(),
										})
										.nullish(),
									operationTimeout: z.int().nullish(),
									updatedAt: z.string().nullish(),
								})
								.nullish(),
							previousGitSync: z
								.looseObject({
									url: z.string().nullish(),
									projectDirectory: z.string().nullish(),
								})
								.nullish(),
							imports: z
								.array(
									z.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										startedAt: z.json().nullish(),
										completedAt: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										status: z.string().nullish(),
										reason: z.string().nullish(),
										source: z.json().nullish(),
										target: z.json().nullish(),
										site: z.string().nullish(),
										createdBy: z.string().nullish(),
										urls: z
											.looseObject({ location: z.string().nullish() })
											.nullish(),
										pages: z
											.array(
												z.looseObject({
													id: z.string().nullish(),
													sourceURL: z.string().nullish(),
													type: z.string().nullish(),
													status: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
							visitorAuth: z.json().nullish(),
							revision: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							comments: z.number().nullish(),
							changeRequests: z.number().nullish(),
							changeRequestsOpen: z.number().nullish(),
							changeRequestsDraft: z.number().nullish(),
							internal_poweredByV2: z.boolean().nullish(),
							internal_singleWebsocket: z.boolean().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									triggerGitSync: z.boolean().nullish(),
									comment: z.boolean().nullish(),
									merge: z.boolean().nullish(),
									review: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					level: z.json().nullish(),
					redundant: z.boolean().nullish(),
					collection: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									create: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/link-invites/${encodeURIComponent(String(a['inviteId']))}`,
		}),
	),
	'organizationInvites.updateOrganizationInviteById': operation(
		'Update an organization invite',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			inviteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.json(),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					role: z.json().nullish(),
					expiresAt: z.string().nullish(),
					allowedDomains: z.array(z.string()).nullish(),
					redundant: z.boolean().nullish(),
					teamInvitation: z
						.looseObject({
							inviter: z.string().nullish(),
							teams: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										title: z.string().nullish(),
									}),
								)
								.nullish(),
							content: z
								.looseObject({
									type: z.string().nullish(),
									title: z.string().nullish(),
									role: z.json().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					level: z.json().nullish(),
					redundant: z.boolean().nullish(),
					space: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							emoji: z.string().nullish(),
							visibility: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							deletedAt: z.string().nullish(),
							editMode: z.string().nullish(),
							type: z.string().nullish(),
							mergeRules: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									published: z.string().nullish(),
									public: z.string().nullish(),
									icon: z.string().nullish(),
								})
								.nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							language: z.string().nullish(),
							gitSync: z
								.looseObject({
									repoName: z.string().nullish(),
									installationStatus: z.string().nullish(),
									installationProvider: z.string().nullish(),
									integration: z.string().nullish(),
									installationId: z.string().nullish(),
									parentInstallationId: z.string().nullish(),
									url: z.string().nullish(),
									installationProjectDirectory: z.string().nullish(),
									operation: z
										.looseObject({
											state: z.json().nullish(),
											direction: z.json().nullish(),
											startedAt: z.json().nullish(),
											endedAt: z.json().nullish(),
											error: z.string().nullish(),
											errorAction: z.json().nullish(),
										})
										.nullish(),
									operationTimeout: z.int().nullish(),
									updatedAt: z.string().nullish(),
								})
								.nullish(),
							previousGitSync: z
								.looseObject({
									url: z.string().nullish(),
									projectDirectory: z.string().nullish(),
								})
								.nullish(),
							imports: z
								.array(
									z.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										startedAt: z.json().nullish(),
										completedAt: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										status: z.string().nullish(),
										reason: z.string().nullish(),
										source: z.json().nullish(),
										target: z.json().nullish(),
										site: z.string().nullish(),
										createdBy: z.string().nullish(),
										urls: z
											.looseObject({ location: z.string().nullish() })
											.nullish(),
										pages: z
											.array(
												z.looseObject({
													id: z.string().nullish(),
													sourceURL: z.string().nullish(),
													type: z.string().nullish(),
													status: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
							visitorAuth: z.json().nullish(),
							revision: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							comments: z.number().nullish(),
							changeRequests: z.number().nullish(),
							changeRequestsOpen: z.number().nullish(),
							changeRequestsDraft: z.number().nullish(),
							internal_poweredByV2: z.boolean().nullish(),
							internal_singleWebsocket: z.boolean().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									triggerGitSync: z.boolean().nullish(),
									comment: z.boolean().nullish(),
									merge: z.boolean().nullish(),
									review: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					level: z.json().nullish(),
					redundant: z.boolean().nullish(),
					collection: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									create: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/link-invites/${encodeURIComponent(String(a['inviteId']))}`,
			body: a.body,
		}),
	),
	'organizations.deleteOrganizationInviteById': operation(
		'Deletes an organization invite.',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			inviteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/link-invites/${encodeURIComponent(String(a['inviteId']))}`,
			empty: [204, 205],
		}),
	),
	'organizations.joinOrganization': operation(
		'Join an organization',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/join`,
			empty: [204],
		}),
	),
	'billing.getOrganizationAIUsage': operation(
		'Get AI credit usage by AI feature and time period',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				from: z.string().min(1),
				to: z.string().min(1),
				interval: z.enum(['day', 'week', 'month', 'year']).optional(),
			}),
		}),
		z
			.looseObject({
				from: z.string().nullish(),
				to: z.string().nullish(),
				periods: z
					.array(
						z.looseObject({
							date: z.string().nullish(),
							credits: z.number().nullish(),
							features: z
								.array(
									z.looseObject({
										feature: z.string().nullish(),
										credits: z.number().nullish(),
										creditsPercent: z.number().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['periods'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/billing/ai-usage`,
			query: a.query,
			repeat: true,
		}),
	),
	'organizations.searchOrganizationContent': operation(
		'Search content in an organization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				query: z.string().min(1),
				page: z.string().min(1).optional(),
				limit: z.number().optional(),
			}),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							score: z.number().nullish(),
							pages: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/search`,
			query: a.query,
			repeat: true,
		}),
	),
	'changeRequests.listChangeRequestsForOrganization': operation(
		'List all change requests across an entire organization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					status: z
						.array(z.enum(['draft', 'open', 'archived', 'merged']))
						.min(1)
						.optional(),
					creator: z.string().min(1).optional(),
					contributor: z.string().min(1).optional(),
					requestedReviewer: z.string().min(1).optional(),
					site: z.string().min(1).optional(),
					space: z.string().min(1).optional(),
					topic: z.string().min(1).optional(),
					styleguideRun: z.string().min(1).optional(),
					finding: z.enum(['none', 'all']).optional(),
					orderBy: z.enum(['updatedAt', 'createdAt']).optional(),
					linkType: z
						.enum([
							'any',
							'pull-request',
							'github',
							'linear',
							'jira',
							'slack',
							'notion',
							'figma',
						])
						.optional(),
					includeFacets: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							number: z.number().nullish(),
							reverts: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							revertedBy: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							status: z.string().nullish(),
							subject: z.string().nullish(),
							description: z
								.looseObject({
									object: z.string().nullish(),
									data: z
										.looseObject({ schemaVersion: z.int().nullish() })
										.nullish(),
									nodes: z.array(z.json()).nullish(),
									meta: z
										.looseObject({ token: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							mergedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							mergedAt: z.string().nullish(),
							space: z.string().nullish(),
							revision: z.string().nullish(),
							revisionInitial: z.string().nullish(),
							revisionMergedAncestor: z.string().nullish(),
							revisionMerged: z.string().nullish(),
							comments: z.number().nullish(),
							changeCounts: z
								.looseObject({
									pages: z.json().nullish(),
									library: z.json().nullish(),
									blocks: z.json().nullish(),
									blocksOmittedReason: z.string().nullish(),
								})
								.nullish(),
							siteTopic: z
								.looseObject({
									site: z.string().nullish(),
									topic: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFinding: z
								.looseObject({
									site: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFindings: z
								.array(
									z.looseObject({
										site: z.string().nullish(),
										finding: z.string().nullish(),
									}),
								)
								.nullish(),
							styleguide: z
								.looseObject({
									site: z.string().nullish(),
									run: z.string().nullish(),
									changedPages: z.number().nullish(),
									checkedAt: z.json().nullish(),
								})
								.nullish(),
							outdated: z.boolean().nullish(),
							imports: z.array(z.json()).nullish(),
							links: z.array(z.json()).nullish(),
							urls: z
								.looseObject({
									app: z.string().nullish(),
									location: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				facets: z
					.looseObject({ linkTypes: z.array(z.string()).nullish() })
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/change-requests`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaces.listSpacesInOrganizationById': operation(
		'List all spaces in an organization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							emoji: z.string().nullish(),
							visibility: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							deletedAt: z.string().nullish(),
							editMode: z.string().nullish(),
							type: z.string().nullish(),
							mergeRules: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									published: z.string().nullish(),
									public: z.string().nullish(),
									icon: z.json().nullish(),
								})
								.nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							language: z.string().nullish(),
							gitSync: z
								.looseObject({
									repoName: z.string().nullish(),
									installationStatus: z.json().nullish(),
									installationProvider: z.json().nullish(),
									integration: z.string().nullish(),
									installationId: z.string().nullish(),
									parentInstallationId: z.string().nullish(),
									url: z.string().nullish(),
									installationProjectDirectory: z.string().nullish(),
									operation: z
										.looseObject({
											state: z.json().nullish(),
											direction: z.json().nullish(),
											startedAt: z.json().nullish(),
											endedAt: z.json().nullish(),
											error: z.string().nullish(),
											errorAction: z.json().nullish(),
										})
										.nullish(),
									operationTimeout: z.int().nullish(),
									updatedAt: z.json().nullish(),
								})
								.nullish(),
							previousGitSync: z
								.looseObject({
									url: z.string().nullish(),
									projectDirectory: z.string().nullish(),
								})
								.nullish(),
							imports: z.array(z.json()).nullish(),
							visitorAuth: z.json().nullish(),
							revision: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							comments: z.number().nullish(),
							changeRequests: z.number().nullish(),
							changeRequestsOpen: z.number().nullish(),
							changeRequestsDraft: z.number().nullish(),
							internal_poweredByV2: z.boolean().nullish(),
							internal_singleWebsocket: z.boolean().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									triggerGitSync: z.boolean().nullish(),
									comment: z.boolean().nullish(),
									merge: z.boolean().nullish(),
									review: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/spaces`,
			query: a.query,
			repeat: true,
		}),
	),
	'spaces.createSpace': operation(
		'Create a new documentation space in an organization',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					title: z.string().min(1).optional(),
					emoji: z.string().min(1).optional(),
					parent: z.string().min(1).optional(),
					language: z
						.enum([
							'en',
							'fr',
							'de',
							'es',
							'it',
							'pt',
							'pt-br',
							'ru',
							'ja',
							'zh',
							'zh-tw',
							'yue',
							'ko',
							'ar',
							'hi',
							'nl',
							'pl',
							'tr',
							'sv',
							'no',
							'da',
							'fi',
							'el',
							'cs',
							'hu',
							'ro',
							'th',
							'vi',
							'id',
							'ms',
							'he',
							'uk',
							'sk',
							'bg',
							'hr',
							'lt',
							'lv',
							'et',
							'sl',
							'fr-ca',
							'es-mx',
							'es-419',
							'is',
						])
						.optional(),
					editMode: z.enum(['live', 'locked']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				emoji: z.string().nullish(),
				visibility: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				deletedAt: z.string().nullish(),
				editMode: z.string().nullish(),
				type: z.string().nullish(),
				mergeRules: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						public: z.string().nullish(),
						icon: z.string().nullish(),
					})
					.nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				language: z.string().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				previousGitSync: z
					.looseObject({
						url: z.string().nullish(),
						projectDirectory: z.string().nullish(),
					})
					.nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				visitorAuth: z.json().nullish(),
				revision: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				comments: z.number().nullish(),
				changeRequests: z.number().nullish(),
				changeRequestsOpen: z.number().nullish(),
				changeRequestsDraft: z.number().nullish(),
				internal_poweredByV2: z.boolean().nullish(),
				internal_singleWebsocket: z.boolean().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						triggerGitSync: z.boolean().nullish(),
						comment: z.boolean().nullish(),
						merge: z.boolean().nullish(),
						review: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/spaces`,
			body: a.body,
		}),
	),
	'collections.listCollectionsInOrganizationById': operation(
		'List all collections',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					nested: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									create: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/collections`,
			query: a.query,
			repeat: true,
		}),
	),
	'collections.createCollection': operation(
		'Create a collection',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					title: z.string().min(1).optional(),
					parent: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						create: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/collections`,
			body: a.body,
		}),
	),
	'integrations.listOrganizationIntegrations': operation(
		'List all public integrations along with private ones trusted by the specific org.',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					search: z.string().min(1).optional(),
					category: z
						.enum([
							'analytics',
							'collaboration',
							'content',
							'marketing',
							'visitor-auth',
							'other',
						])
						.optional(),
					blockDomain: z.string().min(1).optional(),
					blocks: z.boolean().optional(),
					contentSources: z.boolean().optional(),
					owner: z.string().min(1).optional(),
					scope: z
						.enum([
							'space:content:read',
							'space:content:write',
							'space:metadata:read',
							'space:metadata:write',
							'space:git:sync',
							'page:feedback:read',
							'site:metadata:read',
							'site:views:read',
							'site:script:inject',
							'site:script:cookies',
							'site:visitor:auth',
							'site:visitor:claims',
							'site:url:query',
							'site:adaptive:read',
							'site:adaptive:write',
							'conversations:ingest',
							'openapi:read',
							'openapi:write',
						])
						.optional(),
					target: z.enum(['all', 'site', 'space', 'organization']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							name: z.string().nullish(),
							version: z.number().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							summary: z.string().nullish(),
							previewImages: z.array(z.string()).nullish(),
							target: z.string().nullish(),
							verified: z.boolean().nullish(),
							visibility: z.string().nullish(),
							scopes: z.array(z.json()).nullish(),
							categories: z.array(z.json()).nullish(),
							blocks: z.array(z.json()).nullish(),
							contentSources: z.array(z.json()).nullish(),
							configurations: z
								.looseObject({
									account: z.json().nullish(),
									space: z.json().nullish(),
									site: z.json().nullish(),
								})
								.nullish(),
							externalLinks: z
								.array(
									z.looseObject({
										url: z.json().nullish(),
										label: z.string().nullish(),
									}),
								)
								.nullish(),
							owner: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									createdAt: z.json().nullish(),
									emailDomains: z.json().nullish(),
									hostname: z.json().nullish(),
									type: z.json().nullish(),
									useCase: z.json().nullish(),
									communityType: z.json().nullish(),
									defaultRole: z.json().nullish(),
									defaultContent: z.json().nullish(),
									sso: z.boolean().nullish(),
									ssoPreference: z.boolean().nullish(),
									ssoRequired: z.boolean().nullish(),
									mfa: z.boolean().nullish(),
									allowPersonalAPITokens: z.boolean().nullish(),
									mfaRequired: z.boolean().nullish(),
									ai: z.boolean().nullish(),
									aiPreference: z.boolean().nullish(),
									aiSettings: z.json().nullish(),
									aiPaused: z.boolean().nullish(),
									inviteLinks: z.boolean().nullish(),
									organizationInviteLinks: z.boolean().nullish(),
									auditLogs: z.boolean().nullish(),
									plan: z.json().nullish(),
									billing: z.json().nullish(),
									mergeRules: z.json().nullish(),
									supportCost: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											app: z.string().nullish(),
											logo: z.json().nullish(),
										})
										.nullish(),
									trial: z
										.looseObject({
											status: z.json().nullish(),
											count: z.int().nullish(),
											endDate: z.json().nullish(),
											decision: z.string().nullish(),
										})
										.nullish(),
									customHostname: z.string().nullish(),
									blocked: z
										.looseObject({
											source: z.json().nullish(),
											reason: z.json().nullish(),
										})
										.nullish(),
									permissions: z
										.looseObject({
											view: z.boolean().nullish(),
											access: z.boolean().nullish(),
											admin: z.boolean().nullish(),
											ownTeam: z.boolean().nullish(),
											createContent: z.boolean().nullish(),
											createOpenAPISpec: z.boolean().nullish(),
											viewBilling: z.boolean().nullish(),
											listMembers: z.boolean().nullish(),
											listTeams: z.boolean().nullish(),
											listIntegrations: z.boolean().nullish(),
											listInstallations: z.boolean().nullish(),
											installIntegration: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									icon: z.string().nullish(),
									app: z.string().nullish(),
									assets: z.string().nullish(),
									publicEndpoint: z.string().nullish(),
									publicContentEndpoint: z.string().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({ admin: z.boolean().nullish() })
								.nullish(),
							contentSecurityPolicy: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/integrations`,
			query: a.query,
			repeat: true,
		}),
	),
	'integrations.getOrganizationIntegrationStatus': operation(
		'Get the status of an integration',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			integrationName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({ status: z.string().nullish() })
			.refine((a) => a['status'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/integrations/${encodeURIComponent(String(a['integrationName']))}/installation_status`,
		}),
	),
	'integrations.listOrganizationInstallations': operation(
		'List all integration installations',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					search: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							installation: z
								.looseObject({
									id: z.string().nullish(),
									status: z.json().nullish(),
									space_selection: z.json().nullish(),
									site_selection: z.json().nullish(),
									spaces: z.number().nullish(),
									configuration: z.json().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											app: z.string().nullish(),
											publicEndpoint: z.string().nullish(),
											publicContentEndpoint: z.string().nullish(),
										})
										.nullish(),
									externalIds: z.json().nullish(),
									target: z.json().nullish(),
									network: z.json().nullish(),
								})
								.nullish(),
							integration: z
								.looseObject({
									object: z.string().nullish(),
									name: z.string().nullish(),
									version: z.number().nullish(),
									title: z.json().nullish(),
									description: z.json().nullish(),
									summary: z.json().nullish(),
									previewImages: z.array(z.string()).nullish(),
									target: z.json().nullish(),
									verified: z.boolean().nullish(),
									visibility: z.json().nullish(),
									scopes: z.json().nullish(),
									categories: z.json().nullish(),
									blocks: z.json().nullish(),
									contentSources: z.array(z.json()).nullish(),
									configurations: z.json().nullish(),
									externalLinks: z.json().nullish(),
									owner: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											icon: z.string().nullish(),
											app: z.string().nullish(),
											assets: z.string().nullish(),
											publicEndpoint: z.string().nullish(),
											publicContentEndpoint: z.string().nullish(),
										})
										.nullish(),
									permissions: z
										.looseObject({ admin: z.boolean().nullish() })
										.nullish(),
									contentSecurityPolicy: z.json().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/installations`,
			query: a.query,
			repeat: true,
		}),
	),
	'integrations.listOrganizationIntegrationsStatus': operation(
		'List all integration statuses',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					target: z.enum(['organization', 'space', 'site']).optional(),
					site: z.string().min(1).optional(),
					space: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							status: z.string().nullish(),
							integration: z
								.looseObject({
									object: z.string().nullish(),
									name: z.string().nullish(),
									version: z.number().nullish(),
									title: z.json().nullish(),
									description: z.json().nullish(),
									summary: z.json().nullish(),
									previewImages: z.array(z.string()).nullish(),
									target: z.json().nullish(),
									verified: z.boolean().nullish(),
									visibility: z.json().nullish(),
									scopes: z.json().nullish(),
									categories: z.json().nullish(),
									blocks: z.json().nullish(),
									contentSources: z.array(z.json()).nullish(),
									configurations: z.json().nullish(),
									externalLinks: z.json().nullish(),
									owner: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											icon: z.string().nullish(),
											app: z.string().nullish(),
											assets: z.string().nullish(),
											publicEndpoint: z.string().nullish(),
											publicContentEndpoint: z.string().nullish(),
										})
										.nullish(),
									permissions: z
										.looseObject({ admin: z.boolean().nullish() })
										.nullish(),
									contentSecurityPolicy: z.json().nullish(),
								})
								.nullish(),
							target: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/integrations/installations-status`,
			query: a.query,
			repeat: true,
		}),
	),
	'sso.listSAMLProvidersInOrganizationById': operation(
		'List all SAML providers',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							label: z.string().nullish(),
							ssoURL: z.string().nullish(),
							entityID: z.string().nullish(),
							certificate: z.string().nullish(),
							defaultTeam: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									members: z.int().nullish(),
									spaces: z.number().nullish(),
									createdAt: z.json().nullish(),
									directoryManagedBy: z.string().nullish(),
									permissions: z
										.looseObject({
											admin: z.boolean().nullish(),
											view: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							defaultTeamFromDomain: z.boolean().nullish(),
							defaultRole: z.json().nullish(),
							createdAt: z.string().nullish(),
							status: z.string().nullish(),
							domains: z.array(z.json()).nullish(),
							service: z
								.looseObject({
									acsURL: z.string().nullish(),
									startURL: z.string().nullish(),
									entityID: z.json().nullish(),
								})
								.nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/saml`,
			query: a.query,
			repeat: true,
		}),
	),
	'sso.createOrganizationSAMLProvider': operation(
		'Create a new SAML provider',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				label: z.string().min(1),
				entityID: z.string().min(1).optional(),
				certificate: z.string().min(1).optional(),
				ssoURL: z.string().min(1).optional(),
				defaultTeam: z.string().min(1).optional(),
				defaultTeamFromDomain: z.boolean().optional(),
				defaultRole: z.json().optional(),
				domains: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				label: z.string().nullish(),
				ssoURL: z.string().nullish(),
				entityID: z.string().nullish(),
				certificate: z.string().nullish(),
				defaultTeam: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						title: z.string().nullish(),
						members: z.int().nullish(),
						spaces: z.number().nullish(),
						createdAt: z.string().nullish(),
						directoryManagedBy: z.string().nullish(),
						permissions: z
							.looseObject({
								admin: z.boolean().nullish(),
								view: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				defaultTeamFromDomain: z.boolean().nullish(),
				defaultRole: z.json().nullish(),
				createdAt: z.string().nullish(),
				status: z.string().nullish(),
				domains: z
					.array(
						z.looseObject({
							domain: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
				service: z
					.looseObject({
						acsURL: z.string().nullish(),
						startURL: z.string().nullish(),
						entityID: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/saml`,
			body: a.body,
		}),
	),
	'sso.getOrganizationSAMLProviderById': operation(
		'Get a SAML provider by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			samlProviderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				label: z.string().nullish(),
				ssoURL: z.string().nullish(),
				entityID: z.string().nullish(),
				certificate: z.string().nullish(),
				defaultTeam: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						title: z.string().nullish(),
						members: z.int().nullish(),
						spaces: z.number().nullish(),
						createdAt: z.string().nullish(),
						directoryManagedBy: z.string().nullish(),
						permissions: z
							.looseObject({
								admin: z.boolean().nullish(),
								view: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				defaultTeamFromDomain: z.boolean().nullish(),
				defaultRole: z.json().nullish(),
				createdAt: z.string().nullish(),
				status: z.string().nullish(),
				domains: z
					.array(
						z.looseObject({
							domain: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
				service: z
					.looseObject({
						acsURL: z.string().nullish(),
						startURL: z.string().nullish(),
						entityID: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/saml/${encodeURIComponent(String(a['samlProviderId']))}`,
		}),
	),
	'sso.updateOrganizationSAMLProvider': operation(
		'Update a SAML provider',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			samlProviderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				label: z.string().min(1).optional(),
				entityID: z.string().min(1).optional(),
				certificate: z.string().min(1).optional(),
				ssoURL: z.string().min(1).optional(),
				defaultTeam: z.string().min(1).optional(),
				defaultTeamFromDomain: z.boolean().optional(),
				defaultRole: z.json().optional(),
				domains: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				label: z.string().nullish(),
				ssoURL: z.string().nullish(),
				entityID: z.string().nullish(),
				certificate: z.string().nullish(),
				defaultTeam: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						title: z.string().nullish(),
						members: z.int().nullish(),
						spaces: z.number().nullish(),
						createdAt: z.string().nullish(),
						directoryManagedBy: z.string().nullish(),
						permissions: z
							.looseObject({
								admin: z.boolean().nullish(),
								view: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				defaultTeamFromDomain: z.boolean().nullish(),
				defaultRole: z.json().nullish(),
				createdAt: z.string().nullish(),
				status: z.string().nullish(),
				domains: z
					.array(
						z.looseObject({
							domain: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
				service: z
					.looseObject({
						acsURL: z.string().nullish(),
						startURL: z.string().nullish(),
						entityID: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/saml/${encodeURIComponent(String(a['samlProviderId']))}`,
			body: a.body,
		}),
	),
	'sso.deleteOrganizationSAMLProvider': operation(
		'Delete a SAML provider',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			samlProviderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/saml/${encodeURIComponent(String(a['samlProviderId']))}`,
			empty: [204, 205],
		}),
	),
	'sso.listSSOProviderLoginsInOrganization': operation(
		'List all SSO provider login infos',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							label: z.string().nullish(),
							startURL: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sso`,
		}),
	),
	'organizationAsk.askInOrganization': operation(
		'Ask a question in an organization',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					details: z.boolean().optional(),
				})
				.optional(),
			body: z.looseObject({
				query: z.string().min(1),
				previousQueries: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				answer: z
					.looseObject({
						answer: z.json().nullish(),
						followupQuestions: z.array(z.string()).nullish(),
						sources: z.array(z.json()).nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['answer'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/ask`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'organizationAsk.getRecommendedQuestionsInOrganization': operation(
		'List recommended questions to ask in an organization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({ questions: z.array(z.string()).nullish() })
			.refine((a) => a['questions'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/ask/questions`,
		}),
	),
	'openapi.listOpenAPISpecs': operation(
		'List all OpenAPI spec',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					site: z.string().min(1).optional(),
					search: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							slug: z.string().nullish(),
							site: z.string().nullish(),
							processingState: z.json().nullish(),
							visibility: z.string().nullish(),
							lastVersion: z.string().nullish(),
							lastProcessedAt: z.string().nullish(),
							lastProcessErrorCode: z.json().nullish(),
							lastProcessedErrors: z.array(z.json()).nullish(),
							lastProcessedErrorCount: z.int().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									edit: z.boolean().nullish(),
								})
								.nullish(),
							urls: z
								.looseObject({
									location: z.json().nullish(),
									app: z.json().nullish(),
									published: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi`,
			query: a.query,
			repeat: true,
		}),
	),
	'openapi.createOpenAPISpec': operation(
		'Create an OpenAPI spec',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				slug: z.string().min(1),
				source: z.json(),
				site: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				slug: z.string().nullish(),
				site: z.string().nullish(),
				processingState: z.json().nullish(),
				visibility: z.string().nullish(),
				lastVersion: z.string().nullish(),
				lastProcessedAt: z.string().nullish(),
				lastProcessErrorCode: z.json().nullish(),
				lastProcessedErrors: z
					.array(
						z.looseObject({
							message: z.string().nullish(),
							code: z.string().nullish(),
						}),
					)
					.nullish(),
				lastProcessedErrorCount: z.int().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
					})
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi`,
			body: a.body,
		}),
	),
	'openapi.getOpenAPISpecBySlug': operation(
		'Get an OpenAPI spec by its slug',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				slug: z.string().nullish(),
				site: z.string().nullish(),
				processingState: z.json().nullish(),
				visibility: z.string().nullish(),
				lastVersion: z.string().nullish(),
				lastProcessedAt: z.string().nullish(),
				lastProcessErrorCode: z.json().nullish(),
				lastProcessedErrors: z
					.array(
						z.looseObject({
							message: z.string().nullish(),
							code: z.string().nullish(),
						}),
					)
					.nullish(),
				lastProcessedErrorCount: z.int().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
					})
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}`,
		}),
	),
	'openapi.createOrUpdateOpenAPISpecBySlug': operation(
		'Create or update an OpenAPI spec',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				source: z.json(),
				site: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				slug: z.string().nullish(),
				site: z.string().nullish(),
				processingState: z.json().nullish(),
				visibility: z.string().nullish(),
				lastVersion: z.string().nullish(),
				lastProcessedAt: z.string().nullish(),
				lastProcessErrorCode: z.json().nullish(),
				lastProcessedErrors: z
					.array(
						z.looseObject({
							message: z.string().nullish(),
							code: z.string().nullish(),
						}),
					)
					.nullish(),
				lastProcessedErrorCount: z.int().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
					})
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}`,
			body: a.body,
		}),
	),
	'openapi.updateOpenAPISpecBySlug': operation(
		'Update OpenAPI spec visibility',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ visibility: z.enum(['private', 'public']) }),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				slug: z.string().nullish(),
				site: z.string().nullish(),
				processingState: z.json().nullish(),
				visibility: z.string().nullish(),
				lastVersion: z.string().nullish(),
				lastProcessedAt: z.string().nullish(),
				lastProcessErrorCode: z.json().nullish(),
				lastProcessedErrors: z
					.array(
						z.looseObject({
							message: z.string().nullish(),
							code: z.string().nullish(),
						}),
					)
					.nullish(),
				lastProcessedErrorCount: z.int().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
					})
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}`,
			body: a.body,
		}),
	),
	'openapi.deleteOpenAPISpecBySlug': operation(
		'Delete an OpenAPI spec',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}`,
			empty: [204, 205],
		}),
	),
	'openapiVersions.listOpenAPISpecVersions': operation(
		'List all OpenAPI spec versions',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							createdAt: z.string().nullish(),
							url: z.string().nullish(),
							infoVersion: z.string().nullish(),
							urls: z.looseObject({ location: z.json().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}/versions`,
			query: a.query,
			repeat: true,
		}),
	),
	'openapiVersions.getLatestOpenAPISpecVersion': operation(
		'Get the latest OpenAPI spec version',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				url: z.string().nullish(),
				infoVersion: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}/versions/latest`,
		}),
	),
	'openapiVersions.getLatestOpenAPISpecVersionContent': operation(
		'Get the latest OpenAPI spec version content',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				filesystem: z.json().nullish(),
				urls: z
					.looseObject({
						source: z.string().nullish(),
						public: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['filesystem'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}/versions/latest/content`,
		}),
	),
	'openapiVersions.getLatestOpenAPISpecVersionContentRaw': operation(
		'Get the raw content of the latest OpenAPI spec version',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({ text: z.string().nullish(), format: z.string().nullish() })
			.refine((a) => a['text'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}/versions/latest/content/raw`,
		}),
	),
	'openapiVersions.getOpenAPISpecVersionById': operation(
		'Get an OpenAPI spec version by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				url: z.string().nullish(),
				infoVersion: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}/versions/${encodeURIComponent(String(a['versionId']))}`,
		}),
	),
	'openapiVersions.getOpenAPISpecVersionContentById': operation(
		'Get an OpenAPI spec version content by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				filesystem: z.json().nullish(),
				urls: z
					.looseObject({
						source: z.string().nullish(),
						public: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['filesystem'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}/versions/${encodeURIComponent(String(a['versionId']))}/content`,
		}),
	),
	'organizations.getOrganizationAgentInstructions': operation(
		'Get Docs agent instructions for an organization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				instructions: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
				updatedBy: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/agent-instructions`,
		}),
	),
	'organizations.updateOrganizationAgentInstructions': operation(
		'Update Docs agent instructions for an organization',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				instructions: z.looseObject({
					object: z.enum(['document']),
					data: z.looseObject({ schemaVersion: z.int().optional() }),
					nodes: z.array(z.json()).min(1),
					meta: z.looseObject({ token: z.string().optional() }).optional(),
				}),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				instructions: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
				updatedBy: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/agent-instructions`,
			body: a.body,
		}),
	),
	'organizations.listOrganizationAgentConversations': operation(
		'List AI agent conversations in an organization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							shared: z.boolean().nullish(),
							changeRequest: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/agent/conversations`,
			query: a.query,
			repeat: true,
		}),
	),
	'organizations.provisionOrganizationAgentConversation': operation(
		'Provision an AI agent conversation in an organization',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			conversationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/agent/conversations/${encodeURIComponent(String(a['conversationId']))}`,
			empty: [204],
		}),
	),
	'organizations.updateOrganizationAgentConversation': operation(
		'Update an AI agent conversation in an organization',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			conversationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ title: z.string().min(1) }),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				shared: z.boolean().nullish(),
				changeRequest: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/agent/conversations/${encodeURIComponent(String(a['conversationId']))}`,
			body: a.body,
		}),
	),
	'organizations.deleteOrganizationAgentConversation': operation(
		'Delete an agent conversation in an organization',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			conversationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/agent/conversations/${encodeURIComponent(String(a['conversationId']))}`,
			empty: [205],
		}),
	),
	'translations.listTranslations': operation(
		'List all the translations',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							status: z.string().nullish(),
							source: z
								.looseObject({
									space: z.string().nullish(),
									language: z.json().nullish(),
								})
								.nullish(),
							language: z.string().nullish(),
							instructions: z
								.looseObject({
									object: z.string().nullish(),
									data: z
										.looseObject({ schemaVersion: z.int().nullish() })
										.nullish(),
									nodes: z.array(z.json()).nullish(),
									meta: z
										.looseObject({ token: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							result: z
								.looseObject({
									space: z.string().nullish(),
									revision: z.string().nullish(),
									language: z.json().nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							stats: z
								.looseObject({
									runs: z.int().nullish(),
									totalWords: z.int().nullish(),
									totalPages: z.int().nullish(),
									totalDuration: z.int().nullish(),
									latestRunDuration: z.int().nullish(),
									latestPages: z.int().nullish(),
									latestWords: z.int().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									edit: z.boolean().nullish(),
								})
								.nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/translations`,
			query: a.query,
			repeat: true,
		}),
	),
	'translations.createTranslation': operation(
		'Create a translation',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				source: z.looseObject({
					space: z.string(),
					language: z.enum([
						'en',
						'fr',
						'de',
						'es',
						'it',
						'pt',
						'pt-br',
						'ru',
						'ja',
						'zh',
						'zh-tw',
						'yue',
						'ko',
						'ar',
						'hi',
						'nl',
						'pl',
						'tr',
						'sv',
						'no',
						'da',
						'fi',
						'el',
						'cs',
						'hu',
						'ro',
						'th',
						'vi',
						'id',
						'ms',
						'he',
						'uk',
						'sk',
						'bg',
						'hr',
						'lt',
						'lv',
						'et',
						'sl',
						'fr-ca',
						'es-mx',
						'es-419',
						'is',
					]),
				}),
				language: z.enum([
					'en',
					'fr',
					'de',
					'es',
					'it',
					'pt',
					'pt-br',
					'ru',
					'ja',
					'zh',
					'zh-tw',
					'yue',
					'ko',
					'ar',
					'hi',
					'nl',
					'pl',
					'tr',
					'sv',
					'no',
					'da',
					'fi',
					'el',
					'cs',
					'hu',
					'ro',
					'th',
					'vi',
					'id',
					'ms',
					'he',
					'uk',
					'sk',
					'bg',
					'hr',
					'lt',
					'lv',
					'et',
					'sl',
					'fr-ca',
					'es-mx',
					'es-419',
					'is',
				]),
				instructions: z
					.looseObject({
						object: z.enum(['document']),
						data: z.looseObject({ schemaVersion: z.int().optional() }),
						nodes: z.array(z.json()).min(1),
						meta: z.looseObject({ token: z.string().optional() }).optional(),
					})
					.optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				status: z.string().nullish(),
				source: z
					.looseObject({
						space: z.string().nullish(),
						language: z.string().nullish(),
					})
					.nullish(),
				language: z.string().nullish(),
				instructions: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				result: z
					.looseObject({
						space: z.string().nullish(),
						revision: z.string().nullish(),
						language: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				stats: z
					.looseObject({
						runs: z.int().nullish(),
						totalWords: z.int().nullish(),
						totalPages: z.int().nullish(),
						totalDuration: z.int().nullish(),
						latestRunDuration: z.int().nullish(),
						latestPages: z.int().nullish(),
						latestWords: z.int().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/translations`,
			body: a.body,
		}),
	),
	'translations.getTranslation': operation(
		'Get a translation by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			translationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				status: z.string().nullish(),
				source: z
					.looseObject({
						space: z.string().nullish(),
						language: z.string().nullish(),
					})
					.nullish(),
				language: z.string().nullish(),
				instructions: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				result: z
					.looseObject({
						space: z.string().nullish(),
						revision: z.string().nullish(),
						language: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				stats: z
					.looseObject({
						runs: z.int().nullish(),
						totalWords: z.int().nullish(),
						totalPages: z.int().nullish(),
						totalDuration: z.int().nullish(),
						latestRunDuration: z.int().nullish(),
						latestPages: z.int().nullish(),
						latestWords: z.int().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/translations/${encodeURIComponent(String(a['translationId']))}`,
		}),
	),
	'translations.updateTranslation': operation(
		'Update a translation',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			translationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				instructions: z.looseObject({
					object: z.enum(['document']),
					data: z.looseObject({ schemaVersion: z.int().optional() }),
					nodes: z.array(z.json()).min(1),
					meta: z.looseObject({ token: z.string().optional() }).optional(),
				}),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				status: z.string().nullish(),
				source: z
					.looseObject({
						space: z.string().nullish(),
						language: z.string().nullish(),
					})
					.nullish(),
				language: z.string().nullish(),
				instructions: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				result: z
					.looseObject({
						space: z.string().nullish(),
						revision: z.string().nullish(),
						language: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				stats: z
					.looseObject({
						runs: z.int().nullish(),
						totalWords: z.int().nullish(),
						totalPages: z.int().nullish(),
						totalDuration: z.int().nullish(),
						latestRunDuration: z.int().nullish(),
						latestPages: z.int().nullish(),
						latestWords: z.int().nullish(),
					})
					.nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						edit: z.boolean().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/translations/${encodeURIComponent(String(a['translationId']))}`,
			body: a.body,
		}),
	),
	'translations.deleteTranslation': operation(
		'Delete a translation',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			translationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/translations/${encodeURIComponent(String(a['translationId']))}`,
			empty: [204, 205],
		}),
	),
	'translations.runTranslation': operation(
		'Run a translation again',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			translationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/translations/${encodeURIComponent(String(a['translationId']))}/run`,
			empty: [204],
		}),
	),
	'glossary.listGlossaryEntries': operation(
		'List glossary entries',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					orderBy: z
						.enum([
							'en',
							'fr',
							'de',
							'es',
							'it',
							'pt',
							'pt-br',
							'ru',
							'ja',
							'zh',
							'zh-tw',
							'yue',
							'ko',
							'ar',
							'hi',
							'nl',
							'pl',
							'tr',
							'sv',
							'no',
							'da',
							'fi',
							'el',
							'cs',
							'hu',
							'ro',
							'th',
							'vi',
							'id',
							'ms',
							'he',
							'uk',
							'sk',
							'bg',
							'hr',
							'lt',
							'lv',
							'et',
							'sl',
							'fr-ca',
							'es-mx',
							'es-419',
							'is',
						])
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							translations: z.json().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/translations-glossary`,
			query: a.query,
			repeat: true,
		}),
	),
	'glossary.updateGlossaryEntries': operation(
		'Update glossary entries',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ operations: z.array(z.json()).min(1) }),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/translations-glossary`,
			body: a.body,
			empty: [204],
		}),
	),
	'glossary.getGlossaryEntry': operation(
		'Get a glossary entry by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			glossaryEntryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				translations: z.json().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/translations-glossary/${encodeURIComponent(String(a['glossaryEntryId']))}`,
		}),
	),
	'imports.listImportRuns': operation(
		'List the import runs of an organization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					space: z.string().min(1).optional(),
					changeRequest: z.string().min(1).optional(),
					site: z.string().min(1).optional(),
					status: z
						.enum([
							'active',
							'pending',
							'in-progress',
							'completed',
							'failed',
							'cancelled',
						])
						.optional(),
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/org/${encodeURIComponent(String(a['organizationId']))}/imports`,
			query: a.query,
			repeat: true,
		}),
	),
	'imports.startImportRun': operation(
		'Import content into a space from a website',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				source: z.json(),
				target: z.looseObject({
					space: z.string(),
					changeRequest: z.string().optional(),
					page: z.string().optional(),
				}),
				site: z.string().min(1).optional(),
				enhance: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				startedAt: z.string().nullish(),
				completedAt: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				status: z.string().nullish(),
				reason: z.string().nullish(),
				source: z.json().nullish(),
				target: z
					.looseObject({
						space: z.string().nullish(),
						changeRequest: z.string().nullish(),
						page: z.string().nullish(),
					})
					.nullish(),
				site: z.string().nullish(),
				createdBy: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				pages: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							sourceURL: z.string().nullish(),
							type: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/org/${encodeURIComponent(String(a['organizationId']))}/imports`,
			body: a.body,
		}),
	),
	'imports.getImportRun': operation(
		'Get an import run',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			importRunId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				startedAt: z.string().nullish(),
				completedAt: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				status: z.string().nullish(),
				reason: z.string().nullish(),
				source: z.json().nullish(),
				target: z
					.looseObject({
						space: z.string().nullish(),
						changeRequest: z.string().nullish(),
						page: z.string().nullish(),
					})
					.nullish(),
				site: z.string().nullish(),
				createdBy: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				pages: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							sourceURL: z.string().nullish(),
							type: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/org/${encodeURIComponent(String(a['organizationId']))}/imports/${encodeURIComponent(String(a['importRunId']))}`,
		}),
	),
	'imports.cancelImportRun': operation(
		'Cancel an import run',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			importRunId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				startedAt: z.string().nullish(),
				completedAt: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				status: z.string().nullish(),
				reason: z.string().nullish(),
				source: z.json().nullish(),
				target: z
					.looseObject({
						space: z.string().nullish(),
						changeRequest: z.string().nullish(),
						page: z.string().nullish(),
					})
					.nullish(),
				site: z.string().nullish(),
				createdBy: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				pages: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							sourceURL: z.string().nullish(),
							type: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/org/${encodeURIComponent(String(a['organizationId']))}/imports/${encodeURIComponent(String(a['importRunId']))}/cancel`,
		}),
	),
	'sites.listSites': operation(
		'List all documentation sites in an organization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					space: z.string().min(1).optional(),
					title: z.string().min(1).optional(),
					published: z.boolean().optional(),
					type: z
						.array(z.enum(['basic', 'premium', 'ultimate', 'sponsored']))
						.min(1)
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							type: z.string().nullish(),
							appliedType: z.string().nullish(),
							unpublishedBy: z.string().nullish(),
							title: z.string().nullish(),
							icon: z.json().nullish(),
							hostname: z.string().nullish(),
							basename: z.string().nullish(),
							proxy: z
								.looseObject({
									origin: z.json().nullish(),
									target: z.string().nullish(),
								})
								.nullish(),
							visibility: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									create: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
									viewAdaptiveSchema: z.boolean().nullish(),
									editAdaptiveSchema: z.boolean().nullish(),
								})
								.nullish(),
							publicChangeRequestPreviews: z.boolean().nullish(),
							published: z.boolean().nullish(),
							siteSpaces: z.number().nullish(),
							gitSync: z
								.looseObject({
									repoName: z.string().nullish(),
									installationStatus: z.json().nullish(),
									installationProvider: z.json().nullish(),
									integration: z.string().nullish(),
									installationId: z.string().nullish(),
									parentInstallationId: z.string().nullish(),
									url: z.string().nullish(),
									installationProjectDirectory: z.string().nullish(),
									operation: z
										.looseObject({
											state: z.json().nullish(),
											direction: z.json().nullish(),
											startedAt: z.json().nullish(),
											endedAt: z.json().nullish(),
											error: z.string().nullish(),
											errorAction: z.json().nullish(),
										})
										.nullish(),
									operationTimeout: z.int().nullish(),
									updatedAt: z.json().nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							lastScanAt: z.string().nullish(),
							adaptiveContent: z
								.looseObject({ enabled: z.boolean().nullish() })
								.nullish(),
							ads: z.json().nullish(),
							styleguide: z
								.looseObject({
									kind: z.string().nullish(),
									space: z.string().nullish(),
								})
								.nullish(),
							features: z.array(z.json()).nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									published: z.string().nullish(),
									preview: z.string().nullish(),
									login: z.string().nullish(),
									logout: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.createSite': operation(
		'Create a new documentation site in an organization',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					type: z
						.enum(['basic', 'premium', 'ultimate', 'sponsored'])
						.optional(),
					title: z.string().min(1).optional(),
					visibility: z
						.enum(['public', 'unlisted', 'share-link', 'visitor-auth'])
						.optional(),
					spaces: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				type: z.string().nullish(),
				appliedType: z.string().nullish(),
				unpublishedBy: z.string().nullish(),
				title: z.string().nullish(),
				icon: z.json().nullish(),
				hostname: z.string().nullish(),
				basename: z.string().nullish(),
				proxy: z
					.looseObject({
						origin: z.string().nullish(),
						target: z.string().nullish(),
					})
					.nullish(),
				visibility: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						create: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
						viewAdaptiveSchema: z.boolean().nullish(),
						editAdaptiveSchema: z.boolean().nullish(),
					})
					.nullish(),
				publicChangeRequestPreviews: z.boolean().nullish(),
				published: z.boolean().nullish(),
				siteSpaces: z.number().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				lastScanAt: z.string().nullish(),
				adaptiveContent: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				ads: z.json().nullish(),
				styleguide: z
					.looseObject({
						kind: z.string().nullish(),
						space: z.string().nullish(),
					})
					.nullish(),
				features: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							plan: z.string().nullish(),
							frozen: z.boolean().nullish(),
							customizations: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						preview: z.string().nullish(),
						login: z.string().nullish(),
						logout: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites`,
			body: a.body,
		}),
	),
	'sites.getSiteById': operation(
		'Get a documentation site by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				type: z.string().nullish(),
				appliedType: z.string().nullish(),
				unpublishedBy: z.string().nullish(),
				title: z.string().nullish(),
				icon: z.json().nullish(),
				hostname: z.string().nullish(),
				basename: z.string().nullish(),
				proxy: z
					.looseObject({
						origin: z.string().nullish(),
						target: z.string().nullish(),
					})
					.nullish(),
				visibility: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						create: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
						viewAdaptiveSchema: z.boolean().nullish(),
						editAdaptiveSchema: z.boolean().nullish(),
					})
					.nullish(),
				publicChangeRequestPreviews: z.boolean().nullish(),
				published: z.boolean().nullish(),
				siteSpaces: z.number().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				lastScanAt: z.string().nullish(),
				adaptiveContent: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				ads: z.json().nullish(),
				styleguide: z
					.looseObject({
						kind: z.string().nullish(),
						space: z.string().nullish(),
					})
					.nullish(),
				features: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							plan: z.string().nullish(),
							frozen: z.boolean().nullish(),
							customizations: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						preview: z.string().nullish(),
						login: z.string().nullish(),
						logout: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}`,
		}),
	),
	'sites.updateSiteById': operation(
		'Update the properties of a documentation site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				publicChangeRequestPreviews: z.boolean().optional(),
				visibility: z
					.enum(['public', 'unlisted', 'share-link', 'visitor-auth'])
					.optional(),
				basename: z.string().min(1).optional(),
				adaptiveContent: z.looseObject({ enabled: z.boolean() }).optional(),
				defaultLevel: z.json().optional(),
				defaultSiteSpace: z.string().min(1).optional(),
				defaultSiteSection: z.string().min(1).optional(),
				proxy: z.json().optional(),
				styleguide: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				type: z.string().nullish(),
				appliedType: z.string().nullish(),
				unpublishedBy: z.string().nullish(),
				title: z.string().nullish(),
				icon: z.json().nullish(),
				hostname: z.string().nullish(),
				basename: z.string().nullish(),
				proxy: z
					.looseObject({
						origin: z.string().nullish(),
						target: z.string().nullish(),
					})
					.nullish(),
				visibility: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						create: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
						viewAdaptiveSchema: z.boolean().nullish(),
						editAdaptiveSchema: z.boolean().nullish(),
					})
					.nullish(),
				publicChangeRequestPreviews: z.boolean().nullish(),
				published: z.boolean().nullish(),
				siteSpaces: z.number().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				lastScanAt: z.string().nullish(),
				adaptiveContent: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				ads: z.json().nullish(),
				styleguide: z
					.looseObject({
						kind: z.string().nullish(),
						space: z.string().nullish(),
					})
					.nullish(),
				features: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							plan: z.string().nullish(),
							frozen: z.boolean().nullish(),
							customizations: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						preview: z.string().nullish(),
						login: z.string().nullish(),
						logout: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}`,
			body: a.body,
		}),
	),
	'sites.deleteSiteById': operation(
		'Delete a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}`,
			empty: [204, 205],
		}),
	),
	'git.listSiteGitSyncInstallations': operation(
		'List the Git Sync installations for a site and its spaces',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							parentInstallationId: z.string().nullish(),
							target: z.json().nullish(),
							status: z.string().nullish(),
							repositoryConnection: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									provider: z.json().nullish(),
									repositoryId: z.string().nullish(),
									repositoryName: z.string().nullish(),
									repositoryUrl: z.string().nullish(),
									defaultBranch: z.string().nullish(),
									authState: z.string().nullish(),
									capabilities: z
										.looseObject({
											pullRequests: z.boolean().nullish(),
											commitStatuses: z.boolean().nullish(),
										})
										.nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
								})
								.nullish(),
							repositoryRef: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.string().nullish(),
									latestObservedCommitId: z.string().nullish(),
									latestImportedCommitId: z.string().nullish(),
									updatedAt: z.json().nullish(),
								})
								.nullish(),
							syncRoot: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									installationId: z.string().nullish(),
									target: z.json().nullish(),
									defaultMergeAuthorityPolicy: z.string().nullish(),
									status: z.string().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							createdBy: z.string().nullish(),
							authorizedBy: z.json().nullish(),
							updatedAt: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/spaces/git/installations`,
		}),
	),
	'sites.getSiteAdaptiveSchema': operation(
		'Get the visitor attributes JSON schema for an adaptive content site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				jsonSchema: z
					.looseObject({
						regions: z.json().nullish(),
						$schema: z.string().nullish(),
						type: z.string().nullish(),
						properties: z
							.looseObject({
								unsigned: z
									.looseObject({
										type: z.string().nullish(),
										description: z.string().nullish(),
										properties: z.json().nullish(),
										additionalProperties: z.boolean().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						additionalProperties: z.boolean().nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/adaptive-schema`,
		}),
	),
	'sites.updateSiteAdaptiveSchema': operation(
		'Update the visitor attributes JSON schema for an adaptive content site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				jsonSchema: z.looseObject({
					regions: z.json().optional(),
					$schema: z
						.enum(['http://json-schema.org/draft-07/schema#'])
						.optional(),
					type: z.enum(['object']),
					properties: z.looseObject({
						unsigned: z
							.looseObject({
								type: z.enum(['object']),
								description: z.enum(['Unsigned claims of the site visitor.']),
								properties: z.json(),
								additionalProperties: z.boolean(),
							})
							.optional(),
					}),
					additionalProperties: z.boolean(),
				}),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				jsonSchema: z
					.looseObject({
						regions: z.json().nullish(),
						$schema: z.string().nullish(),
						type: z.string().nullish(),
						properties: z
							.looseObject({
								unsigned: z
									.looseObject({
										type: z.string().nullish(),
										description: z.string().nullish(),
										properties: z.json().nullish(),
										additionalProperties: z.boolean().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						additionalProperties: z.boolean().nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/adaptive-schema`,
			body: a.body,
		}),
	),
	'sites.listSiteAdaptiveTemplateConditions': operation(
		'List condition templates for adaptive content expressions in a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							description: z.string().nullish(),
							condition: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/adaptive-schema/template-conditions`,
		}),
	),
	'sites.getPublishedContentSite': operation(
		'Get the full published profile of a site including structure and customization',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ shareKey: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				site: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						type: z.string().nullish(),
						appliedType: z.string().nullish(),
						unpublishedBy: z.string().nullish(),
						title: z.string().nullish(),
						icon: z.json().nullish(),
						hostname: z.string().nullish(),
						basename: z.string().nullish(),
						proxy: z
							.looseObject({
								origin: z.string().nullish(),
								target: z.string().nullish(),
							})
							.nullish(),
						visibility: z.string().nullish(),
						defaultLevel: z.json().nullish(),
						permissions: z
							.looseObject({
								view: z.boolean().nullish(),
								access: z.boolean().nullish(),
								edit: z.boolean().nullish(),
								create: z.boolean().nullish(),
								admin: z.boolean().nullish(),
								installIntegration: z.boolean().nullish(),
								viewAdaptiveSchema: z.boolean().nullish(),
								editAdaptiveSchema: z.boolean().nullish(),
							})
							.nullish(),
						publicChangeRequestPreviews: z.boolean().nullish(),
						published: z.boolean().nullish(),
						siteSpaces: z.number().nullish(),
						gitSync: z
							.looseObject({
								repoName: z.string().nullish(),
								installationStatus: z.string().nullish(),
								installationProvider: z.string().nullish(),
								integration: z.string().nullish(),
								installationId: z.string().nullish(),
								parentInstallationId: z.string().nullish(),
								url: z.string().nullish(),
								installationProjectDirectory: z.string().nullish(),
								operation: z
									.looseObject({
										state: z.json().nullish(),
										direction: z.json().nullish(),
										startedAt: z.json().nullish(),
										endedAt: z.json().nullish(),
										error: z.string().nullish(),
										errorAction: z.json().nullish(),
									})
									.nullish(),
								operationTimeout: z.int().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						lastScanAt: z.string().nullish(),
						adaptiveContent: z
							.looseObject({ enabled: z.boolean().nullish() })
							.nullish(),
						ads: z.json().nullish(),
						styleguide: z
							.looseObject({
								kind: z.string().nullish(),
								space: z.string().nullish(),
							})
							.nullish(),
						features: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									plan: z.json().nullish(),
									frozen: z.boolean().nullish(),
									customizations: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						urls: z
							.looseObject({
								location: z.string().nullish(),
								app: z.string().nullish(),
								published: z.string().nullish(),
								preview: z.string().nullish(),
								login: z.string().nullish(),
								logout: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				structure: z.json().nullish(),
				customizations: z
					.looseObject({
						site: z
							.looseObject({
								title: z.string().nullish(),
								localizedTitle: z.json().nullish(),
								description: z.string().nullish(),
								localizedDescription: z.json().nullish(),
								styling: z
									.looseObject({
										theme: z.json().nullish(),
										primaryColor: z.json().nullish(),
										secondaryColor: z.json().nullish(),
										tint: z.json().nullish(),
										infoColor: z.json().nullish(),
										successColor: z.json().nullish(),
										warningColor: z.json().nullish(),
										dangerColor: z.json().nullish(),
										corners: z.json().nullish(),
										depth: z.json().nullish(),
										links: z.json().nullish(),
										font: z.json().nullish(),
										headingFont: z.json().nullish(),
										monospaceFont: z.json().nullish(),
										background: z.json().nullish(),
										icons: z.json().nullish(),
										codeTheme: z
											.looseObject({
												default: z.json().nullish(),
												openapi: z.json().nullish(),
											})
											.nullish(),
										sidebar: z
											.looseObject({
												background: z.json().nullish(),
												list: z.json().nullish(),
											})
											.nullish(),
										search: z.json().nullish(),
									})
									.nullish(),
								internationalization: z
									.looseObject({ locale: z.json().nullish() })
									.nullish(),
								favicon: z.json().nullish(),
								header: z
									.looseObject({
										preset: z.json().nullish(),
										logo: z.json().nullish(),
										primaryLink: z.json().nullish(),
										backgroundColor: z.json().nullish(),
										linkColor: z.json().nullish(),
										links: z.array(z.json()).nullish(),
									})
									.nullish(),
								footer: z
									.looseObject({
										logo: z.json().nullish(),
										groups: z.array(z.json()).nullish(),
										copyright: z.string().nullish(),
									})
									.nullish(),
								announcement: z
									.looseObject({
										enabled: z.boolean().nullish(),
										message: z.json().nullish(),
										localizedMessage: z.json().nullish(),
										link: z.json().nullish(),
										style: z.string().nullish(),
									})
									.nullish(),
								themes: z
									.looseObject({
										default: z.json().nullish(),
										toggeable: z.boolean().nullish(),
									})
									.nullish(),
								feedback: z
									.looseObject({ enabled: z.boolean().nullish() })
									.nullish(),
								ai: z
									.looseObject({
										mode: z.json().nullish(),
										greeting: z.json().nullish(),
										localizedGreeting: z.json().nullish(),
										buttonStyle: z.json().nullish(),
										suggestions: z.json().nullish(),
										instructions: z.json().nullish(),
										condition: z.json().nullish(),
									})
									.nullish(),
								advancedCustomization: z
									.looseObject({ enabled: z.boolean().nullish() })
									.nullish(),
								pageActions: z
									.looseObject({
										items: z.array(z.json()).nullish(),
										conditions: z.json().nullish(),
									})
									.nullish(),
								externalLinks: z
									.looseObject({ target: z.json().nullish() })
									.nullish(),
								pagination: z
									.looseObject({ enabled: z.boolean().nullish() })
									.nullish(),
								countryPicker: z
									.looseObject({ enabled: z.boolean().nullish() })
									.nullish(),
								fullScreenSearch: z
									.looseObject({ enabled: z.boolean().nullish() })
									.nullish(),
								trademark: z
									.looseObject({ enabled: z.boolean().nullish() })
									.nullish(),
								privacyPolicy: z
									.looseObject({ url: z.json().nullish() })
									.nullish(),
								socialPreview: z
									.looseObject({
										url: z.json().nullish(),
										style: z.json().nullish(),
									})
									.nullish(),
								socialAccounts: z.array(z.json()).nullish(),
								insights: z
									.looseObject({ trackingCookie: z.boolean().nullish() })
									.nullish(),
								mcp: z
									.looseObject({
										enabled: z.boolean().nullish(),
										connectButton: z.boolean().nullish(),
									})
									.nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						siteSpaces: z.json().nullish(),
					})
					.nullish(),
				regions: z.json().nullish(),
				scripts: z
					.array(
						z.looseObject({
							script: z.string().nullish(),
							contentSecurityPolicy: z.string().nullish(),
							cookies: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/published`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.publishSite': operation(
		'Publish a site to make it publicly accessible',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					type: z.string().nullish(),
					appliedType: z.string().nullish(),
					unpublishedBy: z.string().nullish(),
					title: z.string().nullish(),
					icon: z.json().nullish(),
					hostname: z.string().nullish(),
					basename: z.string().nullish(),
					proxy: z
						.looseObject({
							origin: z.string().nullish(),
							target: z.string().nullish(),
						})
						.nullish(),
					visibility: z.string().nullish(),
					defaultLevel: z.json().nullish(),
					permissions: z
						.looseObject({
							view: z.boolean().nullish(),
							access: z.boolean().nullish(),
							edit: z.boolean().nullish(),
							create: z.boolean().nullish(),
							admin: z.boolean().nullish(),
							installIntegration: z.boolean().nullish(),
							viewAdaptiveSchema: z.boolean().nullish(),
							editAdaptiveSchema: z.boolean().nullish(),
						})
						.nullish(),
					publicChangeRequestPreviews: z.boolean().nullish(),
					published: z.boolean().nullish(),
					siteSpaces: z.number().nullish(),
					gitSync: z
						.looseObject({
							repoName: z.string().nullish(),
							installationStatus: z.string().nullish(),
							installationProvider: z.string().nullish(),
							integration: z.string().nullish(),
							installationId: z.string().nullish(),
							parentInstallationId: z.string().nullish(),
							url: z.string().nullish(),
							installationProjectDirectory: z.string().nullish(),
							operation: z
								.looseObject({
									state: z.string().nullish(),
									direction: z.string().nullish(),
									startedAt: z.string().nullish(),
									endedAt: z.string().nullish(),
									error: z.string().nullish(),
									errorAction: z
										.looseObject({
											label: z.string().nullish(),
											url: z.string().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							operationTimeout: z.int().nullish(),
							updatedAt: z.string().nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					lastScanAt: z.string().nullish(),
					adaptiveContent: z
						.looseObject({ enabled: z.boolean().nullish() })
						.nullish(),
					ads: z.json().nullish(),
					styleguide: z
						.looseObject({
							kind: z.string().nullish(),
							space: z.string().nullish(),
						})
						.nullish(),
					features: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								plan: z.string().nullish(),
								frozen: z.boolean().nullish(),
								customizations: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
					urls: z
						.looseObject({
							location: z.string().nullish(),
							app: z.string().nullish(),
							published: z.string().nullish(),
							preview: z.string().nullish(),
							login: z.string().nullish(),
							logout: z.string().nullish(),
						})
						.nullish(),
					subscriptionNotice: z
						.looseObject({
							type: z.string().nullish(),
							context: z.string().nullish(),
							commercialStatus: z.string().nullish(),
							message: z.string().nullish(),
							trial: z
								.looseObject({
									status: z.string().nullish(),
									endDate: z.string().nullish(),
									daysRemaining: z.int().nullish(),
								})
								.nullish(),
							canManageBilling: z.boolean().nullish(),
							upgradeUrl: z.string().nullish(),
							pricingUrl: z.string().nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					type: z.string().nullish(),
					sessionId: z.string().nullish(),
					subscriptionNotice: z
						.looseObject({
							type: z.string().nullish(),
							context: z.string().nullish(),
							commercialStatus: z.string().nullish(),
							message: z.string().nullish(),
							trial: z
								.looseObject({
									status: z.string().nullish(),
									endDate: z.string().nullish(),
									daysRemaining: z.int().nullish(),
								})
								.nullish(),
							canManageBilling: z.boolean().nullish(),
							upgradeUrl: z.string().nullish(),
							pricingUrl: z.string().nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['type'] != null),
		]),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/publish`,
		}),
	),
	'sites.getSiteSetup': operation(
		'Get the setup steps of a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				steps: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							completed: z.boolean().nullish(),
							action: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['steps'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/setup`,
		}),
	),
	'sites.unpublishSite': operation(
		'Take a site offline by unpublishing it',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				type: z.string().nullish(),
				appliedType: z.string().nullish(),
				unpublishedBy: z.string().nullish(),
				title: z.string().nullish(),
				icon: z.json().nullish(),
				hostname: z.string().nullish(),
				basename: z.string().nullish(),
				proxy: z
					.looseObject({
						origin: z.string().nullish(),
						target: z.string().nullish(),
					})
					.nullish(),
				visibility: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						create: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
						viewAdaptiveSchema: z.boolean().nullish(),
						editAdaptiveSchema: z.boolean().nullish(),
					})
					.nullish(),
				publicChangeRequestPreviews: z.boolean().nullish(),
				published: z.boolean().nullish(),
				siteSpaces: z.number().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				lastScanAt: z.string().nullish(),
				adaptiveContent: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				ads: z.json().nullish(),
				styleguide: z
					.looseObject({
						kind: z.string().nullish(),
						space: z.string().nullish(),
					})
					.nullish(),
				features: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							plan: z.string().nullish(),
							frozen: z.boolean().nullish(),
							customizations: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						preview: z.string().nullish(),
						login: z.string().nullish(),
						logout: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/unpublish`,
		}),
	),
	'siteChangeRequests.updateSiteSpaceChangeRequestContent': operation(
		'Apply a batch of content changes to a space in a site change request',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			changeRequestId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				expectedRevision: z.string().min(1).optional(),
				changes: z.array(z.json()).min(1),
			}),
		}),
		z
			.looseObject({
				changeRequest: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						organization: z.string().nullish(),
						site: z.string().nullish(),
						number: z.number().nullish(),
						siteRevision: z.string().nullish(),
						version: z.number().nullish(),
						status: z.string().nullish(),
						subject: z.string().nullish(),
						description: z
							.looseObject({
								object: z.string().nullish(),
								data: z
									.looseObject({ schemaVersion: z.int().nullish() })
									.nullish(),
								nodes: z.array(z.json()).nullish(),
								meta: z.looseObject({ token: z.string().nullish() }).nullish(),
							})
							.nullish(),
						links: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									ref: z.json().nullish(),
									title: z.json().nullish(),
									isSyncing: z.boolean().nullish(),
									expanded: z.json().nullish(),
								}),
							)
							.nullish(),
						content: z
							.array(
								z.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									status: z.json().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
									space: z.string().nullish(),
									baseRevisionId: z.string().nullish(),
									headRevisionId: z.string().nullish(),
									mergedRevisionId: z.string().nullish(),
								}),
							)
							.nullish(),
						structure: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								status: z.string().nullish(),
								createdAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
								base: z.json().nullish(),
								head: z.json().nullish(),
							})
							.nullish(),
						customization: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								status: z.string().nullish(),
								createdAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
								base: z
									.looseObject({
										title: z.json().nullish(),
										localizedTitle: z.json().nullish(),
										description: z.json().nullish(),
										localizedDescription: z.json().nullish(),
										styling: z
											.looseObject({
												theme: z.json().nullish(),
												primaryColor: z.json().nullish(),
												secondaryColor: z.json().nullish(),
												tint: z.json().nullish(),
												infoColor: z.json().nullish(),
												successColor: z.json().nullish(),
												warningColor: z.json().nullish(),
												dangerColor: z.json().nullish(),
												corners: z.json().nullish(),
												depth: z.json().nullish(),
												links: z.json().nullish(),
												font: z.json().nullish(),
												headingFont: z.json().nullish(),
												monospaceFont: z.json().nullish(),
												background: z.json().nullish(),
												icons: z.json().nullish(),
												codeTheme: z
													.looseObject({
														default: z.json().nullish(),
														openapi: z.json().nullish(),
													})
													.nullish(),
												sidebar: z
													.looseObject({
														background: z.json().nullish(),
														list: z.json().nullish(),
													})
													.nullish(),
												search: z.json().nullish(),
											})
											.nullish(),
										internationalization: z
											.looseObject({ locale: z.json().nullish() })
											.nullish(),
										favicon: z.json().nullish(),
										header: z
											.looseObject({
												preset: z.json().nullish(),
												logo: z.json().nullish(),
												primaryLink: z.json().nullish(),
												backgroundColor: z.json().nullish(),
												linkColor: z.json().nullish(),
												links: z.array(z.json()).nullish(),
											})
											.nullish(),
										footer: z
											.looseObject({
												logo: z.json().nullish(),
												groups: z.array(z.json()).nullish(),
												copyright: z.string().nullish(),
											})
											.nullish(),
										announcement: z.json().nullish(),
										themes: z
											.looseObject({
												default: z.json().nullish(),
												toggeable: z.boolean().nullish(),
											})
											.nullish(),
										feedback: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										ai: z
											.looseObject({
												mode: z.json().nullish(),
												greeting: z.json().nullish(),
												localizedGreeting: z.json().nullish(),
												buttonStyle: z.json().nullish(),
												suggestions: z.json().nullish(),
												instructions: z.json().nullish(),
												condition: z.json().nullish(),
											})
											.nullish(),
										advancedCustomization: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										pageActions: z
											.looseObject({
												items: z.array(z.json()).nullish(),
												conditions: z.json().nullish(),
											})
											.nullish(),
										externalLinks: z
											.looseObject({ target: z.json().nullish() })
											.nullish(),
										pagination: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										countryPicker: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										fullScreenSearch: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										trademark: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										privacyPolicy: z
											.looseObject({ url: z.json().nullish() })
											.nullish(),
										socialPreview: z
											.looseObject({
												url: z.json().nullish(),
												style: z.json().nullish(),
											})
											.nullish(),
										socialAccounts: z.json().nullish(),
										insights: z
											.looseObject({ trackingCookie: z.boolean().nullish() })
											.nullish(),
										mcp: z.json().nullish(),
										updatedAt: z.json().nullish(),
									})
									.nullish(),
								head: z
									.looseObject({
										title: z.json().nullish(),
										localizedTitle: z.json().nullish(),
										description: z.json().nullish(),
										localizedDescription: z.json().nullish(),
										styling: z
											.looseObject({
												theme: z.json().nullish(),
												primaryColor: z.json().nullish(),
												secondaryColor: z.json().nullish(),
												tint: z.json().nullish(),
												infoColor: z.json().nullish(),
												successColor: z.json().nullish(),
												warningColor: z.json().nullish(),
												dangerColor: z.json().nullish(),
												corners: z.json().nullish(),
												depth: z.json().nullish(),
												links: z.json().nullish(),
												font: z.json().nullish(),
												headingFont: z.json().nullish(),
												monospaceFont: z.json().nullish(),
												background: z.json().nullish(),
												icons: z.json().nullish(),
												codeTheme: z
													.looseObject({
														default: z.json().nullish(),
														openapi: z.json().nullish(),
													})
													.nullish(),
												sidebar: z
													.looseObject({
														background: z.json().nullish(),
														list: z.json().nullish(),
													})
													.nullish(),
												search: z.json().nullish(),
											})
											.nullish(),
										internationalization: z
											.looseObject({ locale: z.json().nullish() })
											.nullish(),
										favicon: z.json().nullish(),
										header: z
											.looseObject({
												preset: z.json().nullish(),
												logo: z.json().nullish(),
												primaryLink: z.json().nullish(),
												backgroundColor: z.json().nullish(),
												linkColor: z.json().nullish(),
												links: z.array(z.json()).nullish(),
											})
											.nullish(),
										footer: z
											.looseObject({
												logo: z.json().nullish(),
												groups: z.array(z.json()).nullish(),
												copyright: z.string().nullish(),
											})
											.nullish(),
										announcement: z.json().nullish(),
										themes: z
											.looseObject({
												default: z.json().nullish(),
												toggeable: z.boolean().nullish(),
											})
											.nullish(),
										feedback: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										ai: z
											.looseObject({
												mode: z.json().nullish(),
												greeting: z.json().nullish(),
												localizedGreeting: z.json().nullish(),
												buttonStyle: z.json().nullish(),
												suggestions: z.json().nullish(),
												instructions: z.json().nullish(),
												condition: z.json().nullish(),
											})
											.nullish(),
										advancedCustomization: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										pageActions: z
											.looseObject({
												items: z.array(z.json()).nullish(),
												conditions: z.json().nullish(),
											})
											.nullish(),
										externalLinks: z
											.looseObject({ target: z.json().nullish() })
											.nullish(),
										pagination: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										countryPicker: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										fullScreenSearch: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										trademark: z
											.looseObject({ enabled: z.boolean().nullish() })
											.nullish(),
										privacyPolicy: z
											.looseObject({ url: z.json().nullish() })
											.nullish(),
										socialPreview: z
											.looseObject({
												url: z.json().nullish(),
												style: z.json().nullish(),
											})
											.nullish(),
										socialAccounts: z.json().nullish(),
										insights: z
											.looseObject({ trackingCookie: z.boolean().nullish() })
											.nullish(),
										mcp: z.json().nullish(),
										updatedAt: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						comments: z.number().nullish(),
						createdBy: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								displayName: z.string().nullish(),
								email: z.string().nullish(),
								photoURL: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						mergedBy: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								displayName: z.string().nullish(),
								email: z.string().nullish(),
								photoURL: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
							})
							.nullish(),
						mergedAt: z.string().nullish(),
						urls: z
							.looseObject({
								app: z.string().nullish(),
								location: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				revision: z.string().nullish(),
				changes: z.array(z.json()).nullish(),
				insertedFiles: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							contentType: z.string().nullish(),
							downloadURL: z.string().nullish(),
							size: z.number().nullish(),
							dimensions: z
								.looseObject({
									width: z.number().nullish(),
									height: z.number().nullish(),
								})
								.nullish(),
							git: z
								.looseObject({
									oid: z.string().nullish(),
									path: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				insertedReusableContents: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							git: z
								.looseObject({
									oid: z.string().nullish(),
									path: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['changeRequest'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/change-requests/${encodeURIComponent(String(a['changeRequestId']))}/spaces/${encodeURIComponent(String(a['spaceId']))}/content`,
			body: a.body,
		}),
	),
	'siteShareLinks.listSiteShareLinks': operation(
		'List all private share links for a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					search: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							createdAt: z.string().nullish(),
							name: z.string().nullish(),
							active: z.boolean().nullish(),
							urls: z
								.looseObject({ published: z.string().nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/share-links`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteShareLinks.createSiteShareLink': operation(
		'Create a private share link for a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ name: z.string().max(50) }),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				name: z.string().nullish(),
				active: z.boolean().nullish(),
				urls: z.looseObject({ published: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/share-links`,
			body: a.body,
		}),
	),
	'siteShareLinks.updateSiteShareLinkById': operation(
		'Update a private share link for a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			shareLinkId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				active: z.boolean().optional(),
				name: z.string().max(50).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				name: z.string().nullish(),
				active: z.boolean().nullish(),
				urls: z.looseObject({ published: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/share-links/${encodeURIComponent(String(a['shareLinkId']))}`,
			body: a.body,
		}),
	),
	'siteShareLinks.deleteSiteShareLinkById': operation(
		'Deletes a share link',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			shareLinkId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/share-links/${encodeURIComponent(String(a['shareLinkId']))}`,
			empty: [204, 205],
		}),
	),
	'siteStructure.getSiteStructure': operation(
		'Get the full navigation structure of a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ shareKey: z.string().min(1).optional() })
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					type: z.string().nullish(),
					structure: z.array(z.json()).nullish(),
				})
				.refine((a) => a['type'] != null),
			z
				.looseObject({
					type: z.string().nullish(),
					structure: z
						.array(
							z.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								path: z.string().nullish(),
								pathConflict: z.boolean().nullish(),
								section: z.string().nullish(),
								space: z
									.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										title: z.json().nullish(),
										emoji: z.json().nullish(),
										visibility: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										deletedAt: z.json().nullish(),
										editMode: z.json().nullish(),
										type: z.string().nullish(),
										mergeRules: z.json().nullish(),
										urls: z
											.looseObject({
												location: z.string().nullish(),
												app: z.string().nullish(),
												published: z.string().nullish(),
												public: z.string().nullish(),
												icon: z.json().nullish(),
											})
											.nullish(),
										organization: z.string().nullish(),
										parent: z.string().nullish(),
										language: z.json().nullish(),
										gitSync: z.json().nullish(),
										previousGitSync: z.json().nullish(),
										imports: z.array(z.json()).nullish(),
										visitorAuth: z.json().nullish(),
										revision: z.string().nullish(),
										defaultLevel: z.json().nullish(),
										comments: z.number().nullish(),
										changeRequests: z.number().nullish(),
										changeRequestsOpen: z.number().nullish(),
										changeRequestsDraft: z.number().nullish(),
										internal_poweredByV2: z.boolean().nullish(),
										internal_singleWebsocket: z.boolean().nullish(),
										permissions: z
											.looseObject({
												view: z.boolean().nullish(),
												access: z.boolean().nullish(),
												admin: z.boolean().nullish(),
												viewInviteLinks: z.boolean().nullish(),
												edit: z.boolean().nullish(),
												triggerGitSync: z.boolean().nullish(),
												comment: z.boolean().nullish(),
												merge: z.boolean().nullish(),
												review: z.boolean().nullish(),
												installIntegration: z.boolean().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								title: z.string().nullish(),
								localizedTitle: z.json().nullish(),
								default: z.boolean().nullish(),
								condition: z.string().nullish(),
								pageId: z.json().nullish(),
								draft: z.boolean().nullish(),
								hasAdvancedCustomizationFeature: z.boolean().nullish(),
								urls: z
									.looseObject({ published: z.string().nullish() })
									.nullish(),
								hidden: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['type'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/structure`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.sortSiteStructure': operation(
		'Move a site structure item to a new position',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				item: z.looseObject({
					type: z.enum([
						'site-space',
						'site-section',
						'site-section-group',
						'site-external-link',
					]),
					id: z.string(),
				}),
				position: z
					.looseObject({
						before: z
							.looseObject({
								type: z.enum([
									'site-space',
									'site-section',
									'site-section-group',
									'site-external-link',
								]),
								id: z.string(),
							})
							.optional(),
						after: z
							.looseObject({
								type: z.enum([
									'site-space',
									'site-section',
									'site-section-group',
									'site-external-link',
								]),
								id: z.string(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
		z.union([
			z.union([
				z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						path: z.string().nullish(),
						pathConflict: z.boolean().nullish(),
						section: z.string().nullish(),
						space: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								title: z.string().nullish(),
								emoji: z.string().nullish(),
								visibility: z.string().nullish(),
								createdAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
								deletedAt: z.string().nullish(),
								editMode: z.string().nullish(),
								type: z.string().nullish(),
								mergeRules: z.json().nullish(),
								urls: z
									.looseObject({
										location: z.string().nullish(),
										app: z.string().nullish(),
										published: z.string().nullish(),
										public: z.string().nullish(),
										icon: z.string().nullish(),
									})
									.nullish(),
								organization: z.string().nullish(),
								parent: z.string().nullish(),
								language: z.string().nullish(),
								gitSync: z
									.looseObject({
										repoName: z.string().nullish(),
										installationStatus: z.string().nullish(),
										installationProvider: z.string().nullish(),
										integration: z.string().nullish(),
										installationId: z.string().nullish(),
										parentInstallationId: z.string().nullish(),
										url: z.string().nullish(),
										installationProjectDirectory: z.string().nullish(),
										operation: z
											.looseObject({
												state: z.json().nullish(),
												direction: z.json().nullish(),
												startedAt: z.json().nullish(),
												endedAt: z.json().nullish(),
												error: z.string().nullish(),
												errorAction: z.json().nullish(),
											})
											.nullish(),
										operationTimeout: z.int().nullish(),
										updatedAt: z.string().nullish(),
									})
									.nullish(),
								previousGitSync: z
									.looseObject({
										url: z.string().nullish(),
										projectDirectory: z.string().nullish(),
									})
									.nullish(),
								imports: z
									.array(
										z.looseObject({
											object: z.string().nullish(),
											id: z.string().nullish(),
											startedAt: z.json().nullish(),
											completedAt: z.json().nullish(),
											createdAt: z.json().nullish(),
											updatedAt: z.json().nullish(),
											status: z.string().nullish(),
											reason: z.string().nullish(),
											source: z.json().nullish(),
											target: z.json().nullish(),
											site: z.string().nullish(),
											createdBy: z.string().nullish(),
											urls: z
												.looseObject({ location: z.string().nullish() })
												.nullish(),
											pages: z
												.array(
													z.looseObject({
														id: z.string().nullish(),
														sourceURL: z.string().nullish(),
														type: z.string().nullish(),
														status: z.string().nullish(),
													}),
												)
												.nullish(),
										}),
									)
									.nullish(),
								visitorAuth: z.json().nullish(),
								revision: z.string().nullish(),
								defaultLevel: z.json().nullish(),
								comments: z.number().nullish(),
								changeRequests: z.number().nullish(),
								changeRequestsOpen: z.number().nullish(),
								changeRequestsDraft: z.number().nullish(),
								internal_poweredByV2: z.boolean().nullish(),
								internal_singleWebsocket: z.boolean().nullish(),
								permissions: z
									.looseObject({
										view: z.boolean().nullish(),
										access: z.boolean().nullish(),
										admin: z.boolean().nullish(),
										viewInviteLinks: z.boolean().nullish(),
										edit: z.boolean().nullish(),
										triggerGitSync: z.boolean().nullish(),
										comment: z.boolean().nullish(),
										merge: z.boolean().nullish(),
										review: z.boolean().nullish(),
										installIntegration: z.boolean().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						title: z.string().nullish(),
						localizedTitle: z.json().nullish(),
						default: z.boolean().nullish(),
						condition: z.string().nullish(),
						pageId: z.json().nullish(),
						draft: z.boolean().nullish(),
						hasAdvancedCustomizationFeature: z.boolean().nullish(),
						urls: z.looseObject({ published: z.string().nullish() }).nullish(),
						hidden: z.boolean().nullish(),
					})
					.refine((a) => a['id'] != null),
				z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						title: z.string().nullish(),
						localizedTitle: z.json().nullish(),
						description: z.string().nullish(),
						localizedDescription: z.json().nullish(),
						default: z.boolean().nullish(),
						draft: z.boolean().nullish(),
						hidden: z.boolean().nullish(),
						path: z.string().nullish(),
						pathConflict: z.boolean().nullish(),
						condition: z.string().nullish(),
						sectionGroup: z.string().nullish(),
						siteSpaces: z
							.array(
								z.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									path: z.string().nullish(),
									pathConflict: z.boolean().nullish(),
									section: z.string().nullish(),
									space: z
										.looseObject({
											object: z.string().nullish(),
											id: z.string().nullish(),
											title: z.json().nullish(),
											emoji: z.json().nullish(),
											visibility: z.json().nullish(),
											createdAt: z.json().nullish(),
											updatedAt: z.json().nullish(),
											deletedAt: z.json().nullish(),
											editMode: z.json().nullish(),
											type: z.string().nullish(),
											mergeRules: z.json().nullish(),
											urls: z
												.looseObject({
													location: z.string().nullish(),
													app: z.string().nullish(),
													published: z.string().nullish(),
													public: z.string().nullish(),
													icon: z.json().nullish(),
												})
												.nullish(),
											organization: z.string().nullish(),
											parent: z.string().nullish(),
											language: z.json().nullish(),
											gitSync: z.json().nullish(),
											previousGitSync: z.json().nullish(),
											imports: z.array(z.json()).nullish(),
											visitorAuth: z.json().nullish(),
											revision: z.string().nullish(),
											defaultLevel: z.json().nullish(),
											comments: z.number().nullish(),
											changeRequests: z.number().nullish(),
											changeRequestsOpen: z.number().nullish(),
											changeRequestsDraft: z.number().nullish(),
											internal_poweredByV2: z.boolean().nullish(),
											internal_singleWebsocket: z.boolean().nullish(),
											permissions: z
												.looseObject({
													view: z.boolean().nullish(),
													access: z.boolean().nullish(),
													admin: z.boolean().nullish(),
													viewInviteLinks: z.boolean().nullish(),
													edit: z.boolean().nullish(),
													triggerGitSync: z.boolean().nullish(),
													comment: z.boolean().nullish(),
													merge: z.boolean().nullish(),
													review: z.boolean().nullish(),
													installIntegration: z.boolean().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									default: z.boolean().nullish(),
									condition: z.string().nullish(),
									pageId: z.json().nullish(),
									draft: z.boolean().nullish(),
									hasAdvancedCustomizationFeature: z.boolean().nullish(),
									urls: z
										.looseObject({ published: z.string().nullish() })
										.nullish(),
									hidden: z.boolean().nullish(),
								}),
							)
							.nullish(),
						urls: z.looseObject({ published: z.string().nullish() }).nullish(),
						icon: z.string().nullish(),
					})
					.refine((a) => a['id'] != null),
				z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						title: z.string().nullish(),
						localizedTitle: z.json().nullish(),
						sections: z
							.array(
								z.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									description: z.string().nullish(),
									localizedDescription: z.json().nullish(),
									default: z.boolean().nullish(),
									draft: z.boolean().nullish(),
									hidden: z.boolean().nullish(),
									path: z.string().nullish(),
									pathConflict: z.boolean().nullish(),
									condition: z.string().nullish(),
									sectionGroup: z.string().nullish(),
									siteSpaces: z.array(z.json()).nullish(),
									urls: z
										.looseObject({ published: z.string().nullish() })
										.nullish(),
									icon: z.string().nullish(),
								}),
							)
							.nullish(),
						condition: z.string().nullish(),
						sectionGroup: z.string().nullish(),
						draft: z.boolean().nullish(),
						children: z.array(z.json()).nullish(),
						icon: z.string().nullish(),
					})
					.refine((a) => a['id'] != null),
				z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						title: z.string().nullish(),
						localizedTitle: z.json().nullish(),
						description: z.string().nullish(),
						localizedDescription: z.json().nullish(),
						icon: z.string().nullish(),
						url: z.string().nullish(),
						sectionGroup: z.string().nullish(),
						draft: z.boolean().nullish(),
						condition: z.string().nullish(),
					})
					.refine((a) => a['id'] != null),
			]),
			z.object({ status: z.literal([204]) }),
		]),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/structure/sort`,
			body: a.body,
			empty: [204],
		}),
	),
	'sitePublishingAuth.getSitePublishingAuthById': operation(
		'Get the published content authentication configuration for a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),

				fallbackURL: z.string().nullish(),
				logoutURL: z.string().nullish(),
				integration: z.string().nullish(),
			})
			.refine((a) => a['object'] != null)
			.transform(({ privateKey: _privateKey, ...rest }) => rest),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/publishing/auth`,
		}),
	),
	'sitePublishingAuth.updateSitePublishingAuthById': operation(
		'Update the published content authentication configuration for a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				fallbackURL: z.string().min(1).optional(),
				logoutURL: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),

				fallbackURL: z.string().nullish(),
				logoutURL: z.string().nullish(),
				integration: z.string().nullish(),
			})
			.refine((a) => a['object'] != null)
			.transform(({ privateKey: _privateKey, ...rest }) => rest),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/publishing/auth`,
			body: a.body,
		}),
	),
	'sitePublishingAuth.regenerateSitePublishingAuthById': operation(
		"Regenerate the private key for a site's published content authentication",
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),

				fallbackURL: z.string().nullish(),
				logoutURL: z.string().nullish(),
				integration: z.string().nullish(),
			})
			.refine((a) => a['object'] != null)
			.transform(({ privateKey: _privateKey, ...rest }) => rest),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/publishing/auth/regenerate`,
		}),
	),
	'sitePreview.getSitePublishingPreviewById': operation(
		"Generate a temporary preview URL for a site's published content",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					siteSpace: z.string().min(1).optional(),
					claims: z.string().min(1).optional(),
					country: z.string().min(1).optional(),
					visitorAuthenticated: z.boolean().optional(),
					draft: z.boolean().optional(),
					target: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({ url: z.string().nullish() })
			.refine((a) => a['url'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/publishing/preview`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteCustomization.getSiteCustomizationById': operation(
		'Get the branding and visual customization settings for a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ unmasked: z.boolean().optional() }).optional(),
		}),
		z
			.looseObject({
				title: z.string().nullish(),
				localizedTitle: z.json().nullish(),
				description: z.string().nullish(),
				localizedDescription: z.json().nullish(),
				styling: z
					.looseObject({
						theme: z.string().nullish(),
						primaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						secondaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						tint: z
							.looseObject({
								color: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						infoColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						successColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						warningColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						dangerColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						corners: z.string().nullish(),
						depth: z.string().nullish(),
						links: z.string().nullish(),
						font: z.json().nullish(),
						headingFont: z.json().nullish(),
						monospaceFont: z.json().nullish(),
						background: z.string().nullish(),
						icons: z.string().nullish(),
						codeTheme: z
							.looseObject({
								default: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
								openapi: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						sidebar: z
							.looseObject({
								background: z.string().nullish(),
								list: z.string().nullish(),
							})
							.nullish(),
						search: z.string().nullish(),
					})
					.nullish(),
				internationalization: z
					.looseObject({ locale: z.string().nullish() })
					.nullish(),
				favicon: z.json().nullish(),
				header: z
					.looseObject({
						preset: z.string().nullish(),
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						primaryLink: z.json().nullish(),
						backgroundColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						linkColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						links: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									style: z.string().nullish(),
									to: z.json().nullish(),
									links: z.array(z.json()).nullish(),
									condition: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				footer: z
					.looseObject({
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						groups: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									links: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						copyright: z.string().nullish(),
					})
					.nullish(),
				announcement: z
					.looseObject({
						enabled: z.boolean().nullish(),
						message: z.string().nullish(),
						localizedMessage: z.json().nullish(),
						link: z
							.looseObject({
								title: z.string().nullish(),
								localizedTitle: z.json().nullish(),
								to: z.json().nullish(),
							})
							.nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				themes: z
					.looseObject({
						default: z.string().nullish(),
						toggeable: z.boolean().nullish(),
					})
					.nullish(),
				feedback: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				ai: z
					.looseObject({
						mode: z.string().nullish(),
						greeting: z.string().nullish(),
						localizedGreeting: z.json().nullish(),
						buttonStyle: z.string().nullish(),
						suggestions: z.array(z.string()).nullish(),
						instructions: z.string().nullish(),
						condition: z.string().nullish(),
					})
					.nullish(),
				advancedCustomization: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				pageActions: z
					.looseObject({
						items: z.array(z.string()).nullish(),
						conditions: z.json().nullish(),
					})
					.nullish(),
				externalLinks: z
					.looseObject({ target: z.string().nullish() })
					.nullish(),
				pagination: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				countryPicker: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				fullScreenSearch: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				trademark: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				privacyPolicy: z.looseObject({ url: z.string().nullish() }).nullish(),
				socialPreview: z
					.looseObject({
						url: z.string().nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				socialAccounts: z
					.array(
						z.looseObject({
							platform: z.string().nullish(),
							handle: z.string().nullish(),
							display: z
								.looseObject({
									footer: z.boolean().nullish(),
									header: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				insights: z
					.looseObject({ trackingCookie: z.boolean().nullish() })
					.nullish(),
				mcp: z
					.looseObject({
						enabled: z.boolean().nullish(),
						connectButton: z.boolean().nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['styling'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/customization`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteCustomization.updateSiteCustomizationById': operation(
		'Update the branding and visual customization settings for a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				localizedTitle: z.json().optional(),
				description: z.string().min(1).optional(),
				localizedDescription: z.json().optional(),
				styling: z.looseObject({
					theme: z.enum(['clean', 'muted', 'bold', 'gradient']),
					primaryColor: z.looseObject({ light: z.string(), dark: z.string() }),
					secondaryColor: z
						.looseObject({ light: z.string(), dark: z.string() })
						.optional(),
					tint: z
						.looseObject({
							color: z.looseObject({ light: z.json(), dark: z.json() }),
						})
						.optional(),
					infoColor: z.looseObject({ light: z.string(), dark: z.string() }),
					successColor: z.looseObject({ light: z.string(), dark: z.string() }),
					warningColor: z.looseObject({ light: z.string(), dark: z.string() }),
					dangerColor: z.looseObject({ light: z.string(), dark: z.string() }),
					corners: z.enum(['straight', 'rounded', 'circular']),
					depth: z.enum(['subtle', 'flat']),
					links: z.enum(['default', 'accent']),
					font: z.json(),
					headingFont: z.json().optional(),
					monospaceFont: z.json(),
					background: z.enum(['plain', 'match']),
					icons: z.enum(['regular', 'solid', 'duotone', 'light', 'thin']),
					codeTheme: z.looseObject({
						default: z.looseObject({ light: z.json(), dark: z.json() }),
						openapi: z.looseObject({ light: z.json(), dark: z.json() }),
					}),
					sidebar: z.looseObject({
						background: z.enum(['default', 'filled']),
						list: z.enum(['default', 'pill', 'line']),
					}),
					search: z.enum(['prominent', 'subtle']),
				}),
				internationalization: z.looseObject({
					locale: z.enum([
						'en',
						'fr',
						'es',
						'zh',
						'ja',
						'de',
						'nl',
						'no',
						'pt-br',
						'ru',
					]),
				}),
				favicon: z.json(),
				header: z.looseObject({
					preset: z.enum(['default', 'bold', 'contrast', 'custom', 'none']),
					logo: z
						.looseObject({ light: z.string(), dark: z.string() })
						.optional(),
					primaryLink: z.json().optional(),
					backgroundColor: z
						.looseObject({ light: z.string(), dark: z.string() })
						.optional(),
					linkColor: z
						.looseObject({ light: z.string(), dark: z.string() })
						.optional(),
					links: z
						.array(
							z.looseObject({
								title: z.string(),
								localizedTitle: z.json().optional(),
								style: z
									.enum(['link', 'button-primary', 'button-secondary'])
									.optional(),
								to: z.json(),
								links: z.array(z.json()).min(1),
								condition: z.json().optional(),
							}),
						)
						.min(1),
				}),
				footer: z.looseObject({
					logo: z
						.looseObject({ light: z.string(), dark: z.string() })
						.optional(),
					groups: z
						.array(
							z.looseObject({
								title: z.string(),
								localizedTitle: z.json().optional(),
								links: z.array(z.json()).min(1),
							}),
						)
						.min(1),
					copyright: z.string().optional(),
				}),
				announcement: z
					.looseObject({
						enabled: z.boolean(),
						message: z.string(),
						localizedMessage: z.json().optional(),
						link: z
							.looseObject({
								title: z.string(),
								localizedTitle: z.json().optional(),
								to: z.json(),
							})
							.optional(),
						style: z.enum(['info', 'warning', 'danger', 'success']),
					})
					.optional(),
				themes: z.looseObject({
					default: z.enum(['light', 'dark', 'system']),
					toggeable: z.boolean(),
				}),
				feedback: z.looseObject({ enabled: z.boolean() }),
				ai: z.looseObject({
					mode: z.enum(['none', 'search', 'assistant']),
					greeting: z.string().optional(),
					localizedGreeting: z.json().optional(),
					buttonStyle: z.enum(['default', 'prominent']).optional(),
					suggestions: z.array(z.string()).min(1).optional(),
					instructions: z.string().optional(),
					condition: z.string().optional(),
				}),
				advancedCustomization: z.looseObject({ enabled: z.boolean() }),
				pageActions: z.looseObject({
					items: z
						.array(
							z.enum([
								'assistant',
								'external-ai',
								'markdown',
								'mcp',
								'git',
								'pdf',
							]),
						)
						.min(1),
					conditions: z.json().optional(),
				}),
				externalLinks: z.looseObject({ target: z.enum(['self', 'blank']) }),
				pagination: z.looseObject({ enabled: z.boolean() }),
				countryPicker: z.looseObject({ enabled: z.boolean() }).optional(),
				fullScreenSearch: z.looseObject({ enabled: z.boolean() }).optional(),
				trademark: z.looseObject({ enabled: z.boolean() }),
				privacyPolicy: z.looseObject({ url: z.string().optional() }),
				socialPreview: z.looseObject({
					url: z.string().optional(),
					style: z
						.enum(['default', 'glow', 'window', 'spotlight', 'uploaded'])
						.optional(),
				}),
				socialAccounts: z
					.array(
						z.looseObject({
							platform: z.enum([
								'twitter',
								'instagram',
								'facebook',
								'linkedin',
								'github',
								'discord',
								'slack',
								'youtube',
								'tiktok',
								'reddit',
								'bluesky',
								'mastodon',
								'threads',
								'medium',
							]),
							handle: z.string(),
							display: z.looseObject({
								footer: z.boolean(),
								header: z.boolean(),
							}),
						}),
					)
					.min(1),
				insights: z.looseObject({ trackingCookie: z.boolean() }),
				preserveMcpAccess: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				title: z.string().nullish(),
				localizedTitle: z.json().nullish(),
				description: z.string().nullish(),
				localizedDescription: z.json().nullish(),
				styling: z
					.looseObject({
						theme: z.string().nullish(),
						primaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						secondaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						tint: z
							.looseObject({
								color: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						infoColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						successColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						warningColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						dangerColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						corners: z.string().nullish(),
						depth: z.string().nullish(),
						links: z.string().nullish(),
						font: z.json().nullish(),
						headingFont: z.json().nullish(),
						monospaceFont: z.json().nullish(),
						background: z.string().nullish(),
						icons: z.string().nullish(),
						codeTheme: z
							.looseObject({
								default: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
								openapi: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						sidebar: z
							.looseObject({
								background: z.string().nullish(),
								list: z.string().nullish(),
							})
							.nullish(),
						search: z.string().nullish(),
					})
					.nullish(),
				internationalization: z
					.looseObject({ locale: z.string().nullish() })
					.nullish(),
				favicon: z.json().nullish(),
				header: z
					.looseObject({
						preset: z.string().nullish(),
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						primaryLink: z.json().nullish(),
						backgroundColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						linkColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						links: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									style: z.string().nullish(),
									to: z.json().nullish(),
									links: z.array(z.json()).nullish(),
									condition: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				footer: z
					.looseObject({
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						groups: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									links: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						copyright: z.string().nullish(),
					})
					.nullish(),
				announcement: z
					.looseObject({
						enabled: z.boolean().nullish(),
						message: z.string().nullish(),
						localizedMessage: z.json().nullish(),
						link: z
							.looseObject({
								title: z.string().nullish(),
								localizedTitle: z.json().nullish(),
								to: z.json().nullish(),
							})
							.nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				themes: z
					.looseObject({
						default: z.string().nullish(),
						toggeable: z.boolean().nullish(),
					})
					.nullish(),
				feedback: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				ai: z
					.looseObject({
						mode: z.string().nullish(),
						greeting: z.string().nullish(),
						localizedGreeting: z.json().nullish(),
						buttonStyle: z.string().nullish(),
						suggestions: z.array(z.string()).nullish(),
						instructions: z.string().nullish(),
						condition: z.string().nullish(),
					})
					.nullish(),
				advancedCustomization: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				pageActions: z
					.looseObject({
						items: z.array(z.string()).nullish(),
						conditions: z.json().nullish(),
					})
					.nullish(),
				externalLinks: z
					.looseObject({ target: z.string().nullish() })
					.nullish(),
				pagination: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				countryPicker: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				fullScreenSearch: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				trademark: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				privacyPolicy: z.looseObject({ url: z.string().nullish() }).nullish(),
				socialPreview: z
					.looseObject({
						url: z.string().nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				socialAccounts: z
					.array(
						z.looseObject({
							platform: z.string().nullish(),
							handle: z.string().nullish(),
							display: z
								.looseObject({
									footer: z.boolean().nullish(),
									header: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				insights: z
					.looseObject({ trackingCookie: z.boolean().nullish() })
					.nullish(),
				mcp: z
					.looseObject({
						enabled: z.boolean().nullish(),
						connectButton: z.boolean().nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
				subscriptionNotice: z
					.looseObject({
						type: z.string().nullish(),
						context: z.string().nullish(),
						commercialStatus: z.string().nullish(),
						message: z.string().nullish(),
						trial: z
							.looseObject({
								status: z.string().nullish(),
								endDate: z.string().nullish(),
								daysRemaining: z.int().nullish(),
							})
							.nullish(),
						canManageBilling: z.boolean().nullish(),
						upgradeUrl: z.string().nullish(),
						pricingUrl: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['styling'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/customization`,
			body: a.body,
		}),
	),
	'siteCustomization.updateSiteCustomizationMcpById': operation(
		'Set MCP access for a published site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				enabled: z.boolean(),
				connectButton: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				title: z.string().nullish(),
				localizedTitle: z.json().nullish(),
				description: z.string().nullish(),
				localizedDescription: z.json().nullish(),
				styling: z
					.looseObject({
						theme: z.string().nullish(),
						primaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						secondaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						tint: z
							.looseObject({
								color: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						infoColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						successColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						warningColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						dangerColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						corners: z.string().nullish(),
						depth: z.string().nullish(),
						links: z.string().nullish(),
						font: z.json().nullish(),
						headingFont: z.json().nullish(),
						monospaceFont: z.json().nullish(),
						background: z.string().nullish(),
						icons: z.string().nullish(),
						codeTheme: z
							.looseObject({
								default: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
								openapi: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						sidebar: z
							.looseObject({
								background: z.string().nullish(),
								list: z.string().nullish(),
							})
							.nullish(),
						search: z.string().nullish(),
					})
					.nullish(),
				internationalization: z
					.looseObject({ locale: z.string().nullish() })
					.nullish(),
				favicon: z.json().nullish(),
				header: z
					.looseObject({
						preset: z.string().nullish(),
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						primaryLink: z.json().nullish(),
						backgroundColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						linkColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						links: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									style: z.string().nullish(),
									to: z.json().nullish(),
									links: z.array(z.json()).nullish(),
									condition: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				footer: z
					.looseObject({
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						groups: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									links: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						copyright: z.string().nullish(),
					})
					.nullish(),
				announcement: z
					.looseObject({
						enabled: z.boolean().nullish(),
						message: z.string().nullish(),
						localizedMessage: z.json().nullish(),
						link: z
							.looseObject({
								title: z.string().nullish(),
								localizedTitle: z.json().nullish(),
								to: z.json().nullish(),
							})
							.nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				themes: z
					.looseObject({
						default: z.string().nullish(),
						toggeable: z.boolean().nullish(),
					})
					.nullish(),
				feedback: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				ai: z
					.looseObject({
						mode: z.string().nullish(),
						greeting: z.string().nullish(),
						localizedGreeting: z.json().nullish(),
						buttonStyle: z.string().nullish(),
						suggestions: z.array(z.string()).nullish(),
						instructions: z.string().nullish(),
						condition: z.string().nullish(),
					})
					.nullish(),
				advancedCustomization: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				pageActions: z
					.looseObject({
						items: z.array(z.string()).nullish(),
						conditions: z.json().nullish(),
					})
					.nullish(),
				externalLinks: z
					.looseObject({ target: z.string().nullish() })
					.nullish(),
				pagination: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				countryPicker: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				fullScreenSearch: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				trademark: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				privacyPolicy: z.looseObject({ url: z.string().nullish() }).nullish(),
				socialPreview: z
					.looseObject({
						url: z.string().nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				socialAccounts: z
					.array(
						z.looseObject({
							platform: z.string().nullish(),
							handle: z.string().nullish(),
							display: z
								.looseObject({
									footer: z.boolean().nullish(),
									header: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				insights: z
					.looseObject({ trackingCookie: z.boolean().nullish() })
					.nullish(),
				mcp: z
					.looseObject({
						enabled: z.boolean().nullish(),
						connectButton: z.boolean().nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['styling'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/customization`,
			body: a.body,
		}),
	),
	'integrations.listSiteIntegrationScripts': operation(
		"List custom scripts injected into a site's published pages",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.array(
			z.looseObject({
				script: z.string().nullish(),
				contentSecurityPolicy: z.string().nullish(),
				cookies: z.boolean().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/integration-scripts`,
		}),
	),
	'integrations.listSiteIntegrations': operation(
		'List third-party integrations enabled on a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ search: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							name: z.string().nullish(),
							version: z.number().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							summary: z.string().nullish(),
							previewImages: z.array(z.string()).nullish(),
							target: z.string().nullish(),
							verified: z.boolean().nullish(),
							visibility: z.string().nullish(),
							scopes: z.array(z.json()).nullish(),
							categories: z.array(z.json()).nullish(),
							blocks: z.array(z.json()).nullish(),
							contentSources: z.array(z.json()).nullish(),
							configurations: z
								.looseObject({
									account: z.json().nullish(),
									space: z.json().nullish(),
									site: z.json().nullish(),
								})
								.nullish(),
							externalLinks: z
								.array(
									z.looseObject({
										url: z.json().nullish(),
										label: z.string().nullish(),
									}),
								)
								.nullish(),
							owner: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									createdAt: z.json().nullish(),
									emailDomains: z.json().nullish(),
									hostname: z.json().nullish(),
									type: z.json().nullish(),
									useCase: z.json().nullish(),
									communityType: z.json().nullish(),
									defaultRole: z.json().nullish(),
									defaultContent: z.json().nullish(),
									sso: z.boolean().nullish(),
									ssoPreference: z.boolean().nullish(),
									ssoRequired: z.boolean().nullish(),
									mfa: z.boolean().nullish(),
									allowPersonalAPITokens: z.boolean().nullish(),
									mfaRequired: z.boolean().nullish(),
									ai: z.boolean().nullish(),
									aiPreference: z.boolean().nullish(),
									aiSettings: z.json().nullish(),
									aiPaused: z.boolean().nullish(),
									inviteLinks: z.boolean().nullish(),
									organizationInviteLinks: z.boolean().nullish(),
									auditLogs: z.boolean().nullish(),
									plan: z.json().nullish(),
									billing: z.json().nullish(),
									mergeRules: z.json().nullish(),
									supportCost: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											app: z.string().nullish(),
											logo: z.json().nullish(),
										})
										.nullish(),
									trial: z
										.looseObject({
											status: z.json().nullish(),
											count: z.int().nullish(),
											endDate: z.json().nullish(),
											decision: z.string().nullish(),
										})
										.nullish(),
									customHostname: z.string().nullish(),
									blocked: z
										.looseObject({
											source: z.json().nullish(),
											reason: z.json().nullish(),
										})
										.nullish(),
									permissions: z
										.looseObject({
											view: z.boolean().nullish(),
											access: z.boolean().nullish(),
											admin: z.boolean().nullish(),
											ownTeam: z.boolean().nullish(),
											createContent: z.boolean().nullish(),
											createOpenAPISpec: z.boolean().nullish(),
											viewBilling: z.boolean().nullish(),
											listMembers: z.boolean().nullish(),
											listTeams: z.boolean().nullish(),
											listIntegrations: z.boolean().nullish(),
											listInstallations: z.boolean().nullish(),
											installIntegration: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									icon: z.string().nullish(),
									app: z.string().nullish(),
									assets: z.string().nullish(),
									publicEndpoint: z.string().nullish(),
									publicContentEndpoint: z.string().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({ admin: z.boolean().nullish() })
								.nullish(),
							contentSecurityPolicy: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/integrations`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteSpaces.addSpaceToSite': operation(
		'Add a space to a site as a content source',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				spaceId: z.json(),
				template: z
					.looseObject({
						id: z.string(),
						params: z
							.looseObject({ contentRefs: z.json().optional() })
							.optional(),
					})
					.optional(),
				sectionId: z.string().min(1).optional(),
				draft: z.boolean().optional(),
				pageId: z.json().optional(),
				empty: z.boolean().optional(),
				title: z.string().min(1).optional(),
			}),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					path: z.string().nullish(),
					pathConflict: z.boolean().nullish(),
					section: z.string().nullish(),
					space: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							emoji: z.string().nullish(),
							visibility: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							deletedAt: z.string().nullish(),
							editMode: z.string().nullish(),
							type: z.string().nullish(),
							mergeRules: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									published: z.string().nullish(),
									public: z.string().nullish(),
									icon: z.string().nullish(),
								})
								.nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							language: z.string().nullish(),
							gitSync: z
								.looseObject({
									repoName: z.string().nullish(),
									installationStatus: z.string().nullish(),
									installationProvider: z.string().nullish(),
									integration: z.string().nullish(),
									installationId: z.string().nullish(),
									parentInstallationId: z.string().nullish(),
									url: z.string().nullish(),
									installationProjectDirectory: z.string().nullish(),
									operation: z
										.looseObject({
											state: z.json().nullish(),
											direction: z.json().nullish(),
											startedAt: z.json().nullish(),
											endedAt: z.json().nullish(),
											error: z.string().nullish(),
											errorAction: z.json().nullish(),
										})
										.nullish(),
									operationTimeout: z.int().nullish(),
									updatedAt: z.string().nullish(),
								})
								.nullish(),
							previousGitSync: z
								.looseObject({
									url: z.string().nullish(),
									projectDirectory: z.string().nullish(),
								})
								.nullish(),
							imports: z
								.array(
									z.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										startedAt: z.json().nullish(),
										completedAt: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										status: z.string().nullish(),
										reason: z.string().nullish(),
										source: z.json().nullish(),
										target: z.json().nullish(),
										site: z.string().nullish(),
										createdBy: z.string().nullish(),
										urls: z
											.looseObject({ location: z.string().nullish() })
											.nullish(),
										pages: z
											.array(
												z.looseObject({
													id: z.string().nullish(),
													sourceURL: z.string().nullish(),
													type: z.string().nullish(),
													status: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
							visitorAuth: z.json().nullish(),
							revision: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							comments: z.number().nullish(),
							changeRequests: z.number().nullish(),
							changeRequestsOpen: z.number().nullish(),
							changeRequestsDraft: z.number().nullish(),
							internal_poweredByV2: z.boolean().nullish(),
							internal_singleWebsocket: z.boolean().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									triggerGitSync: z.boolean().nullish(),
									comment: z.boolean().nullish(),
									merge: z.boolean().nullish(),
									review: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					title: z.string().nullish(),
					localizedTitle: z.json().nullish(),
					default: z.boolean().nullish(),
					condition: z.string().nullish(),
					pageId: z.json().nullish(),
					draft: z.boolean().nullish(),
					hasAdvancedCustomizationFeature: z.boolean().nullish(),
					urls: z.looseObject({ published: z.string().nullish() }).nullish(),
					hidden: z.boolean().nullish(),
				})
				.refine((a) => a['id'] != null),
			z.object({ status: z.literal([204]) }),
		]),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/site-spaces`,
			body: a.body,
			empty: [204],
		}),
	),
	'siteSpaces.listSiteSpaces': operation(
		'List all spaces linked to a site as content sources',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					shareKey: z.string().min(1).optional(),
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					default: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							path: z.string().nullish(),
							pathConflict: z.boolean().nullish(),
							section: z.string().nullish(),
							space: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									emoji: z.json().nullish(),
									visibility: z.json().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
									deletedAt: z.json().nullish(),
									editMode: z.json().nullish(),
									type: z.string().nullish(),
									mergeRules: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											app: z.string().nullish(),
											published: z.string().nullish(),
											public: z.string().nullish(),
											icon: z.json().nullish(),
										})
										.nullish(),
									organization: z.string().nullish(),
									parent: z.string().nullish(),
									language: z.json().nullish(),
									gitSync: z.json().nullish(),
									previousGitSync: z.json().nullish(),
									imports: z.array(z.json()).nullish(),
									visitorAuth: z.json().nullish(),
									revision: z.string().nullish(),
									defaultLevel: z.json().nullish(),
									comments: z.number().nullish(),
									changeRequests: z.number().nullish(),
									changeRequestsOpen: z.number().nullish(),
									changeRequestsDraft: z.number().nullish(),
									internal_poweredByV2: z.boolean().nullish(),
									internal_singleWebsocket: z.boolean().nullish(),
									permissions: z
										.looseObject({
											view: z.boolean().nullish(),
											access: z.boolean().nullish(),
											admin: z.boolean().nullish(),
											viewInviteLinks: z.boolean().nullish(),
											edit: z.boolean().nullish(),
											triggerGitSync: z.boolean().nullish(),
											comment: z.boolean().nullish(),
											merge: z.boolean().nullish(),
											review: z.boolean().nullish(),
											installIntegration: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
							localizedTitle: z.json().nullish(),
							default: z.boolean().nullish(),
							condition: z.string().nullish(),
							pageId: z.json().nullish(),
							draft: z.boolean().nullish(),
							hasAdvancedCustomizationFeature: z.boolean().nullish(),
							urls: z
								.looseObject({ published: z.string().nullish() })
								.nullish(),
							hidden: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/site-spaces`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteSectionGroups.listSiteSectionGroups': operation(
		"List all section groups in a site's navigation structure",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							localizedTitle: z.json().nullish(),
							sections: z.array(z.json()).nullish(),
							condition: z.string().nullish(),
							sectionGroup: z.string().nullish(),
							draft: z.boolean().nullish(),
							children: z.array(z.json()).nullish(),
							icon: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/section-groups`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteSectionGroups.addSectionGroupToSite': operation(
		"Add a section group to a site's navigation structure",
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1),
				condition: z.string().min(1).optional(),
				icon: z.json().optional(),
				sections: z.array(z.string()).min(1).optional(),
				parent: z.string().min(1).optional(),
				draft: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				localizedTitle: z.json().nullish(),
				sections: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							localizedTitle: z.json().nullish(),
							description: z.string().nullish(),
							localizedDescription: z.json().nullish(),
							default: z.boolean().nullish(),
							draft: z.boolean().nullish(),
							hidden: z.boolean().nullish(),
							path: z.string().nullish(),
							pathConflict: z.boolean().nullish(),
							condition: z.string().nullish(),
							sectionGroup: z.string().nullish(),
							siteSpaces: z.array(z.json()).nullish(),
							urls: z
								.looseObject({ published: z.string().nullish() })
								.nullish(),
							icon: z.string().nullish(),
						}),
					)
					.nullish(),
				condition: z.string().nullish(),
				sectionGroup: z.string().nullish(),
				draft: z.boolean().nullish(),
				children: z.array(z.json()).nullish(),
				icon: z.string().nullish(),
				subscriptionNotice: z
					.looseObject({
						type: z.string().nullish(),
						context: z.string().nullish(),
						commercialStatus: z.string().nullish(),
						message: z.string().nullish(),
						trial: z
							.looseObject({
								status: z.string().nullish(),
								endDate: z.string().nullish(),
								daysRemaining: z.int().nullish(),
							})
							.nullish(),
						canManageBilling: z.boolean().nullish(),
						upgradeUrl: z.string().nullish(),
						pricingUrl: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/section-groups`,
			body: a.body,
		}),
	),
	'siteSectionGroups.updateSiteSectionGroupById': operation(
		"Update a section group in a site's navigation structure",
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSectionGroupId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				localizedTitle: z.json().optional(),
				condition: z.json().optional(),
				icon: z.json().optional(),
				draft: z.boolean().optional(),
				parentSectionGroupId: z.json().optional(),
			}),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					title: z.string().nullish(),
					localizedTitle: z.json().nullish(),
					sections: z
						.array(
							z.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								title: z.string().nullish(),
								localizedTitle: z.json().nullish(),
								description: z.string().nullish(),
								localizedDescription: z.json().nullish(),
								default: z.boolean().nullish(),
								draft: z.boolean().nullish(),
								hidden: z.boolean().nullish(),
								path: z.string().nullish(),
								pathConflict: z.boolean().nullish(),
								condition: z.string().nullish(),
								sectionGroup: z.string().nullish(),
								siteSpaces: z.array(z.json()).nullish(),
								urls: z
									.looseObject({ published: z.string().nullish() })
									.nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					condition: z.string().nullish(),
					sectionGroup: z.string().nullish(),
					draft: z.boolean().nullish(),
					children: z.array(z.json()).nullish(),
					icon: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z.object({ status: z.literal([204]) }),
		]),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/section-groups/${encodeURIComponent(String(a['siteSectionGroupId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'siteSectionGroups.deleteSiteSectionGroupById': operation(
		'Delete a site section group',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSectionGroupId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/section-groups/${encodeURIComponent(String(a['siteSectionGroupId']))}`,
			empty: [204, 205],
		}),
	),
	'siteSections.addSectionToSite': operation(
		'Add a new navigation section to a site backed by a space',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				spaceId: z.json(),
				template: z
					.looseObject({
						id: z.string(),
						params: z
							.looseObject({ contentRefs: z.json().optional() })
							.optional(),
					})
					.optional(),
				empty: z.boolean().optional(),
				title: z.json().optional(),
				icon: z.json().optional(),
				draft: z.boolean().optional(),
				pageId: z.string().min(1).optional(),
				siteSectionGroupId: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				localizedTitle: z.json().nullish(),
				description: z.string().nullish(),
				localizedDescription: z.json().nullish(),
				default: z.boolean().nullish(),
				draft: z.boolean().nullish(),
				hidden: z.boolean().nullish(),
				path: z.string().nullish(),
				pathConflict: z.boolean().nullish(),
				condition: z.string().nullish(),
				sectionGroup: z.string().nullish(),
				siteSpaces: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							path: z.string().nullish(),
							pathConflict: z.boolean().nullish(),
							section: z.string().nullish(),
							space: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									emoji: z.json().nullish(),
									visibility: z.json().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
									deletedAt: z.json().nullish(),
									editMode: z.json().nullish(),
									type: z.string().nullish(),
									mergeRules: z.json().nullish(),
									urls: z
										.looseObject({
											location: z.string().nullish(),
											app: z.string().nullish(),
											published: z.string().nullish(),
											public: z.string().nullish(),
											icon: z.json().nullish(),
										})
										.nullish(),
									organization: z.string().nullish(),
									parent: z.string().nullish(),
									language: z.json().nullish(),
									gitSync: z.json().nullish(),
									previousGitSync: z.json().nullish(),
									imports: z.array(z.json()).nullish(),
									visitorAuth: z.json().nullish(),
									revision: z.string().nullish(),
									defaultLevel: z.json().nullish(),
									comments: z.number().nullish(),
									changeRequests: z.number().nullish(),
									changeRequestsOpen: z.number().nullish(),
									changeRequestsDraft: z.number().nullish(),
									internal_poweredByV2: z.boolean().nullish(),
									internal_singleWebsocket: z.boolean().nullish(),
									permissions: z
										.looseObject({
											view: z.boolean().nullish(),
											access: z.boolean().nullish(),
											admin: z.boolean().nullish(),
											viewInviteLinks: z.boolean().nullish(),
											edit: z.boolean().nullish(),
											triggerGitSync: z.boolean().nullish(),
											comment: z.boolean().nullish(),
											merge: z.boolean().nullish(),
											review: z.boolean().nullish(),
											installIntegration: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
							localizedTitle: z.json().nullish(),
							default: z.boolean().nullish(),
							condition: z.string().nullish(),
							pageId: z.json().nullish(),
							draft: z.boolean().nullish(),
							hasAdvancedCustomizationFeature: z.boolean().nullish(),
							urls: z
								.looseObject({ published: z.string().nullish() })
								.nullish(),
							hidden: z.boolean().nullish(),
						}),
					)
					.nullish(),
				urls: z.looseObject({ published: z.string().nullish() }).nullish(),
				icon: z.string().nullish(),
				subscriptionNotice: z
					.looseObject({
						type: z.string().nullish(),
						context: z.string().nullish(),
						commercialStatus: z.string().nullish(),
						message: z.string().nullish(),
						trial: z
							.looseObject({
								status: z.string().nullish(),
								endDate: z.string().nullish(),
								daysRemaining: z.int().nullish(),
							})
							.nullish(),
						canManageBilling: z.boolean().nullish(),
						upgradeUrl: z.string().nullish(),
						pricingUrl: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/sections`,
			body: a.body,
		}),
	),
	'siteSections.listSiteSections': operation(
		'List all navigation sections in a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					shareKey: z.string().min(1).optional(),
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							localizedTitle: z.json().nullish(),
							description: z.string().nullish(),
							localizedDescription: z.json().nullish(),
							default: z.boolean().nullish(),
							draft: z.boolean().nullish(),
							hidden: z.boolean().nullish(),
							path: z.string().nullish(),
							pathConflict: z.boolean().nullish(),
							condition: z.string().nullish(),
							sectionGroup: z.string().nullish(),
							siteSpaces: z.array(z.json()).nullish(),
							urls: z
								.looseObject({ published: z.string().nullish() })
								.nullish(),
							icon: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/sections`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteSections.updateSiteSectionById': operation(
		'Update a navigation section in a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				localizedTitle: z.json().optional(),
				path: z.string().min(1).optional(),
				defaultSiteSpace: z.string().min(1).optional(),
				hidden: z.boolean().optional(),
				condition: z.json().optional(),
				icon: z.json().optional(),
				draft: z.boolean().optional(),
				description: z.json().optional(),
				localizedDescription: z.json().optional(),
				siteSectionGroupId: z.json().optional(),
			}),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					title: z.string().nullish(),
					localizedTitle: z.json().nullish(),
					description: z.string().nullish(),
					localizedDescription: z.json().nullish(),
					default: z.boolean().nullish(),
					draft: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					path: z.string().nullish(),
					pathConflict: z.boolean().nullish(),
					condition: z.string().nullish(),
					sectionGroup: z.string().nullish(),
					siteSpaces: z
						.array(
							z.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								path: z.string().nullish(),
								pathConflict: z.boolean().nullish(),
								section: z.string().nullish(),
								space: z
									.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										title: z.json().nullish(),
										emoji: z.json().nullish(),
										visibility: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										deletedAt: z.json().nullish(),
										editMode: z.json().nullish(),
										type: z.string().nullish(),
										mergeRules: z.json().nullish(),
										urls: z
											.looseObject({
												location: z.string().nullish(),
												app: z.string().nullish(),
												published: z.string().nullish(),
												public: z.string().nullish(),
												icon: z.json().nullish(),
											})
											.nullish(),
										organization: z.string().nullish(),
										parent: z.string().nullish(),
										language: z.json().nullish(),
										gitSync: z.json().nullish(),
										previousGitSync: z.json().nullish(),
										imports: z.array(z.json()).nullish(),
										visitorAuth: z.json().nullish(),
										revision: z.string().nullish(),
										defaultLevel: z.json().nullish(),
										comments: z.number().nullish(),
										changeRequests: z.number().nullish(),
										changeRequestsOpen: z.number().nullish(),
										changeRequestsDraft: z.number().nullish(),
										internal_poweredByV2: z.boolean().nullish(),
										internal_singleWebsocket: z.boolean().nullish(),
										permissions: z
											.looseObject({
												view: z.boolean().nullish(),
												access: z.boolean().nullish(),
												admin: z.boolean().nullish(),
												viewInviteLinks: z.boolean().nullish(),
												edit: z.boolean().nullish(),
												triggerGitSync: z.boolean().nullish(),
												comment: z.boolean().nullish(),
												merge: z.boolean().nullish(),
												review: z.boolean().nullish(),
												installIntegration: z.boolean().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								title: z.string().nullish(),
								localizedTitle: z.json().nullish(),
								default: z.boolean().nullish(),
								condition: z.string().nullish(),
								pageId: z.json().nullish(),
								draft: z.boolean().nullish(),
								hasAdvancedCustomizationFeature: z.boolean().nullish(),
								urls: z
									.looseObject({ published: z.string().nullish() })
									.nullish(),
								hidden: z.boolean().nullish(),
							}),
						)
						.nullish(),
					urls: z.looseObject({ published: z.string().nullish() }).nullish(),
					icon: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z.object({ status: z.literal([204]) }),
		]),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/sections/${encodeURIComponent(String(a['siteSectionId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'siteSections.deleteSiteSectionById': operation(
		'Delete a site section',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/sections/${encodeURIComponent(String(a['siteSectionId']))}`,
			empty: [204, 205],
		}),
	),
	'siteExternalLinks.addExternalLinkToSite': operation(
		"Add an external link to a site's navigation",
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1),
				localizedTitle: z.json().optional(),
				description: z.json().optional(),
				localizedDescription: z.json().optional(),
				icon: z.json().optional(),
				url: z.string().min(1),
				parent: z.string().min(1).optional(),
				draft: z.boolean().optional(),
				condition: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				localizedTitle: z.json().nullish(),
				description: z.string().nullish(),
				localizedDescription: z.json().nullish(),
				icon: z.string().nullish(),
				url: z.string().nullish(),
				sectionGroup: z.string().nullish(),
				draft: z.boolean().nullish(),
				condition: z.string().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/external-links`,
			body: a.body,
		}),
	),
	'siteExternalLinks.updateSiteExternalLinkById': operation(
		"Update an external link in a site's navigation",
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteExternalLinkId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				localizedTitle: z.json().optional(),
				description: z.json().optional(),
				localizedDescription: z.json().optional(),
				icon: z.json().optional(),
				url: z.string().min(1).optional(),
				parent: z.json().optional(),
				draft: z.boolean().optional(),
				condition: z.json().optional(),
			}),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					title: z.string().nullish(),
					localizedTitle: z.json().nullish(),
					description: z.string().nullish(),
					localizedDescription: z.json().nullish(),
					icon: z.string().nullish(),
					url: z.string().nullish(),
					sectionGroup: z.string().nullish(),
					draft: z.boolean().nullish(),
					condition: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z.object({ status: z.literal([204]) }),
		]),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/external-links/${encodeURIComponent(String(a['siteExternalLinkId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'siteExternalLinks.deleteSiteExternalLinkById': operation(
		"Delete an external link from a site's navigation",
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteExternalLinkId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/external-links/${encodeURIComponent(String(a['siteExternalLinkId']))}`,
			empty: [204, 205],
		}),
	),
	'sites.searchSiteContent': operation(
		'Full-text search across all content in a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
			body: z.looseObject({
				query: z.string().min(1),
				searchId: z.string().min(1).optional(),
				expandSections: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z.array(z.json()).nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/search`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'sites.prewarmSiteSearch': operation(
		"Prewarm a site's search cache",
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/search/prewarm`,
			empty: [204],
		}),
	),
	'siteContext.listSiteContextRecords': operation(
		'List all context records',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					type: z.enum(['ticket', 'document']).optional(),
					connector: z.json().optional(),
					connection: z.string().min(1).optional(),
					topic: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							type: z.string().nullish(),
							createdAt: z.string().nullish(),
							processedAt: z.string().nullish(),
							connection: z.string().nullish(),
							connector: z.json().nullish(),
							topics: z.array(z.string()).nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									source: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-records`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.upsertSiteContextRecords': operation(
		'Create or update context records',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.array(
					z.looseObject({
						id: z.string(),
						type: z.enum(['ticket', 'document']),
						title: z.string(),
						description: z.string().optional(),
						body: z.string(),
						url: z.string().optional(),
						createdAt: z.string().optional(),
						metadata: z.json().optional(),
					}),
				)
				.min(1),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-records`,
			body: a.body,
			empty: [204],
		}),
	),
	'siteContext.getSiteContextRecordById': operation(
		'Get a context record',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteContextRecordId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
				createdAt: z.string().nullish(),
				processedAt: z.string().nullish(),
				connection: z.string().nullish(),
				connector: z.json().nullish(),
				topics: z.array(z.string()).nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						source: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-records/${encodeURIComponent(String(a['siteContextRecordId']))}`,
		}),
	),
	'siteContext.listSiteScans': operation(
		'List all site scans',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					topic: z.string().min(1).optional(),
					status: z.enum(['pending', 'running', 'done', 'failed']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							status: z.string().nullish(),
							topic: z.string().nullish(),
							createdAt: z.string().nullish(),
							startedAt: z.string().nullish(),
							finishedAt: z.string().nullish(),
							findings: z
								.looseObject({
									low: z.number().nullish(),
									medium: z.number().nullish(),
									high: z.number().nullish(),
								})
								.nullish(),
							failureMessage: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/scans`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.getSiteScanById': operation(
		'Get a site scan by ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteScanId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				status: z.string().nullish(),
				topic: z.string().nullish(),
				createdAt: z.string().nullish(),
				startedAt: z.string().nullish(),
				finishedAt: z.string().nullish(),
				findings: z
					.looseObject({
						low: z.number().nullish(),
						medium: z.number().nullish(),
						high: z.number().nullish(),
					})
					.nullish(),
				failureMessage: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/scans/${encodeURIComponent(String(a['siteScanId']))}`,
		}),
	),
	'siteContext.listSiteFindings': operation(
		'List documentation issues GitBook has found on a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					topic: z.string().min(1).optional(),
					question: z.string().min(1).optional(),
					status: z.enum(['candidate', 'open', 'done', 'canceled']).optional(),
					type: z
						.array(
							z.enum([
								'content-outdated',
								'content-incorrect',
								'content-gap',
								'broken-link',
								'outbound-link-error',
								'other',
							]),
						)
						.min(1)
						.optional(),
					url: z.string().min(1).optional(),
					severity: z.enum(['low', 'medium', 'high']).optional(),
					autoResolution: z
						.enum(['drafted', 'applied', 'undone', 'skipped'])
						.optional(),
					resolvedBy: z.enum(['agent', 'manual']).optional(),
					autoResolvedAfter: z.string().min(1).optional(),
					hasChangeRequests: z.boolean().optional(),
					state: z
						.enum(['open', 'awaiting-approval', 'resolved', 'ignored'])
						.optional(),
					source: z.array(z.json()).min(1).optional(),
					minSources: z.int().optional(),
					updatedAfter: z.string().min(1).optional(),
					updatedBefore: z.string().min(1).optional(),
					orderBy: z
						.enum(['updatedAt', 'severity', 'sources', 'suggestedFix'])
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							scan: z.string().nullish(),
							topic: z.string().nullish(),
							title: z.string().nullish(),
							changeRequests: z.number().nullish(),
							pages: z.number().nullish(),
							records: z.number().nullish(),
							questions: z.number().nullish(),
							status: z.string().nullish(),
							type: z.string().nullish(),
							severity: z.string().nullish(),
							description: z
								.looseObject({
									object: z.string().nullish(),
									data: z
										.looseObject({ schemaVersion: z.int().nullish() })
										.nullish(),
									nodes: z.array(z.json()).nullish(),
									meta: z
										.looseObject({ token: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							autoFixable: z.boolean().nullish(),
							autoResolution: z.json().nullish(),
							state: z.string().nullish(),
							servingRedirect: z
								.looseObject({
									redirect: z.string().nullish(),
									wildcard: z.boolean().nullish(),
									createdByAgent: z.boolean().nullish(),
								})
								.nullish(),
							awaitingChangeRequest: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									findings: z.number().nullish(),
								})
								.nullish(),
							actions: z.array(z.json()).nullish(),
							brokenLinkAction: z
								.looseObject({
									source: z.json().nullish(),
									captureWildcard: z.boolean().nullish(),
									destination: z.json().nullish(),
								})
								.nullish(),
							outboundLink: z
								.looseObject({
									url: z.string().nullish(),
									host: z.string().nullish(),
									status: z.string().nullish(),
									failureKind: z.string().nullish(),
									httpStatus: z.number().nullish(),
									checkedAt: z.json().nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/findings`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.getSiteFindingById': operation(
		'Get details of a single documentation issue',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteFindingId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				scan: z.string().nullish(),
				topic: z.string().nullish(),
				title: z.string().nullish(),
				changeRequests: z.number().nullish(),
				pages: z.number().nullish(),
				records: z.number().nullish(),
				questions: z.number().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				severity: z.string().nullish(),
				description: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				autoFixable: z.boolean().nullish(),
				autoResolution: z.json().nullish(),
				state: z.string().nullish(),
				servingRedirect: z
					.looseObject({
						redirect: z.string().nullish(),
						wildcard: z.boolean().nullish(),
						createdByAgent: z.boolean().nullish(),
					})
					.nullish(),
				awaitingChangeRequest: z
					.looseObject({
						space: z.string().nullish(),
						changeRequest: z.string().nullish(),
						findings: z.number().nullish(),
					})
					.nullish(),
				actions: z
					.array(
						z.looseObject({
							action: z.string().nullish(),
							permission: z.string().nullish(),
						}),
					)
					.nullish(),
				brokenLinkAction: z
					.looseObject({
						source: z.string().nullish(),
						captureWildcard: z.boolean().nullish(),
						destination: z
							.looseObject({
								kind: z.string().nullish(),
								spaceId: z.string().nullish(),
								path: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				outboundLink: z
					.looseObject({
						url: z.string().nullish(),
						host: z.string().nullish(),
						status: z.string().nullish(),
						failureKind: z.string().nullish(),
						httpStatus: z.number().nullish(),
						checkedAt: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/findings/${encodeURIComponent(String(a['siteFindingId']))}`,
		}),
	),
	'siteContext.listChangeRequestsForSiteFinding': operation(
		'List content fixes already proposed for a documentation issue',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteFindingId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							number: z.number().nullish(),
							reverts: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							revertedBy: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							status: z.string().nullish(),
							subject: z.string().nullish(),
							description: z
								.looseObject({
									object: z.string().nullish(),
									data: z
										.looseObject({ schemaVersion: z.int().nullish() })
										.nullish(),
									nodes: z.array(z.json()).nullish(),
									meta: z
										.looseObject({ token: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							mergedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							mergedAt: z.string().nullish(),
							space: z.string().nullish(),
							revision: z.string().nullish(),
							revisionInitial: z.string().nullish(),
							revisionMergedAncestor: z.string().nullish(),
							revisionMerged: z.string().nullish(),
							comments: z.number().nullish(),
							changeCounts: z
								.looseObject({
									pages: z.json().nullish(),
									library: z.json().nullish(),
									blocks: z.json().nullish(),
									blocksOmittedReason: z.string().nullish(),
								})
								.nullish(),
							siteTopic: z
								.looseObject({
									site: z.string().nullish(),
									topic: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFinding: z
								.looseObject({
									site: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFindings: z
								.array(
									z.looseObject({
										site: z.string().nullish(),
										finding: z.string().nullish(),
									}),
								)
								.nullish(),
							styleguide: z
								.looseObject({
									site: z.string().nullish(),
									run: z.string().nullish(),
									changedPages: z.number().nullish(),
									checkedAt: z.json().nullish(),
								})
								.nullish(),
							outdated: z.boolean().nullish(),
							imports: z.array(z.json()).nullish(),
							links: z.array(z.json()).nullish(),
							urls: z
								.looseObject({
									app: z.string().nullish(),
									location: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/findings/${encodeURIComponent(String(a['siteFindingId']))}/change-requests`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.triggerChangeRequestsForSiteFinding': operation(
		'Fix a documentation issue by generating a change request',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteFindingId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([202]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/findings/${encodeURIComponent(String(a['siteFindingId']))}/change-requests`,
			empty: [202],
		}),
	),
	'siteContext.listPagesForSiteFinding': operation(
		'List the pages affected by a documentation issue',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteFindingId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							spaceId: z.string().nullish(),
							page: z
								.looseObject({
									id: z.string().nullish(),
									type: z.json().nullish(),
									title: z.string().nullish(),
									path: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/findings/${encodeURIComponent(String(a['siteFindingId']))}/pages`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.listQuestionsForSiteFinding': operation(
		'List the Ask-AI questions evidencing a documentation issue',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteFindingId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							question: z.string().nullish(),
							type: z.string().nullish(),
							intent: z.json().nullish(),
							createdAt: z.string().nullish(),
							askedAt: z.string().nullish(),
							stats: z
								.looseObject({
									total: z.number().nullish(),
									answers: z.number().nullish(),
									feedback: z.json().nullish(),
									answered: z.json().nullish(),
									relevance: z.json().nullish(),
									types: z.json().nullish(),
									channelTypes: z.json().nullish(),
									channels: z.json().nullish(),
									visitorTypes: z.json().nullish(),
									intents: z.json().nullish(),
									siteSaid: z.json().nullish(),
									escalations: z.json().nullish(),
									goals: z.number().nullish(),
									weeklyPulse: z.array(z.number()).nullish(),
								})
								.nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/findings/${encodeURIComponent(String(a['siteFindingId']))}/questions`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.listRecordsForSiteFinding': operation(
		'List the source content evidencing a documentation issue',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteFindingId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							type: z.string().nullish(),
							createdAt: z.string().nullish(),
							processedAt: z.string().nullish(),
							connection: z.string().nullish(),
							connector: z.json().nullish(),
							topics: z.array(z.string()).nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									source: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/findings/${encodeURIComponent(String(a['siteFindingId']))}/records`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.applySiteFindingAction': operation(
		'Apply an action to a finding',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteFindingId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				action: z.enum([
					'approve',
					'reject',
					'create-redirect',
					'mark-resolved',
					'reopen',
					'ignore',
					'restore',
				]),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				scan: z.string().nullish(),
				topic: z.string().nullish(),
				title: z.string().nullish(),
				changeRequests: z.number().nullish(),
				pages: z.number().nullish(),
				records: z.number().nullish(),
				questions: z.number().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				severity: z.string().nullish(),
				description: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				autoFixable: z.boolean().nullish(),
				autoResolution: z.json().nullish(),
				state: z.string().nullish(),
				servingRedirect: z
					.looseObject({
						redirect: z.string().nullish(),
						wildcard: z.boolean().nullish(),
						createdByAgent: z.boolean().nullish(),
					})
					.nullish(),
				awaitingChangeRequest: z
					.looseObject({
						space: z.string().nullish(),
						changeRequest: z.string().nullish(),
						findings: z.number().nullish(),
					})
					.nullish(),
				actions: z
					.array(
						z.looseObject({
							action: z.string().nullish(),
							permission: z.string().nullish(),
						}),
					)
					.nullish(),
				brokenLinkAction: z
					.looseObject({
						source: z.string().nullish(),
						captureWildcard: z.boolean().nullish(),
						destination: z
							.looseObject({
								kind: z.string().nullish(),
								spaceId: z.string().nullish(),
								path: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				outboundLink: z
					.looseObject({
						url: z.string().nullish(),
						host: z.string().nullish(),
						status: z.string().nullish(),
						failureKind: z.string().nullish(),
						httpStatus: z.number().nullish(),
						checkedAt: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/findings/${encodeURIComponent(String(a['siteFindingId']))}/actions`,
			body: a.body,
		}),
	),
	'siteContext.getSiteFindingStats': operation(
		'Get a summary of documentation issues found on a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					topic: z.string().min(1).optional(),
					status: z.enum(['candidate', 'open', 'done', 'canceled']).optional(),
					type: z
						.array(
							z.enum([
								'content-outdated',
								'content-incorrect',
								'content-gap',
								'broken-link',
								'outbound-link-error',
								'other',
							]),
						)
						.min(1)
						.optional(),
					severity: z.enum(['low', 'medium', 'high']).optional(),
					autoResolution: z
						.enum(['drafted', 'applied', 'undone', 'skipped'])
						.optional(),
					resolvedBy: z.enum(['agent', 'manual']).optional(),
					autoResolvedAfter: z.string().min(1).optional(),
					hasChangeRequests: z.boolean().optional(),
					source: z.array(z.json()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				total: z.number().nullish(),
				statuses: z
					.looseObject({
						open: z.number().nullish(),
						done: z.number().nullish(),
						canceled: z.number().nullish(),
					})
					.nullish(),
				severities: z
					.looseObject({
						low: z.number().nullish(),
						medium: z.number().nullish(),
						high: z.number().nullish(),
					})
					.nullish(),
				connectors: z.json().nullish(),
				brokenLinks: z
					.looseObject({
						redirectSuggested: z.number().nullish(),
						noMatchingPage: z.number().nullish(),
					})
					.nullish(),
				questions: z.number().nullish(),
				mergedChangeRequests: z.number().nullish(),
			})
			.refine((a) => a['total'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/stats/findings`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.listSiteContextConnections': operation(
		'List all context connections',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							createdAt: z.string().nullish(),
							syncedAt: z.string().nullish(),
							label: z.string().nullish(),
							filter: z.string().nullish(),
							status: z.string().nullish(),
							records: z.int().nullish(),
							failureMessage: z.string().nullish(),
							failureReason: z.string().nullish(),
							skipReason: z.string().nullish(),
							email: z
								.looseObject({ ingestionAddress: z.string().nullish() })
								.nullish(),
							usageSettings: z
								.looseObject({
									changeRequests: z.boolean().nullish(),
									search: z.boolean().nullish(),
									sync: z.boolean().nullish(),
									searchBoost: z.json().nullish(),
								})
								.nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-connections`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.createSiteContextConnection': operation(
		'Create a context connection',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				usageSettings: z
					.looseObject({
						changeRequests: z.boolean(),
						search: z.boolean(),
						sync: z.boolean().optional(),
						searchBoost: z.enum(['x0.8', 'x1.0', 'x1.2']),
					})
					.optional(),
				filter: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				syncedAt: z.string().nullish(),
				label: z.string().nullish(),
				filter: z.string().nullish(),
				status: z.string().nullish(),
				records: z.int().nullish(),
				failureMessage: z.string().nullish(),
				failureReason: z.string().nullish(),
				skipReason: z.string().nullish(),
				email: z
					.looseObject({ ingestionAddress: z.string().nullish() })
					.nullish(),
				usageSettings: z
					.looseObject({
						changeRequests: z.boolean().nullish(),
						search: z.boolean().nullish(),
						sync: z.boolean().nullish(),
						searchBoost: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-connections`,
			body: a.body,
		}),
	),
	'siteContext.getSiteContextConnectionById': operation(
		'Get a context connection',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteContextConnectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				syncedAt: z.string().nullish(),
				label: z.string().nullish(),
				filter: z.string().nullish(),
				status: z.string().nullish(),
				records: z.int().nullish(),
				failureMessage: z.string().nullish(),
				failureReason: z.string().nullish(),
				skipReason: z.string().nullish(),
				email: z
					.looseObject({ ingestionAddress: z.string().nullish() })
					.nullish(),
				usageSettings: z
					.looseObject({
						changeRequests: z.boolean().nullish(),
						search: z.boolean().nullish(),
						sync: z.boolean().nullish(),
						searchBoost: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-connections/${encodeURIComponent(String(a['siteContextConnectionId']))}`,
		}),
	),
	'siteContext.updateSiteContextConnectionById': operation(
		'Update a context connection',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteContextConnectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.json(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				syncedAt: z.string().nullish(),
				label: z.string().nullish(),
				filter: z.string().nullish(),
				status: z.string().nullish(),
				records: z.int().nullish(),
				failureMessage: z.string().nullish(),
				failureReason: z.string().nullish(),
				skipReason: z.string().nullish(),
				email: z
					.looseObject({ ingestionAddress: z.string().nullish() })
					.nullish(),
				usageSettings: z
					.looseObject({
						changeRequests: z.boolean().nullish(),
						search: z.boolean().nullish(),
						sync: z.boolean().nullish(),
						searchBoost: z.string().nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-connections/${encodeURIComponent(String(a['siteContextConnectionId']))}`,
			body: a.body,
		}),
	),
	'siteContext.deleteSiteContextConnectionById': operation(
		'Delete a context connection',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteContextConnectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-connections/${encodeURIComponent(String(a['siteContextConnectionId']))}`,
			empty: [204, 205],
		}),
	),
	'siteContext.syncSiteContextConnection': operation(
		'Trigger a sync for a context connection',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteContextConnectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-connections/${encodeURIComponent(String(a['siteContextConnectionId']))}/sync`,
			empty: [204],
		}),
	),
	'siteContext.testSiteContextConnection': operation(
		"Test a context connection's stored credentials",
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteContextConnectionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				success: z.boolean().nullish(),
				error: z.string().nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/context-connections/${encodeURIComponent(String(a['siteContextConnectionId']))}/test`,
		}),
	),
	'siteContext.listSiteTopics': operation(
		'List all topics',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					from: z.string().min(1).optional(),
					to: z.string().min(1).optional(),
					relevance: z
						.array(z.enum(['relevant', 'spam', 'off-topic', 'unclear']))
						.min(1)
						.optional(),
					channelType: z.array(z.json()).min(1).optional(),
					visitorType: z
						.array(z.enum(['human', 'agent', 'bot', 'unknown']))
						.min(1)
						.optional(),
					visitorBot: z.array(z.string()).min(1).optional(),
					intent: z
						.array(
							z.enum([
								'can-it',
								'how-to',
								'how-it-works',
								'details',
								'troubleshoot',
								'pricing',
								'trust',
								'fit',
								'other',
							]),
						)
						.min(1)
						.optional(),
					siteSaid: z
						.array(
							z.enum([
								'covered',
								'limited',
								'unsupported',
								'no-answer',
								'needs-support',
							]),
						)
						.min(1)
						.optional(),
					escalation: z
						.array(z.enum(['docs', 'team', 'support', 'none']))
						.min(1)
						.optional(),
					visitorAuthentication: z
						.array(z.enum(['authenticated', 'anonymous']))
						.min(1)
						.optional(),
					citedPage: z.array(z.string()).min(1).optional(),
					citedSiteSpace: z.array(z.string()).min(1).optional(),
					citedSiteSection: z.array(z.string()).min(1).optional(),
					answered: z
						.array(z.enum(['no', 'partially', 'yes']))
						.min(1)
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							label: z.string().nullish(),
							parent: z
								.looseObject({
									id: z.string().nullish(),
									label: z.string().nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							icon: z.string().nullish(),
							summary: z
								.looseObject({
									object: z.string().nullish(),
									data: z
										.looseObject({ schemaVersion: z.int().nullish() })
										.nullish(),
									nodes: z.array(z.json()).nullish(),
									meta: z
										.looseObject({ token: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							usageSettings: z
								.looseObject({ changeRequests: z.boolean().nullish() })
								.nullish(),
							pages: z.number().nullish(),
							records: z.number().nullish(),
							findings: z
								.looseObject({
									open: z.number().nullish(),
									total: z.number().nullish(),
								})
								.nullish(),
							questions: z
								.looseObject({
									total: z.number().nullish(),
									answers: z.number().nullish(),
									feedback: z.json().nullish(),
									answered: z.json().nullish(),
									relevance: z.json().nullish(),
									types: z.json().nullish(),
									channelTypes: z.json().nullish(),
									channels: z.json().nullish(),
									visitorTypes: z.json().nullish(),
									intents: z.json().nullish(),
									siteSaid: z.json().nullish(),
									escalations: z.json().nullish(),
									goals: z.number().nullish(),
									weeklyPulse: z.array(z.number()).nullish(),
								})
								.nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/topics`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteContext.getSiteTopicById': operation(
		'Get a topic',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteTopicId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				label: z.string().nullish(),
				parent: z
					.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				icon: z.string().nullish(),
				summary: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				usageSettings: z
					.looseObject({ changeRequests: z.boolean().nullish() })
					.nullish(),
				pages: z.number().nullish(),
				records: z.number().nullish(),
				findings: z
					.looseObject({
						open: z.number().nullish(),
						total: z.number().nullish(),
					})
					.nullish(),
				questions: z
					.looseObject({
						total: z.number().nullish(),
						answers: z.number().nullish(),
						feedback: z
							.looseObject({
								positive: z.number().nullish(),
								negative: z.number().nullish(),
								unrated: z.number().nullish(),
							})
							.nullish(),
						answered: z
							.looseObject({
								yes: z.number().nullish(),
								partially: z.number().nullish(),
								no: z.number().nullish(),
							})
							.nullish(),
						relevance: z
							.looseObject({
								relevant: z.number().nullish(),
								spam: z.number().nullish(),
								'off-topic': z.number().nullish(),
								unclear: z.number().nullish(),
							})
							.nullish(),
						types: z
							.looseObject({
								exploring: z.number().nullish(),
								'how-to': z.number().nullish(),
								troubleshooting: z.number().nullish(),
								reference: z.number().nullish(),
								unknown: z.number().nullish(),
							})
							.nullish(),
						channelTypes: z.json().nullish(),
						channels: z.json().nullish(),
						visitorTypes: z
							.looseObject({
								human: z.number().nullish(),
								agent: z.number().nullish(),
								bot: z.number().nullish(),
								unknown: z.number().nullish(),
							})
							.nullish(),
						intents: z
							.looseObject({
								'can-it': z.number().nullish(),
								'how-to': z.number().nullish(),
								'how-it-works': z.number().nullish(),
								details: z.number().nullish(),
								troubleshoot: z.number().nullish(),
								pricing: z.number().nullish(),
								trust: z.number().nullish(),
								fit: z.number().nullish(),
								other: z.number().nullish(),
								unlabelled: z.number().nullish(),
							})
							.nullish(),
						siteSaid: z
							.looseObject({
								covered: z.number().nullish(),
								limited: z.number().nullish(),
								unsupported: z.number().nullish(),
								'no-answer': z.number().nullish(),
								'needs-support': z.number().nullish(),
								unlabelled: z.number().nullish(),
							})
							.nullish(),
						escalations: z
							.looseObject({
								docs: z.number().nullish(),
								team: z.number().nullish(),
								support: z.number().nullish(),
								none: z.number().nullish(),
								unlabelled: z.number().nullish(),
							})
							.nullish(),
						goals: z.number().nullish(),
						weeklyPulse: z.array(z.number()).nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/topics/${encodeURIComponent(String(a['siteTopicId']))}`,
		}),
	),
	'siteContext.updateSiteTopicById': operation(
		'Update a topic',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteTopicId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				usageSettings: z.looseObject({ changeRequests: z.boolean() }),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				label: z.string().nullish(),
				parent: z
					.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				icon: z.string().nullish(),
				summary: z
					.looseObject({
						object: z.string().nullish(),
						data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
						nodes: z.array(z.json()).nullish(),
						meta: z.looseObject({ token: z.string().nullish() }).nullish(),
					})
					.nullish(),
				usageSettings: z
					.looseObject({ changeRequests: z.boolean().nullish() })
					.nullish(),
				pages: z.number().nullish(),
				records: z.number().nullish(),
				findings: z
					.looseObject({
						open: z.number().nullish(),
						total: z.number().nullish(),
					})
					.nullish(),
				questions: z
					.looseObject({
						total: z.number().nullish(),
						answers: z.number().nullish(),
						feedback: z
							.looseObject({
								positive: z.number().nullish(),
								negative: z.number().nullish(),
								unrated: z.number().nullish(),
							})
							.nullish(),
						answered: z
							.looseObject({
								yes: z.number().nullish(),
								partially: z.number().nullish(),
								no: z.number().nullish(),
							})
							.nullish(),
						relevance: z
							.looseObject({
								relevant: z.number().nullish(),
								spam: z.number().nullish(),
								'off-topic': z.number().nullish(),
								unclear: z.number().nullish(),
							})
							.nullish(),
						types: z
							.looseObject({
								exploring: z.number().nullish(),
								'how-to': z.number().nullish(),
								troubleshooting: z.number().nullish(),
								reference: z.number().nullish(),
								unknown: z.number().nullish(),
							})
							.nullish(),
						channelTypes: z.json().nullish(),
						channels: z.json().nullish(),
						visitorTypes: z
							.looseObject({
								human: z.number().nullish(),
								agent: z.number().nullish(),
								bot: z.number().nullish(),
								unknown: z.number().nullish(),
							})
							.nullish(),
						intents: z
							.looseObject({
								'can-it': z.number().nullish(),
								'how-to': z.number().nullish(),
								'how-it-works': z.number().nullish(),
								details: z.number().nullish(),
								troubleshoot: z.number().nullish(),
								pricing: z.number().nullish(),
								trust: z.number().nullish(),
								fit: z.number().nullish(),
								other: z.number().nullish(),
								unlabelled: z.number().nullish(),
							})
							.nullish(),
						siteSaid: z
							.looseObject({
								covered: z.number().nullish(),
								limited: z.number().nullish(),
								unsupported: z.number().nullish(),
								'no-answer': z.number().nullish(),
								'needs-support': z.number().nullish(),
								unlabelled: z.number().nullish(),
							})
							.nullish(),
						escalations: z
							.looseObject({
								docs: z.number().nullish(),
								team: z.number().nullish(),
								support: z.number().nullish(),
								none: z.number().nullish(),
								unlabelled: z.number().nullish(),
							})
							.nullish(),
						goals: z.number().nullish(),
						weeklyPulse: z.array(z.number()).nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/topics/${encodeURIComponent(String(a['siteTopicId']))}`,
			body: a.body,
		}),
	),
	'siteContext.deleteSiteTopicFindings': operation(
		'Delete all documentation issues found under a topic',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteTopicId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/topics/${encodeURIComponent(String(a['siteTopicId']))}/findings`,
			empty: [204, 205],
		}),
	),
	'siteQuestions.listSiteQuestions': operation(
		"List the questions visitors asked a site's Ask AI assistant",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					from: z.string().min(1).optional(),
					to: z.string().min(1).optional(),
					type: z
						.enum([
							'exploring',
							'how-to',
							'troubleshooting',
							'reference',
							'unknown',
						])
						.optional(),
					relevance: z
						.array(z.enum(['relevant', 'spam', 'off-topic', 'unclear']))
						.min(1)
						.optional(),
					channelType: z.array(z.json()).min(1).optional(),
					visitorType: z
						.array(z.enum(['human', 'agent', 'bot', 'unknown']))
						.min(1)
						.optional(),
					visitorBot: z.array(z.string()).min(1).optional(),
					intent: z
						.array(
							z.enum([
								'can-it',
								'how-to',
								'how-it-works',
								'details',
								'troubleshoot',
								'pricing',
								'trust',
								'fit',
								'other',
							]),
						)
						.min(1)
						.optional(),
					siteSaid: z
						.array(
							z.enum([
								'covered',
								'limited',
								'unsupported',
								'no-answer',
								'needs-support',
							]),
						)
						.min(1)
						.optional(),
					escalation: z
						.array(z.enum(['docs', 'team', 'support', 'none']))
						.min(1)
						.optional(),
					visitorAuthentication: z
						.array(z.enum(['authenticated', 'anonymous']))
						.min(1)
						.optional(),
					citedPage: z.array(z.string()).min(1).optional(),
					citedSiteSpace: z.array(z.string()).min(1).optional(),
					citedSiteSection: z.array(z.string()).min(1).optional(),
					search: z.string().min(1).optional(),
					answered: z
						.array(z.enum(['no', 'partially', 'yes']))
						.min(1)
						.optional(),
					topic: z.array(z.string()).min(1).optional(),
					order: z.enum(['asc', 'desc']).optional(),
					sort: z
						.enum([
							'askedAt',
							'stats.answered',
							'stats.feedback',
							'stats.answers',
						])
						.optional(),
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							question: z.string().nullish(),
							type: z.string().nullish(),
							intent: z.json().nullish(),
							createdAt: z.string().nullish(),
							askedAt: z.string().nullish(),
							stats: z
								.looseObject({
									total: z.number().nullish(),
									answers: z.number().nullish(),
									feedback: z.json().nullish(),
									answered: z.json().nullish(),
									relevance: z.json().nullish(),
									types: z.json().nullish(),
									channelTypes: z.json().nullish(),
									channels: z.json().nullish(),
									visitorTypes: z.json().nullish(),
									intents: z.json().nullish(),
									siteSaid: z.json().nullish(),
									escalations: z.json().nullish(),
									goals: z.number().nullish(),
									weeklyPulse: z.array(z.number()).nullish(),
								})
								.nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/questions`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteQuestions.getSiteQuestionById': operation(
		'Get a single Ask AI question by ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteQuestionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					from: z.string().min(1).optional(),
					to: z.string().min(1).optional(),
					relevance: z
						.array(z.enum(['relevant', 'spam', 'off-topic', 'unclear']))
						.min(1)
						.optional(),
					channelType: z.array(z.json()).min(1).optional(),
					visitorType: z
						.array(z.enum(['human', 'agent', 'bot', 'unknown']))
						.min(1)
						.optional(),
					visitorAuthentication: z
						.array(z.enum(['authenticated', 'anonymous']))
						.min(1)
						.optional(),
					answered: z
						.array(z.enum(['no', 'partially', 'yes']))
						.min(1)
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				question: z.string().nullish(),
				type: z.string().nullish(),
				intent: z.json().nullish(),
				createdAt: z.string().nullish(),
				askedAt: z.string().nullish(),
				stats: z
					.looseObject({
						total: z.number().nullish(),
						answers: z.number().nullish(),
						feedback: z
							.looseObject({
								positive: z.number().nullish(),
								negative: z.number().nullish(),
								unrated: z.number().nullish(),
							})
							.nullish(),
						answered: z
							.looseObject({
								yes: z.number().nullish(),
								partially: z.number().nullish(),
								no: z.number().nullish(),
							})
							.nullish(),
						relevance: z
							.looseObject({
								relevant: z.number().nullish(),
								spam: z.number().nullish(),
								'off-topic': z.number().nullish(),
								unclear: z.number().nullish(),
							})
							.nullish(),
						types: z
							.looseObject({
								exploring: z.number().nullish(),
								'how-to': z.number().nullish(),
								troubleshooting: z.number().nullish(),
								reference: z.number().nullish(),
								unknown: z.number().nullish(),
							})
							.nullish(),
						channelTypes: z.json().nullish(),
						channels: z.json().nullish(),
						visitorTypes: z
							.looseObject({
								human: z.number().nullish(),
								agent: z.number().nullish(),
								bot: z.number().nullish(),
								unknown: z.number().nullish(),
							})
							.nullish(),
						intents: z
							.looseObject({
								'can-it': z.number().nullish(),
								'how-to': z.number().nullish(),
								'how-it-works': z.number().nullish(),
								details: z.number().nullish(),
								troubleshoot: z.number().nullish(),
								pricing: z.number().nullish(),
								trust: z.number().nullish(),
								fit: z.number().nullish(),
								other: z.number().nullish(),
								unlabelled: z.number().nullish(),
							})
							.nullish(),
						siteSaid: z
							.looseObject({
								covered: z.number().nullish(),
								limited: z.number().nullish(),
								unsupported: z.number().nullish(),
								'no-answer': z.number().nullish(),
								'needs-support': z.number().nullish(),
								unlabelled: z.number().nullish(),
							})
							.nullish(),
						escalations: z
							.looseObject({
								docs: z.number().nullish(),
								team: z.number().nullish(),
								support: z.number().nullish(),
								none: z.number().nullish(),
								unlabelled: z.number().nullish(),
							})
							.nullish(),
						goals: z.number().nullish(),
						weeklyPulse: z.array(z.number()).nullish(),
					})
					.nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/questions/${encodeURIComponent(String(a['siteQuestionId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteQuestions.deleteSiteQuestionById': operation(
		'Delete an Ask AI question',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteQuestionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/questions/${encodeURIComponent(String(a['siteQuestionId']))}`,
			empty: [204, 205],
		}),
	),
	'siteQuestions.listSiteQuestionSources': operation(
		'List the documentation sources used to answer a question',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteQuestionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					from: z.string().min(1).optional(),
					to: z.string().min(1).optional(),
					relevance: z
						.array(z.enum(['relevant', 'spam', 'off-topic', 'unclear']))
						.min(1)
						.optional(),
					channelType: z.array(z.json()).min(1).optional(),
					visitorType: z
						.array(z.enum(['human', 'agent', 'bot', 'unknown']))
						.min(1)
						.optional(),
					visitorAuthentication: z
						.array(z.enum(['authenticated', 'anonymous']))
						.min(1)
						.optional(),
					answered: z
						.array(z.enum(['no', 'partially', 'yes']))
						.min(1)
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z.array(z.json()).nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/questions/${encodeURIComponent(String(a['siteQuestionId']))}/sources`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteQuestions.getSiteQuestionStats': operation(
		'Get aggregate Ask AI question statistics for a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					from: z.string().min(1).optional(),
					to: z.string().min(1).optional(),
					topic: z.array(z.string()).min(1).optional(),
					relevance: z
						.array(z.enum(['relevant', 'spam', 'off-topic', 'unclear']))
						.min(1)
						.optional(),
					channelType: z.array(z.json()).min(1).optional(),
					visitorType: z
						.array(z.enum(['human', 'agent', 'bot', 'unknown']))
						.min(1)
						.optional(),
					visitorBot: z.array(z.string()).min(1).optional(),
					intent: z
						.array(
							z.enum([
								'can-it',
								'how-to',
								'how-it-works',
								'details',
								'troubleshoot',
								'pricing',
								'trust',
								'fit',
								'other',
							]),
						)
						.min(1)
						.optional(),
					siteSaid: z
						.array(
							z.enum([
								'covered',
								'limited',
								'unsupported',
								'no-answer',
								'needs-support',
							]),
						)
						.min(1)
						.optional(),
					escalation: z
						.array(z.enum(['docs', 'team', 'support', 'none']))
						.min(1)
						.optional(),
					visitorAuthentication: z
						.array(z.enum(['authenticated', 'anonymous']))
						.min(1)
						.optional(),
					citedPage: z.array(z.string()).min(1).optional(),
					citedSiteSpace: z.array(z.string()).min(1).optional(),
					citedSiteSection: z.array(z.string()).min(1).optional(),
					answered: z
						.array(z.enum(['no', 'partially', 'yes']))
						.min(1)
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				total: z.number().nullish(),
				answers: z.number().nullish(),
				feedback: z
					.looseObject({
						positive: z.number().nullish(),
						negative: z.number().nullish(),
						unrated: z.number().nullish(),
					})
					.nullish(),
				answered: z
					.looseObject({
						yes: z.number().nullish(),
						partially: z.number().nullish(),
						no: z.number().nullish(),
					})
					.nullish(),
				relevance: z
					.looseObject({
						relevant: z.number().nullish(),
						spam: z.number().nullish(),
						'off-topic': z.number().nullish(),
						unclear: z.number().nullish(),
					})
					.nullish(),
				types: z
					.looseObject({
						exploring: z.number().nullish(),
						'how-to': z.number().nullish(),
						troubleshooting: z.number().nullish(),
						reference: z.number().nullish(),
						unknown: z.number().nullish(),
					})
					.nullish(),
				channelTypes: z.json().nullish(),
				channels: z.json().nullish(),
				visitorTypes: z
					.looseObject({
						human: z.number().nullish(),
						agent: z.number().nullish(),
						bot: z.number().nullish(),
						unknown: z.number().nullish(),
					})
					.nullish(),
				intents: z
					.looseObject({
						'can-it': z.number().nullish(),
						'how-to': z.number().nullish(),
						'how-it-works': z.number().nullish(),
						details: z.number().nullish(),
						troubleshoot: z.number().nullish(),
						pricing: z.number().nullish(),
						trust: z.number().nullish(),
						fit: z.number().nullish(),
						other: z.number().nullish(),
						unlabelled: z.number().nullish(),
					})
					.nullish(),
				siteSaid: z
					.looseObject({
						covered: z.number().nullish(),
						limited: z.number().nullish(),
						unsupported: z.number().nullish(),
						'no-answer': z.number().nullish(),
						'needs-support': z.number().nullish(),
						unlabelled: z.number().nullish(),
					})
					.nullish(),
				escalations: z
					.looseObject({
						docs: z.number().nullish(),
						team: z.number().nullish(),
						support: z.number().nullish(),
						none: z.number().nullish(),
						unlabelled: z.number().nullish(),
					})
					.nullish(),
				goals: z.number().nullish(),
				weeklyPulse: z.array(z.number()).nullish(),
			})
			.refine((a) => a['total'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/question-stats`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteQuestions.getSiteQuestionTimeline': operation(
		'Get Ask AI answers over time for a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				from: z.string().min(1),
				to: z.string().min(1),
				interval: z.enum(['hour', 'day', 'week', 'month']),
				topic: z.array(z.string()).min(1).optional(),
				relevance: z
					.array(z.enum(['relevant', 'spam', 'off-topic', 'unclear']))
					.min(1)
					.optional(),
				channelType: z.array(z.json()).min(1).optional(),
				visitorType: z
					.array(z.enum(['human', 'agent', 'bot', 'unknown']))
					.min(1)
					.optional(),
				visitorBot: z.array(z.string()).min(1).optional(),
				intent: z
					.array(
						z.enum([
							'can-it',
							'how-to',
							'how-it-works',
							'details',
							'troubleshoot',
							'pricing',
							'trust',
							'fit',
							'other',
						]),
					)
					.min(1)
					.optional(),
				siteSaid: z
					.array(
						z.enum([
							'covered',
							'limited',
							'unsupported',
							'no-answer',
							'needs-support',
						]),
					)
					.min(1)
					.optional(),
				escalation: z
					.array(z.enum(['docs', 'team', 'support', 'none']))
					.min(1)
					.optional(),
				visitorAuthentication: z
					.array(z.enum(['authenticated', 'anonymous']))
					.min(1)
					.optional(),
				citedPage: z.array(z.string()).min(1).optional(),
				citedSiteSpace: z.array(z.string()).min(1).optional(),
				citedSiteSection: z.array(z.string()).min(1).optional(),
				answered: z
					.array(z.enum(['no', 'partially', 'yes']))
					.min(1)
					.optional(),
			}),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							time: z.string().nullish(),
							answers: z.number().nullish(),
							visitors: z.number().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/question-timeline`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteQuestions.listSiteQuestionAnswers': operation(
		"List the answers a site's Ask AI assistant generated",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					question: z.string().min(1).optional(),
					from: z.string().min(1).optional(),
					to: z.string().min(1).optional(),
					language: z.string().min(1).optional(),
					answered: z
						.array(z.enum(['no', 'partially', 'yes']))
						.min(1)
						.optional(),
					helpfulness: z.enum(['low', 'medium', 'high']).optional(),
					relevance: z
						.array(z.enum(['relevant', 'spam', 'off-topic', 'unclear']))
						.min(1)
						.optional(),
					channelType: z.array(z.json()).min(1).optional(),
					visitorType: z
						.array(z.enum(['human', 'agent', 'bot', 'unknown']))
						.min(1)
						.optional(),
					visitorAuthentication: z
						.array(z.enum(['authenticated', 'anonymous']))
						.min(1)
						.optional(),
					'question.type': z
						.enum([
							'exploring',
							'how-to',
							'troubleshooting',
							'reference',
							'unknown',
						])
						.optional(),
					topic: z.string().min(1).optional(),
					thread: z.string().min(1).optional(),
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							question: z
								.looseObject({
									id: z.string().nullish(),
									type: z.json().nullish(),
								})
								.nullish(),
							topics: z.array(z.string()).nullish(),
							input: z
								.looseObject({
									text: z.string().nullish(),
									raw: z.string().nullish(),
								})
								.nullish(),
							thread: z
								.looseObject({
									id: z.string().nullish(),
									previous: z.string().nullish(),
								})
								.nullish(),
							session: z
								.looseObject({
									visitorId: z.string().nullish(),
									sessionId: z.string().nullish(),
								})
								.nullish(),
							feedback: z.looseObject({ rating: z.int().nullish() }).nullish(),
							responseId: z.string().nullish(),
							language: z.string().nullish(),
							answered: z.string().nullish(),
							helpfulness: z.string().nullish(),
							relevance: z.string().nullish(),
							channel: z.json().nullish(),
							visitorType: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/answers`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteQuestions.getSiteQuestionAnswerById': operation(
		'Get a single Ask AI answer by ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteQuestionAnswerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				question: z
					.looseObject({ id: z.string().nullish(), type: z.string().nullish() })
					.nullish(),
				topics: z.array(z.string()).nullish(),
				input: z
					.looseObject({
						text: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				thread: z
					.looseObject({
						id: z.string().nullish(),
						previous: z.string().nullish(),
					})
					.nullish(),
				session: z
					.looseObject({
						visitorId: z.string().nullish(),
						sessionId: z.string().nullish(),
					})
					.nullish(),
				feedback: z.looseObject({ rating: z.int().nullish() }).nullish(),
				responseId: z.string().nullish(),
				language: z.string().nullish(),
				answered: z.string().nullish(),
				helpfulness: z.string().nullish(),
				relevance: z.string().nullish(),
				channel: z.json().nullish(),
				visitorType: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				response: z
					.looseObject({
						id: z.string().nullish(),
						role: z.string().nullish(),
						steps: z
							.array(
								z.looseObject({
									startCondition: z.json().nullish(),
									content: z.json().nullish(),
									reasoning: z.json().nullish(),
									toolCalls: z.array(z.json()).nullish(),
									phase: z.json().nullish(),
									timing: z
										.looseObject({ reasoning: z.json().nullish() })
										.nullish(),
									attachments: z.array(z.json()).nullish(),
									context: z.json().nullish(),
								}),
							)
							.nullish(),
						task: z.json().nullish(),
						response: z
							.looseObject({
								stopReason: z.string().nullish(),
								id: z.string().nullish(),
								previous: z.string().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						clientMessageId: z.string().nullish(),
						hidden: z.boolean().nullish(),
					})
					.nullish(),
				visitorClaims: z.json().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/answers/${encodeURIComponent(String(a['siteQuestionAnswerId']))}`,
		}),
	),
	'siteQuestions.getSiteQuestionAnswerThreadById': operation(
		'Get the conversation thread for an Ask AI answer',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteQuestionAnswerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				question: z
					.looseObject({ id: z.string().nullish(), type: z.string().nullish() })
					.nullish(),
				topics: z.array(z.string()).nullish(),
				input: z
					.looseObject({
						text: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				thread: z
					.looseObject({
						id: z.string().nullish(),
						previous: z.string().nullish(),
					})
					.nullish(),
				session: z
					.looseObject({
						visitorId: z.string().nullish(),
						sessionId: z.string().nullish(),
					})
					.nullish(),
				feedback: z.looseObject({ rating: z.int().nullish() }).nullish(),
				responseId: z.string().nullish(),
				language: z.string().nullish(),
				answered: z.string().nullish(),
				helpfulness: z.string().nullish(),
				relevance: z.string().nullish(),
				channel: z.json().nullish(),
				visitorType: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				response: z
					.looseObject({
						id: z.string().nullish(),
						role: z.string().nullish(),
						steps: z.array(z.json()).nullish(),
						task: z.json().nullish(),
						response: z
							.looseObject({
								stopReason: z.string().nullish(),
								id: z.string().nullish(),
								previous: z.string().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						clientMessageId: z.string().nullish(),
						hidden: z.boolean().nullish(),
					})
					.nullish(),
				visitorClaims: z.json().nullish(),
			}),
		),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/answers/${encodeURIComponent(String(a['siteQuestionAnswerId']))}/thread`,
		}),
	),
	'siteQuestions.listSiteQuestionAnswerSources': operation(
		'List the documentation sources cited for an answer',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteQuestionAnswerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z.array(z.json()).nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/answers/${encodeURIComponent(String(a['siteQuestionAnswerId']))}/sources`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteSpaces.updateSiteSpaceById': operation(
		'Update a space linked to a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSpaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				path: z.string().min(1).optional(),
				condition: z.json().optional(),
				pageId: z.json().optional(),
				spaceId: z.string().min(1).optional(),
				sectionId: z.string().min(1).optional(),
				hidden: z.boolean().optional(),
				draft: z.boolean().optional(),
			}),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					path: z.string().nullish(),
					pathConflict: z.boolean().nullish(),
					section: z.string().nullish(),
					space: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							emoji: z.string().nullish(),
							visibility: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							deletedAt: z.string().nullish(),
							editMode: z.string().nullish(),
							type: z.string().nullish(),
							mergeRules: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									published: z.string().nullish(),
									public: z.string().nullish(),
									icon: z.string().nullish(),
								})
								.nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							language: z.string().nullish(),
							gitSync: z
								.looseObject({
									repoName: z.string().nullish(),
									installationStatus: z.string().nullish(),
									installationProvider: z.string().nullish(),
									integration: z.string().nullish(),
									installationId: z.string().nullish(),
									parentInstallationId: z.string().nullish(),
									url: z.string().nullish(),
									installationProjectDirectory: z.string().nullish(),
									operation: z
										.looseObject({
											state: z.json().nullish(),
											direction: z.json().nullish(),
											startedAt: z.json().nullish(),
											endedAt: z.json().nullish(),
											error: z.string().nullish(),
											errorAction: z.json().nullish(),
										})
										.nullish(),
									operationTimeout: z.int().nullish(),
									updatedAt: z.string().nullish(),
								})
								.nullish(),
							previousGitSync: z
								.looseObject({
									url: z.string().nullish(),
									projectDirectory: z.string().nullish(),
								})
								.nullish(),
							imports: z
								.array(
									z.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										startedAt: z.json().nullish(),
										completedAt: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										status: z.string().nullish(),
										reason: z.string().nullish(),
										source: z.json().nullish(),
										target: z.json().nullish(),
										site: z.string().nullish(),
										createdBy: z.string().nullish(),
										urls: z
											.looseObject({ location: z.string().nullish() })
											.nullish(),
										pages: z
											.array(
												z.looseObject({
													id: z.string().nullish(),
													sourceURL: z.string().nullish(),
													type: z.string().nullish(),
													status: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
							visitorAuth: z.json().nullish(),
							revision: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							comments: z.number().nullish(),
							changeRequests: z.number().nullish(),
							changeRequestsOpen: z.number().nullish(),
							changeRequestsDraft: z.number().nullish(),
							internal_poweredByV2: z.boolean().nullish(),
							internal_singleWebsocket: z.boolean().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									triggerGitSync: z.boolean().nullish(),
									comment: z.boolean().nullish(),
									merge: z.boolean().nullish(),
									review: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					title: z.string().nullish(),
					localizedTitle: z.json().nullish(),
					default: z.boolean().nullish(),
					condition: z.string().nullish(),
					pageId: z.json().nullish(),
					draft: z.boolean().nullish(),
					hasAdvancedCustomizationFeature: z.boolean().nullish(),
					urls: z.looseObject({ published: z.string().nullish() }).nullish(),
					hidden: z.boolean().nullish(),
				})
				.refine((a) => a['id'] != null),
			z.object({ status: z.literal([204]) }),
		]),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/site-spaces/${encodeURIComponent(String(a['siteSpaceId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'siteSpaces.deleteSiteSpaceById': operation(
		'Delete a site space',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSpaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/site-spaces/${encodeURIComponent(String(a['siteSpaceId']))}`,
			empty: [204, 205],
		}),
	),
	'siteSpaces.duplicateSiteSpace': operation(
		'Duplicate a space in a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSpaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ draft: z.boolean().optional() }).optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				path: z.string().nullish(),
				pathConflict: z.boolean().nullish(),
				section: z.string().nullish(),
				space: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						title: z.string().nullish(),
						emoji: z.string().nullish(),
						visibility: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						deletedAt: z.string().nullish(),
						editMode: z.string().nullish(),
						type: z.string().nullish(),
						mergeRules: z.json().nullish(),
						urls: z
							.looseObject({
								location: z.string().nullish(),
								app: z.string().nullish(),
								published: z.string().nullish(),
								public: z.string().nullish(),
								icon: z.string().nullish(),
							})
							.nullish(),
						organization: z.string().nullish(),
						parent: z.string().nullish(),
						language: z.string().nullish(),
						gitSync: z
							.looseObject({
								repoName: z.string().nullish(),
								installationStatus: z.string().nullish(),
								installationProvider: z.string().nullish(),
								integration: z.string().nullish(),
								installationId: z.string().nullish(),
								parentInstallationId: z.string().nullish(),
								url: z.string().nullish(),
								installationProjectDirectory: z.string().nullish(),
								operation: z
									.looseObject({
										state: z.json().nullish(),
										direction: z.json().nullish(),
										startedAt: z.json().nullish(),
										endedAt: z.json().nullish(),
										error: z.string().nullish(),
										errorAction: z.json().nullish(),
									})
									.nullish(),
								operationTimeout: z.int().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						previousGitSync: z
							.looseObject({
								url: z.string().nullish(),
								projectDirectory: z.string().nullish(),
							})
							.nullish(),
						imports: z
							.array(
								z.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									startedAt: z.json().nullish(),
									completedAt: z.json().nullish(),
									createdAt: z.json().nullish(),
									updatedAt: z.json().nullish(),
									status: z.string().nullish(),
									reason: z.string().nullish(),
									source: z.json().nullish(),
									target: z.json().nullish(),
									site: z.string().nullish(),
									createdBy: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
									pages: z
										.array(
											z.looseObject({
												id: z.string().nullish(),
												sourceURL: z.string().nullish(),
												type: z.string().nullish(),
												status: z.string().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						visitorAuth: z.json().nullish(),
						revision: z.string().nullish(),
						defaultLevel: z.json().nullish(),
						comments: z.number().nullish(),
						changeRequests: z.number().nullish(),
						changeRequestsOpen: z.number().nullish(),
						changeRequestsDraft: z.number().nullish(),
						internal_poweredByV2: z.boolean().nullish(),
						internal_singleWebsocket: z.boolean().nullish(),
						permissions: z
							.looseObject({
								view: z.boolean().nullish(),
								access: z.boolean().nullish(),
								admin: z.boolean().nullish(),
								viewInviteLinks: z.boolean().nullish(),
								edit: z.boolean().nullish(),
								triggerGitSync: z.boolean().nullish(),
								comment: z.boolean().nullish(),
								merge: z.boolean().nullish(),
								review: z.boolean().nullish(),
								installIntegration: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				title: z.string().nullish(),
				localizedTitle: z.json().nullish(),
				default: z.boolean().nullish(),
				condition: z.string().nullish(),
				pageId: z.json().nullish(),
				draft: z.boolean().nullish(),
				hasAdvancedCustomizationFeature: z.boolean().nullish(),
				urls: z.looseObject({ published: z.string().nullish() }).nullish(),
				hidden: z.boolean().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/site-spaces/${encodeURIComponent(String(a['siteSpaceId']))}/duplicate`,
			body: a.body,
		}),
	),
	'siteCustomization.getSiteSpaceCustomizationById': operation(
		'Get the customization overrides for a site space',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSpaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ unmasked: z.boolean().optional() }).optional(),
		}),
		z
			.looseObject({
				title: z.string().nullish(),
				localizedTitle: z.json().nullish(),
				description: z.string().nullish(),
				localizedDescription: z.json().nullish(),
				styling: z
					.looseObject({
						theme: z.string().nullish(),
						primaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						secondaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						tint: z
							.looseObject({
								color: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						infoColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						successColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						warningColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						dangerColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						corners: z.string().nullish(),
						depth: z.string().nullish(),
						links: z.string().nullish(),
						font: z.json().nullish(),
						headingFont: z.json().nullish(),
						monospaceFont: z.json().nullish(),
						background: z.string().nullish(),
						icons: z.string().nullish(),
						codeTheme: z
							.looseObject({
								default: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
								openapi: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						sidebar: z
							.looseObject({
								background: z.string().nullish(),
								list: z.string().nullish(),
							})
							.nullish(),
						search: z.string().nullish(),
					})
					.nullish(),
				internationalization: z
					.looseObject({ locale: z.string().nullish() })
					.nullish(),
				favicon: z.json().nullish(),
				header: z
					.looseObject({
						preset: z.string().nullish(),
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						primaryLink: z.json().nullish(),
						backgroundColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						linkColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						links: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									style: z.string().nullish(),
									to: z.json().nullish(),
									links: z.array(z.json()).nullish(),
									condition: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				footer: z
					.looseObject({
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						groups: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									links: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						copyright: z.string().nullish(),
					})
					.nullish(),
				announcement: z
					.looseObject({
						enabled: z.boolean().nullish(),
						message: z.string().nullish(),
						localizedMessage: z.json().nullish(),
						link: z
							.looseObject({
								title: z.string().nullish(),
								localizedTitle: z.json().nullish(),
								to: z.json().nullish(),
							})
							.nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				themes: z
					.looseObject({
						default: z.string().nullish(),
						toggeable: z.boolean().nullish(),
					})
					.nullish(),
				feedback: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				ai: z
					.looseObject({
						mode: z.string().nullish(),
						greeting: z.string().nullish(),
						localizedGreeting: z.json().nullish(),
						buttonStyle: z.string().nullish(),
						suggestions: z.array(z.string()).nullish(),
						instructions: z.string().nullish(),
						condition: z.string().nullish(),
					})
					.nullish(),
				advancedCustomization: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				pageActions: z
					.looseObject({
						items: z.array(z.string()).nullish(),
						conditions: z.json().nullish(),
					})
					.nullish(),
				externalLinks: z
					.looseObject({ target: z.string().nullish() })
					.nullish(),
				pagination: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				countryPicker: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				fullScreenSearch: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				trademark: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				privacyPolicy: z.looseObject({ url: z.string().nullish() }).nullish(),
				socialPreview: z
					.looseObject({
						url: z.string().nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				socialAccounts: z
					.array(
						z.looseObject({
							platform: z.string().nullish(),
							handle: z.string().nullish(),
							display: z
								.looseObject({
									footer: z.boolean().nullish(),
									header: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				insights: z
					.looseObject({ trackingCookie: z.boolean().nullish() })
					.nullish(),
				mcp: z
					.looseObject({
						enabled: z.boolean().nullish(),
						connectButton: z.boolean().nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['styling'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/site-spaces/${encodeURIComponent(String(a['siteSpaceId']))}/customization`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteCustomization.overrideSiteSpaceCustomizationById': operation(
		'Override branding and customization settings for a specific site space',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSpaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.json().optional(),
				localizedTitle: z.json().optional(),
				styling: z
					.looseObject({
						theme: z.json().optional(),
						primaryColor: z.json().optional(),
						secondaryColor: z.json().optional(),
						infoColor: z.json().optional(),
						successColor: z.json().optional(),
						warningColor: z.json().optional(),
						dangerColor: z.json().optional(),
						tint: z.json().optional(),
						corners: z.json().optional(),
						depth: z.json().optional(),
						links: z.json().optional(),
						icons: z.json().optional(),
						sidebar: z
							.looseObject({
								background: z.json().optional(),
								list: z.json().optional(),
							})
							.optional(),
						search: z.json().optional(),
						background: z.json().optional(),
						codeTheme: z
							.looseObject({
								default: z.json().optional(),
								openapi: z.json().optional(),
							})
							.optional(),
					})
					.optional(),
				internationalization: z.looseObject({ locale: z.json() }).optional(),
				favicon: z.json().optional(),
				announcement: z
					.looseObject({
						enabled: z.boolean(),
						message: z.string(),
						localizedMessage: z.json().optional(),
						link: z
							.looseObject({
								title: z.string(),
								localizedTitle: z.json().optional(),
								to: z.json(),
							})
							.optional(),
						style: z.enum(['info', 'warning', 'danger', 'success']),
					})
					.optional(),
				header: z
					.looseObject({
						preset: z.json().optional(),
						logo: z.json().optional(),
						primaryLink: z.json().optional(),
						backgroundColor: z.json().optional(),
						linkColor: z.json().optional(),
						links: z
							.array(
								z.looseObject({
									title: z.string(),
									localizedTitle: z.json().optional(),
									style: z
										.enum(['link', 'button-primary', 'button-secondary'])
										.optional(),
									to: z.json(),
									links: z.array(z.json()).min(1),
									condition: z.json().optional(),
								}),
							)
							.min(1)
							.optional(),
					})
					.optional(),
				footer: z
					.looseObject({
						logo: z.json().optional(),
						groups: z
							.array(
								z.looseObject({
									title: z.string(),
									localizedTitle: z.json().optional(),
									links: z.array(z.json()).min(1),
								}),
							)
							.min(1)
							.optional(),
						copyright: z.string().optional(),
					})
					.optional(),
				themes: z
					.looseObject({
						default: z.json().optional(),
						toggeable: z.boolean().optional(),
					})
					.optional(),
				feedback: z.looseObject({ enabled: z.boolean() }).optional(),
				externalLinks: z.looseObject({ target: z.json() }).optional(),
				pagination: z.looseObject({ enabled: z.boolean() }).optional(),
				trademark: z.looseObject({ enabled: z.boolean() }).optional(),
				privacyPolicy: z.looseObject({ url: z.json().optional() }).optional(),
				socialPreview: z
					.looseObject({ url: z.json().optional(), style: z.json().optional() })
					.optional(),
			}),
		}),
		z
			.looseObject({
				title: z.string().nullish(),
				localizedTitle: z.json().nullish(),
				description: z.string().nullish(),
				localizedDescription: z.json().nullish(),
				styling: z
					.looseObject({
						theme: z.string().nullish(),
						primaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						secondaryColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						tint: z
							.looseObject({
								color: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						infoColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						successColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						warningColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						dangerColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						corners: z.string().nullish(),
						depth: z.string().nullish(),
						links: z.string().nullish(),
						font: z.json().nullish(),
						headingFont: z.json().nullish(),
						monospaceFont: z.json().nullish(),
						background: z.string().nullish(),
						icons: z.string().nullish(),
						codeTheme: z
							.looseObject({
								default: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
								openapi: z
									.looseObject({
										light: z.json().nullish(),
										dark: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						sidebar: z
							.looseObject({
								background: z.string().nullish(),
								list: z.string().nullish(),
							})
							.nullish(),
						search: z.string().nullish(),
					})
					.nullish(),
				internationalization: z
					.looseObject({ locale: z.string().nullish() })
					.nullish(),
				favicon: z.json().nullish(),
				header: z
					.looseObject({
						preset: z.string().nullish(),
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						primaryLink: z.json().nullish(),
						backgroundColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						linkColor: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						links: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									style: z.string().nullish(),
									to: z.json().nullish(),
									links: z.array(z.json()).nullish(),
									condition: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				footer: z
					.looseObject({
						logo: z
							.looseObject({
								light: z.string().nullish(),
								dark: z.string().nullish(),
							})
							.nullish(),
						groups: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									localizedTitle: z.json().nullish(),
									links: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						copyright: z.string().nullish(),
					})
					.nullish(),
				announcement: z
					.looseObject({
						enabled: z.boolean().nullish(),
						message: z.string().nullish(),
						localizedMessage: z.json().nullish(),
						link: z
							.looseObject({
								title: z.string().nullish(),
								localizedTitle: z.json().nullish(),
								to: z.json().nullish(),
							})
							.nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				themes: z
					.looseObject({
						default: z.string().nullish(),
						toggeable: z.boolean().nullish(),
					})
					.nullish(),
				feedback: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				ai: z
					.looseObject({
						mode: z.string().nullish(),
						greeting: z.string().nullish(),
						localizedGreeting: z.json().nullish(),
						buttonStyle: z.string().nullish(),
						suggestions: z.array(z.string()).nullish(),
						instructions: z.string().nullish(),
						condition: z.string().nullish(),
					})
					.nullish(),
				advancedCustomization: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				pageActions: z
					.looseObject({
						items: z.array(z.string()).nullish(),
						conditions: z.json().nullish(),
					})
					.nullish(),
				externalLinks: z
					.looseObject({ target: z.string().nullish() })
					.nullish(),
				pagination: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				countryPicker: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				fullScreenSearch: z
					.looseObject({ enabled: z.boolean().nullish() })
					.nullish(),
				trademark: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
				privacyPolicy: z.looseObject({ url: z.string().nullish() }).nullish(),
				socialPreview: z
					.looseObject({
						url: z.string().nullish(),
						style: z.string().nullish(),
					})
					.nullish(),
				socialAccounts: z
					.array(
						z.looseObject({
							platform: z.string().nullish(),
							handle: z.string().nullish(),
							display: z
								.looseObject({
									footer: z.boolean().nullish(),
									header: z.boolean().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				insights: z
					.looseObject({ trackingCookie: z.boolean().nullish() })
					.nullish(),
				mcp: z
					.looseObject({
						enabled: z.boolean().nullish(),
						connectButton: z.boolean().nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['styling'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/site-spaces/${encodeURIComponent(String(a['siteSpaceId']))}/customization`,
			body: a.body,
		}),
	),
	'siteCustomization.deleteSiteSpaceCustomizationById': operation(
		'Delete a site space customization settings',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteSpaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/site-spaces/${encodeURIComponent(String(a['siteSpaceId']))}/customization`,
			empty: [204, 205],
		}),
	),
	'sites.createSiteRevision': operation(
		'Create a site revision',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ openapi: z.json().optional() }).optional(),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				site: z.string().nullish(),
				createdAt: z.string().nullish(),
				structure: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							type: z.string().nullish(),
							parent: z.json().nullish(),
							title: z.string().nullish(),
							path: z.string().nullish(),
							icon: z.string().nullish(),
							emoji: z.string().nullish(),
							iconURL: z.string().nullish(),
							language: z.string().nullish(),
							draft: z.boolean().nullish(),
							hidden: z.boolean().nullish(),
							content: z.json().nullish(),
						}),
					)
					.nullish(),
				openapi: z
					.array(
						z.looseObject({
							spec: z
								.looseObject({
									id: z.string().nullish(),
									slug: z.string().nullish(),
								})
								.nullish(),
							version: z.string().nullish(),
						}),
					)
					.nullish(),
				git: z.looseObject({ oid: z.string().nullish() }).nullish(),
				urls: z
					.looseObject({
						app: z.string().nullish(),
						location: z.string().nullish(),
						preview: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions`,
			body: a.body,
		}),
	),
	'sites.getSiteRevisionById': operation(
		'Get a site revision by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				site: z.string().nullish(),
				createdAt: z.string().nullish(),
				structure: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							type: z.string().nullish(),
							parent: z.json().nullish(),
							title: z.string().nullish(),
							path: z.string().nullish(),
							icon: z.string().nullish(),
							emoji: z.string().nullish(),
							iconURL: z.string().nullish(),
							language: z.string().nullish(),
							draft: z.boolean().nullish(),
							hidden: z.boolean().nullish(),
							content: z.json().nullish(),
						}),
					)
					.nullish(),
				openapi: z
					.array(
						z.looseObject({
							spec: z
								.looseObject({
									id: z.string().nullish(),
									slug: z.string().nullish(),
								})
								.nullish(),
							version: z.string().nullish(),
						}),
					)
					.nullish(),
				git: z.looseObject({ oid: z.string().nullish() }).nullish(),
				urls: z
					.looseObject({
						app: z.string().nullish(),
						location: z.string().nullish(),
						preview: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}`,
		}),
	),
	'sites.getSiteRevisionChanges': operation(
		'Get the changes of a site revision',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ base: z.string().min(1).optional() }).optional(),
		}),
		z
			.looseObject({
				head: z.string().nullish(),
				base: z.string().nullish(),
				structure: z
					.looseObject({ changes: z.array(z.json()).nullish() })
					.nullish(),
				openapi: z
					.looseObject({ changes: z.array(z.json()).nullish() })
					.nullish(),
				includes: z
					.looseObject({
						siteRevisions: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									git: z.looseObject({ oid: z.string().nullish() }).nullish(),
									urls: z
										.looseObject({ preview: z.json().nullish() })
										.nullish(),
								}),
							)
							.nullish(),
						structure: z
							.array(
								z.looseObject({
									key: z.string().nullish(),
									type: z.json().nullish(),
									parent: z.json().nullish(),
									title: z.string().nullish(),
									path: z.string().nullish(),
									icon: z.json().nullish(),
									emoji: z.json().nullish(),
									iconURL: z.json().nullish(),
									language: z.json().nullish(),
									draft: z.boolean().nullish(),
									hidden: z.boolean().nullish(),
									content: z.json().nullish(),
								}),
							)
							.nullish(),
						pages: z
							.array(
								z.looseObject({
									node: z.string().nullish(),
									id: z.string().nullish(),
									type: z.json().nullish(),
									title: z.string().nullish(),
									path: z.string().nullish(),
									parent: z.json().nullish(),
									target: z.json().nullish(),
								}),
							)
							.nullish(),
						spaces: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
									emoji: z.string().nullish(),
									iconURL: z.string().nullish(),
									pages: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						files: z
							.array(
								z.looseObject({
									space: z.string().nullish(),
									id: z.string().nullish(),
									name: z.string().nullish(),
									contentType: z.string().nullish(),
									size: z.number().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['head'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}/changes`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.getRevisionInSiteRevision': operation(
		'Get the content revision of a space at a site revision',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					mergedFrom: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					object: z.string().nullish(),
					id: z.string().nullish(),
					parents: z.array(z.string()).nullish(),
					pages: z.array(z.json()).nullish(),
					files: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								contentType: z.string().nullish(),
								downloadURL: z.string().nullish(),
								size: z.number().nullish(),
								dimensions: z
									.looseObject({
										width: z.number().nullish(),
										height: z.number().nullish(),
									})
									.nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					reusableContents: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								git: z
									.looseObject({
										oid: z.string().nullish(),
										path: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								slug: z.string().nullish(),
								label: z.string().nullish(),
								kind: z.string().nullish(),
								parent: z.string().nullish(),
								color: z.string().nullish(),
								emoji: z.string().nullish(),
								icon: z.string().nullish(),
							}),
						)
						.nullish(),
					variables: z.json().nullish(),
					createdAt: z.string().nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							message: z.string().nullish(),
							createdByGitBook: z.boolean().nullish(),
							url: z.string().nullish(),
							ref: z.string().nullish(),
						})
						.nullish(),
					urls: z
						.looseObject({
							app: z.string().nullish(),
							published: z.string().nullish(),
							public: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
					sourceRevision: z.string().nullish(),
					mergedFrom: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}/content/${encodeURIComponent(String(a['spaceId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.getPageInSiteRevision': operation(
		'Get a page of a space at a site revision',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					'format.markdown.refs': z.enum(['relative', 'stable']).optional(),
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
					metadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					urls: z.looseObject({ app: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					description: z.string().nullish(),
					keywords: z.array(z.string()).nullish(),
					tagTitle: z.string().nullish(),
					pages: z.array(z.json()).nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							path: z.string().nullish(),
						})
						.nullish(),
					layout: z
						.looseObject({
							width: z.string().nullish(),
							cover: z.boolean().nullish(),
							coverSize: z.string().nullish(),
							coverMask: z.string().nullish(),
							title: z.boolean().nullish(),
							description: z.boolean().nullish(),
							tableOfContents: z.boolean().nullish(),
							outline: z.boolean().nullish(),
							pagination: z.boolean().nullish(),
							metadata: z.boolean().nullish(),
							tags: z.boolean().nullish(),
							actions: z.boolean().nullish(),
							anchors: z.boolean().nullish(),
						})
						.nullish(),
					cover: z
						.looseObject({
							ref: z.json().nullish(),
							refDark: z.json().nullish(),
							textColor: z.string().nullish(),
							textColorDark: z.string().nullish(),
							yPos: z.number().nullish(),
							height: z.number().nullish(),
						})
						.nullish(),
					variables: z.json().nullish(),
					hidden: z.boolean().nullish(),
					expanded: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					metaLinks: z
						.looseObject({
							canonical: z.json().nullish(),
							alternates: z.array(z.json()).nullish(),
						})
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								tag: z
									.looseObject({
										kind: z.string().nullish(),
										tag: z.string().nullish(),
										space: z.string().nullish(),
									})
									.nullish(),
								primary: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					hidden: z.boolean().nullish(),
					collapsed: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					pages: z.array(z.json()).nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					target: z.json().nullish(),
					href: z.string().nullish(),
					hidden: z.boolean().nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					type: z.string().nullish(),
					computed: z.json().nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}/content/${encodeURIComponent(String(a['spaceId']))}/page/${encodeURIComponent(String(a['pageId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.listPageMetaLinksInSiteRevision': operation(
		'List the meta links of a page at a site revision',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				canonical: z.json().nullish(),
				alternates: z.array(z.json()).nullish(),
			})
			.refine((a) =>
				['canonical', 'alternates'].some((k) => a[k] !== undefined),
			),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}/content/${encodeURIComponent(String(a['spaceId']))}/page/${encodeURIComponent(String(a['pageId']))}/meta-links`,
		}),
	),
	'sites.getPageByPathInSiteRevision': operation(
		'Get a page of a space by its path at a site revision',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pagePath: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					format: z.enum(['document', 'markdown']).optional(),
					'format.markdown.refs': z.enum(['relative', 'stable']).optional(),
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
					metadata: z.boolean().optional(),
					cachedMetadata: z.boolean().optional(),
					computed: z.boolean().optional(),
				})
				.optional(),
		}),
		z.union([
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					urls: z.looseObject({ app: z.string().nullish() }).nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					description: z.string().nullish(),
					keywords: z.array(z.string()).nullish(),
					tagTitle: z.string().nullish(),
					pages: z.array(z.json()).nullish(),
					git: z
						.looseObject({
							oid: z.string().nullish(),
							path: z.string().nullish(),
						})
						.nullish(),
					layout: z
						.looseObject({
							width: z.string().nullish(),
							cover: z.boolean().nullish(),
							coverSize: z.string().nullish(),
							coverMask: z.string().nullish(),
							title: z.boolean().nullish(),
							description: z.boolean().nullish(),
							tableOfContents: z.boolean().nullish(),
							outline: z.boolean().nullish(),
							pagination: z.boolean().nullish(),
							metadata: z.boolean().nullish(),
							tags: z.boolean().nullish(),
							actions: z.boolean().nullish(),
							anchors: z.boolean().nullish(),
						})
						.nullish(),
					cover: z
						.looseObject({
							ref: z.json().nullish(),
							refDark: z.json().nullish(),
							textColor: z.string().nullish(),
							textColorDark: z.string().nullish(),
							yPos: z.number().nullish(),
							height: z.number().nullish(),
						})
						.nullish(),
					variables: z.json().nullish(),
					hidden: z.boolean().nullish(),
					expanded: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					metaLinks: z
						.looseObject({
							canonical: z.json().nullish(),
							alternates: z.array(z.json()).nullish(),
						})
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								tag: z
									.looseObject({
										kind: z.string().nullish(),
										tag: z.string().nullish(),
										space: z.string().nullish(),
									})
									.nullish(),
								primary: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((a) => a['id'] != null),
			z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					linkTitle: z.string().nullish(),
					emoji: z.string().nullish(),
					icon: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					condition: z.string().nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					slug: z.string().nullish(),
					path: z.string().nullish(),
					hidden: z.boolean().nullish(),
					collapsed: z.boolean().nullish(),
					noIndex: z.boolean().nullish(),
					noRobotsIndex: z.boolean().nullish(),
					pages: z.array(z.json()).nullish(),
				})
				.refine((a) => a['id'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}/content/${encodeURIComponent(String(a['spaceId']))}/path/${encodeURIComponent(String(a['pagePath']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.getReusableContentDocumentInSiteRevision': operation(
		'Get the document of a reusable content at a site revision',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			reusableContentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
				nodes: z.array(z.json()).nullish(),
				meta: z.looseObject({ token: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}/content/${encodeURIComponent(String(a['spaceId']))}/reusable-contents/${encodeURIComponent(String(a['reusableContentId']))}/document`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.getPageDocumentInSiteRevision': operation(
		'Get the document of a page in a space at a site revision',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			spaceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			pageId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					evaluated: z.json().optional(),
					dereferenced: z.json().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				data: z.looseObject({ schemaVersion: z.int().nullish() }).nullish(),
				nodes: z.array(z.json()).nullish(),
				meta: z.looseObject({ token: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}/content/${encodeURIComponent(String(a['spaceId']))}/page/${encodeURIComponent(String(a['pageId']))}/document`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.getOpenAPISpecContentInSiteRevision': operation(
		'Get the content of an OpenAPI spec at a site revision',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				filesystem: z.json().nullish(),
				urls: z
					.looseObject({
						source: z.string().nullish(),
						public: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['filesystem'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}/content`,
		}),
	),
	'sites.getOpenAPISpecChangesInSiteRevision': operation(
		'Get the changes of an OpenAPI spec at a site revision',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRevisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ base: z.string().min(1).optional() }).optional(),
		}),
		z
			.looseObject({
				head: z.string().nullish(),
				base: z.string().nullish(),
				spec: z
					.looseObject({ id: z.string().nullish(), slug: z.string().nullish() })
					.nullish(),
				version: z
					.looseObject({
						before: z.string().nullish(),
						after: z.string().nullish(),
					})
					.nullish(),
				source: z
					.looseObject({
						before: z
							.looseObject({
								entry: z
									.looseObject({
										text: z.string().nullish(),
										format: z.string().nullish(),
									})
									.nullish(),
								references: z.array(z.json()).nullish(),
							})
							.nullish(),
						after: z
							.looseObject({
								entry: z
									.looseObject({
										text: z.string().nullish(),
										format: z.string().nullish(),
									})
									.nullish(),
								references: z.array(z.json()).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				info: z.looseObject({ changes: z.array(z.json()).nullish() }).nullish(),
				operations: z
					.looseObject({ changes: z.array(z.json()).nullish() })
					.nullish(),
				schemas: z
					.looseObject({ changes: z.array(z.json()).nullish() })
					.nullish(),
			})
			.refine((a) => a['head'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/revisions/${encodeURIComponent(String(a['siteRevisionId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}/changes`,
			query: a.query,
			repeat: true,
		}),
	),
	'openapiVersions.createOpenAPISpecVersion': operation(
		'Upload a preview version of an OpenAPI spec',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			specSlug: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ source: z.looseObject({ text: z.string() }) }),
		}),
		z
			.looseObject({ message: z.string().nullish() })
			.refine((a) => a['message'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/openapi/${encodeURIComponent(String(a['specSlug']))}/versions`,
			body: a.body,
		}),
	),
	'sitePermissions.inviteToSite': operation(
		'Invite a user or a team to a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ role: z.json() }),
		}),
		z
			.looseObject({ pendingTeams: z.array(z.string()).nullish() })
			.refine((a) => a['pendingTeams'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/permissions`,
			body: a.body,
		}),
	),
	'siteUsers.listPermissionsAggregateInSite': operation(
		'List all sites users permissions',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					order: z.enum(['asc', 'desc']).optional(),
					role: z.json().optional(),
					search: z.string().min(1).optional(),
					sort: z.enum(['joinedAt', 'lastSeenAt', 'name']).optional(),
					team: z.string().min(1).optional(),
					includeContentOverrides: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				membersCount: z.int().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							origin: z.json().nullish(),
							hasContentOverrides: z.boolean().nullish(),
							disabled: z.json().nullish(),
							lastSeenAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/permissions/aggregate`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteUsers.listUserPermissionsInSite': operation(
		'List site user permissions',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.json().nullish(),
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/permissions/users`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteUsers.updateUserPermissionInSite': operation(
		'Update site user permissions',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				role: z
					.enum(['admin', 'create', 'edit', 'review', 'comment', 'read'])
					.optional(),
			}),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/permissions/users/${encodeURIComponent(String(a['userId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'siteUsers.removeUserFromSite': operation(
		'Remove a site user',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/permissions/users/${encodeURIComponent(String(a['userId']))}`,
			empty: [204, 205],
		}),
	),
	'sitePermissions.listTeamPermissionsInSite': operation(
		"List an org team's permission in a site",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							permission: z.json().nullish(),
							team: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									title: z.json().nullish(),
									members: z.int().nullish(),
									spaces: z.number().nullish(),
									createdAt: z.json().nullish(),
									directoryManagedBy: z.string().nullish(),
									permissions: z
										.looseObject({
											admin: z.boolean().nullish(),
											view: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/permissions/teams`,
			query: a.query,
			repeat: true,
		}),
	),
	'sitePermissions.updateTeamPermissionInSite': operation(
		"Update an org team's permission in a site",
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				role: z
					.enum(['admin', 'create', 'edit', 'review', 'comment', 'read'])
					.optional(),
			}),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/permissions/teams/${encodeURIComponent(String(a['teamId']))}`,
			body: a.body,
			empty: [204],
		}),
	),
	'sitePermissions.removeTeamFromSite': operation(
		'Remove an org team from a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/permissions/teams/${encodeURIComponent(String(a['teamId']))}`,
			empty: [204, 205],
		}),
	),
	'sitePermissions.listTeamMembersInSite': operation(
		'List the members of a team that has a role on a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							user: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							team: z.looseObject({ role: z.json().nullish() }).nullish(),
							disabled: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/permissions/teams/${encodeURIComponent(String(a['teamId']))}/members`,
			query: a.query,
			repeat: true,
		}),
	),
	'sites.applyTemplateToSite': operation(
		'Apply the default documentation template to a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([200]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/template`,
			empty: [200],
		}),
	),
	'siteAgentSettings.getSiteAgentSettingsById': operation(
		'Get the AI agent configuration for a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				brokenLinks: z
					.looseObject({
						autoResolve: z.boolean().nullish(),
						autonomyLevel: z.string().nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
				updatedBy: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				scans: z.looseObject({ topics: z.string().nullish() }).nullish(),
				findings: z
					.looseObject({ changeRequests: z.string().nullish() })
					.nullish(),
				editing: z
					.looseObject({
						customInstructions: z
							.looseObject({
								object: z.string().nullish(),
								data: z
									.looseObject({ schemaVersion: z.int().nullish() })
									.nullish(),
								nodes: z.array(z.json()).nullish(),
								meta: z.looseObject({ token: z.string().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				contentGaps: z
					.looseObject({ autonomyLevel: z.string().nullish() })
					.nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/agent-settings`,
		}),
	),
	'siteAgentSettings.updateSiteAgentSettingsById': operation(
		'Update the AI agent configuration for a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				scans: z.looseObject({ topics: z.enum(['auto', 'never']) }).optional(),
				findings: z
					.looseObject({
						changeRequests: z.enum(['always', 'auto-fixable', 'never']),
					})
					.optional(),
				editing: z
					.looseObject({
						customInstructions: z.looseObject({
							object: z.enum(['document']),
							data: z.looseObject({ schemaVersion: z.int().optional() }),
							nodes: z.array(z.json()).min(1),
							meta: z.looseObject({ token: z.string().optional() }).optional(),
						}),
					})
					.optional(),
				brokenLinks: z
					.looseObject({
						autoResolve: z.boolean(),
						autonomyLevel: z.enum([
							'suggest-fixes',
							'fix-clear-matches',
							'fix-close-matches',
						]),
					})
					.optional(),
				contentGaps: z
					.looseObject({
						autonomyLevel: z.enum([
							'suggest-only',
							'draft-for-review',
							'merge-on-approval',
						]),
					})
					.optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				brokenLinks: z
					.looseObject({
						autoResolve: z.boolean().nullish(),
						autonomyLevel: z.string().nullish(),
					})
					.nullish(),
				updatedAt: z.string().nullish(),
				updatedBy: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
				scans: z.looseObject({ topics: z.string().nullish() }).nullish(),
				findings: z
					.looseObject({ changeRequests: z.string().nullish() })
					.nullish(),
				editing: z
					.looseObject({
						customInstructions: z
							.looseObject({
								object: z.string().nullish(),
								data: z
									.looseObject({ schemaVersion: z.int().nullish() })
									.nullish(),
								nodes: z.array(z.json()).nullish(),
								meta: z.looseObject({ token: z.string().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				contentGaps: z
					.looseObject({ autonomyLevel: z.string().nullish() })
					.nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/agent-settings`,
			body: a.body,
		}),
	),
	'sites.createSiteStyleguideById': operation(
		'Create or retrieve the style guide space for a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({ template: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				title: z.string().nullish(),
				emoji: z.string().nullish(),
				visibility: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				deletedAt: z.string().nullish(),
				editMode: z.string().nullish(),
				type: z.string().nullish(),
				mergeRules: z.json().nullish(),
				urls: z
					.looseObject({
						location: z.string().nullish(),
						app: z.string().nullish(),
						published: z.string().nullish(),
						public: z.string().nullish(),
						icon: z.string().nullish(),
					})
					.nullish(),
				organization: z.string().nullish(),
				parent: z.string().nullish(),
				language: z.string().nullish(),
				gitSync: z
					.looseObject({
						repoName: z.string().nullish(),
						installationStatus: z.string().nullish(),
						installationProvider: z.string().nullish(),
						integration: z.string().nullish(),
						installationId: z.string().nullish(),
						parentInstallationId: z.string().nullish(),
						url: z.string().nullish(),
						installationProjectDirectory: z.string().nullish(),
						operation: z
							.looseObject({
								state: z.string().nullish(),
								direction: z.string().nullish(),
								startedAt: z.string().nullish(),
								endedAt: z.string().nullish(),
								error: z.string().nullish(),
								errorAction: z
									.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						operationTimeout: z.int().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				previousGitSync: z
					.looseObject({
						url: z.string().nullish(),
						projectDirectory: z.string().nullish(),
					})
					.nullish(),
				imports: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							startedAt: z.string().nullish(),
							completedAt: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							source: z.json().nullish(),
							target: z
								.looseObject({
									space: z.string().nullish(),
									changeRequest: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							site: z.string().nullish(),
							createdBy: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
							pages: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										sourceURL: z.string().nullish(),
										type: z.string().nullish(),
										status: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				visitorAuth: z.json().nullish(),
				revision: z.string().nullish(),
				defaultLevel: z.json().nullish(),
				comments: z.number().nullish(),
				changeRequests: z.number().nullish(),
				changeRequestsOpen: z.number().nullish(),
				changeRequestsDraft: z.number().nullish(),
				internal_poweredByV2: z.boolean().nullish(),
				internal_singleWebsocket: z.boolean().nullish(),
				permissions: z
					.looseObject({
						view: z.boolean().nullish(),
						access: z.boolean().nullish(),
						admin: z.boolean().nullish(),
						viewInviteLinks: z.boolean().nullish(),
						edit: z.boolean().nullish(),
						triggerGitSync: z.boolean().nullish(),
						comment: z.boolean().nullish(),
						merge: z.boolean().nullish(),
						review: z.boolean().nullish(),
						installIntegration: z.boolean().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/styleguide`,
			body: a.body,
		}),
	),
	'sites.createSiteStyleguideRun': operation(
		'Start a style guide check run for a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ spaces: z.array(z.string()).min(1) }),
		}),
		z
			.looseObject({
				run: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						site: z.string().nullish(),
						styleguide: z.string().nullish(),
						spaces: z.array(z.string()).nullish(),
						createdAt: z.string().nullish(),
						createdBy: z
							.looseObject({
								object: z.string().nullish(),
								id: z.string().nullish(),
								displayName: z.string().nullish(),
								email: z.string().nullish(),
								photoURL: z.string().nullish(),
								urls: z
									.looseObject({ location: z.string().nullish() })
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				changeRequests: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							number: z.number().nullish(),
							reverts: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							revertedBy: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							status: z.string().nullish(),
							subject: z.string().nullish(),
							description: z
								.looseObject({
									object: z.string().nullish(),
									data: z
										.looseObject({ schemaVersion: z.int().nullish() })
										.nullish(),
									nodes: z.array(z.json()).nullish(),
									meta: z
										.looseObject({ token: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							mergedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							mergedAt: z.string().nullish(),
							space: z.string().nullish(),
							revision: z.string().nullish(),
							revisionInitial: z.string().nullish(),
							revisionMergedAncestor: z.string().nullish(),
							revisionMerged: z.string().nullish(),
							comments: z.number().nullish(),
							changeCounts: z
								.looseObject({
									pages: z.json().nullish(),
									library: z.json().nullish(),
									blocks: z.json().nullish(),
									blocksOmittedReason: z.string().nullish(),
								})
								.nullish(),
							siteTopic: z
								.looseObject({
									site: z.string().nullish(),
									topic: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFinding: z
								.looseObject({
									site: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFindings: z
								.array(
									z.looseObject({
										site: z.string().nullish(),
										finding: z.string().nullish(),
									}),
								)
								.nullish(),
							styleguide: z
								.looseObject({
									site: z.string().nullish(),
									run: z.string().nullish(),
									changedPages: z.number().nullish(),
									checkedAt: z.json().nullish(),
								})
								.nullish(),
							outdated: z.boolean().nullish(),
							imports: z.array(z.json()).nullish(),
							links: z.array(z.json()).nullish(),
							urls: z
								.looseObject({
									app: z.string().nullish(),
									location: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['run'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/styleguide/runs`,
			body: a.body,
		}),
	),
	'sites.listSiteStyleguideRuns': operation(
		'List the style guide check runs of a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							site: z.string().nullish(),
							styleguide: z.string().nullish(),
							spaces: z.array(z.string()).nullish(),
							createdAt: z.string().nullish(),
							createdBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/styleguide/runs`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteInsights.trackEventsInSiteById': operation(
		'Track site events',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ events: z.array(z.json()).min(1) }),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/insights/events`,
			body: a.body,
			empty: [204],
		}),
	),
	'siteInsights.aggregateSiteEvents': operation(
		"Query a site's analytics events",
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				select: z.array(z.json()).min(1).optional(),
				where: z
					.array(
						z.looseObject({
							operator: z
								.enum([
									'in',
									'notIn',
									'greaterThan',
									'greaterThanOrEqual',
									'lessThan',
									'lessThanOrEqual',
								])
								.optional(),
						}),
					)
					.min(1)
					.optional(),
				groupBy: z.array(z.json()).min(1).optional(),
				order: z
					.looseObject({ by: z.json(), direction: z.enum(['asc', 'desc']) })
					.optional(),
				range: z.json(),
				limit: z.int().optional(),
				includeSearchRankTrackingStart: z.boolean().optional(),
				includeSearchResultsTrackingStart: z.boolean().optional(),
				includeLowSearchResultPages: z.boolean().optional(),
				page: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				searchRankTrackingStart: z.string().nullish(),
				searchResultsTrackingStart: z.string().nullish(),
				lowSearchResultPages: z
					.array(
						z.looseObject({
							query: z.string().nullish(),
							page: z
								.looseObject({
									space: z.string().nullish(),
									page: z.string().nullish(),
								})
								.nullish(),
							medianPosition: z.number().nullish(),
							otherPagesCount: z.int().nullish(),
						}),
					)
					.nullish(),
				columns: z.array(z.json()).nullish(),
			})
			.refine((a) => a['columns'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/insights/events/aggregate`,
			body: a.body,
		}),
	),
	'siteInsights.listSiteVisitorSegments': operation(
		'List a site visitor segments',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							claims: z.json().nullish(),
							events: z.number().nullish(),
							visitors: z.number().nullish(),
							sessions: z.number().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/insights/visitor-segments`,
		}),
	),
	'siteAds.updateSiteAdsById': operation(
		'Update the advertising settings for a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					status: z.enum(['in-review', 'disabled']).optional(),
					topic: z.enum(['webdev', 'crypto']).optional(),
				})
				.optional(),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/ads`,
			body: a.body,
			empty: [204],
		}),
	),
	'siteRedirects.createSiteRedirect': operation(
		'Create a URL redirect rule for a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				siteFindingId: z.string().min(1).optional(),
				source: z.string().min(1),
				captureWildcard: z.boolean().optional(),
				draft: z.boolean().optional(),
				permanent: z.boolean().optional(),
				destination: z.json(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				source: z.string().nullish(),
				draft: z.boolean().nullish(),
				captureWildcard: z.boolean().nullish(),
				permanent: z.boolean().nullish(),
				destination: z.json().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/redirects`,
			body: a.body,
		}),
	),
	'siteRedirects.bulkUpsertSiteRedirects': operation(
		'Create, update, delete, or publish site redirect rules in bulk',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ redirects: z.array(z.json()).min(1) }),
		}),
		z
			.looseObject({ results: z.array(z.json()).nullish() })
			.refine((a) => a['results'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/redirects`,
			body: a.body,
		}),
	),
	'siteRedirects.listSiteRedirects': operation(
		'List all URL redirect rules configured for a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
					search: z.string().min(1).optional(),
					draft: z.boolean().optional(),
					orderBy: z.enum(['createdAt', 'updatedAt', 'source']).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							source: z.string().nullish(),
							draft: z.boolean().nullish(),
							captureWildcard: z.boolean().nullish(),
							permanent: z.boolean().nullish(),
							destination: z.json().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/redirects`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteRedirects.updateSiteRedirectById': operation(
		'Update a URL redirect rule for a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRedirectId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				source: z.string().min(1).optional(),
				captureWildcard: z.boolean().optional(),
				draft: z.boolean().optional(),
				permanent: z.boolean().optional(),
				destination: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				source: z.string().nullish(),
				draft: z.boolean().nullish(),
				captureWildcard: z.boolean().nullish(),
				permanent: z.boolean().nullish(),
				destination: z.json().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/redirects/${encodeURIComponent(String(a['siteRedirectId']))}`,
			body: a.body,
		}),
	),
	'siteRedirects.deleteSiteRedirectById': operation(
		'Delete a site redirect',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteRedirectId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/redirects/${encodeURIComponent(String(a['siteRedirectId']))}`,
			empty: [204, 205],
		}),
	),
	'siteRedirects.getSiteRedirectBySource': operation(
		'Resolve a site redirect rule by its source path',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				shareKey: z.string().min(1).optional(),
				source: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				redirect: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						source: z.string().nullish(),
						draft: z.boolean().nullish(),
						captureWildcard: z.boolean().nullish(),
						permanent: z.boolean().nullish(),
						destination: z.json().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				target: z.string().nullish(),
			})
			.refine((a) => a['redirect'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/redirect`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteMcpServers.listSiteMcpServers': operation(
		'List all MCP servers configured for a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							name: z.string().nullish(),
							url: z.string().nullish(),
							transport: z.string().nullish(),
							headers: z.json().nullish(),
							condition: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/mcp-servers`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteMcpServers.createSiteMcpServer': operation(
		'Add a new MCP server configuration to a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1),
				url: z.string().min(1),
				transport: z.enum(['sse', 'http']).optional(),
				headers: z.json(),
				condition: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				transport: z.string().nullish(),
				headers: z.json().nullish(),
				condition: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/mcp-servers`,
			body: a.body,
		}),
	),
	'siteMcpServers.getSiteMcpServerById': operation(
		'Get an MCP server configuration for a site by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteMcpServerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				transport: z.string().nullish(),
				headers: z.json().nullish(),
				condition: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/mcp-servers/${encodeURIComponent(String(a['siteMcpServerId']))}`,
		}),
	),
	'siteMcpServers.updateSiteMcpServerById': operation(
		'Update an MCP server configuration for a site',
		'write',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteMcpServerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				url: z.string().min(1).optional(),
				transport: z.enum(['sse', 'http']).optional(),
				headers: z.json().optional(),
				condition: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				transport: z.string().nullish(),
				headers: z.json().nullish(),
				condition: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/mcp-servers/${encodeURIComponent(String(a['siteMcpServerId']))}`,
			body: a.body,
		}),
	),
	'siteMcpServers.deleteSiteMcpServerById': operation(
		'Delete a site MCP server',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteMcpServerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/mcp-servers/${encodeURIComponent(String(a['siteMcpServerId']))}`,
			empty: [204, 205],
		}),
	),
	'siteChannels.listSiteChannels': operation(
		'List all GitBook Agent channels for a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							status: z.string().nullish(),
							role: z.string().nullish(),
							answers: z.int().nullish(),
							createdAt: z.string().nullish(),
							urls: z.looseObject({ location: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/channels`,
			query: a.query,
			repeat: true,
		}),
	),
	'siteChannels.createSiteChannel': operation(
		'Create a new GitBook Agent channel for a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				role: z.enum(['collaborator', 'support']).optional(),
			}),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				status: z.string().nullish(),
				role: z.string().nullish(),
				answers: z.int().nullish(),
				createdAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/channels`,
			body: a.body,
		}),
	),
	'siteChannels.listSiteChannelScopes': operation(
		'List available site channel scopes',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ page: z.string().min(1).optional() }).optional(),
			body: z.json(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				object: z.string().nullish(),
				connection: z.string().nullish(),
				items: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				supportsPullRequestTriggers: z.boolean().nullish(),
				installationUrl: z.string().nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/channels/scopes`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'siteChannels.getSiteChannelById': operation(
		'Get a GitBook Agent channel for a site by its ID',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteChannelId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				status: z.string().nullish(),
				role: z.string().nullish(),
				answers: z.int().nullish(),
				createdAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/channels/${encodeURIComponent(String(a['siteChannelId']))}`,
		}),
	),
	'siteChannels.updateSiteChannelById': operation(
		'Update a GitBook Agent channel for a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteChannelId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.json(),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				status: z.string().nullish(),
				role: z.string().nullish(),
				answers: z.int().nullish(),
				createdAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/channels/${encodeURIComponent(String(a['siteChannelId']))}`,
			body: a.body,
		}),
	),
	'siteChannels.deleteSiteChannelById': operation(
		'Delete a GitBook Agent channel from a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteChannelId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/channels/${encodeURIComponent(String(a['siteChannelId']))}`,
			empty: [204, 205],
		}),
	),
	'subdomains.getSubdomain': operation(
		'Get a subdomain',
		'read',
		z.strictObject({
			subdomain: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				object: z.string().nullish(),
				subdomain: z.string().nullish(),
				target: z.json().nullish(),
				isActive: z.boolean().nullish(),
			})
			.refine((a) => a['object'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/subdomains/${encodeURIComponent(String(a['subdomain']))}`,
		}),
	),
	'urls.getContentByUrl': operation(
		'Resolve a URL to a content (space, collection, page)',
		'read',
		z.strictObject({ query: z.strictObject({ url: z.string().min(1) }) }),
		z.union([
			z
				.looseObject({
					collection: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
								})
								.nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									create: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['collection'] != null),
			z
				.looseObject({
					space: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							emoji: z.string().nullish(),
							visibility: z.string().nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							deletedAt: z.string().nullish(),
							editMode: z.string().nullish(),
							type: z.string().nullish(),
							mergeRules: z.json().nullish(),
							urls: z
								.looseObject({
									location: z.string().nullish(),
									app: z.string().nullish(),
									published: z.string().nullish(),
									public: z.string().nullish(),
									icon: z.string().nullish(),
								})
								.nullish(),
							organization: z.string().nullish(),
							parent: z.string().nullish(),
							language: z.string().nullish(),
							gitSync: z
								.looseObject({
									repoName: z.string().nullish(),
									installationStatus: z.string().nullish(),
									installationProvider: z.string().nullish(),
									integration: z.string().nullish(),
									installationId: z.string().nullish(),
									parentInstallationId: z.string().nullish(),
									url: z.string().nullish(),
									installationProjectDirectory: z.string().nullish(),
									operation: z
										.looseObject({
											state: z.json().nullish(),
											direction: z.json().nullish(),
											startedAt: z.json().nullish(),
											endedAt: z.json().nullish(),
											error: z.string().nullish(),
											errorAction: z.json().nullish(),
										})
										.nullish(),
									operationTimeout: z.int().nullish(),
									updatedAt: z.string().nullish(),
								})
								.nullish(),
							previousGitSync: z
								.looseObject({
									url: z.string().nullish(),
									projectDirectory: z.string().nullish(),
								})
								.nullish(),
							imports: z
								.array(
									z.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										startedAt: z.json().nullish(),
										completedAt: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										status: z.string().nullish(),
										reason: z.string().nullish(),
										source: z.json().nullish(),
										target: z.json().nullish(),
										site: z.string().nullish(),
										createdBy: z.string().nullish(),
										urls: z
											.looseObject({ location: z.string().nullish() })
											.nullish(),
										pages: z
											.array(
												z.looseObject({
													id: z.string().nullish(),
													sourceURL: z.string().nullish(),
													type: z.string().nullish(),
													status: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
							visitorAuth: z.json().nullish(),
							revision: z.string().nullish(),
							defaultLevel: z.json().nullish(),
							comments: z.number().nullish(),
							changeRequests: z.number().nullish(),
							changeRequestsOpen: z.number().nullish(),
							changeRequestsDraft: z.number().nullish(),
							internal_poweredByV2: z.boolean().nullish(),
							internal_singleWebsocket: z.boolean().nullish(),
							permissions: z
								.looseObject({
									view: z.boolean().nullish(),
									access: z.boolean().nullish(),
									admin: z.boolean().nullish(),
									viewInviteLinks: z.boolean().nullish(),
									edit: z.boolean().nullish(),
									triggerGitSync: z.boolean().nullish(),
									comment: z.boolean().nullish(),
									merge: z.boolean().nullish(),
									review: z.boolean().nullish(),
									installIntegration: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					changeRequest: z
						.looseObject({
							object: z.string().nullish(),
							id: z.string().nullish(),
							number: z.number().nullish(),
							reverts: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							revertedBy: z
								.looseObject({
									id: z.string().nullish(),
									number: z.number().nullish(),
								})
								.nullish(),
							status: z.string().nullish(),
							subject: z.string().nullish(),
							description: z
								.looseObject({
									object: z.string().nullish(),
									data: z
										.looseObject({ schemaVersion: z.int().nullish() })
										.nullish(),
									nodes: z.array(z.json()).nullish(),
									meta: z
										.looseObject({ token: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							createdAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
							mergedBy: z
								.looseObject({
									object: z.string().nullish(),
									id: z.string().nullish(),
									displayName: z.string().nullish(),
									email: z.string().nullish(),
									photoURL: z.string().nullish(),
									urls: z
										.looseObject({ location: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							mergedAt: z.string().nullish(),
							space: z.string().nullish(),
							revision: z.string().nullish(),
							revisionInitial: z.string().nullish(),
							revisionMergedAncestor: z.string().nullish(),
							revisionMerged: z.string().nullish(),
							comments: z.number().nullish(),
							changeCounts: z
								.looseObject({
									pages: z
										.looseObject({
											added: z.int().nullish(),
											modified: z.int().nullish(),
											deleted: z.int().nullish(),
										})
										.nullish(),
									library: z
										.looseObject({
											added: z.int().nullish(),
											modified: z.int().nullish(),
											deleted: z.int().nullish(),
										})
										.nullish(),
									blocks: z
										.looseObject({
											added: z.int().nullish(),
											modified: z.int().nullish(),
											deleted: z.int().nullish(),
										})
										.nullish(),
									blocksOmittedReason: z.string().nullish(),
								})
								.nullish(),
							siteTopic: z
								.looseObject({
									site: z.string().nullish(),
									topic: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFinding: z
								.looseObject({
									site: z.string().nullish(),
									finding: z.string().nullish(),
								})
								.nullish(),
							siteFindings: z
								.array(
									z.looseObject({
										site: z.string().nullish(),
										finding: z.string().nullish(),
									}),
								)
								.nullish(),
							styleguide: z
								.looseObject({
									site: z.string().nullish(),
									run: z.string().nullish(),
									changedPages: z.number().nullish(),
									checkedAt: z.string().nullish(),
								})
								.nullish(),
							outdated: z.boolean().nullish(),
							imports: z
								.array(
									z.looseObject({
										object: z.string().nullish(),
										id: z.string().nullish(),
										startedAt: z.json().nullish(),
										completedAt: z.json().nullish(),
										createdAt: z.json().nullish(),
										updatedAt: z.json().nullish(),
										status: z.string().nullish(),
										reason: z.string().nullish(),
										source: z.json().nullish(),
										target: z.json().nullish(),
										site: z.string().nullish(),
										createdBy: z.string().nullish(),
										urls: z
											.looseObject({ location: z.string().nullish() })
											.nullish(),
										pages: z
											.array(
												z.looseObject({
													id: z.string().nullish(),
													sourceURL: z.string().nullish(),
													type: z.string().nullish(),
													status: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
							links: z
								.array(
									z.looseObject({
										id: z.string().nullish(),
										ref: z.json().nullish(),
										title: z.json().nullish(),
										isSyncing: z.boolean().nullish(),
										expanded: z.json().nullish(),
									}),
								)
								.nullish(),
							urls: z
								.looseObject({
									app: z.string().nullish(),
									location: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					page: z.json().nullish(),
				})
				.refine((a) => a['space'] != null),
		]),
		(a) => ({
			method: 'GET',
			path: `/v1/urls/content`,
			query: a.query,
			repeat: true,
		}),
	),
	'urls.getEmbedByUrl': operation(
		'Resolve a URL to an embed',
		'read',
		z.strictObject({ query: z.strictObject({ url: z.string().min(1) }) }),
		z
			.looseObject({
				title: z.string().nullish(),
				site: z.string().nullish(),
				icon: z.string().nullish(),
			})
			.refine((a) => a['title'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/urls/embed`,
			query: a.query,
			repeat: true,
		}),
	),
	'urls.resolvePublishedContentByUrl': operation(
		'Resolve a URL of a published content.',
		'read',
		z.strictObject({
			body: z.looseObject({
				url: z.string().min(1),
				redirectOnError: z.boolean().optional(),
				visitor: z
					.looseObject({
						type: z.enum(['human', 'agent']).optional(),
						jwtToken: z.string().optional(),
						country: z.string().optional(),
						unsignedClaims: z.json().optional(),
					})
					.optional(),
			}),
		}),
		z.union([
			z.union([
				z
					.looseObject({
						target: z.string().nullish(),
						redirect: z.string().nullish(),
					})
					.refine((a) => a['target'] != null),
				z
					.looseObject({
						target: z.string().nullish(),
						site: z.string().nullish(),
						redirect: z.string().nullish(),
						canonicalUrl: z.string().nullish(),
					})
					.refine((a) => a['target'] != null),
			]),
			z
				.looseObject({
					site: z.string().nullish(),
					siteSection: z.string().nullish(),
					siteSpace: z.string().nullish(),
					space: z.string().nullish(),
					pathname: z.string().nullish(),
					basePath: z.string().nullish(),
					siteBasePath: z.string().nullish(),
					apiToken: z.string().nullish(),
					organization: z.string().nullish(),
					shareKey: z.string().nullish(),
					complete: z.boolean().nullish(),
					contextId: z.string().nullish(),
					canonicalUrl: z.string().nullish(),
					siteChangeRequest: z.json().nullish(),
					preview: z.boolean().nullish(),
				})
				.refine((a) => a['site'] != null),
		]),
		(a) => ({ method: 'POST', path: `/v1/urls/published`, body: a.body }),
	),
	'git.installGitSyncProviderOnTarget': operation(
		'Install a Git Sync provider on a target',
		'write',
		z.strictObject({
			body: z.looseObject({
				provider: z.enum(['github', 'gitlab']),
				target: z.json(),
			}),
		}),
		z
			.looseObject({
				projectDirectory: z.string().nullish(),
				commitMessageTemplate: z.string().nullish(),
				previewExternalBranches: z.boolean().nullish(),
				agentInstructions: z.array(z.string()).nullish(),
				priority: z.string().nullish(),
				object: z.string().nullish(),
				id: z.string().nullish(),
				parentInstallationId: z.string().nullish(),
				target: z.json().nullish(),
				status: z.string().nullish(),
				repositoryConnection: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						provider: z.string().nullish(),
						repositoryId: z.string().nullish(),
						repositoryName: z.string().nullish(),
						repositoryUrl: z.string().nullish(),
						defaultBranch: z.string().nullish(),
						authState: z.string().nullish(),
						capabilities: z
							.looseObject({
								pullRequests: z.boolean().nullish(),
								commitStatuses: z.boolean().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				repositoryRef: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						latestObservedCommitId: z.string().nullish(),
						latestImportedCommitId: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				syncRoot: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						installationId: z.string().nullish(),
						target: z.json().nullish(),
						defaultMergeAuthorityPolicy: z.string().nullish(),
						status: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				createdBy: z.string().nullish(),
				authorizedBy: z.json().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({ method: 'POST', path: `/v1/git/installations`, body: a.body }),
	),
	'git.getGitSyncInstallationById': operation(
		'Get a Git Sync installation',
		'read',
		z.strictObject({
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				projectDirectory: z.string().nullish(),
				commitMessageTemplate: z.string().nullish(),
				previewExternalBranches: z.boolean().nullish(),
				agentInstructions: z.array(z.string()).nullish(),
				priority: z.string().nullish(),
				object: z.string().nullish(),
				id: z.string().nullish(),
				parentInstallationId: z.string().nullish(),
				target: z.json().nullish(),
				status: z.string().nullish(),
				repositoryConnection: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						provider: z.string().nullish(),
						repositoryId: z.string().nullish(),
						repositoryName: z.string().nullish(),
						repositoryUrl: z.string().nullish(),
						defaultBranch: z.string().nullish(),
						authState: z.string().nullish(),
						capabilities: z
							.looseObject({
								pullRequests: z.boolean().nullish(),
								commitStatuses: z.boolean().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				repositoryRef: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						latestObservedCommitId: z.string().nullish(),
						latestImportedCommitId: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				syncRoot: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						installationId: z.string().nullish(),
						target: z.json().nullish(),
						defaultMergeAuthorityPolicy: z.string().nullish(),
						status: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				createdBy: z.string().nullish(),
				authorizedBy: z.json().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/git/installations/${encodeURIComponent(String(a['installationId']))}`,
		}),
	),
	'git.updateGitSyncInstallationById': operation(
		'Update a Git Sync installation configuration',
		'write',
		z.strictObject({
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				childInstallationProjectDirectories: z.json().optional(),
				sync: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				projectDirectory: z.string().nullish(),
				commitMessageTemplate: z.string().nullish(),
				previewExternalBranches: z.boolean().nullish(),
				agentInstructions: z.array(z.string()).nullish(),
				priority: z.string().nullish(),
				object: z.string().nullish(),
				id: z.string().nullish(),
				parentInstallationId: z.string().nullish(),
				target: z.json().nullish(),
				status: z.string().nullish(),
				repositoryConnection: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						provider: z.string().nullish(),
						repositoryId: z.string().nullish(),
						repositoryName: z.string().nullish(),
						repositoryUrl: z.string().nullish(),
						defaultBranch: z.string().nullish(),
						authState: z.string().nullish(),
						capabilities: z
							.looseObject({
								pullRequests: z.boolean().nullish(),
								commitStatuses: z.boolean().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				repositoryRef: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						latestObservedCommitId: z.string().nullish(),
						latestImportedCommitId: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				syncRoot: z
					.looseObject({
						object: z.string().nullish(),
						id: z.string().nullish(),
						installationId: z.string().nullish(),
						target: z.json().nullish(),
						defaultMergeAuthorityPolicy: z.string().nullish(),
						status: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				createdBy: z.string().nullish(),
				authorizedBy: z.json().nullish(),
				updatedAt: z.string().nullish(),
				urls: z.looseObject({ location: z.string().nullish() }).nullish(),
			})
			.refine((a) => a['id'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/git/installations/${encodeURIComponent(String(a['installationId']))}`,
			body: a.body,
		}),
	),
	'git.uninstallGitSyncInstallation': operation(
		'Uninstall a Git Sync installation',
		'destructive',
		z.strictObject({
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/git/installations/${encodeURIComponent(String(a['installationId']))}`,
			empty: [205],
		}),
	),
	'git.listGitHubRepositoriesForGitSyncInstallation': operation(
		'List GitHub repositories available for a Git Sync installation',
		'read',
		z.strictObject({
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							id: z.number().nullish(),
							accountName: z.string().nullish(),
							repositoryName: z.string().nullish(),
							fullName: z.string().nullish(),
							defaultBranch: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/git/installations/${encodeURIComponent(String(a['installationId']))}/github/repos`,
		}),
	),
	'git.listGitHubRepoBranchesForGitSyncInstallation': operation(
		'List GitHub repository branches available for a Git Sync installation',
		'read',
		z.strictObject({
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			accountName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			repositoryName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							ref: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/git/installations/${encodeURIComponent(String(a['installationId']))}/github/repos/${encodeURIComponent(String(a['accountName']))}/${encodeURIComponent(String(a['repositoryName']))}/branches`,
		}),
	),
	'git.getGitHubRepoFileForGitSyncInstallation': operation(
		'Get a file from a GitHub repository for a Git Sync installation',
		'read',
		z.strictObject({
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			accountName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			repositoryName: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				path: z.string().min(1),
				ref: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				name: z.string().nullish(),
				path: z.string().nullish(),
				sha: z.string().nullish(),
				size: z.number().nullish(),
				raw: z.string().nullish(),
			})
			.refine((a) => a['name'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/git/installations/${encodeURIComponent(String(a['installationId']))}/github/repos/${encodeURIComponent(String(a['accountName']))}/${encodeURIComponent(String(a['repositoryName']))}/file`,
			query: a.query,
			repeat: true,
		}),
	),
	'git.listGitLabProjectsForGitSyncInstallation': operation(
		'List GitLab projects available for a Git Sync installation',
		'read',
		z.strictObject({
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							id: z.number().nullish(),
							accountName: z.string().nullish(),
							repositoryName: z.string().nullish(),
							fullName: z.string().nullish(),
							defaultBranch: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/git/installations/${encodeURIComponent(String(a['installationId']))}/gitlab/projects`,
		}),
	),
	'git.listGitLabProjectBranchesForGitSyncInstallation': operation(
		'List GitLab project branches available for a Git Sync installation',
		'read',
		z.strictObject({
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			projectId: z.number(),
		}),
		z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							ref: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/git/installations/${encodeURIComponent(String(a['installationId']))}/gitlab/projects/${encodeURIComponent(String(a['projectId']))}/branches`,
		}),
	),
	'git.getGitLabProjectFileForGitSyncInstallation': operation(
		'Get a file from a GitLab project for a Git Sync installation',
		'read',
		z.strictObject({
			installationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			projectId: z.number(),
			query: z.strictObject({
				path: z.string().min(1),
				ref: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				name: z.string().nullish(),
				path: z.string().nullish(),
				sha: z.string().nullish(),
				size: z.number().nullish(),
				raw: z.string().nullish(),
			})
			.refine((a) => a['name'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/git/installations/${encodeURIComponent(String(a['installationId']))}/gitlab/projects/${encodeURIComponent(String(a['projectId']))}/file`,
			query: a.query,
			repeat: true,
		}),
	),
	'sitePermissions.listSiteTeamInvites': operation(
		'List pending team invitations to a site',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							site: z
								.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
								})
								.nullish(),
							team: z
								.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
								})
								.nullish(),
							role: z.string().nullish(),
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							expiresAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/team-invites`,
			query: a.query,
			repeat: true,
		}),
	),
	'sitePermissions.listTeamSiteInvites': operation(
		'List pending site invitations for a team',
		'read',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			teamId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.string().min(1).optional(),
					limit: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				next: z.looseObject({ page: z.string().nullish() }).nullish(),
				count: z.number().nullish(),
				items: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							site: z
								.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
								})
								.nullish(),
							team: z
								.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
								})
								.nullish(),
							role: z.string().nullish(),
							createdBy: z.string().nullish(),
							createdAt: z.string().nullish(),
							expiresAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['items'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/teams/${encodeURIComponent(String(a['teamId']))}/site-invites`,
			query: a.query,
			repeat: true,
		}),
	),
	'sitePermissions.deleteSiteTeamInvite': operation(
		'Decline or cancel a team invitation to a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			inviteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204, 205]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/team-invites/${encodeURIComponent(String(a['inviteId']))}`,
			empty: [204, 205],
		}),
	),
	'sitePermissions.acceptSiteTeamInvite': operation(
		'Accept a team invitation to a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			inviteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/team-invites/${encodeURIComponent(String(a['inviteId']))}/accept`,
			empty: [204],
		}),
	),
	'sitePermissions.resendSiteTeamInvite': operation(
		'Renew and resend a team invitation to a site',
		'destructive',
		z.strictObject({
			organizationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			siteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			inviteId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'POST',
			path: `/v1/orgs/${encodeURIComponent(String(a['organizationId']))}/sites/${encodeURIComponent(String(a['siteId']))}/team-invites/${encodeURIComponent(String(a['inviteId']))}/resend`,
			empty: [204],
		}),
	),
};
export const gitbookEndpoints = {
	users: {
		getAuthenticatedUser: operations['users.getAuthenticatedUser'].endpoint,
		getUserById: operations['users.getUserById'].endpoint,
		updateUserById: operations['users.updateUserById'].endpoint,
	},
	system: {
		getApiInformation: operations['system.getApiInformation'].endpoint,
	},
	spaces: {
		getSpaceById: operations['spaces.getSpaceById'].endpoint,
		updateSpaceById: operations['spaces.updateSpaceById'].endpoint,
		deleteSpaceById: operations['spaces.deleteSpaceById'].endpoint,
		duplicateSpace: operations['spaces.duplicateSpace'].endpoint,
		restoreSpace: operations['spaces.restoreSpace'].endpoint,
		moveSpace: operations['spaces.moveSpace'].endpoint,
		listSpacesInOrganizationById:
			operations['spaces.listSpacesInOrganizationById'].endpoint,
		createSpace: operations['spaces.createSpace'].endpoint,
	},
	spaceEmbeds: {
		getEmbedByUrlInSpace:
			operations['spaceEmbeds.getEmbedByUrlInSpace'].endpoint,
	},
	spaceContent: {
		searchSpaceContent: operations['spaceContent.searchSpaceContent'].endpoint,
		getCurrentRevision: operations['spaceContent.getCurrentRevision'].endpoint,
		applyTemplateToSpace:
			operations['spaceContent.applyTemplateToSpace'].endpoint,
		listPages: operations['spaceContent.listPages'].endpoint,
		listTags: operations['spaceContent.listTags'].endpoint,
		listFiles: operations['spaceContent.listFiles'].endpoint,
		getFileById: operations['spaceContent.getFileById'].endpoint,
		getPageById: operations['spaceContent.getPageById'].endpoint,
		listSpacePageMetaLinks:
			operations['spaceContent.listSpacePageMetaLinks'].endpoint,
		getPageByPath: operations['spaceContent.getPageByPath'].endpoint,
		getReusableContentById:
			operations['spaceContent.getReusableContentById'].endpoint,
		getComputedDocument:
			operations['spaceContent.getComputedDocument'].endpoint,
		getComputedRevision:
			operations['spaceContent.getComputedRevision'].endpoint,
		getDocumentById: operations['spaceContent.getDocumentById'].endpoint,
		getRevisionById: operations['spaceContent.getRevisionById'].endpoint,
		getRevisionSemanticChanges:
			operations['spaceContent.getRevisionSemanticChanges'].endpoint,
		listPagesInRevisionById:
			operations['spaceContent.listPagesInRevisionById'].endpoint,
		listFilesInRevisionById:
			operations['spaceContent.listFilesInRevisionById'].endpoint,
		getFileInRevisionById:
			operations['spaceContent.getFileInRevisionById'].endpoint,
		getPageInRevisionById:
			operations['spaceContent.getPageInRevisionById'].endpoint,
		getPageDocumentInRevisionById:
			operations['spaceContent.getPageDocumentInRevisionById'].endpoint,
		getPageInRevisionByPath:
			operations['spaceContent.getPageInRevisionByPath'].endpoint,
		listRevisionPageMetaLinks:
			operations['spaceContent.listRevisionPageMetaLinks'].endpoint,
		getReusableContentInRevisionById:
			operations['spaceContent.getReusableContentInRevisionById'].endpoint,
		getReusableContentDocumentInRevisionById:
			operations['spaceContent.getReusableContentDocumentInRevisionById']
				.endpoint,
		getSpacePDF: operations['spaceContent.getSpacePDF'].endpoint,
	},
	spaceGit: {
		importGitRepository: operations['spaceGit.importGitRepository'].endpoint,
		exportToGitRepository:
			operations['spaceGit.exportToGitRepository'].endpoint,
		getSpaceGitInfo: operations['spaceGit.getSpaceGitInfo'].endpoint,
	},
	spacePermissions: {
		inviteToSpace: operations['spacePermissions.inviteToSpace'].endpoint,
		updateTeamPermissionInSpace:
			operations['spacePermissions.updateTeamPermissionInSpace'].endpoint,
		removeTeamFromSpace:
			operations['spacePermissions.removeTeamFromSpace'].endpoint,
		listUserPermissionsInSpace:
			operations['spacePermissions.listUserPermissionsInSpace'].endpoint,
		updateUserPermissionInSpace:
			operations['spacePermissions.updateUserPermissionInSpace'].endpoint,
		removeUserFromSpace:
			operations['spacePermissions.removeUserFromSpace'].endpoint,
		listTeamPermissionsInSpace:
			operations['spacePermissions.listTeamPermissionsInSpace'].endpoint,
		listMembersInSpace:
			operations['spacePermissions.listMembersInSpace'].endpoint,
		listPermissionsAggregateInSpace:
			operations['spacePermissions.listPermissionsAggregateInSpace'].endpoint,
		listPermissionsAggregateInCollection:
			operations['spacePermissions.listPermissionsAggregateInCollection']
				.endpoint,
		listContentOverridesForMember:
			operations['spacePermissions.listContentOverridesForMember'].endpoint,
		getUserPermissionInContent:
			operations['spacePermissions.getUserPermissionInContent'].endpoint,
	},
	storage: {
		createSpaceStorageUpload:
			operations['storage.createSpaceStorageUpload'].endpoint,
	},
	changeRequests: {
		createChangeRequest:
			operations['changeRequests.createChangeRequest'].endpoint,
		listChangeRequestsForSpace:
			operations['changeRequests.listChangeRequestsForSpace'].endpoint,
		getChangeRequestById:
			operations['changeRequests.getChangeRequestById'].endpoint,
		updateChangeRequestById:
			operations['changeRequests.updateChangeRequestById'].endpoint,
		getChangeRequestAutoMerge:
			operations['changeRequests.getChangeRequestAutoMerge'].endpoint,
		enableChangeRequestAutoMerge:
			operations['changeRequests.enableChangeRequestAutoMerge'].endpoint,
		disableChangeRequestAutoMerge:
			operations['changeRequests.disableChangeRequestAutoMerge'].endpoint,
		mergeChangeRequest:
			operations['changeRequests.mergeChangeRequest'].endpoint,
		getChangeRequestRevert:
			operations['changeRequests.getChangeRequestRevert'].endpoint,
		revertChangeRequest:
			operations['changeRequests.revertChangeRequest'].endpoint,
		updateChangeRequest:
			operations['changeRequests.updateChangeRequest'].endpoint,
		getChangeRequestPDF:
			operations['changeRequests.getChangeRequestPDF'].endpoint,
		listChangeRequestsForOrganization:
			operations['changeRequests.listChangeRequestsForOrganization'].endpoint,
	},
	changeRequestsReviews: {
		getReviewsByChangeRequestId:
			operations['changeRequestsReviews.getReviewsByChangeRequestId'].endpoint,
		submitChangeRequestReview:
			operations['changeRequestsReviews.submitChangeRequestReview'].endpoint,
		getReviewStatsByChangeRequestId:
			operations['changeRequestsReviews.getReviewStatsByChangeRequestId']
				.endpoint,
		getChangeRequestReviewById:
			operations['changeRequestsReviews.getChangeRequestReviewById'].endpoint,
	},
	changeRequestReviewers: {
		getRequestedReviewersByChangeRequestId:
			operations[
				'changeRequestReviewers.getRequestedReviewersByChangeRequestId'
			].endpoint,
		requestReviewersForChangeRequest:
			operations['changeRequestReviewers.requestReviewersForChangeRequest']
				.endpoint,
		removeRequestedReviewerFromChangeRequest:
			operations[
				'changeRequestReviewers.removeRequestedReviewerFromChangeRequest'
			].endpoint,
		listSuggestedReviewersForChangeRequest:
			operations[
				'changeRequestReviewers.listSuggestedReviewersForChangeRequest'
			].endpoint,
	},
	changeRequestConversations: {
		listChangeRequestConversations:
			operations['changeRequestConversations.listChangeRequestConversations']
				.endpoint,
		updateChangeRequestConversation:
			operations['changeRequestConversations.updateChangeRequestConversation']
				.endpoint,
		deleteChangeRequestConversation:
			operations['changeRequestConversations.deleteChangeRequestConversation']
				.endpoint,
	},
	changeRequestComments: {
		listCommentsInChangeRequest:
			operations['changeRequestComments.listCommentsInChangeRequest'].endpoint,
		postCommentInChangeRequest:
			operations['changeRequestComments.postCommentInChangeRequest'].endpoint,
		getCommentInChangeRequest:
			operations['changeRequestComments.getCommentInChangeRequest'].endpoint,
		deleteCommentInChangeRequest:
			operations['changeRequestComments.deleteCommentInChangeRequest'].endpoint,
		updateCommentInChangeRequest:
			operations['changeRequestComments.updateCommentInChangeRequest'].endpoint,
		listCommentRepliesInChangeRequest:
			operations['changeRequestComments.listCommentRepliesInChangeRequest']
				.endpoint,
		postCommentReplyInChangeRequest:
			operations['changeRequestComments.postCommentReplyInChangeRequest']
				.endpoint,
		getCommentReplyInChangeRequest:
			operations['changeRequestComments.getCommentReplyInChangeRequest']
				.endpoint,
		updateCommentReplyInChangeRequest:
			operations['changeRequestComments.updateCommentReplyInChangeRequest']
				.endpoint,
		deleteCommentReplyInChangeRequest:
			operations['changeRequestComments.deleteCommentReplyInChangeRequest']
				.endpoint,
		listCommentersInChangeRequest:
			operations['changeRequestComments.listCommentersInChangeRequest']
				.endpoint,
	},
	changeRequestContributors: {
		getContributorsByChangeRequestId:
			operations['changeRequestContributors.getContributorsByChangeRequestId']
				.endpoint,
	},
	changeRequestContent: {
		getRevisionOfChangeRequestById:
			operations['changeRequestContent.getRevisionOfChangeRequestById']
				.endpoint,
		updateChangeRequestContent:
			operations['changeRequestContent.updateChangeRequestContent'].endpoint,
		listPagesInChangeRequest:
			operations['changeRequestContent.listPagesInChangeRequest'].endpoint,
		listFilesInChangeRequestById:
			operations['changeRequestContent.listFilesInChangeRequestById'].endpoint,
		getFileInChangeRequestById:
			operations['changeRequestContent.getFileInChangeRequestById'].endpoint,
		getPageInChangeRequestById:
			operations['changeRequestContent.getPageInChangeRequestById'].endpoint,
		listChangeRequestPageMetaLinks:
			operations['changeRequestContent.listChangeRequestPageMetaLinks']
				.endpoint,
		getReusableContentInChangeRequestById:
			operations['changeRequestContent.getReusableContentInChangeRequestById']
				.endpoint,
		getChangeRequestChanges:
			operations['changeRequestContent.getChangeRequestChanges'].endpoint,
		getPageInChangeRequestByPath:
			operations['changeRequestContent.getPageInChangeRequestByPath'].endpoint,
	},
	spaceComments: {
		listCommentsInSpace:
			operations['spaceComments.listCommentsInSpace'].endpoint,
		postCommentInSpace: operations['spaceComments.postCommentInSpace'].endpoint,
		getCommentInSpace: operations['spaceComments.getCommentInSpace'].endpoint,
		deleteCommentInSpace:
			operations['spaceComments.deleteCommentInSpace'].endpoint,
		updateCommentInSpace:
			operations['spaceComments.updateCommentInSpace'].endpoint,
		postCommentReplyInSpace:
			operations['spaceComments.postCommentReplyInSpace'].endpoint,
		getCommentReplyInSpace:
			operations['spaceComments.getCommentReplyInSpace'].endpoint,
		updateCommentReplyInSpace:
			operations['spaceComments.updateCommentReplyInSpace'].endpoint,
		deleteCommentReplyInSpace:
			operations['spaceComments.deleteCommentReplyInSpace'].endpoint,
		listCommentersInSpace:
			operations['spaceComments.listCommentersInSpace'].endpoint,
	},
	spaceComment: {
		listCommentRepliesInSpace:
			operations['spaceComment.listCommentRepliesInSpace'].endpoint,
	},
	spaceIntegrations: {
		listSpaceIntegrations:
			operations['spaceIntegrations.listSpaceIntegrations'].endpoint,
		listSpaceIntegrationsBlocks:
			operations['spaceIntegrations.listSpaceIntegrationsBlocks'].endpoint,
	},
	collections: {
		getCollectionById: operations['collections.getCollectionById'].endpoint,
		updateCollectionById:
			operations['collections.updateCollectionById'].endpoint,
		deleteCollectionById:
			operations['collections.deleteCollectionById'].endpoint,
		listSpacesInCollectionById:
			operations['collections.listSpacesInCollectionById'].endpoint,
		moveCollection: operations['collections.moveCollection'].endpoint,
		transferCollection: operations['collections.transferCollection'].endpoint,
		listCollectionsInOrganizationById:
			operations['collections.listCollectionsInOrganizationById'].endpoint,
		createCollection: operations['collections.createCollection'].endpoint,
	},
	collectionPermissions: {
		inviteToCollection:
			operations['collectionPermissions.inviteToCollection'].endpoint,
		listTeamPermissionsInCollection:
			operations['collectionPermissions.listTeamPermissionsInCollection']
				.endpoint,
		updateTeamPermissionInCollection:
			operations['collectionPermissions.updateTeamPermissionInCollection']
				.endpoint,
		removeTeamFromCollection:
			operations['collectionPermissions.removeTeamFromCollection'].endpoint,
		listUserPermissionsInCollection:
			operations['collectionPermissions.listUserPermissionsInCollection']
				.endpoint,
		updateUserPermissionInCollection:
			operations['collectionPermissions.updateUserPermissionInCollection']
				.endpoint,
		removeUserFromCollection:
			operations['collectionPermissions.removeUserFromCollection'].endpoint,
	},
	integrations: {
		listIntegrations: operations['integrations.listIntegrations'].endpoint,
		getIntegrationByName:
			operations['integrations.getIntegrationByName'].endpoint,
		publishIntegration: operations['integrations.publishIntegration'].endpoint,
		unpublishIntegration:
			operations['integrations.unpublishIntegration'].endpoint,
		installIntegration: operations['integrations.installIntegration'].endpoint,
		listIntegrationEvents:
			operations['integrations.listIntegrationEvents'].endpoint,
		getIntegrationEvent:
			operations['integrations.getIntegrationEvent'].endpoint,
		setIntegrationDevelopmentMode:
			operations['integrations.setIntegrationDevelopmentMode'].endpoint,
		disableIntegrationDevelopmentMode:
			operations['integrations.disableIntegrationDevelopmentMode'].endpoint,
		renderIntegrationUIWithGet:
			operations['integrations.renderIntegrationUIWithGet'].endpoint,
		renderIntegrationUIWithPost:
			operations['integrations.renderIntegrationUIWithPost'].endpoint,
		getIntegrationInstallationById:
			operations['integrations.getIntegrationInstallationById'].endpoint,
		updateIntegrationInstallation:
			operations['integrations.updateIntegrationInstallation'].endpoint,
		uninstallIntegration:
			operations['integrations.uninstallIntegration'].endpoint,
		listIntegrationInstallationSpaces:
			operations['integrations.listIntegrationInstallationSpaces'].endpoint,
		getIntegrationSpaceInstallation:
			operations['integrations.getIntegrationSpaceInstallation'].endpoint,
		updateIntegrationSpaceInstallation:
			operations['integrations.updateIntegrationSpaceInstallation'].endpoint,
		uninstallIntegrationFromSpace:
			operations['integrations.uninstallIntegrationFromSpace'].endpoint,
		listIntegrationInstallationSites:
			operations['integrations.listIntegrationInstallationSites'].endpoint,
		installIntegrationOnSite:
			operations['integrations.installIntegrationOnSite'].endpoint,
		getIntegrationSiteInstallation:
			operations['integrations.getIntegrationSiteInstallation'].endpoint,
		updateIntegrationSiteInstallation:
			operations['integrations.updateIntegrationSiteInstallation'].endpoint,
		uninstallIntegrationFromSite:
			operations['integrations.uninstallIntegrationFromSite'].endpoint,
		listOrganizationIntegrations:
			operations['integrations.listOrganizationIntegrations'].endpoint,
		getOrganizationIntegrationStatus:
			operations['integrations.getOrganizationIntegrationStatus'].endpoint,
		listOrganizationInstallations:
			operations['integrations.listOrganizationInstallations'].endpoint,
		listOrganizationIntegrationsStatus:
			operations['integrations.listOrganizationIntegrationsStatus'].endpoint,
		listSiteIntegrationScripts:
			operations['integrations.listSiteIntegrationScripts'].endpoint,
		listSiteIntegrations:
			operations['integrations.listSiteIntegrations'].endpoint,
	},
	organization: {
		installIntegrationOnSpace:
			operations['organization.installIntegrationOnSpace'].endpoint,
	},
	organizations: {
		listOrganizationsForAuthenticatedUser:
			operations['organizations.listOrganizationsForAuthenticatedUser']
				.endpoint,
		createOrganization: operations['organizations.createOrganization'].endpoint,
		getOrganizationById:
			operations['organizations.getOrganizationById'].endpoint,
		updateOrganizationById:
			operations['organizations.updateOrganizationById'].endpoint,
		listOrganizationAuditEventActions:
			operations['organizations.listOrganizationAuditEventActions'].endpoint,
		listOrganizationAuditEvents:
			operations['organizations.listOrganizationAuditEvents'].endpoint,
		getOrganizationAuditEvent:
			operations['organizations.getOrganizationAuditEvent'].endpoint,
		listOrganizationStyleguides:
			operations['organizations.listOrganizationStyleguides'].endpoint,
		listStyleguideTemplates:
			operations['organizations.listStyleguideTemplates'].endpoint,
		getOrganizationSubscription:
			operations['organizations.getOrganizationSubscription'].endpoint,
		deleteOrganizationInviteById:
			operations['organizations.deleteOrganizationInviteById'].endpoint,
		joinOrganization: operations['organizations.joinOrganization'].endpoint,
		searchOrganizationContent:
			operations['organizations.searchOrganizationContent'].endpoint,
		getOrganizationAgentInstructions:
			operations['organizations.getOrganizationAgentInstructions'].endpoint,
		updateOrganizationAgentInstructions:
			operations['organizations.updateOrganizationAgentInstructions'].endpoint,
		listOrganizationAgentConversations:
			operations['organizations.listOrganizationAgentConversations'].endpoint,
		provisionOrganizationAgentConversation:
			operations['organizations.provisionOrganizationAgentConversation']
				.endpoint,
		updateOrganizationAgentConversation:
			operations['organizations.updateOrganizationAgentConversation'].endpoint,
		deleteOrganizationAgentConversation:
			operations['organizations.deleteOrganizationAgentConversation'].endpoint,
	},
	organizationMembers: {
		listMembersInOrganizationById:
			operations['organizationMembers.listMembersInOrganizationById'].endpoint,
		getMemberInOrganizationById:
			operations['organizationMembers.getMemberInOrganizationById'].endpoint,
		updateMemberInOrganizationById:
			operations['organizationMembers.updateMemberInOrganizationById'].endpoint,
		removeMemberFromOrganizationById:
			operations['organizationMembers.removeMemberFromOrganizationById']
				.endpoint,
		updateOrganizationMemberLastSeenAt:
			operations['organizationMembers.updateOrganizationMemberLastSeenAt']
				.endpoint,
		setUserAsSSOMemberForOrganization:
			operations['organizationMembers.setUserAsSSOMemberForOrganization']
				.endpoint,
		listSpacesForOrganizationMember:
			operations['organizationMembers.listSpacesForOrganizationMember']
				.endpoint,
		listTeamsForOrganizationMember:
			operations['organizationMembers.listTeamsForOrganizationMember'].endpoint,
	},
	teams: {
		listTeamsInOrganizationById:
			operations['teams.listTeamsInOrganizationById'].endpoint,
		createOrganizationTeam: operations['teams.createOrganizationTeam'].endpoint,
		getTeamInOrganizationById:
			operations['teams.getTeamInOrganizationById'].endpoint,
		updateTeamInOrganizationById:
			operations['teams.updateTeamInOrganizationById'].endpoint,
		removeTeamFromOrganizationById:
			operations['teams.removeTeamFromOrganizationById'].endpoint,
	},
	teamMembers: {
		updateMembersInOrganizationTeam:
			operations['teamMembers.updateMembersInOrganizationTeam'].endpoint,
		listTeamMembersInOrganizationById:
			operations['teamMembers.listTeamMembersInOrganizationById'].endpoint,
		addMemberToOrganizationTeamById:
			operations['teamMembers.addMemberToOrganizationTeamById'].endpoint,
		deleteMemberFromOrganizationTeamById:
			operations['teamMembers.deleteMemberFromOrganizationTeamById'].endpoint,
	},
	organizationInvites: {
		listOrganizationEmailInvites:
			operations['organizationInvites.listOrganizationEmailInvites'].endpoint,
		inviteUsersToOrganization:
			operations['organizationInvites.inviteUsersToOrganization'].endpoint,
		resendOrganizationEmailInvite:
			operations['organizationInvites.resendOrganizationEmailInvite'].endpoint,
		listOrganizationInviteLinks:
			operations['organizationInvites.listOrganizationInviteLinks'].endpoint,
		createOrganizationInvite:
			operations['organizationInvites.createOrganizationInvite'].endpoint,
		getOrganizationInviteLink:
			operations['organizationInvites.getOrganizationInviteLink'].endpoint,
		updateOrganizationInviteById:
			operations['organizationInvites.updateOrganizationInviteById'].endpoint,
	},
	billing: {
		getOrganizationAIUsage:
			operations['billing.getOrganizationAIUsage'].endpoint,
	},
	sso: {
		listSAMLProvidersInOrganizationById:
			operations['sso.listSAMLProvidersInOrganizationById'].endpoint,
		createOrganizationSAMLProvider:
			operations['sso.createOrganizationSAMLProvider'].endpoint,
		getOrganizationSAMLProviderById:
			operations['sso.getOrganizationSAMLProviderById'].endpoint,
		updateOrganizationSAMLProvider:
			operations['sso.updateOrganizationSAMLProvider'].endpoint,
		deleteOrganizationSAMLProvider:
			operations['sso.deleteOrganizationSAMLProvider'].endpoint,
		listSSOProviderLoginsInOrganization:
			operations['sso.listSSOProviderLoginsInOrganization'].endpoint,
	},
	organizationAsk: {
		askInOrganization: operations['organizationAsk.askInOrganization'].endpoint,
		getRecommendedQuestionsInOrganization:
			operations['organizationAsk.getRecommendedQuestionsInOrganization']
				.endpoint,
	},
	openapi: {
		listOpenAPISpecs: operations['openapi.listOpenAPISpecs'].endpoint,
		createOpenAPISpec: operations['openapi.createOpenAPISpec'].endpoint,
		getOpenAPISpecBySlug: operations['openapi.getOpenAPISpecBySlug'].endpoint,
		createOrUpdateOpenAPISpecBySlug:
			operations['openapi.createOrUpdateOpenAPISpecBySlug'].endpoint,
		updateOpenAPISpecBySlug:
			operations['openapi.updateOpenAPISpecBySlug'].endpoint,
		deleteOpenAPISpecBySlug:
			operations['openapi.deleteOpenAPISpecBySlug'].endpoint,
	},
	openapiVersions: {
		listOpenAPISpecVersions:
			operations['openapiVersions.listOpenAPISpecVersions'].endpoint,
		getLatestOpenAPISpecVersion:
			operations['openapiVersions.getLatestOpenAPISpecVersion'].endpoint,
		getLatestOpenAPISpecVersionContent:
			operations['openapiVersions.getLatestOpenAPISpecVersionContent'].endpoint,
		getLatestOpenAPISpecVersionContentRaw:
			operations['openapiVersions.getLatestOpenAPISpecVersionContentRaw']
				.endpoint,
		getOpenAPISpecVersionById:
			operations['openapiVersions.getOpenAPISpecVersionById'].endpoint,
		getOpenAPISpecVersionContentById:
			operations['openapiVersions.getOpenAPISpecVersionContentById'].endpoint,
		createOpenAPISpecVersion:
			operations['openapiVersions.createOpenAPISpecVersion'].endpoint,
	},
	translations: {
		listTranslations: operations['translations.listTranslations'].endpoint,
		createTranslation: operations['translations.createTranslation'].endpoint,
		getTranslation: operations['translations.getTranslation'].endpoint,
		updateTranslation: operations['translations.updateTranslation'].endpoint,
		deleteTranslation: operations['translations.deleteTranslation'].endpoint,
		runTranslation: operations['translations.runTranslation'].endpoint,
	},
	glossary: {
		listGlossaryEntries: operations['glossary.listGlossaryEntries'].endpoint,
		updateGlossaryEntries:
			operations['glossary.updateGlossaryEntries'].endpoint,
		getGlossaryEntry: operations['glossary.getGlossaryEntry'].endpoint,
	},
	imports: {
		listImportRuns: operations['imports.listImportRuns'].endpoint,
		startImportRun: operations['imports.startImportRun'].endpoint,
		getImportRun: operations['imports.getImportRun'].endpoint,
		cancelImportRun: operations['imports.cancelImportRun'].endpoint,
	},
	sites: {
		listSites: operations['sites.listSites'].endpoint,
		createSite: operations['sites.createSite'].endpoint,
		getSiteById: operations['sites.getSiteById'].endpoint,
		updateSiteById: operations['sites.updateSiteById'].endpoint,
		deleteSiteById: operations['sites.deleteSiteById'].endpoint,
		getSiteAdaptiveSchema: operations['sites.getSiteAdaptiveSchema'].endpoint,
		updateSiteAdaptiveSchema:
			operations['sites.updateSiteAdaptiveSchema'].endpoint,
		listSiteAdaptiveTemplateConditions:
			operations['sites.listSiteAdaptiveTemplateConditions'].endpoint,
		getPublishedContentSite:
			operations['sites.getPublishedContentSite'].endpoint,
		publishSite: operations['sites.publishSite'].endpoint,
		getSiteSetup: operations['sites.getSiteSetup'].endpoint,
		unpublishSite: operations['sites.unpublishSite'].endpoint,
		sortSiteStructure: operations['sites.sortSiteStructure'].endpoint,
		searchSiteContent: operations['sites.searchSiteContent'].endpoint,
		prewarmSiteSearch: operations['sites.prewarmSiteSearch'].endpoint,
		createSiteRevision: operations['sites.createSiteRevision'].endpoint,
		getSiteRevisionById: operations['sites.getSiteRevisionById'].endpoint,
		getSiteRevisionChanges: operations['sites.getSiteRevisionChanges'].endpoint,
		getRevisionInSiteRevision:
			operations['sites.getRevisionInSiteRevision'].endpoint,
		getPageInSiteRevision: operations['sites.getPageInSiteRevision'].endpoint,
		listPageMetaLinksInSiteRevision:
			operations['sites.listPageMetaLinksInSiteRevision'].endpoint,
		getPageByPathInSiteRevision:
			operations['sites.getPageByPathInSiteRevision'].endpoint,
		getReusableContentDocumentInSiteRevision:
			operations['sites.getReusableContentDocumentInSiteRevision'].endpoint,
		getPageDocumentInSiteRevision:
			operations['sites.getPageDocumentInSiteRevision'].endpoint,
		getOpenAPISpecContentInSiteRevision:
			operations['sites.getOpenAPISpecContentInSiteRevision'].endpoint,
		getOpenAPISpecChangesInSiteRevision:
			operations['sites.getOpenAPISpecChangesInSiteRevision'].endpoint,
		applyTemplateToSite: operations['sites.applyTemplateToSite'].endpoint,
		createSiteStyleguideById:
			operations['sites.createSiteStyleguideById'].endpoint,
		createSiteStyleguideRun:
			operations['sites.createSiteStyleguideRun'].endpoint,
		listSiteStyleguideRuns: operations['sites.listSiteStyleguideRuns'].endpoint,
	},
	git: {
		listSiteGitSyncInstallations:
			operations['git.listSiteGitSyncInstallations'].endpoint,
		installGitSyncProviderOnTarget:
			operations['git.installGitSyncProviderOnTarget'].endpoint,
		getGitSyncInstallationById:
			operations['git.getGitSyncInstallationById'].endpoint,
		updateGitSyncInstallationById:
			operations['git.updateGitSyncInstallationById'].endpoint,
		uninstallGitSyncInstallation:
			operations['git.uninstallGitSyncInstallation'].endpoint,
		listGitHubRepositoriesForGitSyncInstallation:
			operations['git.listGitHubRepositoriesForGitSyncInstallation'].endpoint,
		listGitHubRepoBranchesForGitSyncInstallation:
			operations['git.listGitHubRepoBranchesForGitSyncInstallation'].endpoint,
		getGitHubRepoFileForGitSyncInstallation:
			operations['git.getGitHubRepoFileForGitSyncInstallation'].endpoint,
		listGitLabProjectsForGitSyncInstallation:
			operations['git.listGitLabProjectsForGitSyncInstallation'].endpoint,
		listGitLabProjectBranchesForGitSyncInstallation:
			operations['git.listGitLabProjectBranchesForGitSyncInstallation']
				.endpoint,
		getGitLabProjectFileForGitSyncInstallation:
			operations['git.getGitLabProjectFileForGitSyncInstallation'].endpoint,
	},
	siteChangeRequests: {
		updateSiteSpaceChangeRequestContent:
			operations['siteChangeRequests.updateSiteSpaceChangeRequestContent']
				.endpoint,
	},
	siteShareLinks: {
		listSiteShareLinks:
			operations['siteShareLinks.listSiteShareLinks'].endpoint,
		createSiteShareLink:
			operations['siteShareLinks.createSiteShareLink'].endpoint,
		updateSiteShareLinkById:
			operations['siteShareLinks.updateSiteShareLinkById'].endpoint,
		deleteSiteShareLinkById:
			operations['siteShareLinks.deleteSiteShareLinkById'].endpoint,
	},
	siteStructure: {
		getSiteStructure: operations['siteStructure.getSiteStructure'].endpoint,
	},
	sitePublishingAuth: {
		getSitePublishingAuthById:
			operations['sitePublishingAuth.getSitePublishingAuthById'].endpoint,
		updateSitePublishingAuthById:
			operations['sitePublishingAuth.updateSitePublishingAuthById'].endpoint,
		regenerateSitePublishingAuthById:
			operations['sitePublishingAuth.regenerateSitePublishingAuthById']
				.endpoint,
	},
	sitePreview: {
		getSitePublishingPreviewById:
			operations['sitePreview.getSitePublishingPreviewById'].endpoint,
	},
	siteCustomization: {
		getSiteCustomizationById:
			operations['siteCustomization.getSiteCustomizationById'].endpoint,
		updateSiteCustomizationById:
			operations['siteCustomization.updateSiteCustomizationById'].endpoint,
		updateSiteCustomizationMcpById:
			operations['siteCustomization.updateSiteCustomizationMcpById'].endpoint,
		getSiteSpaceCustomizationById:
			operations['siteCustomization.getSiteSpaceCustomizationById'].endpoint,
		overrideSiteSpaceCustomizationById:
			operations['siteCustomization.overrideSiteSpaceCustomizationById']
				.endpoint,
		deleteSiteSpaceCustomizationById:
			operations['siteCustomization.deleteSiteSpaceCustomizationById'].endpoint,
	},
	siteSpaces: {
		addSpaceToSite: operations['siteSpaces.addSpaceToSite'].endpoint,
		listSiteSpaces: operations['siteSpaces.listSiteSpaces'].endpoint,
		updateSiteSpaceById: operations['siteSpaces.updateSiteSpaceById'].endpoint,
		deleteSiteSpaceById: operations['siteSpaces.deleteSiteSpaceById'].endpoint,
		duplicateSiteSpace: operations['siteSpaces.duplicateSiteSpace'].endpoint,
	},
	siteSectionGroups: {
		listSiteSectionGroups:
			operations['siteSectionGroups.listSiteSectionGroups'].endpoint,
		addSectionGroupToSite:
			operations['siteSectionGroups.addSectionGroupToSite'].endpoint,
		updateSiteSectionGroupById:
			operations['siteSectionGroups.updateSiteSectionGroupById'].endpoint,
		deleteSiteSectionGroupById:
			operations['siteSectionGroups.deleteSiteSectionGroupById'].endpoint,
	},
	siteSections: {
		addSectionToSite: operations['siteSections.addSectionToSite'].endpoint,
		listSiteSections: operations['siteSections.listSiteSections'].endpoint,
		updateSiteSectionById:
			operations['siteSections.updateSiteSectionById'].endpoint,
		deleteSiteSectionById:
			operations['siteSections.deleteSiteSectionById'].endpoint,
	},
	siteExternalLinks: {
		addExternalLinkToSite:
			operations['siteExternalLinks.addExternalLinkToSite'].endpoint,
		updateSiteExternalLinkById:
			operations['siteExternalLinks.updateSiteExternalLinkById'].endpoint,
		deleteSiteExternalLinkById:
			operations['siteExternalLinks.deleteSiteExternalLinkById'].endpoint,
	},
	siteContext: {
		listSiteContextRecords:
			operations['siteContext.listSiteContextRecords'].endpoint,
		upsertSiteContextRecords:
			operations['siteContext.upsertSiteContextRecords'].endpoint,
		getSiteContextRecordById:
			operations['siteContext.getSiteContextRecordById'].endpoint,
		listSiteScans: operations['siteContext.listSiteScans'].endpoint,
		getSiteScanById: operations['siteContext.getSiteScanById'].endpoint,
		listSiteFindings: operations['siteContext.listSiteFindings'].endpoint,
		getSiteFindingById: operations['siteContext.getSiteFindingById'].endpoint,
		listChangeRequestsForSiteFinding:
			operations['siteContext.listChangeRequestsForSiteFinding'].endpoint,
		triggerChangeRequestsForSiteFinding:
			operations['siteContext.triggerChangeRequestsForSiteFinding'].endpoint,
		listPagesForSiteFinding:
			operations['siteContext.listPagesForSiteFinding'].endpoint,
		listQuestionsForSiteFinding:
			operations['siteContext.listQuestionsForSiteFinding'].endpoint,
		listRecordsForSiteFinding:
			operations['siteContext.listRecordsForSiteFinding'].endpoint,
		applySiteFindingAction:
			operations['siteContext.applySiteFindingAction'].endpoint,
		getSiteFindingStats: operations['siteContext.getSiteFindingStats'].endpoint,
		listSiteContextConnections:
			operations['siteContext.listSiteContextConnections'].endpoint,
		createSiteContextConnection:
			operations['siteContext.createSiteContextConnection'].endpoint,
		getSiteContextConnectionById:
			operations['siteContext.getSiteContextConnectionById'].endpoint,
		updateSiteContextConnectionById:
			operations['siteContext.updateSiteContextConnectionById'].endpoint,
		deleteSiteContextConnectionById:
			operations['siteContext.deleteSiteContextConnectionById'].endpoint,
		syncSiteContextConnection:
			operations['siteContext.syncSiteContextConnection'].endpoint,
		testSiteContextConnection:
			operations['siteContext.testSiteContextConnection'].endpoint,
		listSiteTopics: operations['siteContext.listSiteTopics'].endpoint,
		getSiteTopicById: operations['siteContext.getSiteTopicById'].endpoint,
		updateSiteTopicById: operations['siteContext.updateSiteTopicById'].endpoint,
		deleteSiteTopicFindings:
			operations['siteContext.deleteSiteTopicFindings'].endpoint,
	},
	siteQuestions: {
		listSiteQuestions: operations['siteQuestions.listSiteQuestions'].endpoint,
		getSiteQuestionById:
			operations['siteQuestions.getSiteQuestionById'].endpoint,
		deleteSiteQuestionById:
			operations['siteQuestions.deleteSiteQuestionById'].endpoint,
		listSiteQuestionSources:
			operations['siteQuestions.listSiteQuestionSources'].endpoint,
		getSiteQuestionStats:
			operations['siteQuestions.getSiteQuestionStats'].endpoint,
		getSiteQuestionTimeline:
			operations['siteQuestions.getSiteQuestionTimeline'].endpoint,
		listSiteQuestionAnswers:
			operations['siteQuestions.listSiteQuestionAnswers'].endpoint,
		getSiteQuestionAnswerById:
			operations['siteQuestions.getSiteQuestionAnswerById'].endpoint,
		getSiteQuestionAnswerThreadById:
			operations['siteQuestions.getSiteQuestionAnswerThreadById'].endpoint,
		listSiteQuestionAnswerSources:
			operations['siteQuestions.listSiteQuestionAnswerSources'].endpoint,
	},
	sitePermissions: {
		inviteToSite: operations['sitePermissions.inviteToSite'].endpoint,
		listTeamPermissionsInSite:
			operations['sitePermissions.listTeamPermissionsInSite'].endpoint,
		updateTeamPermissionInSite:
			operations['sitePermissions.updateTeamPermissionInSite'].endpoint,
		removeTeamFromSite:
			operations['sitePermissions.removeTeamFromSite'].endpoint,
		listTeamMembersInSite:
			operations['sitePermissions.listTeamMembersInSite'].endpoint,
		listSiteTeamInvites:
			operations['sitePermissions.listSiteTeamInvites'].endpoint,
		listTeamSiteInvites:
			operations['sitePermissions.listTeamSiteInvites'].endpoint,
		deleteSiteTeamInvite:
			operations['sitePermissions.deleteSiteTeamInvite'].endpoint,
		acceptSiteTeamInvite:
			operations['sitePermissions.acceptSiteTeamInvite'].endpoint,
		resendSiteTeamInvite:
			operations['sitePermissions.resendSiteTeamInvite'].endpoint,
	},
	siteUsers: {
		listPermissionsAggregateInSite:
			operations['siteUsers.listPermissionsAggregateInSite'].endpoint,
		listUserPermissionsInSite:
			operations['siteUsers.listUserPermissionsInSite'].endpoint,
		updateUserPermissionInSite:
			operations['siteUsers.updateUserPermissionInSite'].endpoint,
		removeUserFromSite: operations['siteUsers.removeUserFromSite'].endpoint,
	},
	siteAgentSettings: {
		getSiteAgentSettingsById:
			operations['siteAgentSettings.getSiteAgentSettingsById'].endpoint,
		updateSiteAgentSettingsById:
			operations['siteAgentSettings.updateSiteAgentSettingsById'].endpoint,
	},
	siteInsights: {
		trackEventsInSiteById:
			operations['siteInsights.trackEventsInSiteById'].endpoint,
		aggregateSiteEvents:
			operations['siteInsights.aggregateSiteEvents'].endpoint,
		listSiteVisitorSegments:
			operations['siteInsights.listSiteVisitorSegments'].endpoint,
	},
	siteAds: {
		updateSiteAdsById: operations['siteAds.updateSiteAdsById'].endpoint,
	},
	siteRedirects: {
		createSiteRedirect: operations['siteRedirects.createSiteRedirect'].endpoint,
		bulkUpsertSiteRedirects:
			operations['siteRedirects.bulkUpsertSiteRedirects'].endpoint,
		listSiteRedirects: operations['siteRedirects.listSiteRedirects'].endpoint,
		updateSiteRedirectById:
			operations['siteRedirects.updateSiteRedirectById'].endpoint,
		deleteSiteRedirectById:
			operations['siteRedirects.deleteSiteRedirectById'].endpoint,
		getSiteRedirectBySource:
			operations['siteRedirects.getSiteRedirectBySource'].endpoint,
	},
	siteMcpServers: {
		listSiteMcpServers:
			operations['siteMcpServers.listSiteMcpServers'].endpoint,
		createSiteMcpServer:
			operations['siteMcpServers.createSiteMcpServer'].endpoint,
		getSiteMcpServerById:
			operations['siteMcpServers.getSiteMcpServerById'].endpoint,
		updateSiteMcpServerById:
			operations['siteMcpServers.updateSiteMcpServerById'].endpoint,
		deleteSiteMcpServerById:
			operations['siteMcpServers.deleteSiteMcpServerById'].endpoint,
	},
	siteChannels: {
		listSiteChannels: operations['siteChannels.listSiteChannels'].endpoint,
		createSiteChannel: operations['siteChannels.createSiteChannel'].endpoint,
		listSiteChannelScopes:
			operations['siteChannels.listSiteChannelScopes'].endpoint,
		getSiteChannelById: operations['siteChannels.getSiteChannelById'].endpoint,
		updateSiteChannelById:
			operations['siteChannels.updateSiteChannelById'].endpoint,
		deleteSiteChannelById:
			operations['siteChannels.deleteSiteChannelById'].endpoint,
	},
	subdomains: { getSubdomain: operations['subdomains.getSubdomain'].endpoint },
	urls: {
		getContentByUrl: operations['urls.getContentByUrl'].endpoint,
		getEmbedByUrl: operations['urls.getEmbedByUrl'].endpoint,
		resolvePublishedContentByUrl:
			operations['urls.resolvePublishedContentByUrl'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const gitbookEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const gitbookEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const gitbookEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const gitbookEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
