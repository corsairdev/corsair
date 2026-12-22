// Generated from AppVeyor's OpenAPI spec (https://www.appveyor.com/docs/api/,
// fetched 2026-12-11); appveyor-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. The runtime projects the reviewed response fields from the manifest.

export type AppVeyorJsonValue =
	| null
	| boolean
	| number
	| string
	| AppVeyorJsonValue[]
	| { [key: string]: AppVeyorJsonValue | undefined };

export const APPVEYOR_OPERATION_IDS = [
	'builds.cancel',
	'builds.delete',
	'builds.getByVersion',
	'builds.latestForBranch',
	'builds.list',
	'builds.rerun',
	'builds.start',
	'deployments.cancel',
	'deployments.get',
	'deployments.listForEnvironment',
	'deployments.listForProject',
	'environments.list',
	'projects.clearBuildCache',
	'projects.get',
	'projects.list',
	'projects.setNextBuildNumber',
	'roles.list',
] as const;

export type AppVeyorOperationId = (typeof APPVEYOR_OPERATION_IDS)[number];

export type AppVeyorOperationInputs = {
	'builds.cancel': {
		accountName: string;
		projectSlug: string;
		buildVersion: string;
	};
	'builds.delete': {
		buildId: number;
	};
	'builds.getByVersion': {
		accountName: string;
		projectSlug: string;
		buildVersion: string;
	};
	'builds.latestForBranch': {
		accountName: string;
		projectSlug: string;
		buildBranch: string;
	};
	'builds.list': {
		accountName: string;
		projectSlug: string;
		recordsNumber: number;
		startBuildId?: number;
		branch?: string;
	};
	'builds.rerun': {
		buildId: number;
		reRunIncomplete?: boolean;
	};
	'builds.start': {
		accountName: string;
		projectSlug: string;
		branch: string;
	};
	'deployments.cancel': {
		deploymentId: number;
	};
	'deployments.get': {
		deploymentId: number;
	};
	'deployments.listForEnvironment': {
		deploymentEnvironmentId: number;
	};
	'deployments.listForProject': {
		accountName: string;
		projectSlug: string;
		recordsNumber?: number;
		startDeploymentId?: number;
	};
	'environments.list': Record<string, never>;
	'projects.clearBuildCache': {
		accountName: string;
		projectSlug: string;
	};
	'projects.get': {
		accountName: string;
		projectSlug: string;
	};
	'projects.list': Record<string, never>;
	'projects.setNextBuildNumber': {
		accountName: string;
		projectSlug: string;
		nextBuildNumber: number;
	};
	'roles.list': Record<string, never>;
};

