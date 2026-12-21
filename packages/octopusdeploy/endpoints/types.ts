import { z } from 'zod';

const text = z.string(),
	id = text.min(1);
const page = <T extends z.ZodType>(item: T) =>
	z.object({
		Items: z.array(item),
		TotalResults: z.number().nullish(),
		ItemsPerPage: z.number().nullish(),
		NumberOfPages: z.number().nullish(),
	});
const actionTemplateResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const artifactResource = z.object({
	Created: text.nullish(),
	Id: text.nullish(),
	ServerTaskId: text.nullish(),
	SpaceId: text.nullish(),
});
const certificateResource = z.object({
	Id: text.nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const deploymentProcessResource = z.object({
	Id: text.nullish(),
	ProjectId: text.nullish(),
	SpaceId: text.nullish(),
});
const deploymentResource = z.object({
	ChannelId: text.nullish(),
	Created: text.nullish(),
	EnvironmentId: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	ReleaseId: text.nullish(),
	SpaceId: text.nullish(),
	TaskId: text.nullish(),
	TenantId: text.nullish(),
});
const machineResource = z.object({
	Architecture: text.nullish(),
	HealthStatus: text.nullish(),
	Id: text.nullish(),
	IsDisabled: z.boolean().nullish(),
	MachinePolicyId: text.nullish(),
	Name: text.nullish(),
	OperatingSystem: text.nullish(),
	ShellName: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const environmentResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const feedResource = z.object({
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const interruptionResource = z.object({
	Created: text.nullish(),
	Id: text.nullish(),
	SpaceId: text.nullish(),
	TaskId: text.nullish(),
});
const libraryVariableSetResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const lifecycleResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const machinePolicyResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDefault: z.boolean().nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const packageFromBuiltInFeedResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	PackageId: text.nullish(),
	Version: text.nullish(),
});
const packageResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	PackageId: text.nullish(),
	Version: text.nullish(),
});
const projectGroupResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const projectResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDisabled: z.boolean().nullish(),
	LifecycleId: text.nullish(),
	Name: text.nullish(),
	ProjectGroupId: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const projectTriggerResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDisabled: z.boolean().nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	SpaceId: text.nullish(),
});
const releaseResource = z.object({
	Assembled: text.nullish(),
	ChannelId: text.nullish(),
	Id: text.nullish(),
	ProjectId: text.nullish(),
	SpaceId: text.nullish(),
	Version: text.nullish(),
});
const runbookRunResource = z.object({
	Created: text.nullish(),
	EnvironmentId: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	RunbookId: text.nullish(),
	RunbookSnapshotId: text.nullish(),
	SpaceId: text.nullish(),
	TaskId: text.nullish(),
	TenantId: text.nullish(),
});
const runbookResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const runbookSnapshotResource = z.object({
	Assembled: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	RunbookId: text.nullish(),
	SpaceId: text.nullish(),
});
const spaceResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDefault: z.boolean().nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
});
const tagSetResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const taskResource = z.object({
	Completed: text.nullish(),
	Description: text.nullish(),
	Id: text.nullish(),
	IsCompleted: z.boolean().nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	SpaceId: text.nullish(),
	State: text.nullish(),
});
const teamResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const tenantResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDisabled: z.boolean().nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const userResource = z.object({
	Created: text.nullish(),
	Id: text.nullish(),
	IsActive: z.boolean().nullish(),
	IsService: z.boolean().nullish(),
});
const workerPoolResource = z.object({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDefault: z.boolean().nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const workerResource = z.object({
	Architecture: text.nullish(),
	HealthStatus: text.nullish(),
	Id: text.nullish(),
	IsDisabled: z.boolean().nullish(),
	MachinePolicyId: text.nullish(),
	Name: text.nullish(),
	OperatingSystem: text.nullish(),
	ShellName: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});

export const octopusdeployEndpointInputSchemas = {
	'users.current': z.strictObject({}),
	'actiontemplates.list': z.strictObject({
		spaceId: id,
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'actiontemplates.get': z.strictObject({ spaceId: id, id: id }),
	'artifacts.list': z.strictObject({
		spaceId: id,
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'artifacts.get': z.strictObject({ spaceId: id, id: id }),
	'certificates.list': z.strictObject({
		spaceId: id,
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'certificates.get': z.strictObject({ spaceId: id, id: id }),
	'deploymentprocesses.list': z.strictObject({
		spaceId: id,
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'deploymentprocesses.get': z.strictObject({ spaceId: id, id: id }),
	'deployments.list': z.strictObject({
		spaceId: id,
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
		taskState: id.optional(),
	}),
	'deployments.get': z.strictObject({ spaceId: id, id: id }),
	'machines.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'machines.get': z.strictObject({ spaceId: id, id: id }),
	'environments.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'environments.get': z.strictObject({ spaceId: id, id: id }),
	'feeds.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'feeds.get': z.strictObject({ spaceId: id, id: id }),
	'interruptions.list': z.strictObject({
		spaceId: id,
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'interruptions.get': z.strictObject({ spaceId: id, id: id }),
	'libraryvariablesets.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'libraryvariablesets.get': z.strictObject({ spaceId: id, id: id }),
	'lifecycles.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'lifecycles.get': z.strictObject({ spaceId: id, id: id }),
	'machinepolicies.list': z.strictObject({
		spaceId: id,
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'machinepolicies.get': z.strictObject({ spaceId: id, id: id }),
	'packages.list': z.strictObject({
		spaceId: id,
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'packages.get': z.strictObject({ spaceId: id, id: id }),
	'projectgroups.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'projectgroups.get': z.strictObject({ spaceId: id, id: id }),
	'projects.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'projects.get': z.strictObject({ spaceId: id, projectId: id }),
	'projecttriggers.list': z.strictObject({
		spaceId: id,
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'projecttriggers.get': z.strictObject({ spaceId: id, id: id }),
	'releases.list': z.strictObject({
		spaceId: id,
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'releases.get': z.strictObject({ spaceId: id, id: id }),
	'runbookRuns.list': z.strictObject({
		spaceId: id,
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
		taskState: id.optional(),
	}),
	'runbookRuns.get': z.strictObject({ spaceId: id, id: id }),
	'runbooks.list': z.strictObject({
		spaceId: id,
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'runbooks.get': z.strictObject({ spaceId: id, id: id }),
	'runbookSnapshots.list': z.strictObject({
		spaceId: id,
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'runbookSnapshots.get': z.strictObject({ spaceId: id, id: id }),
	'spaces.list': z.strictObject({
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'spaces.get': z.strictObject({ id: id }),
	'tagsets.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'tagsets.get': z.strictObject({ spaceId: id, id: id }),
	'tasks.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'tasks.get': z.strictObject({ spaceId: id, id: id }),
	'teams.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'teams.get': z.strictObject({ spaceId: id, id: id }),
	'tenants.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'tenants.get': z.strictObject({ spaceId: id, id: id }),
	'users.list': z.strictObject({
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'users.get': z.strictObject({ id: id }),
	'workerpools.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'workerpools.get': z.strictObject({ spaceId: id, id: id }),
	'workers.list': z.strictObject({
		spaceId: id,
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'workers.get': z.strictObject({ spaceId: id, id: id }),
	'deployments.create': z.strictObject({
		spaceId: id,
		body: z.strictObject({
			EnvironmentId: id,
			ReleaseId: id,
			TenantId: id.optional(),
			QueueTime: text.optional(),
		}),
	}),
	'releases.create': z.strictObject({
		spaceId: id,
		body: z.strictObject({
			ProjectId: id,
			Version: id,
			ChannelId: id.optional(),
			SelectedPackages: z
				.array(
					z.strictObject({
						ActionName: id,
						PackageReferenceName: text,
						Version: id,
					}),
				)
				.optional(),
		}),
	}),
};
export const octopusdeployEndpointOutputSchemas = {
	'users.current': z.object({
		Id: text,
		Username: text.nullish(),
		DisplayName: text.nullish(),
	}),
	'actiontemplates.list': page(actionTemplateResource),
	'actiontemplates.get': actionTemplateResource,
	'artifacts.list': page(artifactResource),
	'artifacts.get': artifactResource,
	'certificates.list': page(certificateResource),
	'certificates.get': certificateResource,
	'deploymentprocesses.list': page(deploymentProcessResource),
	'deploymentprocesses.get': deploymentProcessResource,
	'deployments.list': page(deploymentResource),
	'deployments.get': deploymentResource,
	'machines.list': page(machineResource),
	'machines.get': machineResource,
	'environments.list': page(environmentResource),
	'environments.get': environmentResource,
	'feeds.list': page(feedResource),
	'feeds.get': feedResource,
	'interruptions.list': page(interruptionResource),
	'interruptions.get': interruptionResource,
	'libraryvariablesets.list': page(libraryVariableSetResource),
	'libraryvariablesets.get': libraryVariableSetResource,
	'lifecycles.list': page(lifecycleResource),
	'lifecycles.get': lifecycleResource,
	'machinepolicies.list': page(machinePolicyResource),
	'machinepolicies.get': machinePolicyResource,
	'packages.list': page(packageFromBuiltInFeedResource),
	'packages.get': packageResource,
	'projectgroups.list': page(projectGroupResource),
	'projectgroups.get': projectGroupResource,
	'projects.list': page(projectResource),
	'projects.get': projectResource,
	'projecttriggers.list': page(projectTriggerResource),
	'projecttriggers.get': projectTriggerResource,
	'releases.list': page(releaseResource),
	'releases.get': releaseResource,
	'runbookRuns.list': page(runbookRunResource),
	'runbookRuns.get': runbookRunResource,
	'runbooks.list': page(runbookResource),
	'runbooks.get': runbookResource,
	'runbookSnapshots.list': page(runbookSnapshotResource),
	'runbookSnapshots.get': runbookSnapshotResource,
	'spaces.list': page(spaceResource),
	'spaces.get': spaceResource,
	'tagsets.list': page(tagSetResource),
	'tagsets.get': tagSetResource,
	'tasks.list': page(taskResource),
	'tasks.get': taskResource,
	'teams.list': page(teamResource),
	'teams.get': teamResource,
	'tenants.list': page(tenantResource),
	'tenants.get': tenantResource,
	'users.list': page(userResource),
	'users.get': userResource,
	'workerpools.list': page(workerPoolResource),
	'workerpools.get': workerPoolResource,
	'workers.list': page(workerResource),
	'workers.get': workerResource,
	'deployments.create': deploymentResource,
	'releases.create': releaseResource,
};
