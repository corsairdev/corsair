// The EAS CLI schema evolves independently of REST responses.
import { z } from 'zod';

const text = z.string().min(1);
const build = z.looseObject({
	error: z
		.looseObject({
			errorCode: text.nullish(),
			message: z.string().nullish(),
			docsUrl: text.nullish(),
		})
		.nullish(),
	buildProfile: text.nullish(),
	appVersion: text.nullish(),
	gitCommitHash: text.nullish(),
	id: text,
	status: text,
	platform: text,
	createdAt: text.nullish(),
	completedAt: text.nullish(),
});
const failure = z.looseObject({
	status: z.literal('error'),
	details: z.looseObject({ error: z.string().nullish() }).nullish(),
});
const recipient = text.regex(/^(Expo|Exponent)PushToken\[[^\]\s]+\]$/);
const push = z.strictObject({
	to: z.union([recipient, z.array(recipient).min(1).max(100)]),
	title: z.string().optional(),
	body: z.string().optional(),
	subtitle: z.string().optional(),
	categoryId: text.optional(),
	expiration: z.int().nonnegative().optional(),
	collapseId: text.optional(),
	_contentAvailable: z.boolean().optional(),
	mutableContent: z.boolean().optional(),
	interruptionLevel: z
		.enum(['active', 'critical', 'passive', 'time-sensitive'])
		.optional(),
	richContent: z.strictObject({ image: z.url() }).optional(),
	sound: text.nullish(),
	contentAvailable: z.boolean().optional(),
	tag: text.optional(),
	threadId: text.optional(),
	icon: text.optional(),
	targetContentId: text.optional(),
	relevanceScore: z.number().min(0).max(1).optional(),
	filterCriteria: text.optional(),
	badge: z.number().int().nonnegative().optional(),
	channelId: text.optional(),
	ttl: z.number().int().nonnegative().optional(),
	priority: z.enum(['default', 'normal', 'high']).optional(),
	data: z.record(text, z.json()).optional(),
});

const platform = z.enum(['android', 'ios']);
const session = z.looseObject({
	id: text,
	appId: text.nullish(),
	status: text.nullish(),
	platform: platform.nullish(),
	jobRunId: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	tags: z.array(text).nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	finishedAt: text.nullish(),
	artifacts: z
		.array(
			z.looseObject({
				id: text,
				name: text.nullish(),
				filename: text.nullish(),
				kind: text.nullish(),
				fileSizeBytes: z.number().nullish(),
			}),
		)
		.nullish(),
});
const workflow = z.looseObject({
	id: text,
	url: text.nullish(),
	status: text.nullish(),
	gitCommitHash: text.nullish(),
	requestedGitRef: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	jobs: z
		.array(
			z.looseObject({ id: text, status: text.nullish(), name: text.nullish() }),
		)
		.nullish(),
});