type AppVeyorProviderOutputs = {
	'builds.cancel': {
		/** AppVeyor accepted the call; it answered with no body. */
		success: true;
	};
	'builds.delete': {
		/** AppVeyor accepted the call; it answered with no body. */
		success: true;
	};
	'builds.getByVersion': {
		project?: {
			projectId?: number | null;
			accountId?: number | null;
			accountName?: string | null;
			name?: string | null;
			slug?: string | null;
			repositoryType?: string | null;
			repositoryScm?: string | null;
			repositoryName?: string | null;
			repositoryBranch?: string | null;
			created?: string | null;
			updated?: string | null;
			isPrivate?: boolean | null;
			builds?: Array<{
				version?: string | null;
				branch?: string | null;
				commitId?: string | null;
				committed?: string | null;
				status?: string | null;
				started?: string | null;
				finished?: string | null;
				created?: string | null;
				updated?: string | null;
				buildId?: number | null;
				buildNumber?: number | null;
				isTag?: boolean | null;
			}> | null;
		} | null;
		build?: {
			version?: string | null;
			branch?: string | null;
			commitId?: string | null;
			committed?: string | null;
			status?: string | null;
			started?: string | null;
			finished?: string | null;
			created?: string | null;
			updated?: string | null;
			buildId?: number | null;
			buildNumber?: number | null;
			isTag?: boolean | null;
		} | null;
	};
	'builds.latestForBranch': {
		project?: {
			projectId?: number | null;
			accountId?: number | null;
			accountName?: string | null;
			name?: string | null;
			slug?: string | null;
			repositoryType?: string | null;
			repositoryScm?: string | null;
			repositoryName?: string | null;
			repositoryBranch?: string | null;
			created?: string | null;
			updated?: string | null;
			isPrivate?: boolean | null;
			builds?: Array<{
				version?: string | null;
				branch?: string | null;
				commitId?: string | null;
				committed?: string | null;
				status?: string | null;
				started?: string | null;
				finished?: string | null;
				created?: string | null;
				updated?: string | null;
				buildId?: number | null;
				buildNumber?: number | null;
				isTag?: boolean | null;
			}> | null;
		} | null;
		build?: {
			version?: string | null;
			branch?: string | null;
			commitId?: string | null;
			committed?: string | null;
			status?: string | null;
			started?: string | null;
			finished?: string | null;
			created?: string | null;
			updated?: string | null;
			buildId?: number | null;
			buildNumber?: number | null;
			isTag?: boolean | null;
		} | null;
	};
	'builds.list': {
		project?: {
			projectId?: number | null;
			accountId?: number | null;
			accountName?: string | null;
			name?: string | null;
			slug?: string | null;
			repositoryType?: string | null;
			repositoryScm?: string | null;
			repositoryName?: string | null;
			repositoryBranch?: string | null;
			created?: string | null;
			updated?: string | null;
			isPrivate?: boolean | null;
			builds?: Array<{
				version?: string | null;
				branch?: string | null;
				commitId?: string | null;
				committed?: string | null;
				status?: string | null;
				started?: string | null;
				finished?: string | null;
				created?: string | null;
				updated?: string | null;
				buildId?: number | null;
				buildNumber?: number | null;
				isTag?: boolean | null;
			}> | null;
		} | null;
		builds?: Array<{
			version?: string | null;
			branch?: string | null;
			commitId?: string | null;
			committed?: string | null;
			status?: string | null;
			started?: string | null;
			finished?: string | null;
			created?: string | null;
			updated?: string | null;
			buildId?: number | null;
			buildNumber?: number | null;
			isTag?: boolean | null;
		}> | null;
	};
	'builds.rerun': {
		/** AppVeyor accepted the call; it answered with no body. */
		success: true;
	};
	'builds.start': {
		version?: string | null;
		branch?: string | null;
		commitId?: string | null;
		committed?: string | null;
		status?: string | null;
		started?: string | null;
		finished?: string | null;
		created?: string | null;
		updated?: string | null;
		buildId?: number | null;
		buildNumber?: number | null;
		isTag?: boolean | null;
	};
	'deployments.cancel': {
		/** AppVeyor accepted the call; it answered with no body. */
		success: true;
	};
	'deployments.get': {
		project?: {
			projectId?: number | null;
			accountId?: number | null;
			accountName?: string | null;
			name?: string | null;
			slug?: string | null;
			repositoryType?: string | null;
			repositoryScm?: string | null;
			repositoryName?: string | null;
			repositoryBranch?: string | null;
			created?: string | null;
			updated?: string | null;
			isPrivate?: boolean | null;
			builds?: Array<{
				version?: string | null;
				branch?: string | null;
				commitId?: string | null;
				committed?: string | null;
				status?: string | null;
				started?: string | null;
				finished?: string | null;
				created?: string | null;
				updated?: string | null;
				buildId?: number | null;
				buildNumber?: number | null;
				isTag?: boolean | null;
			}> | null;
		} | null;
		deployment?: {
			status?: string | null;
			started?: string | null;
			finished?: string | null;
			created?: string | null;
			updated?: string | null;
			deploymentId?: number | null;
			build?: {
				version?: string | null;
				branch?: string | null;
				commitId?: string | null;
				committed?: string | null;
				status?: string | null;
				started?: string | null;
				finished?: string | null;
				created?: string | null;
				updated?: string | null;
				buildId?: number | null;
				buildNumber?: number | null;
				isTag?: boolean | null;
			} | null;
			environment?: {
				name?: string | null;
				provider?: string | null;
				created?: string | null;
				updated?: string | null;
				deploymentEnvironmentId?: number | null;
			} | null;
		} | null;
	};
	'deployments.listForEnvironment': {
		environment?: {
			name?: string | null;
			provider?: string | null;
			created?: string | null;
			updated?: string | null;
			deploymentEnvironmentId?: number | null;
		} | null;
		deployments?: Array<{
			project?: {
				projectId?: number | null;
				accountId?: number | null;
				accountName?: string | null;
				name?: string | null;
				slug?: string | null;
				repositoryType?: string | null;
				repositoryScm?: string | null;
				repositoryName?: string | null;
				repositoryBranch?: string | null;
				created?: string | null;
				updated?: string | null;
				isPrivate?: boolean | null;
				builds?: Array<{
					version?: string | null;
					branch?: string | null;
					commitId?: string | null;
					committed?: string | null;
					status?: string | null;
					started?: string | null;
					finished?: string | null;
					created?: string | null;
					updated?: string | null;
					buildId?: number | null;
					buildNumber?: number | null;
					isTag?: boolean | null;
				}> | null;
			} | null;
			deployment?: {
				status?: string | null;
				started?: string | null;
				finished?: string | null;
				created?: string | null;
				updated?: string | null;
				deploymentId?: number | null;
				build?: {
					version?: string | null;
					branch?: string | null;
					commitId?: string | null;
					committed?: string | null;
					status?: string | null;
					started?: string | null;
					finished?: string | null;
					created?: string | null;
					updated?: string | null;
					buildId?: number | null;
					buildNumber?: number | null;
					isTag?: boolean | null;
				} | null;
				environment?: {
					name?: string | null;
					provider?: string | null;
					created?: string | null;
					updated?: string | null;
					deploymentEnvironmentId?: number | null;
				} | null;
			} | null;
		}> | null;
	};
	'deployments.listForProject': {
		project?: {
			projectId?: number | null;
			accountId?: number | null;
			accountName?: string | null;
			name?: string | null;
			slug?: string | null;
			repositoryType?: string | null;
			repositoryScm?: string | null;
			repositoryName?: string | null;
			repositoryBranch?: string | null;
			created?: string | null;
			updated?: string | null;
			isPrivate?: boolean | null;
			builds?: Array<{
				version?: string | null;
				branch?: string | null;
				commitId?: string | null;
				committed?: string | null;
				status?: string | null;
				started?: string | null;
				finished?: string | null;
				created?: string | null;
				updated?: string | null;
				buildId?: number | null;
				buildNumber?: number | null;
				isTag?: boolean | null;
			}> | null;
		} | null;
		deployments?: Array<{
			environment?: {
				name?: string | null;
				provider?: string | null;
				created?: string | null;
				updated?: string | null;
				deploymentEnvironmentId?: number | null;
			} | null;
			deployment?: {
				status?: string | null;
				started?: string | null;
				finished?: string | null;
				created?: string | null;
				updated?: string | null;
				deploymentId?: number | null;
				build?: {
					version?: string | null;
					branch?: string | null;
					commitId?: string | null;
					committed?: string | null;
					status?: string | null;
					started?: string | null;
					finished?: string | null;
					created?: string | null;
					updated?: string | null;
					buildId?: number | null;
					buildNumber?: number | null;
					isTag?: boolean | null;
				} | null;
				environment?: {
					name?: string | null;
					provider?: string | null;
					created?: string | null;
					updated?: string | null;
					deploymentEnvironmentId?: number | null;
				} | null;
			} | null;
		}> | null;
	};
	'environments.list': Array<{
		name?: string | null;
		provider?: string | null;
		created?: string | null;
		updated?: string | null;
		deploymentEnvironmentId?: number | null;
	}>;
	'projects.clearBuildCache': {
		/** AppVeyor accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': {
		project?: {
			projectId?: number | null;
			accountId?: number | null;
			accountName?: string | null;
			name?: string | null;
			slug?: string | null;
			repositoryType?: string | null;
			repositoryScm?: string | null;
			repositoryName?: string | null;
			repositoryBranch?: string | null;
			created?: string | null;
			updated?: string | null;
			isPrivate?: boolean | null;
			builds?: Array<{
				version?: string | null;
				branch?: string | null;
				commitId?: string | null;
				committed?: string | null;
				status?: string | null;
				started?: string | null;
				finished?: string | null;
				created?: string | null;
				updated?: string | null;
				buildId?: number | null;
				buildNumber?: number | null;
				isTag?: boolean | null;
			}> | null;
		} | null;
		build?: {
			version?: string | null;
			branch?: string | null;
			commitId?: string | null;
			committed?: string | null;
			status?: string | null;
			started?: string | null;
			finished?: string | null;
			created?: string | null;
			updated?: string | null;
			buildId?: number | null;
			buildNumber?: number | null;
			isTag?: boolean | null;
		} | null;
	};
	'projects.list': Array<{
		projectId?: number | null;
		accountId?: number | null;
		accountName?: string | null;
		name?: string | null;
		slug?: string | null;
		repositoryType?: string | null;
		repositoryScm?: string | null;
		repositoryName?: string | null;
		repositoryBranch?: string | null;
		created?: string | null;
		updated?: string | null;
		isPrivate?: boolean | null;
		builds?: Array<{
			version?: string | null;
			branch?: string | null;
			commitId?: string | null;
			committed?: string | null;
			status?: string | null;
			started?: string | null;
			finished?: string | null;
			created?: string | null;
			updated?: string | null;
			buildId?: number | null;
			buildNumber?: number | null;
			isTag?: boolean | null;
		}> | null;
	}>;
	'projects.setNextBuildNumber': {
		/** AppVeyor accepted the call; it answered with no body. */
		success: true;
	};
	'roles.list': Array<{
		name?: string | null;
		created?: string | null;
		roleId?: number | null;
		isSystem?: boolean | null;
	}>;
};

export type AppVeyorOperationOutputs = {
	[Id in keyof AppVeyorProviderOutputs]:
		| AppVeyorProviderOutputs[Id]
		| { ok: true; status: number };
};
