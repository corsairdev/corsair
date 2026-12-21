import { z } from 'zod';

const agentPoolInfo = z.object({
	id: z.number().nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
});
const agentInfo = z.object({
	id: z.number().nullish(),
	name: z.string().nullish(),
	connected: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	authorized: z.boolean().nullish(),
	version: z.string().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
});
const projectInfo = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	parentProjectId: z.string().nullish(),
	archived: z.boolean().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
});
const agentTypeInfo = z.object({
	name: z.string().nullish(),
	id: z.number().nullish(),
});
const buildTypeInfo = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	paused: z.boolean().nullish(),
	projectId: z.string().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
});
const buildInfo = z.object({
	id: z.number().nullish(),
	buildTypeId: z.string().nullish(),
	number: z.string().nullish(),
	status: z.string().nullish(),
	state: z.string().nullish(),
	running: z.boolean().nullish(),
	personal: z.boolean().nullish(),
	percentageComplete: z.number().nullish(),
	branchName: z.string().nullish(),
	defaultBranch: z.boolean().nullish(),
	pinned: z.boolean().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
	queuePosition: z.number().nullish(),
	queuedDate: z.string().nullish(),
	startDate: z.string().nullish(),
	finishDate: z.string().nullish(),
});
const vcsLabelInfo = z.object({
	status: z.string().nullish(),
	buildId: z.number().nullish(),
});
const investigationInfo = z.object({
	id: z.string().nullish(),
	state: z.string().nullish(),
	href: z.string().nullish(),
});
const changeInfo = z.object({
	id: z.number().nullish(),
	version: z.string().nullish(),
	username: z.string().nullish(),
	date: z.string().nullish(),
	personal: z.boolean().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
	type: z.string().nullish(),
});
const muteInfo = z.object({
	id: z.number().nullish(),
	href: z.string().nullish(),
});
const problemOccurrenceInfo = z.object({
	id: z.string().nullish(),
	type: z.string().nullish(),
	href: z.string().nullish(),
	muted: z.boolean().nullish(),
	newFailure: z.boolean().nullish(),
});
const problemInfo = z.object({
	id: z.string().nullish(),
	type: z.string().nullish(),
	href: z.string().nullish(),
});
const roleInfo = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
});
const serverInfo = z.object({
	version: z.string().nullish(),
	versionMajor: z.number().nullish(),
	versionMinor: z.number().nullish(),
	buildNumber: z.string().nullish(),
	webUrl: z.string().nullish(),
});
const nodeInfo = z.object({
	id: z.string().nullish(),
	state: z.string().nullish(),
});
const pluginInfo = z.object({
	name: z.string().nullish(),
	version: z.string().nullish(),
});
const testOccurrenceInfo = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	ignored: z.boolean().nullish(),
	duration: z.number().nullish(),
	newFailure: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	href: z.string().nullish(),
});
const testInfo = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
});
const groupInfo = z.object({
	key: z.string().nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
});
const roleAssignmentInfo = z.object({ href: z.string().nullish() });
const userInfo = z.object({
	username: z.string().nullish(),
	name: z.string().nullish(),
	id: z.number().nullish(),
	lastLogin: z.string().nullish(),
	href: z.string().nullish(),
});
const vcsRootInstanceInfo = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	vcsName: z.string().nullish(),
	href: z.string().nullish(),
});
const vcsRootInfo = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	vcsName: z.string().nullish(),
	href: z.string().nullish(),
});