export const expoEndpointInputSchemas = {
	'account.current': z.strictObject({}),
	'projects.get': z.strictObject({ appId: text }),
	'builds.get': z.strictObject({ buildId: text }),
	'builds.list': z.strictObject({
		appId: text,
		offset: z.number().int().nonnegative(),
		limit: z.number().int().min(1).max(50),
	}),
	'push.send': z
		.strictObject({ body: z.array(push).min(1).max(100) })
		.refine(
			(v) =>
				v.body.reduce(
					(n, m) => n + (Array.isArray(m.to) ? m.to.length : 1),
					0,
				) <= 100,
			{ message: 'Send up to 100 recipients at a time', path: ['body'] },
		),
	'push.receipts': z.strictObject({
		body: z.strictObject({ ids: z.array(text).min(1).max(1000) }),
	}),
	'workflows.dispatch': z.strictObject({
		body: z.strictObject({
			appId: z.union([z.string().min(1), z.number().int()]),
			gitRef: text,
			fileName: text.regex(/^[a-zA-Z0-9._-]+\.ya?ml$/),
			inputs: z.record(text, z.json()).optional(),
		}),
	}),
	'workflows.get': z.strictObject({ id: text }),
	'simulators.create': z.strictObject({
		body: z.strictObject({
			appId: z.union([z.string().min(1), z.number().int()]),
			platform,
			name: text.max(255).optional(),
			tags: z.array(text.max(64)).max(16).optional(),
			type: z
				.enum(['agent-device', 'appium', 'argent', 'web-preview-only'])
				.optional(),
			packageVersion: text.optional(),
			deviceIdentifier: text.optional(),
			maxDurationMinutes: z.int().min(0).max(115).optional(),
			maxIdleTimeMinutes: z.int().positive().optional(),
			buildId: z.union([z.string().min(1), z.number().int()]).optional(),
			buildFingerprint: text.optional(),
			applicationArchiveUrl: z.url().optional(),
			expoGo: z.boolean().optional(),
			sdkVersion: text.optional(),
			launchArgs: z.array(text).optional(),
			openUrl: text.optional(),
			frameAncestors: z.array(text).optional(),
			corsOrigins: z.array(text).optional(),
			networkCapture: z.boolean().optional(),
			networkCaptureRecording: z.boolean().optional(),
			networkCaptureFields: z
				.array(z.enum(['header', 'query', 'request-body', 'response-body']))
				.optional(),
			android: z.strictObject({ logSources: z.array(text) }).optional(),
			publicPreview: z.boolean().optional(),
		}),
	}),
	'simulators.get': z.strictObject({ id: text }),
	'simulators.list': z.strictObject({
		appId: z.union([z.string().min(1), z.number().int()]),
		limit: z.int().min(1).max(100).optional(),
		cursor: text.optional(),
		tags: z.array(text).optional(),
		statuses: z.array(text).optional(),
		platforms: z.array(platform).optional(),
		types: z.array(text).optional(),
		name: text.optional(),
	}),
	'simulators.stop': z.strictObject({ id: text }),
	'projects.list': z.strictObject({
		accountName: text,
		offset: z.int().nonnegative(),
		limit: z.int().min(1).max(100),
	}),
	'channels.list': z.strictObject({
		appId: text,
		offset: z.int().nonnegative(),
		limit: z.int().min(1).max(100),
	}),
	'submissions.list': z.strictObject({
		appId: text,
		offset: z.int().nonnegative(),
		limit: z.int().min(1).max(100),
	}),
	'workflows.listRuns': z.strictObject({
		after: z.string().optional(),
		appId: text,
		limit: z.int().min(1).max(100),
	}),
	'builds.cancel': z.strictObject({ buildId: text }),
	'workflows.cancel': z.strictObject({ workflowRunId: text }),
};
export const expoEndpointOutputSchemas = {
	'account.current': z.looseObject({
		data: z.looseObject({
			meActor: z.looseObject({
				id: text,
				__typename: text,
				accounts: z.array(z.object({ id: text, name: text })).optional(),
			}),
		}),
	}),
	'projects.get': z.looseObject({
		data: z.looseObject({
			app: z.looseObject({ byId: z.looseObject({ id: text, slug: text }) }),
		}),
	}),
	'builds.get': z.looseObject({
		data: z.looseObject({ builds: z.looseObject({ byId: build }) }),
	}),
	'builds.list': z.looseObject({
		data: z.looseObject({
			app: z.looseObject({
				byId: z.looseObject({ id: text, builds: z.array(build) }),
			}),
		}),
	}),
	'push.send': z.looseObject({
		data: z
			.array(
				z.union([
					failure,
					z.looseObject({ status: z.literal('ok'), id: text }),
				]),
			)
			.min(1),
	}),
	'push.receipts': z.looseObject({
		data: z.record(
			text,
			z.union([failure, z.looseObject({ status: z.literal('ok') })]),
		),
	}),
	'workflows.dispatch': z.union([
		z.looseObject({ data: z.looseObject({ id: text, url: text.nullish() }) }),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'workflows.get': z.looseObject({ data: workflow }),
	'simulators.create': z.looseObject({ data: session }),
	'simulators.get': z.looseObject({ data: session }),
	'simulators.list': z
		.looseObject({
			data: z.looseObject({
				sessions: z.array(session),
				nextCursor: text.nullish(),
			}),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'simulators.stop': z.looseObject({ data: session }),
	'projects.list': z.looseObject({
		data: z.looseObject({
			account: z.looseObject({
				byName: z.looseObject({
					id: text,
					name: text,
					apps: z.array(z.looseObject({ id: text, slug: text })),
				}),
			}),
		}),
	}),
	'channels.list': z.looseObject({
		data: z.looseObject({
			app: z.looseObject({
				byId: z.looseObject({
					id: text,
					updateChannels: z.array(
						z.looseObject({
							id: text,
							name: text,
							isPaused: z.boolean().optional(),
							isProtected: z.boolean().optional(),
						}),
					),
				}),
			}),
		}),
	}),
	'submissions.list': z.looseObject({
		data: z.looseObject({
			app: z.looseObject({
				byId: z.looseObject({
					id: text,
					submissions: z.array(
						z.looseObject({ id: text, status: text, platform: text }),
					),
				}),
			}),
		}),
	}),
	'workflows.listRuns': z.looseObject({
		data: z.looseObject({
			app: z.looseObject({
				byId: z.looseObject({
					id: text,
					runs: z.looseObject({
						pageInfo: z.object({
							hasNextPage: z.boolean(),
							endCursor: z.string().nullish(),
						}),
						edges: z.array(
							z.looseObject({
								node: z.looseObject({ id: text, status: text }),
							}),
						),
					}),
				}),
			}),
		}),
	}),
	'builds.cancel': z.looseObject({
		data: z.looseObject({
			build: z.looseObject({ cancelBuild: z.looseObject({ id: text }) }),
		}),
	}),
	'workflows.cancel': z.looseObject({
		data: z.looseObject({
			workflowRun: z.looseObject({
				cancelWorkflowRun: z.looseObject({ id: text }),
			}),
		}),
	}),
};
