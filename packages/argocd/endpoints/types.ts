import { z } from 'zod';

const text = z.string(),
	id = text.min(1),
	flag = z.boolean();
const metadata = z.looseObject({
	name: text,
	namespace: text.nullish(),
	uid: text.nullish(),
	creationTimestamp: text.nullish(),
});
const health = z.looseObject({ status: text.nullish() });
const resource = z.looseObject({
	name: text.nullish(),
	kind: text.nullish(),
	namespace: text.nullish(),
	group: text.nullish(),
	version: text.nullish(),
	health: health.nullish(),
	status: text.nullish(),
});
const app = z.looseObject({
	metadata,
	spec: z
		.looseObject({
			project: text.nullish(),
			destination: z
				.looseObject({
					name: text.nullish(),
					namespace: text.nullish(),
					server: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: z
		.looseObject({
			health: health.nullish(),
			sync: z
				.looseObject({ status: text.nullish(), revision: text.nullish() })
				.nullish(),
			resources: z.array(resource).nullish(),
			history: z
				.array(
					z.looseObject({
						id: z.union([text, z.number()]),
						revision: text.nullish(),
						deployedAt: text.nullish(),
					}),
				)
				.nullish(),
			operationState: z
				.looseObject({
					phase: text.nullish(),
					startedAt: text.nullish(),
					finishedAt: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const project = z.looseObject({
	metadata,
	spec: z
		.looseObject({
			destinations: z
				.array(
					z.looseObject({ name: text.nullish(), namespace: text.nullish() }),
				)
				.nullish(),
		})
		.nullish(),
});
const account = z.looseObject({
	name: text,
	enabled: flag.nullish(),
	capabilities: z.array(text).nullish(),
});
const items = <T extends z.ZodType>(entry: T) =>
	z.looseObject({ items: z.array(entry).nullish() });
const tree = z.looseObject({
	nodes: z.array(resource).nullish(),
	orphanedNodes: z.array(resource).nullish(),
});
const events = items(
	z.looseObject({
		reason: text.nullish(),
		type: text.nullish(),
		count: z.number().nullish(),
		lastTimestamp: text.nullish(),
	}),
);

const numeric = z.union([z.number(), z.string()]);

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestv1alpha1Application = z.looseObject({
	metadata: jsonObject.optional(),
	operation: jsonObject.optional(),
	spec: jsonObject.optional(),
	status: jsonObject.optional(),
});
const responsev1alpha1Application = z.looseObject({
	metadata: jsonObject.nullish(),
	operation: jsonObject.nullish(),
	spec: jsonObject.nullish(),
	status: jsonObject.nullish(),
});
const requestapplicationApplicationManifestQueryWithFilesWrapper =
	z.looseObject({ chunk: jsonObject.optional(), query: jsonObject.optional() });
const responserepositoryManifestResponse = z.looseObject({
	commands: z.array(z.string()).nullish(),
	manifests: z.array(z.string()).nullish(),
	namespace: z.string().nullish(),
	revision: z.string().nullish(),
	server: z.string().nullish(),
	sourceIntegrityResult: jsonObject.nullish(),
	sourceType: z.string().nullish(),
	verifyResult: z.string().nullish(),
});
const requestapplicationApplicationPatchRequest = z.looseObject({
	appNamespace: z.string().optional(),
	name: z.string().optional(),
	patch: z.string().optional(),
	patchType: z.string().optional(),
	project: z.string().optional(),
});
const responseapplicationLinksResponse = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responseapplicationApplicationResourceResponse = z.looseObject({
	manifest: z.string().nullish(),
});
const responseapplicationResourceActionsListResponse = z.looseObject({
	actions: z.array(jsonObject).nullish(),
});
const requestapplicationResourceActionRunRequestV2 = z.looseObject({
	action: z.string().optional(),
	appNamespace: z.string().optional(),
	group: z.string().optional(),
	kind: z.string().optional(),
	name: z.string().optional(),
	namespace: z.string().optional(),
	project: z.string().optional(),
	resourceActionParameters: z.array(jsonObject).optional(),
	resourceName: z.string().optional(),
	version: z.string().optional(),
});
const responsev1alpha1ChartDetails = z.looseObject({
	description: z.string().nullish(),
	home: z.string().nullish(),
	maintainers: z.array(z.string()).nullish(),
});
const responsev1alpha1RevisionMetadata = z.looseObject({
	author: z.string().nullish(),
	date: z.string().nullish(),
	message: z.string().nullish(),
	references: z.array(jsonObject).nullish(),
	signatureInfo: z.string().nullish(),
	sourceIntegrityResult: jsonObject.nullish(),
	tags: z.array(z.string()).nullish(),
});
const responsev1alpha1OCIMetadata = z.looseObject({
	authors: z.string().nullish(),
	createdAt: z.string().nullish(),
	description: z.string().nullish(),
	docsUrl: z.string().nullish(),
	imageUrl: z.string().nullish(),
	sourceUrl: z.string().nullish(),
	version: z.string().nullish(),
});
const requestv1alpha1ApplicationSpec = z.looseObject({
	destination: jsonObject.optional(),
	ignoreDifferences: z.array(jsonObject).optional(),
	info: z.array(jsonObject).optional(),
	project: z.string().optional(),
	revisionHistoryLimit: z.number().int().optional(),
	source: jsonObject.optional(),
	sourceHydrator: jsonObject.optional(),
	sources: z.array(jsonObject).optional(),
	syncPolicy: jsonObject.optional(),
});
const responsev1alpha1ApplicationSpec = z.looseObject({
	destination: jsonObject.nullish(),
	ignoreDifferences: z.array(jsonObject).nullish(),
	info: z.array(jsonObject).nullish(),
	project: z.string().nullish(),
	revisionHistoryLimit: numeric.nullish(),
	source: jsonObject.nullish(),
	sourceHydrator: jsonObject.nullish(),
	sources: z.array(jsonObject).nullish(),
	syncPolicy: jsonObject.nullish(),
});
const responseapplicationApplicationSyncWindowsResponse = z.looseObject({
	activeWindows: z.array(jsonObject).nullish(),
	assignedWindows: z.array(jsonObject).nullish(),
	canSync: z.boolean().nullish(),
});
const requestv1alpha1ApplicationSet = z.looseObject({
	metadata: jsonObject.optional(),
	spec: jsonObject.optional(),
	status: jsonObject.optional(),
});
const responsev1alpha1ApplicationSet = z.looseObject({
	metadata: jsonObject.nullish(),
	spec: jsonObject.nullish(),
	status: jsonObject.nullish(),
});
const requestapplicationsetApplicationSetGenerateRequest = z.looseObject({
	applicationSet: jsonObject.optional(),
});
const responseapplicationsetApplicationSetGenerateResponse = z.looseObject({
	applications: z.array(jsonObject).nullish(),
});
const responseapplicationsetApplicationSetResponse = z.looseObject({
	applicationset: jsonObject.nullish(),
	project: z.string().nullish(),
});
const responsev1alpha1RepositoryCertificateList = z.looseObject({
	items: z.array(jsonObject).nullish(),
	metadata: jsonObject.nullish(),
});
const requestv1alpha1RepositoryCertificateList = z.looseObject({
	items: z.array(jsonObject).optional(),
	metadata: jsonObject.optional(),
});
const requestv1alpha1Cluster = z.looseObject({
	annotations: jsonObject.optional(),
	clusterResources: z.boolean().optional(),
	config: jsonObject.optional(),
	configHash: z.string().optional(),
	connectionState: jsonObject.optional(),
	info: jsonObject.optional(),
	labels: jsonObject.optional(),
	name: z.string().optional(),
	namespaces: z.array(z.string()).optional(),
	project: z.string().optional(),
	refreshRequestedAt: z.string().optional(),
	server: z.string().optional(),
	serverVersion: z.string().optional(),
	shard: z.number().int().optional(),
});
const responsev1alpha1Cluster = z.looseObject({
	clusterResources: z.boolean().nullish(),
	configHash: z.string().nullish(),
	info: jsonObject.nullish(),
	labels: jsonObject.nullish(),
	name: z.string().nullish(),
	namespaces: z.array(z.string()).nullish(),
	project: z.string().nullish(),
	refreshRequestedAt: z.string().nullish(),
	server: z.string().nullish(),
	serverVersion: z.string().nullish(),
	shard: numeric.nullish(),
});
const responsev1alpha1GnuPGPublicKeyList = z.looseObject({
	items: z.array(jsonObject).nullish(),
	metadata: jsonObject.nullish(),
});
const requestv1alpha1GnuPGPublicKey = z.looseObject({
	fingerprint: z.string().optional(),
	keyData: z.string().optional(),
	keyID: z.string().optional(),
	owner: z.string().optional(),
	subType: z.string().optional(),
	trust: z.string().optional(),
});
const responsegpgkeyGnuPGPublicKeyCreateResponse = z.looseObject({
	created: jsonObject.nullish(),
	skipped: z.array(z.string()).nullish(),
});
const responsev1alpha1GnuPGPublicKey = z.looseObject({
	fingerprint: z.string().nullish(),
	keyData: z.string().nullish(),
	keyID: z.string().nullish(),
	owner: z.string().nullish(),
	subType: z.string().nullish(),
	trust: z.string().nullish(),
});
const responsenotificationServiceList = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responsenotificationTemplateList = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responsenotificationTriggerList = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const requestprojectProjectCreateRequest = z.looseObject({
	project: jsonObject.optional(),
	upsert: z.boolean().optional(),
});
const responsev1alpha1AppProject = z.looseObject({
	metadata: jsonObject.nullish(),
	spec: jsonObject.nullish(),
	status: jsonObject.nullish(),
});
const responseprojectDetailedProjectsResponse = z.looseObject({
	clusters: z.array(jsonObject).nullish(),
	globalProjects: z.array(jsonObject).nullish(),
	project: jsonObject.nullish(),
	repositories: z.array(jsonObject).nullish(),
});
const responseprojectGlobalProjectsResponse = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responseprojectSyncWindowsResponse = z.looseObject({
	windows: z.array(jsonObject).nullish(),
});
const requestprojectProjectUpdateRequest = z.looseObject({
	project: jsonObject.optional(),
});
const responsev1alpha1RepositoryList = z.looseObject({
	items: z.array(jsonObject).nullish(),
	metadata: jsonObject.nullish(),
});
const requestv1alpha1Repository = z.looseObject({
	azureActiveDirectoryEndpoint: z.string().optional(),
	azureServicePrincipalClientId: z.string().optional(),
	azureServicePrincipalClientSecret: z.string().optional(),
	azureServicePrincipalTenantId: z.string().optional(),
	bearerToken: z.string().optional(),
	connectionState: jsonObject.optional(),
	depth: z.number().int().optional(),
	enableLfs: z.boolean().optional(),
	enableOCI: z.boolean().optional(),
	forceHttpBasicAuth: z.boolean().optional(),
	gcpServiceAccountKey: z.string().optional(),
	githubAppEnterpriseBaseUrl: z.string().optional(),
	githubAppID: z.number().int().optional(),
	githubAppInstallationID: z.number().int().optional(),
	githubAppPrivateKey: z.string().optional(),
	inheritedCreds: z.boolean().optional(),
	insecure: z.boolean().optional(),
	insecureIgnoreHostKey: z.boolean().optional(),
	insecureOCIForceHttp: z.boolean().optional(),
	name: z.string().optional(),
	noProxy: z.string().optional(),
	password: z.string().optional(),
	project: z.string().optional(),
	proxy: z.string().optional(),
	repo: z.string().optional(),
	sshPrivateKey: z.string().optional(),
	tlsClientCertData: z.string().optional(),
	tlsClientCertKey: z.string().optional(),
	type: z.string().optional(),
	useAzureWorkloadIdentity: z.boolean().optional(),
	username: z.string().optional(),
	webhookManifestCacheWarmDisabled: z.boolean().optional(),
});
const responsev1alpha1Repository = z.looseObject({
	azureActiveDirectoryEndpoint: z.string().nullish(),
	azureServicePrincipalClientId: z.string().nullish(),
	azureServicePrincipalTenantId: z.string().nullish(),
	depth: numeric.nullish(),
	enableLfs: z.boolean().nullish(),
	enableOCI: z.boolean().nullish(),
	forceHttpBasicAuth: z.boolean().nullish(),
	gcpServiceAccountKey: z.string().nullish(),
	githubAppEnterpriseBaseUrl: z.string().nullish(),
	githubAppID: numeric.nullish(),
	githubAppInstallationID: numeric.nullish(),
	inheritedCreds: z.boolean().nullish(),
	insecure: z.boolean().nullish(),
	insecureIgnoreHostKey: z.boolean().nullish(),
	insecureOCIForceHttp: z.boolean().nullish(),
	name: z.string().nullish(),
	noProxy: z.string().nullish(),
	project: z.string().nullish(),
	proxy: z.string().nullish(),
	repo: z.string().nullish(),
	type: z.string().nullish(),
	useAzureWorkloadIdentity: z.boolean().nullish(),
	username: z.string().nullish(),
	webhookManifestCacheWarmDisabled: z.boolean().nullish(),
});
const responserepositoryRepoAppsResponse = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responserepositoryHelmChartsResponse = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responserepositoryRefs = z.looseObject({
	branches: z.array(z.string()).nullish(),
	tags: z.array(z.string()).nullish(),
});
const requestrepositoryRepoAppDetailsQuery = z.looseObject({
	appName: z.string().optional(),
	appProject: z.string().optional(),
	source: jsonObject.optional(),
	sourceIndex: z.number().int().optional(),
	versionId: z.number().int().optional(),
});
const responserepositoryRepoAppDetailsResponse = z.looseObject({
	directory: jsonObject.nullish(),
	helm: jsonObject.nullish(),
	kustomize: jsonObject.nullish(),
	plugin: jsonObject.nullish(),
	type: z.string().nullish(),
});
const responseclusterSettings = z.looseObject({
	additionalUrls: z.array(z.string()).nullish(),
	appLabelKey: z.string().nullish(),
	appsInAnyNamespaceEnabled: z.boolean().nullish(),
	configManagementPlugins: z.array(jsonObject).nullish(),
	controllerNamespace: z.string().nullish(),
	dexConfig: jsonObject.nullish(),
	execEnabled: z.boolean().nullish(),
	googleAnalytics: jsonObject.nullish(),
	help: jsonObject.nullish(),
	hydratorEnabled: z.boolean().nullish(),
	impersonationEnabled: z.boolean().nullish(),
	installationID: z.string().nullish(),
	kustomizeOptions: jsonObject.nullish(),
	kustomizeVersions: z.array(z.string()).nullish(),
	oidcConfig: jsonObject.nullish(),
	plugins: z.array(jsonObject).nullish(),
	resourceOverrides: jsonObject.nullish(),
	resourceViewEnabled: z.boolean().nullish(),
	statusBadgeEnabled: z.boolean().nullish(),
	statusBadgeRootUrl: z.string().nullish(),
	syncWithReplaceAllowed: z.boolean().nullish(),
	trackingMethod: z.string().nullish(),
	uiBannerContent: z.string().nullish(),
	uiBannerPermanent: z.boolean().nullish(),
	uiBannerPosition: z.string().nullish(),
	uiBannerURL: z.string().nullish(),
	uiCssURL: z.string().nullish(),
	uiLoginButtonText: z.string().nullish(),
	url: z.string().nullish(),
	userLoginsDisabled: z.boolean().nullish(),
});
const responseclusterSettingsPluginsResponse = z.looseObject({
	plugins: z.array(jsonObject).nullish(),
});
const responseversionVersionMessage = z.looseObject({
	BuildDate: z.string().nullish(),
	Compiler: z.string().nullish(),
	ExtraBuildInfo: z.string().nullish(),
	GitCommit: z.string().nullish(),
	GitTag: z.string().nullish(),
	GitTreeState: z.string().nullish(),
	GoVersion: z.string().nullish(),
	HelmVersion: z.string().nullish(),
	JsonnetVersion: z.string().nullish(),
	KubectlVersion: z.string().nullish(),
	KustomizeVersion: z.string().nullish(),
	Platform: z.string().nullish(),
	Version: z.string().nullish(),
});

export const argocdEndpointInputSchemas = {
	'session.current': z.strictObject({}),
	'applications.list': z.strictObject({
		name: id.optional(),
		projects: z.array(id).optional(),
		selector: id.optional(),
		appNamespace: id.optional(),
		project: z.array(id).optional(),
		names: z.array(id).optional(),
	}),
	'applications.get': z.strictObject({
		name: id,
		projects: z.array(id).optional(),
		selector: id.optional(),
		appNamespace: id.optional(),
		project: z.array(id).optional(),
		names: z.array(id).optional(),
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
		projects: z.array(id).optional(),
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
	'applications.create': z.strictObject({
		upsert: z.boolean().optional(),
		validate: z.boolean().optional(),
		body: requestv1alpha1Application,
	}),
	'applications.getManifestsWithFiles': z.strictObject({
		body: requestapplicationApplicationManifestQueryWithFilesWrapper,
	}),
	'applications.update': z.strictObject({
		'application.metadata.name': z.string().min(1),
		validate: z.boolean().optional(),
		project: z.string().optional(),
		body: requestv1alpha1Application,
	}),
	'applications.delete': z.strictObject({
		name: z.string().min(1),
		cascade: z.boolean().optional(),
		propagationPolicy: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.patch': z.strictObject({
		name: z.string().min(1),
		body: requestapplicationApplicationPatchRequest,
	}),
	'applications.listLinks': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.podLogs2': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		podName: z.string().optional(),
		container: z.string().optional(),
		sinceSeconds: z.string().optional(),
		'sinceTime.seconds': z.string().optional(),
		'sinceTime.nanos': z.number().int().optional(),
		tailLines: z.string().optional(),
		follow: z.boolean().optional(),
		untilTime: z.string().optional(),
		filter: z.string().optional(),
		kind: z.string().optional(),
		group: z.string().optional(),
		resourceName: z.string().optional(),
		previous: z.boolean().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		matchCase: z.boolean().optional(),
	}),
	'applications.getManifests': z.strictObject({
		name: z.string().min(1),
		revision: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		sourcePositions: z.array(z.string()).optional(),
		revisions: z.array(z.string()).optional(),
		noCache: z.boolean().optional(),
	}),
	'applications.terminateOperation': z.strictObject({
		name: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.podLogs': z.strictObject({
		name: z.string().min(1),
		podName: z.string().min(1),
		namespace: z.string().optional(),
		container: z.string().optional(),
		sinceSeconds: z.string().optional(),
		'sinceTime.seconds': z.string().optional(),
		'sinceTime.nanos': z.number().int().optional(),
		tailLines: z.string().optional(),
		follow: z.boolean().optional(),
		untilTime: z.string().optional(),
		filter: z.string().optional(),
		kind: z.string().optional(),
		group: z.string().optional(),
		resourceName: z.string().optional(),
		previous: z.boolean().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		matchCase: z.boolean().optional(),
	}),
	'applications.patchResource': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		resourceName: z.string().optional(),
		version: z.string().optional(),
		group: z.string().optional(),
		kind: z.string().optional(),
		patchType: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		body: z.string(),
	}),
	'applications.deleteResource': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		resourceName: z.string().optional(),
		version: z.string().optional(),
		group: z.string().optional(),
		kind: z.string().optional(),
		force: z.boolean().optional(),
		orphan: z.boolean().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.listResourceActions': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		resourceName: z.string().optional(),
		version: z.string().optional(),
		group: z.string().optional(),
		kind: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.runResourceAction': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		resourceName: z.string().optional(),
		version: z.string().optional(),
		group: z.string().optional(),
		kind: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		body: z.string(),
	}),
	'applications.runResourceActionV2': z.strictObject({
		name: z.string().min(1),
		body: requestapplicationResourceActionRunRequestV2,
	}),
	'applications.listResourceLinks': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		resourceName: z.string().optional(),
		version: z.string().optional(),
		group: z.string().optional(),
		kind: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.revisionChartDetails': z.strictObject({
		name: z.string().min(1),
		revision: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		sourceIndex: z.number().int().optional(),
		versionId: z.number().int().optional(),
	}),
	'applications.revisionMetadata': z.strictObject({
		name: z.string().min(1),
		revision: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		sourceIndex: z.number().int().optional(),
		versionId: z.number().int().optional(),
	}),
	'applications.getOCIMetadata': z.strictObject({
		name: z.string().min(1),
		revision: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		sourceIndex: z.number().int().optional(),
		versionId: z.number().int().optional(),
	}),
	'applications.updateSpec': z.strictObject({
		name: z.string().min(1),
		validate: z.boolean().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		body: requestv1alpha1ApplicationSpec,
	}),
	'applications.getApplicationSyncWindows': z.strictObject({
		name: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applicationsets.create': z.strictObject({
		upsert: z.boolean().optional(),
		dryRun: z.boolean().optional(),
		body: requestv1alpha1ApplicationSet,
	}),
	'applicationsets.generate': z.strictObject({
		body: requestapplicationsetApplicationSetGenerateRequest,
	}),
	'applicationsets.delete': z.strictObject({
		name: z.string().min(1),
		appsetNamespace: z.string().optional(),
	}),
	'certificates.listCertificates': z.strictObject({
		hostNamePattern: z.string().optional(),
		certType: z.string().optional(),
		certSubType: z.string().optional(),
	}),
	'certificates.createCertificate': z.strictObject({
		upsert: z.boolean().optional(),
		body: requestv1alpha1RepositoryCertificateList,
	}),
	'certificates.deleteCertificate': z.strictObject({
		hostNamePattern: z.string().optional(),
		certType: z.string().optional(),
		certSubType: z.string().optional(),
	}),
	'clusters.create': z.strictObject({
		upsert: z.boolean().optional(),
		body: requestv1alpha1Cluster,
	}),
	'clusters.get': z.strictObject({
		'id.value': z.string().min(1),
		server: z.string().optional(),
		name: z.string().optional(),
		'id.type': z.string().optional(),
	}),
	'clusters.update': z.strictObject({
		'id.value': z.string().min(1),
		updatedFields: z.array(z.string()).optional(),
		'id.type': z.string().optional(),
		body: requestv1alpha1Cluster,
	}),
	'clusters.delete': z.strictObject({
		'id.value': z.string().min(1),
		server: z.string().optional(),
		name: z.string().optional(),
		'id.type': z.string().optional(),
	}),
	'clusters.invalidateCache': z.strictObject({ 'id.value': z.string().min(1) }),
	'clusters.rotateAuth': z.strictObject({ 'id.value': z.string().min(1) }),
	'gpgkeys.list': z.strictObject({ keyID: z.string().optional() }),
	'gpgkeys.create': z.strictObject({
		upsert: z.boolean().optional(),
		body: requestv1alpha1GnuPGPublicKey,
	}),
	'gpgkeys.delete': z.strictObject({ keyID: z.string().optional() }),
	'gpgkeys.get': z.strictObject({ keyID: z.string().min(1) }),
	'notifications.listServices': z.strictObject({}),
	'notifications.listTemplates': z.strictObject({}),
	'notifications.listTriggers': z.strictObject({}),
	'projects.create': z.strictObject({
		body: requestprojectProjectCreateRequest,
	}),
	'projects.delete': z.strictObject({ name: z.string().min(1) }),
	'projects.getDetailedProject': z.strictObject({ name: z.string().min(1) }),
	'projects.getGlobalProjects': z.strictObject({ name: z.string().min(1) }),
	'projects.listLinks': z.strictObject({ name: z.string().min(1) }),
	'projects.getSyncWindowsState': z.strictObject({ name: z.string().min(1) }),
	'projects.update': z.strictObject({
		'project.metadata.name': z.string().min(1),
		body: requestprojectProjectUpdateRequest,
	}),
	'repositories.listRepositories': z.strictObject({
		repo: z.string().optional(),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.createRepository': z.strictObject({
		upsert: z.boolean().optional(),
		credsOnly: z.boolean().optional(),
		body: requestv1alpha1Repository,
	}),
	'repositories.updateRepository': z.strictObject({
		'repo.repo': z.string().min(1),
		body: requestv1alpha1Repository,
	}),
	'repositories.get': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.deleteRepository': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.listApps': z.strictObject({
		repo: z.string().min(1),
		revision: z.string().optional(),
		appName: z.string().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.getHelmCharts': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.listOCITags': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.listRefs': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.getAppDetails': z.strictObject({
		'source.repoURL': z.string().min(1),
		body: requestrepositoryRepoAppDetailsQuery,
	}),
	'settings.get': z.strictObject({}),
	'settings.getPlugins': z.strictObject({}),
	'writeRepositories.listWriteRepositories': z.strictObject({
		repo: z.string().optional(),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'writeRepositories.createWriteRepository': z.strictObject({
		upsert: z.boolean().optional(),
		credsOnly: z.boolean().optional(),
		body: requestv1alpha1Repository,
	}),
	'writeRepositories.updateWriteRepository': z.strictObject({
		'repo.repo': z.string().min(1),
		body: requestv1alpha1Repository,
	}),
	'writeRepositories.getWrite': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'writeRepositories.deleteWriteRepository': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'server.version': z.strictObject({}),
};
export const argocdEndpointOutputSchemas = {
	'session.current': z.looseObject({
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
	'applicationSets.list': items(z.looseObject({ metadata })),
	'applicationSets.get': z.looseObject({ metadata }),
	'applicationSets.events': events,
	'applicationSets.resources': tree,
	'accounts.list': items(account),
	'accounts.get': account,
	'clusters.list': items(
		z.looseObject({
			name: text.nullish(),
			server: text.nullish(),
			serverVersion: text.nullish(),
		}),
	),
	'accounts.canI': z.looseObject({ value: text }),
	'applications.sync': app,
	'applications.rollback': app,
	'applications.create': responsev1alpha1Application,
	'applications.getManifestsWithFiles': responserepositoryManifestResponse,
	'applications.update': responsev1alpha1Application,
	'applications.delete': jsonObject,
	'applications.patch': responsev1alpha1Application,
	'applications.listLinks': responseapplicationLinksResponse,
	'applications.podLogs2': z.looseObject({ entries: z.array(jsonObject) }),
	'applications.getManifests': responserepositoryManifestResponse,
	'applications.terminateOperation': jsonObject,
	'applications.podLogs': z.looseObject({ entries: z.array(jsonObject) }),
	'applications.patchResource': responseapplicationApplicationResourceResponse,
	'applications.deleteResource': jsonObject,
	'applications.listResourceActions':
		responseapplicationResourceActionsListResponse,
	'applications.runResourceAction': jsonObject,
	'applications.runResourceActionV2': jsonObject,
	'applications.listResourceLinks': responseapplicationLinksResponse,
	'applications.revisionChartDetails': responsev1alpha1ChartDetails,
	'applications.revisionMetadata': responsev1alpha1RevisionMetadata,
	'applications.getOCIMetadata': responsev1alpha1OCIMetadata,
	'applications.updateSpec': responsev1alpha1ApplicationSpec,
	'applications.getApplicationSyncWindows':
		responseapplicationApplicationSyncWindowsResponse,
	'applicationsets.create': responsev1alpha1ApplicationSet,
	'applicationsets.generate':
		responseapplicationsetApplicationSetGenerateResponse,
	'applicationsets.delete': responseapplicationsetApplicationSetResponse,
	'certificates.listCertificates': responsev1alpha1RepositoryCertificateList,
	'certificates.createCertificate': responsev1alpha1RepositoryCertificateList,
	'certificates.deleteCertificate': responsev1alpha1RepositoryCertificateList,
	'clusters.create': responsev1alpha1Cluster,
	'clusters.get': responsev1alpha1Cluster,
	'clusters.update': responsev1alpha1Cluster,
	'clusters.delete': jsonObject,
	'clusters.invalidateCache': responsev1alpha1Cluster,
	'clusters.rotateAuth': jsonObject,
	'gpgkeys.list': responsev1alpha1GnuPGPublicKeyList,
	'gpgkeys.create': responsegpgkeyGnuPGPublicKeyCreateResponse,
	'gpgkeys.delete': jsonObject,
	'gpgkeys.get': responsev1alpha1GnuPGPublicKey,
	'notifications.listServices': responsenotificationServiceList,
	'notifications.listTemplates': responsenotificationTemplateList,
	'notifications.listTriggers': responsenotificationTriggerList,
	'projects.create': responsev1alpha1AppProject,
	'projects.delete': jsonObject,
	'projects.getDetailedProject': responseprojectDetailedProjectsResponse,
	'projects.getGlobalProjects': responseprojectGlobalProjectsResponse,
	'projects.listLinks': responseapplicationLinksResponse,
	'projects.getSyncWindowsState': responseprojectSyncWindowsResponse,
	'projects.update': responsev1alpha1AppProject,
	'repositories.listRepositories': responsev1alpha1RepositoryList,
	'repositories.createRepository': responsev1alpha1Repository,
	'repositories.updateRepository': responsev1alpha1Repository,
	'repositories.get': responsev1alpha1Repository,
	'repositories.deleteRepository': jsonObject,
	'repositories.listApps': responserepositoryRepoAppsResponse,
	'repositories.getHelmCharts': responserepositoryHelmChartsResponse,
	'repositories.listOCITags': responserepositoryRefs,
	'repositories.listRefs': responserepositoryRefs,
	'repositories.getAppDetails': responserepositoryRepoAppDetailsResponse,
	'settings.get': responseclusterSettings,
	'settings.getPlugins': responseclusterSettingsPluginsResponse,
	'writeRepositories.listWriteRepositories': responsev1alpha1RepositoryList,
	'writeRepositories.createWriteRepository': responsev1alpha1Repository,
	'writeRepositories.updateWriteRepository': responsev1alpha1Repository,
	'writeRepositories.getWrite': responsev1alpha1Repository,
	'writeRepositories.deleteWriteRepository': jsonObject,
	'server.version': responseversionVersionMessage,
};
