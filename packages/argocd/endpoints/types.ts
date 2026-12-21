import { z } from 'zod';

const text = z.string(),
	id = text.min(1),
	flag = z.boolean();
const metadata = z.object({
	name: text,
	namespace: text.nullish(),
	uid: text.nullish(),
	creationTimestamp: text.nullish(),
});
const health = z.object({ status: text.nullish() });
const resource = z.object({
	name: text.nullish(),
	kind: text.nullish(),
	namespace: text.nullish(),
	group: text.nullish(),
	version: text.nullish(),
	health: health.nullish(),
	status: text.nullish(),
});
const app = z.object({
	metadata,
	spec: z
		.object({
			project: text.nullish(),
			destination: z
				.object({
					name: text.nullish(),
					namespace: text.nullish(),
					server: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: z
		.object({
			health: health.nullish(),
			sync: z
				.object({ status: text.nullish(), revision: text.nullish() })
				.nullish(),
			resources: z.array(resource).nullish(),
			history: z
				.array(
					z.object({
						id: z.union([text, z.number()]),
						revision: text.nullish(),
						deployedAt: text.nullish(),
					}),
				)
				.nullish(),
			operationState: z
				.object({
					phase: text.nullish(),
					startedAt: text.nullish(),
					finishedAt: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const project = z.object({
	metadata,
	spec: z
		.object({
			destinations: z
				.array(z.object({ name: text.nullish(), namespace: text.nullish() }))
				.nullish(),
		})
		.nullish(),
});
const account = z.object({
	name: text,
	enabled: flag.nullish(),
	capabilities: z.array(text).nullish(),
});
const items = <T extends z.ZodType>(entry: T) =>
	z.object({ items: z.array(entry).nullish() });
const tree = z.object({
	nodes: z.array(resource).nullish(),
	orphanedNodes: z.array(resource).nullish(),
});
const events = items(
	z.object({
		reason: text.nullish(),
		type: text.nullish(),
		count: z.number().nullish(),
		lastTimestamp: text.nullish(),
	}),
);

export const argocdEndpointInputSchemas = {
	'session.current': z.strictObject({}),
	'applications.list': z.strictObject({
		name: id.optional(),
		selector: id.optional(),
		appNamespace: id.optional(),
	}),
	'applications.get': z.strictObject({
		name: id,
		selector: id.optional(),
		appNamespace: id.optional(),
	}),
	'applications.events': z.strictObject({
		name: id,
		resourceNamespace: id.optional(),
		resourceName: id.optional(),
		resourceUID: id.optional(),
		appNamespace: id.optional(),
		project: id.optional(),
	}),
	'applications.resources': z.strictObject({
		applicationName: id,
		namespace: id.optional(),
		name: id.optional(),
		version: id.optional(),
		group: id.optional(),
		kind: id.optional(),
		appNamespace: id.optional(),
		project: id.optional(),
	}),
	'projects.list': z.strictObject({ name: id.optional() }),
	'projects.get': z.strictObject({ name: id }),
	'projects.events': z.strictObject({ name: id }),
	'applicationSets.list': z.strictObject({
		selector: id.optional(),
		appsetNamespace: id.optional(),
	}),
	'applicationSets.get': z.strictObject({
		name: id,
		appsetNamespace: id.optional(),
	}),
	'applicationSets.events': z.strictObject({
		name: id,
		appsetNamespace: id.optional(),
	}),
	'applicationSets.resources': z.strictObject({
		name: id,
		appsetNamespace: id.optional(),
	}),
	'accounts.list': z.strictObject({}),
	'accounts.get': z.strictObject({ name: id }),
	'clusters.list': z.strictObject({
		server: id.optional(),
		name: id.optional(),
		'id.type': id.optional(),
		'id.value': id.optional(),
	}),
	'accounts.canI': z.strictObject({
		resource: id,
		action: id,
		subresource: id,
	}),
	'applications.sync': z.strictObject({
		name: id,
		body: z.strictObject({
			appNamespace: id.optional(),
			revision: text.optional(),
			prune: flag.optional(),
			dryRun: flag.optional(),
		}),
	}),
	'applications.rollback': z.strictObject({
		name: id,
		body: z.strictObject({
			appNamespace: id.optional(),
			id: z.number().int().nonnegative(),
			prune: flag.optional(),
			dryRun: flag.optional(),
		}),
	}),
};
export const argocdEndpointOutputSchemas = {
	'session.current': z.object({
		loggedIn: z.literal(true),
		username: text.nullish(),
		groups: z.array(text).nullish(),
	}),
	'applications.list': items(app),
	'applications.get': app,
	'applications.events': events,
	'applications.resources': tree,
	'projects.list': items(project),
	'projects.get': project,
	'projects.events': events,
	'applicationSets.list': items(z.object({ metadata })),
	'applicationSets.get': z.object({ metadata }),
	'applicationSets.events': events,
	'applicationSets.resources': tree,
	'accounts.list': items(account),
	'accounts.get': account,
	'clusters.list': items(
		z.object({
			name: text.nullish(),
			server: text.nullish(),
			serverVersion: text.nullish(),
		}),
	),
	'accounts.canI': z.object({ value: text }),
	'applications.sync': app,
	'applications.rollback': app,
};