export const teamcityEndpointInputSchemas = {
	'account.current': z.strictObject({}),
	'agentPools.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'agentPools.get': z.strictObject({ agentPoolLocator: z.string().min(1) }),
	'agentPools.agents': z.strictObject({
		agentPoolLocator: z.string().min(1),
		locator: z.string().min(1).optional(),
	}),
	'agentPools.projects': z.strictObject({
		agentPoolLocator: z.string().min(1),
	}),
	'agentTypes.get': z.strictObject({ agentTypeLocator: z.string().min(1) }),
	'agents.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'agents.get': z.strictObject({ agentLocator: z.string().min(1) }),
	'agents.compatibleBuildTypes': z.strictObject({
		agentLocator: z.string().min(1),
	}),
	'agents.pool': z.strictObject({ agentLocator: z.string().min(1) }),
	'buildQueue.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'buildQueue.get': z.strictObject({ queuedBuildLocator: z.string().min(1) }),
	'buildQueue.compatibleAgents': z.strictObject({
		queuedBuildLocator: z.string().min(1),
	}),
	'buildTypes.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'buildTypes.get': z.strictObject({ btLocator: z.string().min(1) }),
	'buildTypes.builds': z.strictObject({ btLocator: z.string().min(1) }),
	'buildTypes.investigations': z.strictObject({ btLocator: z.string().min(1) }),
	'buildTypes.templates': z.strictObject({ btLocator: z.string().min(1) }),
	'builds.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'builds.get': z.strictObject({ buildLocator: z.string().min(1) }),
	'changes.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'changes.get': z.strictObject({ changeLocator: z.string().min(1) }),
	'investigations.list': z.strictObject({
		locator: z.string().min(1).optional(),
	}),
	'investigations.get': z.strictObject({
		investigationLocator: z.string().min(1),
	}),
	'mutes.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'mutes.get': z.strictObject({ muteLocator: z.string().min(1) }),
	'problemOccurrences.list': z.strictObject({
		locator: z.string().min(1).optional(),
	}),
	'problemOccurrences.get': z.strictObject({
		problemLocator: z.string().min(1),
	}),
	'problems.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'problems.get': z.strictObject({ problemLocator: z.string().min(1) }),
	'projects.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'projects.get': z.strictObject({ projectLocator: z.string().min(1) }),
	'projects.parentProject': z.strictObject({
		projectLocator: z.string().min(1),
	}),
	'projects.templates': z.strictObject({ projectLocator: z.string().min(1) }),
	'roles.list': z.strictObject({}),
	'roles.get': z.strictObject({ id: z.string().min(1) }),
	'server.get': z.strictObject({}),
	'server.nodes': z.strictObject({ locator: z.string().min(1).optional() }),
	'server.plugins': z.strictObject({ locator: z.string().min(1).optional() }),
	'testOccurrences.list': z.strictObject({
		locator: z.string().min(1).optional(),
	}),
	'testOccurrences.get': z.strictObject({ testLocator: z.string().min(1) }),
	'tests.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'tests.get': z.strictObject({ testLocator: z.string().min(1) }),
	'userGroups.list': z.strictObject({}),
	'userGroups.get': z.strictObject({ groupLocator: z.string().min(1) }),
	'userGroups.roles': z.strictObject({ groupLocator: z.string().min(1) }),
	'users.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'users.get': z.strictObject({ userLocator: z.string().min(1) }),
	'users.groups': z.strictObject({ userLocator: z.string().min(1) }),
	'users.roles': z.strictObject({ userLocator: z.string().min(1) }),
	'vcsRootInstances.list': z.strictObject({
		locator: z.string().min(1).optional(),
	}),
	'vcsRootInstances.get': z.strictObject({
		vcsRootInstanceLocator: z.string().min(1),
	}),
	'vcsRoots.list': z.strictObject({ locator: z.string().min(1).optional() }),
	'vcsRoots.get': z.strictObject({ vcsRootLocator: z.string().min(1) }),
	'vcsRoots.instances': z.strictObject({ vcsRootLocator: z.string().min(1) }),
	'buildQueue.add': z.strictObject({
		moveToTop: z.boolean().optional(),
		body: z.strictObject({
			buildType: z.strictObject({ id: z.string().min(1) }),
			branchName: z.string().optional(),
			personal: z.boolean().optional(),
		}),
	}),
	'builds.cancel': z.strictObject({
		buildLocator: z.string().min(1),
		body: z.strictObject({ comment: z.string(), readdIntoQueue: z.boolean() }),
	}),
};
export const teamcityEndpointOutputSchemas = {
	'account.current': z.object({ id: z.number(), username: z.string() }),
	'agentPools.list': z.object({
		agentPool: z.array(agentPoolInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'agentPools.get': agentPoolInfo,
	'agentPools.agents': z.object({
		agent: z.array(agentInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'agentPools.projects': z.object({
		project: z.array(projectInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'agentTypes.get': agentTypeInfo,
	'agents.list': z.object({
		agent: z.array(agentInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'agents.get': agentInfo,
	'agents.compatibleBuildTypes': z.object({
		buildType: z.array(buildTypeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'agents.pool': agentPoolInfo,
	'buildQueue.list': z.object({
		build: z.array(buildInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildQueue.get': z.object({
		vcsLabels: z.array(vcsLabelInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildQueue.compatibleAgents': z.object({
		agent: z.array(agentInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildTypes.list': z.object({
		buildType: z.array(buildTypeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildTypes.get': buildTypeInfo,
	'buildTypes.builds': z.object({
		build: z.array(buildInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildTypes.investigations': z.object({
		investigation: z.array(investigationInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildTypes.templates': z.object({
		buildType: z.array(buildTypeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'builds.list': z.object({
		build: z.array(buildInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'builds.get': z.object({
		vcsLabels: z.array(vcsLabelInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'changes.list': z.object({
		change: z.array(changeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'changes.get': changeInfo,
	'investigations.list': z.object({
		investigation: z.array(investigationInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'investigations.get': investigationInfo,
	'mutes.list': z.object({
		mute: z.array(muteInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'mutes.get': muteInfo,
	'problemOccurrences.list': z.object({
		problemOccurrence: z.array(problemOccurrenceInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'problemOccurrences.get': problemOccurrenceInfo,
	'problems.list': z.object({
		problem: z.array(problemInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'problems.get': problemInfo,
	'projects.list': z.object({
		project: z.array(projectInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'projects.get': projectInfo,
	'projects.parentProject': projectInfo,
	'projects.templates': z.object({
		buildType: z.array(buildTypeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'roles.list': z.object({
		role: z.array(roleInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'roles.get': roleInfo,
	'server.get': serverInfo,
	'server.nodes': z.object({
		node: z.array(nodeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'server.plugins': z.object({
		plugin: z.array(pluginInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'testOccurrences.list': z.object({
		testOccurrence: z.array(testOccurrenceInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'testOccurrences.get': testOccurrenceInfo,
	'tests.list': z.object({
		test: z.array(testInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'tests.get': testInfo,
	'userGroups.list': z.object({
		group: z.array(groupInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'userGroups.get': groupInfo,
	'userGroups.roles': z.object({
		role: z.array(roleAssignmentInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'users.list': z.object({
		user: z.array(userInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'users.get': userInfo,
	'users.groups': z.object({
		group: z.array(groupInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'users.roles': z.object({
		role: z.array(roleAssignmentInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'vcsRootInstances.list': z.object({
		'vcs-root-instance': z.array(vcsRootInstanceInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'vcsRootInstances.get': vcsRootInstanceInfo,
	'vcsRoots.list': z.object({
		'vcs-root': z.array(vcsRootInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'vcsRoots.get': vcsRootInfo,
	'vcsRoots.instances': z.object({
		'vcs-root-instance': z.array(vcsRootInstanceInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildQueue.add': buildInfo,
	'builds.cancel': buildInfo,
};
