import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const text = z.string(),
	id = text.min(1);
const page = <T extends z.ZodType>(item: T) =>
	z.looseObject({
		Items: z.array(item),
		TotalResults: z.number().nullish(),
		ItemsPerPage: z.number().nullish(),
		NumberOfPages: z.number().nullish(),
	});
const actionTemplateResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const artifactResource = z.looseObject({
	Created: text.nullish(),
	Id: text.nullish(),
	ServerTaskId: text.nullish(),
	SpaceId: text.nullish(),
});
const certificateResource = z.looseObject({
	Id: text.nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const deploymentProcessResource = z.looseObject({
	Id: text.nullish(),
	ProjectId: text.nullish(),
	SpaceId: text.nullish(),
});
const deploymentResource = z.looseObject({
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
const machineResource = z.looseObject({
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
const environmentResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const feedResource = z.looseObject({
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const interruptionResource = z.looseObject({
	Created: text.nullish(),
	Id: text.nullish(),
	SpaceId: text.nullish(),
	TaskId: text.nullish(),
});
const libraryVariableSetResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const lifecycleResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const machinePolicyResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDefault: z.boolean().nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const packageFromBuiltInFeedResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	PackageId: text.nullish(),
	Version: text.nullish(),
});
const packageResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	PackageId: text.nullish(),
	Version: text.nullish(),
});
const projectGroupResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const projectResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDisabled: z.boolean().nullish(),
	LifecycleId: text.nullish(),
	Name: text.nullish(),
	ProjectGroupId: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const projectTriggerResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDisabled: z.boolean().nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	SpaceId: text.nullish(),
});
const releaseResource = z.looseObject({
	Assembled: text.nullish(),
	ChannelId: text.nullish(),
	Id: text.nullish(),
	ProjectId: text.nullish(),
	SpaceId: text.nullish(),
	Version: text.nullish(),
});
const runbookRunResource = z.looseObject({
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
const runbookResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const runbookSnapshotResource = z.looseObject({
	Assembled: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	RunbookId: text.nullish(),
	SpaceId: text.nullish(),
});
const spaceResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDefault: z.boolean().nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
});
const tagSetResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	SpaceId: text.nullish(),
});
const taskResource = z.looseObject({
	Completed: text.nullish(),
	Description: text.nullish(),
	Id: text.nullish(),
	IsCompleted: z.boolean().nullish(),
	Name: text.nullish(),
	ProjectId: text.nullish(),
	SpaceId: text.nullish(),
	State: text.nullish(),
});
const teamResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const tenantResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDisabled: z.boolean().nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const userResource = z.looseObject({
	Created: text.nullish(),
	Id: text.nullish(),
	IsActive: z.boolean().nullish(),
	IsService: z.boolean().nullish(),
});
const workerPoolResource = z.looseObject({
	Description: text.nullish(),
	Id: text.nullish(),
	IsDefault: z.boolean().nullish(),
	Name: text.nullish(),
	Slug: text.nullish(),
	SpaceId: text.nullish(),
});
const workerResource = z.looseObject({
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

const numeric = z.union([z.number(), z.string()]);

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const responseAccountResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateAccountCommand = z.looseObject({
	Description: z.string().optional(),
	Details: jsonObject,
	EnvironmentIds: z.array(z.string()).optional(),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantedDeploymentParticipation: z.string().optional(),
	TenantIds: z.array(z.string()).optional(),
	TenantTags: z.array(z.string()).optional(),
});
const responseAccountResource = z.looseObject({
	AccountType: z.string().nullish(),
	Description: z.string().nullish(),
	EnvironmentIds: z.array(z.string()).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TenantedDeploymentParticipation: z.string().nullish(),
	TenantIds: z.array(z.string()).nullish(),
	TenantTags: z.array(z.string()).nullish(),
});
const requestModifyAccountCommand = z.looseObject({
	AccountId: z.union([z.string().min(1), z.number().int()]),
	Description: z.string().optional(),
	Details: jsonObject,
	EnvironmentIds: z.array(z.string()).optional(),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantedDeploymentParticipation: z.string().optional(),
	TenantIds: z.array(z.string()).optional(),
	TenantTags: z.array(z.string()).optional(),
});
const responseAccountUsageResource = z.looseObject({
	CommonTenantVariables: z.array(jsonObject).nullish(),
	DeploymentProcesses: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LibraryVariableSets: z.array(jsonObject).nullish(),
	Links: jsonObject.nullish(),
	ProjectTenantVariables: z.array(jsonObject).nullish(),
	ProjectVariableSets: z.array(jsonObject).nullish(),
	Releases: z.array(jsonObject).nullish(),
	RunbookProcesses: z.array(jsonObject).nullish(),
	RunbookSnapshots: z.array(jsonObject).nullish(),
	Targets: z.array(jsonObject).nullish(),
});
const requestCreateActionTemplateCommand = z.looseObject({
	ActionType: z.string(),
	CommunityActionTemplateId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	Description: z.string().optional(),
	GitDependencies: z.array(jsonObject).optional(),
	Name: z.string(),
	Packages: z.array(jsonObject).optional(),
	Parameters: z.array(jsonObject).optional(),
	Properties: jsonObject.optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Version: z.number().int().min(0).max(2147483647).optional(),
});
const responseActionTemplateResource = z.looseObject({
	ActionType: z.string().nullish(),
	CommunityActionTemplateId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	Description: z.string().nullish(),
	GitDependencies: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	Packages: z.array(jsonObject).nullish(),
	Parameters: z.array(jsonObject).nullish(),
	Properties: jsonObject.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Version: numeric.nullish(),
});
const requestModifyActionTemplateCommand = z.looseObject({
	Description: z.string().optional(),
	GitDependencies: z.array(jsonObject).optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	Packages: z.array(jsonObject).optional(),
	Parameters: z.array(jsonObject).optional(),
	Properties: jsonObject.optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const requestUpdateActionTemplateActionsCommand = z.looseObject({
	ActionIdsByProcessId: jsonObject.optional(),
	ActionsToUpdate: z.array(jsonObject),
	DefaultPropertyValues: jsonObject.optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Overrides: jsonObject.optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Version: z.number().int(),
});
const responseGetActionTemplateByIdResponse = z.looseObject({
	ActionTemplate: jsonObject.nullish(),
});
const responseApprovalRuleResourcePaginatedCollection = z.looseObject({
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateApprovalRuleCommand = z.looseObject({
	AllowSelfApproval: z.boolean().optional(),
	ApprovingTeamIds: z.array(z.string()).optional(),
	ApprovingUserIds: z.array(z.string()).optional(),
	DeploymentApprovalStrategy: z.string().optional(),
	Description: z.string().optional(),
	IdScopes: z.array(jsonObject).optional(),
	IsDisabled: z.boolean().optional(),
	MinimumApproversRequired: z.number().int().min(1).max(100).optional(),
	Name: z.string(),
	ScopingStrategy: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TagScopes: z.array(jsonObject).optional(),
	TenantApprovalStrategy: z.string().optional(),
});
const responseApprovalRuleResource = z.looseObject({
	AllowSelfApproval: z.boolean().nullish(),
	ApprovingTeamIds: z.array(z.string()).nullish(),
	ApprovingUserIds: z.array(z.string()).nullish(),
	DeploymentApprovalStrategy: z.string().nullish(),
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IdScopes: z.array(jsonObject).nullish(),
	IsDisabled: z.boolean().nullish(),
	MinimumApproversRequired: numeric.nullish(),
	Name: z.string().nullish(),
	ScopingStrategy: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TagScopes: z.array(jsonObject).nullish(),
	TenantApprovalStrategy: z.string().nullish(),
});
const requestModifyApprovalRuleCommand = z.looseObject({
	AllowSelfApproval: z.boolean().optional(),
	ApprovingTeamIds: z.array(z.string()).optional(),
	ApprovingUserIds: z.array(z.string()).optional(),
	DeploymentApprovalStrategy: z.string().optional(),
	Description: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	IdScopes: z.array(jsonObject).optional(),
	IsDisabled: z.boolean().optional(),
	MinimumApproversRequired: z.number().int().min(1).max(100).optional(),
	Name: z.string(),
	ScopingStrategy: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TagScopes: z.array(jsonObject).optional(),
	TenantApprovalStrategy: z.string().optional(),
});
const requestCreateApprovalCommand = z.looseObject({
	ApprovalGroupId: z.union([z.string().min(1), z.number().int()]).optional(),
	Notes: z.string(),
	ServerTaskApprovalId: z.union([z.string().min(1), z.number().int()]),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Status: z.string(),
});
const responseApprovalResource = z.looseObject({
	ApprovalGroupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ApproverActorType: z.string().nullish(),
	ApproverDisplayName: z.string().nullish(),
	ApproverEmailAddress: z.string().nullish(),
	ApproverUsername: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Name: z.string().nullish(),
	Notes: z.string().nullish(),
	ServerTaskApprovalId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Status: z.string().nullish(),
	UserId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestCreateArtifactCommand = z.looseObject({
	Filename: z.string(),
	LogCorrelationId: z.union([z.string().min(1), z.number().int()]).optional(),
	ServerTaskId: z.union([z.string().min(1), z.number().int()]),
	Source: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseArtifactResource = z.looseObject({
	Created: z.string().nullish(),
	Filename: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	LogCorrelationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ServerTaskId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Source: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const responseOctopusPackageVersionBuildInformationMappedResourceCollection =
	z.looseObject({
		Id: z.union([z.string().min(1), z.number().int()]).nullish(),
		Items: z.array(jsonObject).nullish(),
		ItemsPerPage: numeric.nullish(),
		ItemType: z.string().nullish(),
		LastModifiedBy: z.string().nullish(),
		LastModifiedOn: z.string().nullish(),
		LastPageNumber: numeric.nullish(),
		Links: jsonObject.nullish(),
		NumberOfPages: numeric.nullish(),
		TotalResults: numeric.nullish(),
	});
const requestCreateBuildInformationCommand = z.looseObject({
	OctopusBuildInformation: jsonObject,
	OverwriteMode: z
		.enum(['FailIfExists', 'OverwriteExisting', 'IgnoreIfExists'])
		.optional(),
	PackageId: z.union([z.string().min(1), z.number().int()]),
	Replace: z.boolean().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Version: z.string(),
});
const responseOctopusPackageVersionBuildInformationMappedResource =
	z.looseObject({
		Branch: z.string().nullish(),
		BuildEnvironment: z.string().nullish(),
		BuildNumber: z.string().nullish(),
		BuildUrl: z.string().nullish(),
		Commits: z.array(jsonObject).nullish(),
		Created: z.string().nullish(),
		Id: z.union([z.string().min(1), z.number().int()]).nullish(),
		IncompleteDataWarning: z.string().nullish(),
		IssueTrackerName: z.string().nullish(),
		LastModifiedBy: z.string().nullish(),
		LastModifiedOn: z.string().nullish(),
		Links: jsonObject.nullish(),
		PackageId: z.union([z.string().min(1), z.number().int()]).nullish(),
		VcsCommitNumber: z.string().nullish(),
		VcsCommitUrl: z.string().nullish(),
		VcsRoot: z.string().nullish(),
		VcsType: z.string().nullish(),
		Version: z.string().nullish(),
		WorkItems: z.array(jsonObject).nullish(),
	});
const requestBulkDeleteBuildInformationCommand = z.looseObject({
	Ids: z.array(z.string()),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const requestCreateCertificateCommand = z.looseObject({
	CertificateData: jsonObject,
	EnvironmentIds: z.array(z.string()).optional(),
	Name: z.string(),
	Notes: z.string().optional(),
	Password: jsonObject.optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantedDeploymentParticipation: z
		.enum(['Untenanted', 'TenantedOrUntenanted', 'Tenanted'])
		.optional(),
	TenantIds: z.array(z.string()).optional(),
	TenantTags: z.array(z.string()).optional(),
});
const responseCertificateResource = z.looseObject({
	Archived: z.string().nullish(),
	CertificateChain: z.array(jsonObject).nullish(),
	CertificateData: jsonObject.nullish(),
	CertificateDataFormat: z.string().nullish(),
	EnvironmentIds: z.array(z.string()).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsExpired: z.boolean().nullish(),
	IssuerCommonName: z.string().nullish(),
	IssuerDistinguishedName: z.string().nullish(),
	IssuerOrganization: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	NotAfter: z.string().nullish(),
	NotBefore: z.string().nullish(),
	Notes: z.string().nullish(),
	ReplacedBy: z.string().nullish(),
	SelfSigned: z.boolean().nullish(),
	SerialNumber: z.string().nullish(),
	SignatureAlgorithmName: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	SubjectAlternativeNames: z.array(z.string()).nullish(),
	SubjectCommonName: z.string().nullish(),
	SubjectDistinguishedName: z.string().nullish(),
	SubjectOrganization: z.string().nullish(),
	TenantedDeploymentParticipation: z.string().nullish(),
	TenantIds: z.array(z.string()).nullish(),
	TenantTags: z.array(z.string()).nullish(),
	Thumbprint: z.string().nullish(),
	Version: numeric.nullish(),
});
const requestCreateSelfSignedCertificateCommand = z.looseObject({
	EnvironmentIds: z.array(z.string()).optional(),
	Name: z.string(),
	Notes: z.string().optional(),
	Password: jsonObject.optional(),
	SelfSignedCertificateCurve: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	SubjectCommonName: z.string().optional(),
	SubjectOrganization: z.string().optional(),
	TenantedDeploymentParticipation: z
		.enum(['Untenanted', 'TenantedOrUntenanted', 'Tenanted'])
		.optional(),
	TenantIds: z.array(z.string()).optional(),
	TenantTags: z.array(z.string()).optional(),
});
const responseCertificateResourcePaginatedCollection = z.looseObject({
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestModifyCertificateCommand = z.looseObject({
	EnvironmentIds: z.array(z.string()).optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	Notes: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantedDeploymentParticipation: z
		.enum(['Untenanted', 'TenantedOrUntenanted', 'Tenanted'])
		.optional(),
	TenantIds: z.array(z.string()).optional(),
	TenantTags: z.array(z.string()).optional(),
});
const requestReplaceCertificateCommand = z.looseObject({
	CertificateData: z.string(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Password: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseCertificateUsageResource = z.looseObject({
	DeploymentTargetUsages: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LibraryVariableSetUsages: z.array(jsonObject).nullish(),
	Links: jsonObject.nullish(),
	ProjectUsages: z.array(jsonObject).nullish(),
	TenantUsages: z.array(jsonObject).nullish(),
});
const requestCreateChannelCommand = z.looseObject({
	AutomaticEphemeralEnvironmentDeployments: z.boolean().optional(),
	CustomFieldDefinitions: z.array(jsonObject).optional(),
	Description: z.string().optional(),
	EphemeralEnvironmentNameTemplate: z.string().optional(),
	GitReferenceRules: z.array(z.string()).optional(),
	GitResourceRules: z.array(jsonObject).optional(),
	IsDefault: z.boolean().optional(),
	LifecycleId: z.union([z.string().min(1), z.number().int()]).optional(),
	Name: z.string(),
	ParentEnvironmentId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	Rules: z.array(jsonObject).optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantTags: z.array(z.string()).optional(),
	Type: z.string().optional(),
});
const responseChannelResource = z.looseObject({
	AutomaticEphemeralEnvironmentDeployments: z.boolean().nullish(),
	CustomFieldDefinitions: z.array(jsonObject).nullish(),
	Description: z.string().nullish(),
	EphemeralEnvironmentNameTemplate: z.string().nullish(),
	GitReferenceRules: z.array(z.string()).nullish(),
	GitResourceRules: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsDefault: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LifecycleId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	ParentEnvironmentId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Rules: z.array(jsonObject).nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TenantTags: z.array(z.string()).nullish(),
	Type: z.string().nullish(),
});
const responseTestChannelVersionRulesResponse = z.looseObject({
	Errors: z.array(z.string()).nullish(),
	SatisfiesPreReleaseTag: z.boolean().nullish(),
	SatisfiesVersionRange: z.boolean().nullish(),
});
const responseTestChannelVersionRulesResponseV1 = z.looseObject({
	Errors: z.array(z.string()).nullish(),
	SatisfiesPreReleaseTag: z.boolean().nullish(),
	SatisfiesVersionRange: z.boolean().nullish(),
	SatisfiesVersionTagRegex: z.boolean().nullish(),
});
const requestModifyChannelCommand = z.looseObject({
	AutomaticEphemeralEnvironmentDeployments: z.boolean().optional(),
	CustomFieldDefinitions: z.array(jsonObject).optional(),
	Description: z.string().optional(),
	EphemeralEnvironmentNameTemplate: z.string().optional(),
	GitReferenceRules: z.array(z.string()).optional(),
	GitResourceRules: z.array(jsonObject).optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	IsDefault: z.boolean().optional(),
	LifecycleId: z.union([z.string().min(1), z.number().int()]).optional(),
	Name: z.string(),
	ParentEnvironmentId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	Rules: z.array(jsonObject).optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantTags: z.array(z.string()).optional(),
});
const responseChannelResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const responseDashboardResource = z.looseObject({
	Environments: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsFiltered: z.boolean().nullish(),
	Items: z.array(jsonObject).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	ProjectGroups: z.array(jsonObject).nullish(),
	ProjectLimit: numeric.nullish(),
	Projects: z.array(jsonObject).nullish(),
	Tenants: z.array(jsonObject).nullish(),
});
const responseDashboardConfigurationResource = z.looseObject({
	HideInactiveProjects: z.boolean().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IncludedEnvironmentIds: z.array(z.string()).nullish(),
	IncludedEnvironmentTags: z.array(z.string()).nullish(),
	IncludedProjectGroupIds: z.array(z.string()).nullish(),
	IncludedProjectIds: z.array(z.string()).nullish(),
	IncludedProjectTags: z.array(z.string()).nullish(),
	IncludedTenantIds: z.array(z.string()).nullish(),
	IncludedTenantTags: z.array(z.string()).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	ProjectLimit: numeric.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyDashboardConfigurationCommand = z.looseObject({
	HideInactiveProjects: z.boolean().optional(),
	IncludedEnvironmentIds: z.array(z.string()).optional(),
	IncludedEnvironmentTags: z.array(z.string()).optional(),
	IncludedProjectGroupIds: z.array(z.string()).optional(),
	IncludedProjectIds: z.array(z.string()).optional(),
	IncludedProjectTags: z.array(z.string()).optional(),
	IncludedTenantIds: z.array(z.string()).optional(),
	IncludedTenantTags: z.array(z.string()).optional(),
	ProjectLimit: z.number().int().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const requestCreateDeploymentFreezeOverrideCommand = z.looseObject({
	CreateDeploymentCommand: jsonObject,
	FreezeIds: z.array(z.string()),
	Reason: z.string(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseCreateDeploymentFreezeOverrideResponse = z.looseObject({
	Deployment: jsonObject.nullish(),
});
const responseReleaseTemplateResource = z.looseObject({
	DeploymentProcessId: z.union([z.string().min(1), z.number().int()]).nullish(),
	GitResources: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastReleaseVersion: z.string().nullish(),
	Links: jsonObject.nullish(),
	NextVersionIncrement: z.string().nullish(),
	Packages: z.array(jsonObject).nullish(),
	VersioningPackageReferenceName: z.string().nullish(),
	VersioningPackageStepName: z.string().nullish(),
});
const responseDeploymentProcessResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastSnapshotId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Links: jsonObject.nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Steps: z.array(jsonObject).nullish(),
	Version: numeric.nullish(),
});
const requestModifyDeploymentProcessInDatabaseCommand = z.looseObject({
	ChangeDescription: z.string().optional(),
	LastSnapshotId: z.union([z.string().min(1), z.number().int()]).optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Steps: z.array(jsonObject),
	Version: z.number().int(),
});
const requestCreateDeploymentCommand = z.looseObject({
	ChangeRequestSettings: z.array(jsonObject).optional(),
	Changes: z.array(jsonObject).optional(),
	ChangesMarkdown: z.string().optional(),
	ChannelId: z.union([z.string().min(1), z.number().int()]).optional(),
	Comments: z.string().optional(),
	Created: z.string().optional(),
	DebugMode: z.string().optional(),
	DeployedBy: z.string().optional(),
	DeployedByActorType: z
		.enum(['Unknown', 'System', 'User', 'Agent', 'ServiceAccount'])
		.optional(),
	DeployedById: z.union([z.string().min(1), z.number().int()]).optional(),
	DeployedToMachineIds: z.array(z.string()).optional(),
	DeploymentProcessId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	EnvironmentId: z.union([z.string().min(1), z.number().int()]),
	ExcludedMachineIds: z.array(z.string()).optional(),
	ExcludedTargetTagIds: z.array(z.string()).optional(),
	ExecutionPlanLogContext: jsonObject.optional(),
	FailTargetDiscovery: z.boolean().optional(),
	FailureEncountered: z.boolean().optional(),
	ForcePackageDownload: z.boolean().optional(),
	ForcePackageRedeployment: z.boolean().optional(),
	FormValues: jsonObject.optional(),
	Id: z.union([z.string().min(1), z.number().int()]).optional(),
	LastModifiedBy: z.string().optional(),
	LastModifiedOn: z.string().optional(),
	Links: jsonObject.optional(),
	ManifestVariableSetId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	Name: z.string().optional(),
	Priority: z.string().optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).optional(),
	QueueTime: z.string().optional(),
	QueueTimeExpiry: z.string().optional(),
	ReleaseId: z.union([z.string().min(1), z.number().int()]),
	SkipActions: z.array(z.string()).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	SpecificMachineIds: z.array(z.string()).optional(),
	SpecificTargetTagIds: z.array(z.string()).optional(),
	TaskId: z.union([z.string().min(1), z.number().int()]).optional(),
	TenantId: z.union([z.string().min(1), z.number().int()]).optional(),
	TentacleRetentionPeriod: jsonObject.optional(),
	UseGuidedFailure: z.boolean().optional(),
});
const responseCreateDeploymentResponse = z.looseObject({
	Deployment: jsonObject.nullish(),
});
const responseDeploymentSettingsResource = z.looseObject({
	CancelQueuedTasks: z.boolean().nullish(),
	CancelRunningTasks: z.boolean().nullish(),
	ConnectivityPolicy: jsonObject.nullish(),
	DefaultGuidedFailureMode: z.string().nullish(),
	DefaultToSkipIfAlreadyInstalled: z.boolean().nullish(),
	DeploymentChangesTemplate: z.string().nullish(),
	FailTargetDiscovery: z.boolean().nullish(),
	ForcePackageDownload: z.boolean().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ReleaseNotesTemplate: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	VersioningStrategy: jsonObject.nullish(),
});
const requestModifyDeploymentSettingsInDatabaseCommand = z.looseObject({
	CancelQueuedTasks: z.boolean().optional(),
	CancelRunningTasks: z.boolean().optional(),
	ChangeDescription: z.string().optional(),
	ConnectivityPolicy: jsonObject.optional(),
	DefaultGuidedFailureMode: z
		.enum(['EnvironmentDefault', 'Off', 'On'])
		.optional(),
	DefaultToSkipIfAlreadyInstalled: z.boolean().optional(),
	DeploymentChangesTemplate: z.string().optional(),
	FailTargetDiscovery: z.boolean().optional(),
	ForcePackageDownload: z.boolean().optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	ReleaseNotesTemplate: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	VersioningStrategy: jsonObject.optional(),
});
const requestCreateDeploymentTargetCommand = z.looseObject({
	Endpoint: jsonObject.optional(),
	EnvironmentIds: z.array(z.string()),
	IsDisabled: z.boolean().optional(),
	MachinePolicyId: z.union([z.string().min(1), z.number().int()]).optional(),
	Name: z.string(),
	Roles: z.array(z.string()),
	SkipInitialHealthCheck: z.boolean().optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantedDeploymentParticipation: z
		.enum(['Untenanted', 'TenantedOrUntenanted', 'Tenanted'])
		.optional(),
	TenantIds: z.array(z.string()).optional(),
	TenantTags: z.array(z.string()).optional(),
	Thumbprint: z.string().optional(),
	Uri: z.string().optional(),
});
const responseMachineResource = z.looseObject({
	Architecture: z.string().nullish(),
	Endpoint: jsonObject.nullish(),
	EnvironmentIds: z.array(z.string()).nullish(),
	HasLatestCalamari: z.boolean().nullish(),
	HealthStatus: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsDisabled: z.boolean().nullish(),
	IsInProcess: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	MachinePolicyId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Name: z.string().nullish(),
	OperatingSystem: z.string().nullish(),
	OperatingSystemVersion: z.string().nullish(),
	Roles: z.array(z.string()).nullish(),
	ShellName: z.string().nullish(),
	ShellVersion: z.string().nullish(),
	SkipInitialHealthCheck: z.boolean().nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	StatusSummary: z.string().nullish(),
	TenantedDeploymentParticipation: z.string().nullish(),
	TenantIds: z.array(z.string()).nullish(),
	TenantTags: z.array(z.string()).nullish(),
	Thumbprint: z.string().nullish(),
	Uri: z.string().nullish(),
});
const responseGetAllDeploymentTargetsResponse = z.looseObject({
	DeploymentTargets: z.array(jsonObject).nullish(),
});
const responseGetDeploymentTargetsSummaryResponse = z.looseObject({
	DeploymentTargetTypeSummaries: z.array(jsonObject).nullish(),
	MachineHealthStatusSummaries: jsonObject.nullish(),
	TotalDisabledMachines: numeric.nullish(),
	TotalMachines: numeric.nullish(),
});
const responseGetDeploymentTargetsResponseV2 = z.looseObject({
	DeploymentTargets: jsonObject.nullish(),
	TargetCountPerHealthStatus: jsonObject.nullish(),
});
const responseLatestProjectDeploymentPaginatedCollection = z.looseObject({
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const responseTaskResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestModifyDeploymentTargetCommand = z.looseObject({
	Endpoint: jsonObject.optional(),
	EnvironmentIds: z.array(z.string()),
	IsDisabled: z.boolean().optional(),
	MachineId: z.union([z.string().min(1), z.number().int()]),
	MachinePolicyId: z.union([z.string().min(1), z.number().int()]).optional(),
	Name: z.string(),
	Roles: z.array(z.string()),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantedDeploymentParticipation: z
		.enum(['Untenanted', 'TenantedOrUntenanted', 'Tenanted'])
		.optional(),
	TenantIds: z.array(z.string()).optional(),
	TenantTags: z.array(z.string()).optional(),
	Thumbprint: z.string().optional(),
	Uri: z.string().optional(),
});
const responseGetVariablesScopedToSingleDeploymentTargetResponse =
	z.looseObject({ Resource: jsonObject.nullish() });
const responseGetDeploymentTargetTagsResponse = z.looseObject({
	Count: numeric.nullish(),
	DeploymentTargetTags: z.array(jsonObject).nullish(),
});
const requestCreateDeploymentTargetTagCommand = z.looseObject({
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Tag: z.string(),
});
const responseCreateDeploymentTargetTagResponse = z.looseObject({
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Tag: z.string().nullish(),
});
const responseGetDeploymentTargetTagByTagResponse = z.looseObject({
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Tag: z.string().nullish(),
});
const requestCreateEnvironmentCommand = z.looseObject({
	AllowDynamicInfrastructure: z.boolean().optional(),
	Description: z.string().optional(),
	EnvironmentTags: z.array(z.string()).optional(),
	ExtensionSettings: z.array(jsonObject).optional(),
	Name: z.string(),
	Slug: z.string().optional(),
	SortOrder: z.number().int().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	UseGuidedFailure: z.boolean().optional(),
});
const responseEnvironmentResource = z.looseObject({
	AllowDynamicInfrastructure: z.boolean().nullish(),
	Description: z.string().nullish(),
	EnvironmentTags: z.array(z.string()).nullish(),
	ExtensionSettings: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	Slug: z.string().nullish(),
	SortOrder: numeric.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	UseGuidedFailure: z.boolean().nullish(),
});
const responseGetAllEnvironmentsResponse = z.looseObject({
	Environments: z.array(jsonObject).nullish(),
});
const responseEnvironmentsSummaryResource = z.looseObject({
	DeploymentTargetSummaries: jsonObject.nullish(),
	EnvironmentSummaries: z.array(jsonObject).nullish(),
	MachineEndpointSummaries: jsonObject.nullish(),
	MachineHealthStatusSummaries: jsonObject.nullish(),
	MachineIdsForCalamariUpgrade: z.array(z.string()).nullish(),
	MachineIdsForTentacleUpgrade: z.array(z.string()).nullish(),
	MachineTenantSummaries: jsonObject.nullish(),
	MachineTenantTagSummaries: jsonObject.nullish(),
	TentacleUpgradesRequired: z.boolean().nullish(),
	TotalDisabledMachines: numeric.nullish(),
	TotalMachines: numeric.nullish(),
});
const responseGetEnvironmentsSummaryResponseV2 = z.looseObject({
	DeploymentTargetSummaries: jsonObject.nullish(),
	EnvironmentSummaries: z.array(jsonObject).nullish(),
	MachineEndpointSummaries: jsonObject.nullish(),
	MachineHealthStatusSummaries: jsonObject.nullish(),
	MachineIdsForCalamariUpgrade: z.array(z.string()).nullish(),
	MachineTenantSummaries: jsonObject.nullish(),
	MachineTenantTagSummaries: jsonObject.nullish(),
	TentacleUpgradesRequired: z.boolean().nullish(),
	TotalDisabledMachines: numeric.nullish(),
	TotalMachines: numeric.nullish(),
});
const responseGetEnvironmentsResponse = z.looseObject({
	Environments: jsonObject.nullish(),
});
const responseBaseEnvironmentV2ResourcePaginatedCollection = z.looseObject({
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestModifyEnvironmentCommand = z.looseObject({
	AllowDynamicInfrastructure: z.boolean().optional(),
	Description: z.string().optional(),
	EnvironmentId: z.union([z.string().min(1), z.number().int()]),
	EnvironmentTags: z.array(z.string()).optional(),
	ExtensionSettings: z.array(jsonObject).optional(),
	Name: z.string(),
	Slug: z.string().optional(),
	SortOrder: z.number().int().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	UseGuidedFailure: z.boolean().optional(),
});
const responseVariablesScopedToDocumentResource = z.looseObject({
	HasUnauthorizedLibraryVariableSetVariables: z.boolean().nullish(),
	HasUnauthorizedProjectVariables: z.boolean().nullish(),
	VariableMap: jsonObject.nullish(),
});
const responseMachineResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const responseBaseEnvironmentV2Resource = z.looseObject({
	Description: z.string().nullish(),
	EnvironmentTags: z.array(z.string()).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Name: z.string().nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Type: z.string().nullish(),
});
const responseEventResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const responseEventResource = z.looseObject({
	Actor: z.string().nullish(),
	ActorOAuthClient: jsonObject.nullish(),
	ActorType: z.string().nullish(),
	Category: z.string().nullish(),
	ChangeDetails: jsonObject.nullish(),
	Comments: z.string().nullish(),
	Details: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IdentityEstablishedWith: z.string().nullish(),
	IpAddress: z.string().nullish(),
	IsService: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Message: z.string().nullish(),
	MessageHtml: z.string().nullish(),
	MessageReferences: z.array(jsonObject).nullish(),
	Occurred: z.string().nullish(),
	OnBehalfOf: z.string().nullish(),
	RelatedDocumentIds: z.array(z.string()).nullish(),
	ServiceAccountType: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	UserAgent: z.string().nullish(),
	UserId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Username: z.string().nullish(),
});
const requestCreateFeedCommand = z.looseObject({
	ClientVersion: jsonObject.optional(),
	FeedType: z.enum([
		'None',
		'NuGet',
		'Docker',
		'Maven',
		'OctopusProject',
		'GitHub',
		'Helm',
		'OciRegistry',
		'AwsElasticContainerRegistry',
		'BuiltIn',
		'S3',
		'AzureContainerRegistry',
		'GoogleContainerRegistry',
		'ArtifactoryGeneric',
		'Npm',
		'GcsStorage',
		'PyPi',
	]),
	Name: z.string(),
	PackageAcquisitionLocationOptions: z
		.array(z.enum(['Server', 'ExecutionTarget', 'NotAcquired']))
		.optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseFeedResource = z.looseObject({
	FeedType: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	PackageAcquisitionLocationOptions: z.array(z.string()).nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const responseBuiltInFeedStatsResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	TotalPackages: numeric.nullish(),
});
const requestModifyFeedCommand = z.looseObject({
	ClientVersion: jsonObject.optional(),
	FeedType: z.enum([
		'None',
		'NuGet',
		'Docker',
		'Maven',
		'OctopusProject',
		'GitHub',
		'Helm',
		'OciRegistry',
		'AwsElasticContainerRegistry',
		'BuiltIn',
		'S3',
		'AzureContainerRegistry',
		'GoogleContainerRegistry',
		'ArtifactoryGeneric',
		'Npm',
		'GcsStorage',
		'PyPi',
	]),
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	PackageAcquisitionLocationOptions: z
		.array(z.enum(['Server', 'ExecutionTarget', 'NotAcquired']))
		.optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseGetGitHubAppConnectionsResponse = z.looseObject({
	Connections: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateGitHubAppConnectionCommand = z.looseObject({
	InstallationId: z.union([z.string().min(1), z.number().int()]),
	RepositoryIds: z.array(z.string()),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseGetGitHubAppConnectionByIdResponse = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Installation: jsonObject.nullish(),
	Repositories: z.array(jsonObject).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Status: z.string().nullish(),
	StatusUserMessage: z.string().nullish(),
	UnknownRepositories: z.array(jsonObject).nullish(),
});
const requestModifyGitHubAppConnectionCommand = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]),
	RepositoryIds: z.array(z.string()),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseGetGitHubAppInstallationsForUserResponse = z.looseObject({
	Installations: z.array(jsonObject).nullish(),
});
const responseInsightsReportResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateInsightsReportCommand = z.looseObject({
	AllTenants: z.boolean().optional(),
	ChannelIds: z.array(z.string()),
	Description: z.string().optional(),
	EnvironmentGroups: z.array(jsonObject),
	Name: z.string(),
	ProjectGroupIds: z.array(z.string()),
	ProjectIds: z.array(z.string()),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantIds: z.array(z.string()),
	TenantMode: z
		.enum(['Untenanted', 'TenantedAndUntenanted', 'Tenanted'])
		.optional(),
	TenantTags: z.array(z.string()),
	TimeZone: z.string(),
});
const responseInsightsReportResource = z.looseObject({
	AllTenants: z.boolean().nullish(),
	ChannelIds: z.array(z.string()).nullish(),
	Description: z.string().nullish(),
	EnvironmentGroups: z.array(jsonObject).nullish(),
	IconColor: z.string().nullish(),
	IconId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	ProjectGroupIds: z.array(z.string()).nullish(),
	ProjectIds: z.array(z.string()).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TenantIds: z.array(z.string()).nullish(),
	TenantMode: z.string().nullish(),
	TenantTags: z.array(z.string()).nullish(),
	TimeZone: z.string().nullish(),
});
const responseCreateInsightsReportResponse = z.looseObject({
	Report: jsonObject.nullish(),
});
const requestModifyInsightsReportCommand = z.looseObject({
	AllTenants: z.boolean(),
	ChannelIds: z.array(z.string()),
	Description: z.string().optional(),
	EnvironmentGroups: z.array(jsonObject),
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	ProjectGroupIds: z.array(z.string()),
	ProjectIds: z.array(z.string()),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantIds: z.array(z.string()),
	TenantMode: z.enum(['Untenanted', 'TenantedAndUntenanted', 'Tenanted']),
	TenantTags: z.array(z.string()),
	TimeZone: z.string(),
});
const responseUserResource = z.looseObject({
	Created: z.string().nullish(),
	DisplayName: z.string().nullish(),
	EmailAddress: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Identities: z.array(jsonObject).nullish(),
	IsActive: z.boolean().nullish(),
	IsRequestor: z.boolean().nullish(),
	IsService: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	ServiceAccountType: z.string().nullish(),
	Username: z.string().nullish(),
});
const requestSubmitInterruptionCommand = z.looseObject({
	Guidance: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Instructions: z.string().optional(),
	Notes: z.string().optional(),
	Result: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseInterruptionResource = z.looseObject({
	AgentResponsesPrevented: z.boolean().nullish(),
	CanTakeResponsibility: z.boolean().nullish(),
	CorrelationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Created: z.string().nullish(),
	Form: jsonObject.nullish(),
	HasResponsibility: z.boolean().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsLinkedToOtherInterruption: z.boolean().nullish(),
	IsPending: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	PullRequests: z.array(jsonObject).nullish(),
	RelatedDocumentIds: z.array(z.string()).nullish(),
	ResponsibleTeamIds: z.array(z.string()).nullish(),
	ResponsibleUserActor: z.string().nullish(),
	ResponsibleUserActorType: z.string().nullish(),
	ResponsibleUserId: z.union([z.string().min(1), z.number().int()]).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TaskId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Title: z.string().nullish(),
	Type: z.string().nullish(),
});
const requestCreateInvitationCommand = z.looseObject({
	AddToTeamIds: z.array(z.string()),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const responseInvitationResource = z.looseObject({
	AddToTeamIds: z.array(z.string()).nullish(),
	Expires: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	InvitationCode: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestCreateLibraryVariableSetsCommand = z.looseObject({
	ContentType: z.enum(['Variables', 'ScriptModule']).optional(),
	Description: z.string().optional(),
	Name: z.string(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Templates: z.array(jsonObject).optional(),
});
const responseLibraryVariableSetResource = z.looseObject({
	ContentType: z.string().nullish(),
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Templates: z.array(jsonObject).nullish(),
	VariableSetId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Version: numeric.nullish(),
});
const responseGetAllLibraryVariableSetsResponse = z.looseObject({
	LibraryVariableSets: z.array(jsonObject).nullish(),
});
const requestModifyLibraryVariableSetCommand = z.looseObject({
	Description: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Templates: z.array(jsonObject).optional(),
	Version: z.number().int().optional(),
});
const responseGetLibraryVariableSetUsageResponse = z.looseObject({
	CountOfProjectsUserCannotSee: numeric.nullish(),
	CountOfReleasesUserCannotSee: numeric.nullish(),
	CountOfRunbookSnapshotsUserCannotSee: numeric.nullish(),
	Projects: z.array(jsonObject).nullish(),
});
const requestCreateLifecycleCommand = z.looseObject({
	Description: z.string().optional(),
	Name: z.string(),
	Phases: z.array(jsonObject).optional(),
	ReleaseRetentionPolicy: jsonObject.optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TentacleRetentionPolicy: jsonObject.optional(),
});
const responseLifecycleResource = z.looseObject({
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	Phases: z.array(jsonObject).nullish(),
	ReleaseRetentionPolicy: jsonObject.nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TentacleRetentionPolicy: jsonObject.nullish(),
});
const requestModifyLifecycleCommand = z.looseObject({
	Description: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	Phases: z.array(jsonObject).optional(),
	ReleaseRetentionPolicy: jsonObject.optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TentacleRetentionPolicy: jsonObject.optional(),
});
const requestCreateMachinePolicyCommand = z.looseObject({
	ConnectionConnectTimeout: z.string().optional(),
	ConnectionRetryCountLimit: z.number().int().optional(),
	ConnectionRetrySleepInterval: z.string().optional(),
	ConnectionRetryTimeLimit: z.string().optional(),
	Description: z.string().optional(),
	IsDefault: z.boolean().optional(),
	MachineCleanupPolicy: jsonObject.optional(),
	MachineConnectivityPolicy: jsonObject.optional(),
	MachineHealthCheckPolicy: jsonObject.optional(),
	MachinePackageCacheRetentionPolicy: jsonObject.optional(),
	MachineRpcCallRetryPolicy: jsonObject.optional(),
	MachineUpdatePolicy: jsonObject.optional(),
	Name: z.string(),
	PollingRequestQueueTimeout: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseMachinePolicyResource = z.looseObject({
	ConnectionConnectTimeout: z.string().nullish(),
	ConnectionRetryCountLimit: numeric.nullish(),
	ConnectionRetrySleepInterval: z.string().nullish(),
	ConnectionRetryTimeLimit: z.string().nullish(),
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsDefault: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	MachineCleanupPolicy: jsonObject.nullish(),
	MachineConnectivityPolicy: jsonObject.nullish(),
	MachineHealthCheckPolicy: jsonObject.nullish(),
	MachinePackageCacheRetentionPolicy: jsonObject.nullish(),
	MachineRpcCallRetryPolicy: jsonObject.nullish(),
	MachineUpdatePolicy: jsonObject.nullish(),
	Name: z.string().nullish(),
	PollingRequestQueueTimeout: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyMachinePolicyCommand = z.looseObject({
	ConnectionConnectTimeout: z.string().optional(),
	ConnectionRetryCountLimit: z.number().int().optional(),
	ConnectionRetrySleepInterval: z.string().optional(),
	ConnectionRetryTimeLimit: z.string().optional(),
	Description: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	IsDefault: z.boolean().optional(),
	MachineCleanupPolicy: jsonObject.optional(),
	MachineConnectivityPolicy: jsonObject.optional(),
	MachineHealthCheckPolicy: jsonObject.optional(),
	MachinePackageCacheRetentionPolicy: jsonObject.optional(),
	MachineRpcCallRetryPolicy: jsonObject.optional(),
	MachineUpdatePolicy: jsonObject.optional(),
	Name: z.string(),
	PollingRequestQueueTimeout: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseWorkerResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const responseGetAllMachineRolesResponse = z.looseObject({
	MachineRoles: z.array(z.string()).nullish(),
});
const responseMachineConnectionStatus = z.looseObject({
	CurrentTentacleVersion: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastChecked: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Logs: z.array(jsonObject).nullish(),
	MachineId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Status: z.string().nullish(),
});
const responsePackageFromBuiltInFeedResource = z.looseObject({
	Description: z.string().nullish(),
	FeedId: z.union([z.string().min(1), z.number().int()]).nullish(),
	FileExtension: z.string().nullish(),
	Hash: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	NuGetFeedId: z.union([z.string().min(1), z.number().int()]).nullish(),
	NuGetPackageId: z.union([z.string().min(1), z.number().int()]).nullish(),
	PackageId: z.union([z.string().min(1), z.number().int()]).nullish(),
	PackageSizeBytes: numeric.nullish(),
	PackageVersionBuildInformation: jsonObject.nullish(),
	Published: z.string().nullish(),
	ReleaseNotes: z.string().nullish(),
	Summary: z.string().nullish(),
	Title: z.string().nullish(),
	Version: z.string().nullish(),
});
const requestRegisterKubernetesMonitorCommand = z.looseObject({
	InstallationId: z.union([z.string().min(1), z.number().int()]),
	MachineId: z.union([z.string().min(1), z.number().int()]),
	PreserveAuthenticationToken: z.boolean().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseRegisterKubernetesMonitorResponse = z.looseObject({
	CertificateThumbprint: z.string().nullish(),
	Resource: jsonObject.nullish(),
});
const responseGetKubernetesMonitorByIdResponse = z.looseObject({
	Resource: jsonObject.nullish(),
});
const requestBulkDeletePackagesCommand = z.looseObject({
	Ids: z.array(z.string()),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responsePackageNoteListResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Packages: z.array(jsonObject).nullish(),
});
const requestCreateParentEnvironmentCommand = z.looseObject({
	AutomaticDeprovisioningRule: jsonObject.optional(),
	Description: z.string().optional(),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	UseGuidedFailure: z.boolean().optional(),
});
const responseCreateParentEnvironmentResponse = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyParentEnvironmentCommand = z.looseObject({
	AutomaticDeprovisioningRule: jsonObject.optional(),
	Description: z.string().optional(),
	EnvironmentId: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	Slug: z.string().optional(),
	SortOrder: z.number().int().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	UseGuidedFailure: z.boolean().optional(),
});
const responseModifyParentEnvironmentResponse = z.looseObject({
	AutomaticDeprovisioningRule: jsonObject.nullish(),
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Name: z.string().nullish(),
	Slug: z.string().nullish(),
	SortOrder: numeric.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	UseGuidedFailure: z.boolean().nullish(),
});
const responseGetParentEnvironmentResponse = z.looseObject({
	AutomaticDeprovisioningRule: jsonObject.nullish(),
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Name: z.string().nullish(),
	Slug: z.string().nullish(),
	SortOrder: numeric.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	UseGuidedFailure: z.boolean().nullish(),
});
const responseGetProcessTemplateByVersionMaskResponse = z.looseObject({
	ProcessTemplate: jsonObject.nullish(),
	ProcessTemplateVersion: z.string().nullish(),
});
const responseRunbooksDashboardItemResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const responseRunbooksProgressionResource = z.looseObject({
	Environments: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	RunbookRuns: jsonObject.nullish(),
});
const responseProgressionResource = z.looseObject({
	ChannelEnvironments: jsonObject.nullish(),
	Environments: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LifecycleEnvironments: jsonObject.nullish(),
	Links: jsonObject.nullish(),
	Releases: z.array(jsonObject).nullish(),
});
const requestCreateProjectGroupCommand = z.looseObject({
	Description: z.string().optional(),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseProjectGroupResource = z.looseObject({
	Description: z.string().nullish(),
	EnvironmentIds: z.array(z.string()).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	RetentionPolicyId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyProjectGroupCommand = z.looseObject({
	Description: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseProjectResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateProjectCommand = z.looseObject({
	AllowIgnoreChannelRules: z.boolean().optional(),
	AutoCreateRelease: z.boolean().optional(),
	AutoDeployReleaseOverrides: z.array(jsonObject).optional(),
	Clone: z.string().optional(),
	CombineHealthAndSyncStatusInDashboardLiveStatus: z.boolean().optional(),
	DefaultGuidedFailureMode: z
		.enum(['EnvironmentDefault', 'Off', 'On'])
		.optional(),
	DefaultToSkipIfAlreadyInstalled: z.boolean().optional(),
	DeploymentChangesTemplate: z.string().optional(),
	Description: z.string().optional(),
	DiscreteChannelRelease: z.boolean().optional(),
	ExtensionSettings: z.array(jsonObject).optional(),
	ForcePackageDownload: z.boolean().optional(),
	IncludedLibraryVariableSetIds: z.array(z.string()).optional(),
	IsDisabled: z.boolean().optional(),
	LifecycleId: z.union([z.string().min(1), z.number().int()]).optional(),
	Name: z.string(),
	PersistenceSettings: jsonObject.optional(),
	ProjectConnectivityPolicy: jsonObject.optional(),
	ProjectGroupId: z.union([z.string().min(1), z.number().int()]),
	ProjectTags: z.array(z.string()).optional(),
	ReleaseCreationStrategy: jsonObject.optional(),
	ReleaseNotesTemplate: z.string().optional(),
	RetainTenantConnections: z.boolean().optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Templates: z.array(jsonObject).optional(),
	TenantedDeploymentMode: z
		.enum(['Untenanted', 'TenantedOrUntenanted', 'Tenanted'])
		.optional(),
	VersioningStrategy: jsonObject.optional(),
});
const responseProjectResource = z.looseObject({
	AllowIgnoreChannelRules: z.boolean().nullish(),
	AutoCreateRelease: z.boolean().nullish(),
	AutoDeployReleaseOverrides: z.array(jsonObject).nullish(),
	ClonedFromProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	CombineHealthAndSyncStatusInDashboardLiveStatus: z.boolean().nullish(),
	DefaultGuidedFailureMode: z.string().nullish(),
	DefaultPowerShellEdition: z.string().nullish(),
	DefaultToSkipIfAlreadyInstalled: z.boolean().nullish(),
	DeletionRequestedAt: z.string().nullish(),
	DeletionRequestedBy: z.string().nullish(),
	DeploymentChangesTemplate: z.string().nullish(),
	DeploymentProcessId: z.union([z.string().min(1), z.number().int()]).nullish(),
	DeprovisioningRunbookId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	Description: z.string().nullish(),
	DiscreteChannelRelease: z.boolean().nullish(),
	ExtensionSettings: z.array(jsonObject).nullish(),
	ForcePackageDownload: z.boolean().nullish(),
	Icon: jsonObject.nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IncludedLibraryVariableSetIds: z.array(z.string()).nullish(),
	IsBadgesEnabled: z.boolean().nullish(),
	IsDisabled: z.boolean().nullish(),
	IsVersionControlled: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LifecycleId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	PersistenceSettings: jsonObject.nullish(),
	ProjectConnectivityPolicy: jsonObject.nullish(),
	ProjectGroupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ProjectTags: z.array(z.string()).nullish(),
	ProjectTemplateDetails: jsonObject.nullish(),
	ProvisioningRunbookId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	ReleaseCreationStrategy: jsonObject.nullish(),
	ReleaseNotesTemplate: z.string().nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Templates: z.array(jsonObject).nullish(),
	TenantedDeploymentMode: z.string().nullish(),
	VariableSetId: z.union([z.string().min(1), z.number().int()]).nullish(),
	VersioningStrategy: jsonObject.nullish(),
});
const requestModifyProjectCommand = z.looseObject({
	AllowIgnoreChannelRules: z.boolean().optional(),
	AutoCreateRelease: z.boolean().optional(),
	AutoDeployReleaseOverrides: z.array(jsonObject).optional(),
	ChangeDescription: z.string().optional(),
	ClonedFromProjectId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	CombineHealthAndSyncStatusInDashboardLiveStatus: z.boolean().optional(),
	DefaultGuidedFailureMode: z
		.enum(['EnvironmentDefault', 'Off', 'On'])
		.optional(),
	DefaultPowerShellEdition: z.string().optional(),
	DefaultToSkipIfAlreadyInstalled: z.boolean().optional(),
	DeploymentChangesTemplate: z.string().optional(),
	DeprovisioningRunbookId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	Description: z.string().optional(),
	DiscreteChannelRelease: z.boolean().optional(),
	ExtensionSettings: z.array(jsonObject).optional(),
	ForcePackageDownload: z.boolean().optional(),
	IncludedLibraryVariableSetIds: z.array(z.string()).optional(),
	IsBadgesEnabled: z.boolean().optional(),
	IsDisabled: z.boolean().optional(),
	LifecycleId: z.union([z.string().min(1), z.number().int()]).optional(),
	Name: z.string(),
	PersistenceSettings: jsonObject.optional(),
	ProjectConnectivityPolicy: jsonObject.optional(),
	ProjectGroupId: z.union([z.string().min(1), z.number().int()]),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	ProjectTags: z.array(z.string()).optional(),
	ProvisioningRunbookId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	ReleaseCreationStrategy: jsonObject.optional(),
	ReleaseNotesTemplate: z.string().optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Templates: z.array(jsonObject).optional(),
	TenantedDeploymentMode: z
		.enum(['Untenanted', 'TenantedOrUntenanted', 'Tenanted'])
		.optional(),
	VersioningStrategy: jsonObject.optional(),
});
const responseGetProjectSummaryInDatabaseResponse = z.looseObject({
	HasBeenSuccessfullyDeployed: z.boolean().nullish(),
	HasDeploymentProcess: z.boolean().nullish(),
	HasRunbooks: z.boolean().nullish(),
});
const responseProjectTriggerResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateProjectTriggerCommand = z.looseObject({
	Action: jsonObject,
	Description: z.string().optional(),
	Filter: jsonObject,
	IsDisabled: z.boolean().optional(),
	Name: z.string(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseProjectTriggerResource = z.looseObject({
	Action: jsonObject.nullish(),
	Description: z.string().nullish(),
	Filter: jsonObject.nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsDisabled: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyProjectTriggerCommand = z.looseObject({
	Action: jsonObject.optional(),
	Description: z.string().optional(),
	Filter: jsonObject.optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	IsDisabled: z.boolean().optional(),
	Name: z.string().optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseProxyResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateProxyCommand = z.looseObject({
	Host: z.string(),
	Name: z.string(),
	Password: jsonObject.optional(),
	Port: z.number().int().min(0).max(65535),
	ProxyType: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Username: z.string().optional(),
});
const responseProxyResource = z.looseObject({
	Host: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	Port: numeric.nullish(),
	ProxyType: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Username: z.string().nullish(),
});
const requestModifyProxyCommand = z.looseObject({
	Host: z.string(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	Password: jsonObject.optional(),
	Port: z.number().int().min(0).max(65535),
	ProxyType: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Username: z.string().optional(),
});
const responseReleaseResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateReleaseCommandV1 = z.looseObject({
	ChannelName: z.string().optional(),
	CustomFields: jsonObject.optional(),
	GitCommit: z.string().optional(),
	GitRef: z.string().optional(),
	GitResources: z.array(z.string()).optional(),
	IgnoreChannelRules: z.boolean().optional(),
	IgnoreIfAlreadyExists: z.boolean().optional(),
	PackagePrerelease: z.string().optional(),
	Packages: z.array(z.string()).optional(),
	PackageVersion: z.string().optional(),
	ProjectName: z.string(),
	ReleaseNotes: z.string().optional(),
	ReleaseVersion: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	SpaceIdOrName: z.string(),
});
const responseCreateReleaseResponseV1 = z.looseObject({
	ReleaseId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ReleaseVersion: z.string().nullish(),
});
const requestModifyReleaseCommand = z.looseObject({
	ChannelId: z.union([z.string().min(1), z.number().int()]),
	CustomFields: jsonObject.optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	IgnoreChannelRules: z.boolean().optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	ReleaseNotes: z.string().optional(),
	SelectedGitResources: z.array(jsonObject).optional(),
	SelectedPackages: z.array(jsonObject).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Version: z.string(),
});
const responseReleaseResource = z.looseObject({
	Assembled: z.string().nullish(),
	BuildInformation: z.array(jsonObject).nullish(),
	ChannelId: z.union([z.string().min(1), z.number().int()]).nullish(),
	CustomFields: jsonObject.nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IgnoreChannelRules: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LibraryVariableSetSnapshotIds: z.array(z.string()).nullish(),
	Links: jsonObject.nullish(),
	ProjectDeploymentProcessSnapshotId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ProjectVariableSetSnapshotId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	ReleaseNotes: z.string().nullish(),
	SelectedGitResources: z.array(jsonObject).nullish(),
	SelectedPackages: z.array(jsonObject).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Version: z.string().nullish(),
	VersionControlReference: jsonObject.nullish(),
});
const responseDefectResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateReleaseDefectCommand = z.looseObject({
	Description: z.string(),
	ReleaseId: z.union([z.string().min(1), z.number().int()]),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Status: z.string().optional(),
});
const responseDefectResource = z.looseObject({
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Status: z.string().nullish(),
});
const responseDeploymentResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const responseGetMissingPackagesForReleaseResponse = z.looseObject({
	Packages: z.array(jsonObject).nullish(),
});
const responseLifecycleProgressionResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	NextDeployments: z.array(z.string()).nullish(),
	NextDeploymentsMinimumRequired: numeric.nullish(),
	Phases: z.array(jsonObject).nullish(),
});
const requestUpdateReleaseNotesCommand = z.looseObject({
	ReleaseId: z.union([z.string().min(1), z.number().int()]),
	ReleaseNotes: z.string(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const requestUpdateReleaseVariablesSnapshotCommandV1 = z.looseObject({
	ReleaseId: z.union([z.string().min(1), z.number().int()]),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	VariableSnapshotConcurrencyToken: z.string().optional(),
});
const responseSpaceDefaultRetentionPolicyResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Name: z.string().nullish(),
	RetentionType: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyDefaultRetentionPolicyCommand = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]),
	RetentionType: z.string(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseRunbookProcessResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const responseRunbookProcessResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastSnapshotId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Links: jsonObject.nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	RunbookId: z.union([z.string().min(1), z.number().int()]).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Steps: z.array(jsonObject).nullish(),
	Version: numeric.nullish(),
});
const requestModifyRunbookProcessInDatabaseCommand = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).optional(),
	LastModifiedBy: z.string().optional(),
	LastModifiedOn: z.string().optional(),
	LastSnapshotId: z.union([z.string().min(1), z.number().int()]).optional(),
	Links: jsonObject.optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).optional(),
	RunbookId: z.union([z.string().min(1), z.number().int()]).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	Version: z.number().int(),
});
const responseRunbookSnapshotTemplateResource = z.looseObject({
	GitResources: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	NextNameIncrement: z.string().nullish(),
	Packages: z.array(jsonObject).nullish(),
	RunbookId: z.union([z.string().min(1), z.number().int()]).nullish(),
	RunbookProcessId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const responseRunbookRunResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateRunbookRunCommand = z.looseObject({
	ChangeRequestSettings: z.array(jsonObject).optional(),
	Comments: z.string().optional(),
	DebugMode: z.string().optional(),
	EnvironmentId: z.union([z.string().min(1), z.number().int()]),
	ExcludedMachineIds: z.array(z.string()).optional(),
	ExcludedTargetTagIds: z.array(z.string()).optional(),
	FailTargetDiscovery: z.boolean().optional(),
	ForcePackageDownload: z.boolean().optional(),
	FormValues: jsonObject.optional(),
	Priority: z.string().optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).optional(),
	QueueTime: z.string().optional(),
	QueueTimeExpiry: z.string().optional(),
	RunbookId: z.union([z.string().min(1), z.number().int()]),
	RunbookSnapshotId: z.union([z.string().min(1), z.number().int()]),
	SkipActions: z.array(z.string()).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	SpecificMachineIds: z.array(z.string()).optional(),
	SpecificTargetTagIds: z.array(z.string()).optional(),
	TenantId: z.union([z.string().min(1), z.number().int()]).optional(),
	UseGuidedFailure: z.boolean().optional(),
});
const responseRunbookRunResource = z.looseObject({
	ChangeRequestSettings: z.array(jsonObject).nullish(),
	Comments: z.string().nullish(),
	Created: z.string().nullish(),
	DebugMode: z.string().nullish(),
	DeployedBy: z.string().nullish(),
	DeployedByActorType: z.string().nullish(),
	DeployedById: z.union([z.string().min(1), z.number().int()]).nullish(),
	DeployedToMachineIds: z.array(z.string()).nullish(),
	EnvironmentId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ExcludedMachineIds: z.array(z.string()).nullish(),
	ExcludedTargetTagIds: z.array(z.string()).nullish(),
	ExecutionPlanLogContext: jsonObject.nullish(),
	FailTargetDiscovery: z.boolean().nullish(),
	FailureEncountered: z.boolean().nullish(),
	ForcePackageDownload: z.boolean().nullish(),
	FormValues: jsonObject.nullish(),
	FrozenRunbookProcessId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	ManifestVariableSetId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	Name: z.string().nullish(),
	Priority: z.string().nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	QueueTime: z.string().nullish(),
	QueueTimeExpiry: z.string().nullish(),
	RunbookId: z.union([z.string().min(1), z.number().int()]).nullish(),
	RunbookName: z.string().nullish(),
	RunbookSnapshotId: z.union([z.string().min(1), z.number().int()]).nullish(),
	SkipActions: z.array(z.string()).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	SpecificMachineIds: z.array(z.string()).nullish(),
	SpecificTargetTagIds: z.array(z.string()).nullish(),
	TaskId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TenantId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TentacleRetentionPeriod: jsonObject.nullish(),
	UseGuidedFailure: z.boolean().nullish(),
});
const requestCreateRunbookRunCommandV1 = z.looseObject({
	DebugMode: z.string().optional(),
	DeploymentFreezeNames: z.array(z.string()).optional(),
	DeploymentFreezeOverrideReason: z.string().optional(),
	EnvironmentNames: z.array(z.string()),
	ExcludedMachineNames: z.array(z.string()).optional(),
	ExcludedTargetTagNames: z.array(z.string()).optional(),
	ForcePackageDownload: z.boolean().optional(),
	NoRunAfter: z.string().optional(),
	Priority: z.string().optional(),
	ProjectName: z.string(),
	RunAt: z.string().optional(),
	RunbookName: z.string(),
	SkipStepNames: z.array(z.string()).optional(),
	Snapshot: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	SpaceIdOrName: z.string(),
	SpecificMachineNames: z.array(z.string()).optional(),
	SpecificTargetTagNames: z.array(z.string()).optional(),
	Tenants: z.array(z.string()).optional(),
	TenantTags: z.array(z.string()).optional(),
	UseGuidedFailure: z.boolean().optional(),
	Variables: jsonObject.optional(),
});
const responseCreateRunbookRunResponseV1 = z.looseObject({
	RunbookRunServerTasks: z.array(jsonObject).nullish(),
});
const responseRunbookResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateOrCloneRunbookInDatabaseCommand = z.looseObject({
	AgentAccess: z.enum(['Allowed', 'Blocked']).optional(),
	Clone: z.string().optional(),
	ConnectivityPolicy: jsonObject.optional(),
	DefaultGuidedFailureMode: z
		.enum(['EnvironmentDefault', 'Off', 'On'])
		.optional(),
	Description: z.string().optional(),
	Environments: z.array(z.string()).optional(),
	EnvironmentScope: z
		.enum(['All', 'Specified', 'FromProjectLifecycles'])
		.optional(),
	ForcePackageDownload: z.boolean().optional(),
	MultiTenancyMode: z
		.enum(['Untenanted', 'TenantedOrUntenanted', 'Tenanted'])
		.optional(),
	Name: z.string(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	PublishedRunbookSnapshotId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	RunbookProcessId: z.union([z.string().min(1), z.number().int()]).optional(),
	RunbookTags: z.array(z.string()).optional(),
	RunRetentionPolicy: jsonObject,
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseRunbookResource = z.looseObject({
	AgentAccess: z.string().nullish(),
	CancelQueuedTasks: z.boolean().nullish(),
	CancelRunningTasks: z.boolean().nullish(),
	ConnectivityPolicy: jsonObject.nullish(),
	DefaultGuidedFailureMode: z.string().nullish(),
	Description: z.string().nullish(),
	Environments: z.array(z.string()).nullish(),
	EnvironmentScope: z.string().nullish(),
	FailTargetDiscovery: z.boolean().nullish(),
	ForcePackageDownload: z.boolean().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	MultiTenancyMode: z.string().nullish(),
	Name: z.string().nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	PublishedRunbookSnapshotId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	RunbookProcessId: z.union([z.string().min(1), z.number().int()]).nullish(),
	RunbookTags: z.array(z.string()).nullish(),
	RunRetentionPolicy: jsonObject.nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyRunbookInDatabaseCommand = z.looseObject({
	AgentAccess: z.enum(['Allowed', 'Blocked']).optional(),
	CancelQueuedTasks: z.boolean().optional(),
	CancelRunningTasks: z.boolean().optional(),
	ConnectivityPolicy: jsonObject.optional(),
	DefaultGuidedFailureMode: z
		.enum(['EnvironmentDefault', 'Off', 'On'])
		.optional(),
	Description: z.string().optional(),
	Environments: z.array(z.string()).optional(),
	EnvironmentScope: z
		.enum(['All', 'Specified', 'FromProjectLifecycles'])
		.optional(),
	FailTargetDiscovery: z.boolean().optional(),
	ForcePackageDownload: z.boolean().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	MultiTenancyMode: z
		.enum(['Untenanted', 'TenantedOrUntenanted', 'Tenanted'])
		.optional(),
	Name: z.string(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	PublishedRunbookSnapshotId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	RunbookProcessId: z.union([z.string().min(1), z.number().int()]).optional(),
	RunbookTags: z.array(z.string()).optional(),
	RunRetentionPolicy: jsonObject,
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseRunbookRunTemplateResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsGitResourceModified: z.boolean().nullish(),
	IsLibraryVariableSetModified: z.boolean().nullish(),
	IsRunbookProcessModified: z.boolean().nullish(),
	IsVariableSetModified: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	PromoteTo: z.array(jsonObject).nullish(),
	TenantPromotions: z.array(jsonObject).nullish(),
});
const requestRunRunbookCommandV1 = z.looseObject({
	ChangeRequestSettings: z.array(jsonObject).optional(),
	Comments: z.string().optional(),
	DebugMode: z.string().optional(),
	EnvironmentId: z.union([z.string().min(1), z.number().int()]).optional(),
	EnvironmentIds: z.array(z.string()).optional(),
	ExcludedMachineIds: z.array(z.string()).optional(),
	ExcludedTargetTagIds: z.array(z.string()).optional(),
	FailTargetDiscovery: z.boolean().optional(),
	ForcePackageDownload: z.boolean().optional(),
	FormValues: jsonObject.optional(),
	Priority: z.string().optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).optional(),
	QueueTime: z.string().optional(),
	QueueTimeExpiry: z.string().optional(),
	RunbookId: z.union([z.string().min(1), z.number().int()]),
	RunbookSnapshotNameOrId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	SkipActions: z.array(z.string()).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	SpecificMachineIds: z.array(z.string()).optional(),
	SpecificTargetTagIds: z.array(z.string()).optional(),
	TenantId: z.union([z.string().min(1), z.number().int()]).optional(),
	TenantIds: z.array(z.string()).optional(),
	TenantTagNames: z.array(z.string()).optional(),
	UseDefaultSnapshot: z.boolean().optional(),
	UseGuidedFailure: z.boolean().optional(),
});
const responseRunbookSnapshotResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateRunbookSnapshotCommand = z.looseObject({
	Name: z.string(),
	Notes: z.string().optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	Publish: z.string().optional(),
	RunbookId: z.union([z.string().min(1), z.number().int()]),
	SelectedGitResources: z.array(jsonObject).optional(),
	SelectedPackages: z.array(jsonObject).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseRunbookSnapshotResource = z.looseObject({
	Assembled: z.string().nullish(),
	FrozenProjectVariableSetId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	FrozenRunbookProcessId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	GitReference: jsonObject.nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LibraryVariableSetSnapshotIds: z.array(z.string()).nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	Notes: z.string().nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ProjectVariableSetSnapshotId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	RunbookId: z.union([z.string().min(1), z.number().int()]).nullish(),
	SelectedGitResources: z.array(jsonObject).nullish(),
	SelectedPackages: z.array(jsonObject).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyRunbookSnapshotCommand = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	Notes: z.string().optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).optional(),
	SelectedGitResources: z.array(jsonObject).optional(),
	SelectedPackages: z.array(jsonObject).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const requestRefreshRunbookSnapshotVariablesCommand = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]),
	ProjectId: z.union([z.string().min(1), z.number().int()]).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	VariableSnapshotConcurrencyToken: z.string().optional(),
});
const responseScopedUserRoleResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateScopedUserRoleCommand = z.looseObject({
	EnvironmentIds: z.array(z.string()).optional(),
	ProjectGroupIds: z.array(z.string()).optional(),
	ProjectIds: z.array(z.string()).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	TeamId: z.union([z.string().min(1), z.number().int()]),
	TenantIds: z.array(z.string()).optional(),
	UserRoleId: z.union([z.string().min(1), z.number().int()]),
});
const responseScopedUserRoleResource = z.looseObject({
	EnvironmentIds: z.array(z.string()).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	ProjectGroupIds: z.array(z.string()).nullish(),
	ProjectIds: z.array(z.string()).nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TeamId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TenantIds: z.array(z.string()).nullish(),
	UserRoleId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyScopedUserRoleCommand = z.looseObject({
	EnvironmentIds: z.array(z.string()).optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	ProjectGroupIds: z.array(z.string()).optional(),
	ProjectIds: z.array(z.string()).optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	TeamId: z.union([z.string().min(1), z.number().int()]),
	TenantIds: z.array(z.string()).optional(),
	UserRoleId: z.union([z.string().min(1), z.number().int()]),
});
const responseSubscriptionResourceCollection = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Items: z.array(jsonObject).nullish(),
	ItemsPerPage: numeric.nullish(),
	ItemType: z.string().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastPageNumber: numeric.nullish(),
	Links: jsonObject.nullish(),
	NumberOfPages: numeric.nullish(),
	TotalResults: numeric.nullish(),
});
const requestCreateSubscriptionCommand = z.looseObject({
	EventNotificationSubscription: jsonObject,
	IsDisabled: z.boolean().optional(),
	Name: z.string(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseSubscriptionResource = z.looseObject({
	EventNotificationSubscription: jsonObject.nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsDisabled: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Type: z.string().nullish(),
});
const requestModifySubscriptionCommand = z.looseObject({
	EventNotificationSubscription: jsonObject,
	Id: z.union([z.string().min(1), z.number().int()]),
	IsDisabled: z.boolean().optional(),
	Name: z.string(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Type: z.enum(['Event']).optional(),
});
const requestCreateTagSetCommand = z.looseObject({
	Description: z.string().optional(),
	Name: z.string(),
	Scopes: z.array(z.string()).optional(),
	SortOrder: z.number().int().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Tags: z.array(jsonObject).optional(),
	Type: z.string().optional(),
});
const responseTagSetResource = z.looseObject({
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsSystem: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	Scopes: z.array(z.string()).nullish(),
	SortOrder: numeric.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Tags: z.array(jsonObject).nullish(),
	Type: z.string().nullish(),
});
const requestModifyTagSetCommand = z.looseObject({
	Description: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	Name: z.string(),
	Scopes: z.array(z.string()).optional(),
	SortOrder: z.number().int().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Tags: z.array(jsonObject).optional(),
	Type: z.string().optional(),
});
const requestCreateServerTaskCommand = z.looseObject({
	Arguments: jsonObject.optional(),
	Description: z.string(),
	Name: z.string(),
	QueueTimeExpiry: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	Weight: z.number().optional(),
});
const responseTaskResource = z.looseObject({
	Arguments: jsonObject.nullish(),
	CanRerun: z.boolean().nullish(),
	Completed: z.string().nullish(),
	CompletedTime: z.string().nullish(),
	Description: z.string().nullish(),
	Duration: z.string().nullish(),
	ErrorMessage: z.string().nullish(),
	EstimatedRemainingQueueDurationSeconds: numeric.nullish(),
	FinishedSuccessfully: z.boolean().nullish(),
	HasBeenPickedUpByProcessor: z.boolean().nullish(),
	HasPendingInterruptions: z.boolean().nullish(),
	HasPendingPreconditions: z.boolean().nullish(),
	HasWarningsOrErrors: z.boolean().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsCompleted: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LastUpdatedTime: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	PendingInterruptionTypes: z.array(z.string()).nullish(),
	PendingPreconditionTypes: z.array(z.string()).nullish(),
	ProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	QueueTime: z.string().nullish(),
	QueueTimeExpiry: z.string().nullish(),
	ServerNode: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	StartTime: z.string().nullish(),
	State: z.string().nullish(),
});
const responseTaskDetailsResource = z.looseObject({
	ActivityLogs: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	PhysicalLogSize: numeric.nullish(),
	Progress: jsonObject.nullish(),
	Task: jsonObject.nullish(),
});
const requestModifyServerTaskStateCommand = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]),
	Reason: z.string(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	State: z.enum([
		'Queued',
		'Executing',
		'Failed',
		'Canceled',
		'TimedOut',
		'Success',
		'Cancelling',
	]),
});
const requestGetTeamMembershipPreviewRequest = z.looseObject({
	Description: z.string().optional(),
	ExternalSecurityGroups: z.array(jsonObject),
	Id: z.union([z.string().min(1), z.number().int()]).optional(),
	MemberUserIds: z.array(z.string()),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const requestCreateTeamCommand = z.looseObject({
	Description: z.string().optional(),
	ExternalSecurityGroups: z.array(jsonObject),
	MemberUserIds: z.array(z.string()),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const responseTeamResource = z.looseObject({
	CanBeDeleted: z.boolean().nullish(),
	CanBeRenamed: z.boolean().nullish(),
	CanChangeMembers: z.boolean().nullish(),
	CanChangeRoles: z.boolean().nullish(),
	Description: z.string().nullish(),
	ExternalSecurityGroups: z.array(jsonObject).nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	MemberUserIds: z.array(z.string()).nullish(),
	Name: z.string().nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestModifyTeamCommand = z.looseObject({
	Description: z.string().optional(),
	ExternalSecurityGroups: z.array(jsonObject).optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	MemberUserIds: z.array(z.string()).optional(),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const requestCreateTenantCommand = z.looseObject({
	Clone: z.string().optional(),
	Description: z.string().optional(),
	IsDisabled: z.boolean().optional(),
	Name: z.string(),
	ProjectEnvironments: jsonObject.optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantTags: z.array(z.string()).optional(),
});
const responseTenantResource = z.looseObject({
	ClonedFromTenantId: z.union([z.string().min(1), z.number().int()]).nullish(),
	CustomFields: z.array(z.string()).nullish(),
	Description: z.string().nullish(),
	Icon: jsonObject.nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsDisabled: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	ProjectEnvironments: jsonObject.nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TenantTags: z.array(z.string()).nullish(),
});
const responseMultiTenancyStatusResource = z.looseObject({
	Enabled: z.boolean().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
});
const requestModifyTenantCommand = z.looseObject({
	Description: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	IsDisabled: z.boolean().optional(),
	Name: z.string(),
	ProjectEnvironments: jsonObject.optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantTags: z.array(z.string()).optional(),
});
const responseTenantVariableResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	LibraryVariables: jsonObject.nullish(),
	Links: jsonObject.nullish(),
	ProjectVariables: jsonObject.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TenantId: z.union([z.string().min(1), z.number().int()]).nullish(),
	TenantName: z.string().nullish(),
});
const requestModifyVariablesByTenantIdCommand = z.looseObject({
	ConcurrencyToken: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	LibraryVariables: jsonObject.optional(),
	ProjectVariables: jsonObject.optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantName: z.string().optional(),
});
const responseGetCommonVariablesByTenantIdResponse = z.looseObject({
	MissingVariables: z.array(jsonObject).nullish(),
	TenantId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Variables: z.array(jsonObject).nullish(),
});
const requestModifyCommonVariablesByTenantIdCommand = z.looseObject({
	ConcurrencyToken: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantId: z.union([z.string().min(1), z.number().int()]),
	Variables: z.array(jsonObject),
});
const responseModifyCommonVariablesByTenantIdResponse = z.looseObject({
	TenantId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Variables: z.array(jsonObject).nullish(),
});
const responseGetProjectVariablesByTenantIdResponse = z.looseObject({
	MissingVariables: z.array(jsonObject).nullish(),
	TenantId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Variables: z.array(jsonObject).nullish(),
});
const requestModifyProjectVariablesByTenantIdCommand = z.looseObject({
	ConcurrencyToken: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	TenantId: z.union([z.string().min(1), z.number().int()]),
	Variables: z.array(jsonObject),
});
const responseModifyProjectVariablesByTenantIdResponse = z.looseObject({
	TenantId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Variables: z.array(jsonObject).nullish(),
});
const responseUserPermissionSetResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsPermissionsComplete: z.boolean().nullish(),
	IsTeamsComplete: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	SpacePermissions: jsonObject.nullish(),
	SystemPermissions: z.array(z.string()).nullish(),
	Teams: z.array(jsonObject).nullish(),
});
const responseProjectVariablesResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	OwnerId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ScopeValues: jsonObject.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Variables: z.array(jsonObject).nullish(),
	Version: numeric.nullish(),
});
const requestModifyProjectVariableSetInDatabaseCommand = z.looseObject({
	ChangeDescription: z.string().optional(),
	ProjectId: z.union([z.string().min(1), z.number().int()]),
	ScopeValues: jsonObject,
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	Variables: z.array(jsonObject),
	Version: z.number().int().optional(),
});
const responseVariableSetResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	OwnerId: z.union([z.string().min(1), z.number().int()]).nullish(),
	ScopeValues: jsonObject.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Variables: z.array(jsonObject).nullish(),
	Version: numeric.nullish(),
});
const requestModifyVariableSetCommand = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).optional(),
	LastModifiedBy: z.string().optional(),
	LastModifiedOn: z.string().optional(),
	Links: jsonObject.optional(),
	OwnerId: z.union([z.string().min(1), z.number().int()]).optional(),
	ScopeValues: jsonObject.optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	Variables: z.array(jsonObject).optional(),
	Version: z.number().int().optional(),
});
const requestCreateWorkerPoolCommand = z.looseObject({
	Description: z.string().optional(),
	IsDefault: z.boolean().optional(),
	Name: z.string(),
	Slug: z.string().optional(),
	SortOrder: z.number().int().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	WorkerPoolType: z.enum(['StaticWorkerPool', 'DynamicWorkerPool']),
	WorkerType: z.string().optional(),
});
const responseWorkerPoolResource = z.looseObject({
	CanAddWorkers: z.boolean().nullish(),
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsDefault: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	Name: z.string().nullish(),
	Slug: z.string().nullish(),
	SortOrder: numeric.nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	WorkerPoolType: z.string().nullish(),
});
const responseWorkerPoolDynamicWorkerTypesResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Links: jsonObject.nullish(),
	WorkerTypes: z.array(jsonObject).nullish(),
});
const responseWorkerPoolsSummaryResource = z.looseObject({
	MachineEndpointSummaries: jsonObject.nullish(),
	MachineHealthStatusSummaries: jsonObject.nullish(),
	MachineIdsForCalamariUpgrade: z.array(z.string()).nullish(),
	MachineIdsForTentacleUpgrade: z.array(z.string()).nullish(),
	TentacleUpgradesRequired: z.boolean().nullish(),
	TotalDisabledMachines: numeric.nullish(),
	TotalMachines: numeric.nullish(),
	WorkerPoolSummaries: z.array(jsonObject).nullish(),
});
const responseWorkerPoolSupportedTypesResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	Links: jsonObject.nullish(),
	SupportedPoolTypes: z.array(z.string()).nullish(),
});
const requestModifyWorkerPoolCommand = z.looseObject({
	Description: z.string().optional(),
	Id: z.union([z.string().min(1), z.number().int()]),
	IsDefault: z.boolean(),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	WorkerType: z.string().optional(),
});
const requestCreateWorkerCommand = z.looseObject({
	Endpoint: jsonObject,
	IsDisabled: z.boolean(),
	MachinePolicyId: z.union([z.string().min(1), z.number().int()]).optional(),
	Name: z.string(),
	SkipInitialHealthCheck: z.boolean().optional(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	WorkerPoolIds: z.array(z.string()),
});
const responseWorkerResource = z.looseObject({
	Architecture: z.string().nullish(),
	Endpoint: jsonObject.nullish(),
	HasLatestCalamari: z.boolean().nullish(),
	HealthStatus: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsDisabled: z.boolean().nullish(),
	IsInProcess: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	MachinePolicyId: z.union([z.string().min(1), z.number().int()]).nullish(),
	Name: z.string().nullish(),
	OperatingSystem: z.string().nullish(),
	OperatingSystemVersion: z.string().nullish(),
	ShellName: z.string().nullish(),
	ShellVersion: z.string().nullish(),
	SkipInitialHealthCheck: z.boolean().nullish(),
	Slug: z.string().nullish(),
	SpaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	StatusSummary: z.string().nullish(),
	Thumbprint: z.string().nullish(),
	Uri: z.string().nullish(),
	WorkerPoolIds: z.array(z.string()).nullish(),
});
const responseGetWorkersResponseV2 = z.looseObject({
	WorkerCountPerHealthStatus: jsonObject.nullish(),
	Workers: jsonObject.nullish(),
});
const requestModifyWorkerCommand = z.looseObject({
	Endpoint: jsonObject,
	Id: z.union([z.string().min(1), z.number().int()]),
	IsDisabled: z.boolean(),
	MachinePolicyId: z.union([z.string().min(1), z.number().int()]).optional(),
	Name: z.string(),
	Slug: z.string().optional(),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
	WorkerPoolIds: z.array(z.string()),
});
const responseGetWorkerTaskLeasesResponse = z.looseObject({
	WorkerTaskLeases: jsonObject.nullish(),
});
const requestModifySpaceIconCommand = z.looseObject({
	IconColor: z.string(),
	IconId: z.union([z.string().min(1), z.number().int()]),
	SpaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseServerStatusResource = z.looseObject({
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsDatabaseEncrypted: z.boolean().nullish(),
	IsInMaintenanceMode: z.boolean().nullish(),
	IsMajorMinorUpgrade: z.boolean().nullish(),
	IsPotentialClone: z.boolean().nullish(),
	IsUpgradeAvailable: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
	MaintenanceExpires: z.string().nullish(),
	MaximumAvailableVersion: z.string().nullish(),
	MaximumAvailableVersionCoveredByLicense: z.string().nullish(),
});
const responseServerDocumentCounts = z.looseObject({
	Global: jsonObject.nullish(),
	Infrastructure: jsonObject.nullish(),
	Library: jsonObject.nullish(),
	Project: jsonObject.nullish(),
});
const responseServerStatusHealthResource = z.looseObject({
	Description: z.string().nullish(),
	Id: z.union([z.string().min(1), z.number().int()]).nullish(),
	IsCompliantWithLicense: z.boolean().nullish(),
	IsEntireClusterDrainingTasks: z.boolean().nullish(),
	IsEntireClusterReadOnly: z.boolean().nullish(),
	IsOperatingNormally: z.boolean().nullish(),
	LastModifiedBy: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Links: jsonObject.nullish(),
});

export const octopusdeployEndpointInputSchemas = {
	'users.current': z.strictObject({}),
	'actionTemplates.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'actionTemplates.get': z.strictObject({ spaceId: id, id: id }),
	'artifacts.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'artifacts.get': z.strictObject({ spaceId: id, id: id }),
	'certificates.list': z.strictObject({
		spaceId: id,
		archived: z.boolean().optional(),
		firstResult: z.string().optional(),
		ids: z.string().optional(),
		orderBy: z.string().optional(),
		partialName: z.string().optional(),
		search: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		tenant: z.string().optional(),
	}),
	'certificates.get': z.strictObject({ spaceId: id, id: id }),
	'deploymentprocesses.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'deploymentprocesses.get': z.strictObject({ spaceId: id, id: id }),
	'deployments.list': z.strictObject({
		spaceId: id,
		channels: z.array(id).optional(),
		environments: z.array(id).optional(),
		ids: z.array(id).optional(),
		partialName: id.optional(),
		projects: z.array(id).optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
		taskState: id.optional(),
		tenants: z.array(id).optional(),
	}),
	'deployments.get': z.strictObject({ spaceId: id, id: id }),
	'machines.list': z.strictObject({
		spaceId: id,
		commStyles: z.array(z.string()).optional(),
		deploymentTargetTypes: z.array(z.string()).optional(),
		environmentIds: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		name: z.string().optional(),
		operatingSystemNames: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		roles: z.array(z.string()).optional(),
		shellNames: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		targetTags: z.array(z.string()).optional(),
		tenantIds: z.array(z.string()).optional(),
		tenantTags: z.array(z.string()).optional(),
	}),
	'machines.get': z.strictObject({ spaceId: id, id: id }),
	'environments.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'environments.get': z.strictObject({ spaceId: id, id: id }),
	'feeds.list': z.strictObject({
		spaceId: id,
		feedType: z.array(id).optional(),
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'feeds.get': z.strictObject({ spaceId: id, id: id }),
	'interruptions.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'interruptions.get': z.strictObject({ spaceId: id, id: id }),
	'libraryVariableSets.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'libraryVariableSets.get': z.strictObject({ spaceId: id, id: id }),
	'lifecycles.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'lifecycles.get': z.strictObject({ spaceId: id, id: id }),
	'machinePolicies.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'machinePolicies.get': z.strictObject({ spaceId: id, id: id }),
	'packages.list': z.strictObject({
		spaceId: id,
		filter: z.string().optional(),
		includeNotes: z.boolean().optional(),
		includeWorkItems: z.boolean().optional(),
		latest: z.boolean().optional(),
		nuGetPackageId: z.union([z.string().min(1), z.number().int()]).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'packages.get': z.strictObject({ spaceId: id, id: id }),
	'projectGroups.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'projectGroups.get': z.strictObject({ spaceId: id, id: id }),
	'projects.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'projects.get': z.strictObject({ spaceId: id, projectId: id }),
	'projectTriggers.list': z.strictObject({
		spaceId: id,
		runbooks: z.array(id).optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'projectTriggers.get': z.strictObject({ spaceId: id, id: id }),
	'releases.list': z.strictObject({
		spaceId: id,
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'releases.get': z.strictObject({ spaceId: id, id: id }),
	'runbookRuns.list': z.strictObject({
		spaceId: id,
		environments: z.array(id).optional(),
		ids: z.array(id).optional(),
		partialName: id.optional(),
		projects: z.array(id).optional(),
		runbooks: z.array(id).optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
		taskState: id.optional(),
		tenants: z.array(id).optional(),
	}),
	'runbookRuns.get': z.strictObject({ spaceId: id, id: id }),
	'runbooks.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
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
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'spaces.get': z.strictObject({ id: id }),
	'tagSets.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		scopes: z.array(id).optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
		types: z.array(id).optional(),
	}),
	'tagSets.get': z.strictObject({ spaceId: id, id: id }),
	'tasks.list': z.strictObject({
		spaceId: id,
		active: z.boolean().optional(),
		batch: z.string().optional(),
		description: z.string().optional(),
		environment: z.string().optional(),
		fromCompletedDate: z.string().optional(),
		fromQueueDate: z.string().optional(),
		fromStartDate: z.string().optional(),
		hasPendingInterruptions: z.boolean().optional(),
		hasPendingPreconditions: z.boolean().optional(),
		hasWarningsOrErrors: z.boolean().optional(),
		ids: z.array(z.string()).optional(),
		name: z.array(z.string()).optional(),
		node: z.string().optional(),
		partialName: z.string().optional(),
		project: z.string().optional(),
		runbook: z.string().optional(),
		running: z.boolean().optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		states: z.array(z.string()).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		tenant: z.string().optional(),
		tenantTag: z.string().optional(),
		toCompletedDate: z.string().optional(),
		toQueueDate: z.string().optional(),
		toStartDate: z.string().optional(),
	}),
	'tasks.get': z.strictObject({ spaceId: id, id: id }),
	'teams.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'teams.get': z.strictObject({ spaceId: id, id: id }),
	'tenants.list': z.strictObject({
		spaceId: id,
		clonedFromTenantId: z
			.union([z.string().min(1), z.number().int()])
			.optional(),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		name: z.string().optional(),
		partialName: z.string().optional(),
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		tags: z.array(z.string()).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'tenants.get': z.strictObject({ spaceId: id, id: id }),
	'users.list': z.strictObject({
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'users.get': z.strictObject({ id: id }),
	'workerPools.list': z.strictObject({
		spaceId: id,
		ids: z.array(id).optional(),
		name: id.optional(),
		partialName: id.optional(),
		skip: z.number().int().nonnegative().optional(),
		take: z.number().int().nonnegative().optional(),
	}),
	'workerPools.get': z.strictObject({ spaceId: id, id: id }),
	'workers.list': z.strictObject({
		spaceId: id,
		commStyles: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		name: z.string().optional(),
		operatingSystemNames: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		shellNames: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		workerPoolIds: z.array(z.string()).optional(),
	}),
	'workers.get': z.strictObject({ spaceId: id, id: id }),
	'deployments.create': z.strictObject({
		spaceId: id,
		body: z.strictObject({
			ChangeRequestSettings: z.array(jsonObject).optional(),
			Changes: z.array(jsonObject).optional(),
			ChangesMarkdown: z.string().optional(),
			ChannelId: z.union([z.string().min(1), z.number().int()]).optional(),
			Comments: z.string().optional(),
			Created: z.string().optional(),
			DebugMode: z.string().optional(),
			DeployedBy: z.string().optional(),
			DeployedByActorType: z
				.enum(['Unknown', 'System', 'User', 'Agent', 'ServiceAccount'])
				.optional(),
			DeployedById: z.union([z.string().min(1), z.number().int()]).optional(),
			DeployedToMachineIds: z.array(z.string()).optional(),
			DeploymentProcessId: z
				.union([z.string().min(1), z.number().int()])
				.optional(),
			EnvironmentId: z.union([z.string().min(1), z.number().int()]),
			ExcludedMachineIds: z.array(z.string()).optional(),
			ExcludedTargetTagIds: z.array(z.string()).optional(),
			ExecutionPlanLogContext: jsonObject.optional(),
			FailTargetDiscovery: z.boolean().optional(),
			FailureEncountered: z.boolean().optional(),
			ForcePackageDownload: z.boolean().optional(),
			ForcePackageRedeployment: z.boolean().optional(),
			FormValues: jsonObject.optional(),
			Id: z.union([z.string().min(1), z.number().int()]).optional(),
			LastModifiedBy: z.string().optional(),
			LastModifiedOn: z.string().optional(),
			Links: jsonObject.optional(),
			ManifestVariableSetId: z
				.union([z.string().min(1), z.number().int()])
				.optional(),
			Name: z.string().optional(),
			Priority: z.string().optional(),
			ProjectId: z.union([z.string().min(1), z.number().int()]).optional(),
			QueueTime: z.string().optional(),
			QueueTimeExpiry: z.string().optional(),
			ReleaseId: z.union([z.string().min(1), z.number().int()]),
			SkipActions: z.array(z.string()).optional(),
			SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
			SpecificMachineIds: z.array(z.string()).optional(),
			SpecificTargetTagIds: z.array(z.string()).optional(),
			TaskId: z.union([z.string().min(1), z.number().int()]).optional(),
			TenantId: z.union([z.string().min(1), z.number().int()]).optional(),
			TentacleRetentionPeriod: jsonObject.optional(),
			UseGuidedFailure: z.boolean().optional(),
		}),
	}),
	'releases.create': z.strictObject({
		spaceId: id,
		body: z.strictObject({
			Assembled: z.string().optional(),
			ChannelId: z.union([z.string().min(1), z.number().int()]).optional(),
			CustomFields: jsonObject.optional(),
			IgnoreChannelRules: z.boolean().optional(),
			ProjectId: z.union([z.string().min(1), z.number().int()]),
			ReleaseNotes: z.string().optional(),
			SelectedGitResources: z.array(jsonObject).optional(),
			SelectedPackages: z.array(jsonObject).optional(),
			SpaceId: z.union([z.string().min(1), z.number().int()]).optional(),
			Version: z.string(),
			VersionControlReference: z
				.looseObject({
					GitRef: z.string().optional(),
					GitCommit: z.string().optional(),
				})
				.optional(),
		}),
	}),
	'accounts.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		accountType: z.array(z.string()).optional(),
		name: z.string().optional(),
		partialName: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'accounts.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateAccountCommand,
	}),
	'accounts.getAllAccounts': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'accounts.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		accountId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyAccountCommand,
	}),
	'accounts.getById': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'accounts.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'accounts.getCertificate': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'accounts.getAzureResourceGroupsList': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'accounts.getAzureStorageAccountsList': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'accounts.getUsage': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'accounts.getAzureWebSitesList': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'actionTemplates.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateActionTemplateCommand,
	}),
	'actionTemplates.getAllActionTemplates': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'actionTemplates.getCategories': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'actionTemplates.search': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		type: z.string().optional(),
	}),
	'actionTemplates.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyActionTemplateCommand,
	}),
	'actionTemplates.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'actionTemplates.updateActions': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateActionTemplateActionsCommand,
	}),
	'actionTemplates.getLogo': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'actionTemplates.updateLogo': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: FileInputSchema,
	}),
	'actionTemplates.getUsages': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		branch: z.string().optional(),
		process: z.enum(['Deployment', 'Runbook']).optional(),
		project: z.string().optional(),
		withUpdates: z.boolean().optional(),
	}),
	'actionTemplates.getAllActionTemplateVersions': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'approvalRules.list': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		partialName: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647),
		take: z.number().int().min(0).max(2147483647),
	}),
	'approvalRules.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateApprovalRuleCommand,
	}),
	'approvalRules.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'approvalRules.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyApprovalRuleCommand,
	}),
	'approvalRules.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'servertaskapprovals.listApprovals': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		serverTaskApprovalId: z.union([z.string().min(1), z.number().int()]),
	}),
	'servertaskapprovals.createApproval': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		serverTaskApprovalId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateApprovalCommand,
	}),
	'artifacts.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateArtifactCommand,
	}),
	'artifacts.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: z.looseObject({ Filename: z.string().min(1) }),
	}),
	'artifacts.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'artifacts.getContent': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'artifacts.updateContent': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: FileInputSchema,
	}),
	'buildInformation.getAllBuildInformation': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		filter: z.string().optional(),
		includeWorkItems: z.boolean().optional(),
		latest: z.boolean().optional(),
		packageId: z.union([z.string().min(1), z.number().int()]).optional(),
		partialPackageId: z.union([z.string().min(1), z.number().int()]).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'buildInformation.create': z
		.strictObject({
			spaceId: z.union([z.string().min(1), z.number().int()]),
			body: requestCreateBuildInformationCommand,
		})
		.refine(
			(v) =>
				!['Replace', 'OverwriteMode'].some(
					(key) => v.body && Object.hasOwn(v.body, key),
				),
			{
				message:
					'Use buildInformation.overwrite to change Replace, OverwriteMode',
			},
		),
	'buildInformation.bulkDeleteBuildInformation': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestBulkDeleteBuildInformationCommand,
	}),
	'buildInformation.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildInformation.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'certificates.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateCertificateCommand,
	}),
	'certificates.getAllCertificates': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
	}),
	'certificates.createSelfSignedCertificate': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateSelfSignedCertificateCommand,
	}),
	'certificates.getV': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		archived: z.boolean().optional(),
		firstResult: z.string().optional(),
		ids: z.array(z.string()).optional(),
		orderBy: z.string().optional(),
		search: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647),
		take: z.number().int().min(0).max(2147483647),
		tenant: z.string().optional(),
	}),
	'certificates.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyCertificateCommand,
	}),
	'certificates.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'certificates.archiveCertificate': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'certificates.export': z.strictObject({
		spaceId: id,
		id,
		format: z.enum(['Pkcs12', 'Der', 'Pem', 'Unknown']).optional(),
	}),
	'certificates.replace': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestReplaceCertificateCommand,
	}),
	'certificates.unarchiveCertificate': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'certificates.getUsages': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'channels.getAllChannels': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
	}),
	'channels.testChannelVersionRules': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		actions: z.array(z.string()).optional(),
		feedId: z.union([z.string().min(1), z.number().int()]).optional(),
		feedType: z
			.enum([
				'None',
				'NuGet',
				'Docker',
				'Maven',
				'OctopusProject',
				'GitHub',
				'Helm',
				'OciRegistry',
				'AwsElasticContainerRegistry',
				'BuiltIn',
				'S3',
				'AzureContainerRegistry',
				'GoogleContainerRegistry',
				'ArtifactoryGeneric',
				'Npm',
				'GcsStorage',
				'PyPi',
			])
			.optional(),
		preReleaseTag: z.string().optional(),
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
		version: z.string(),
		versionRange: z.string().optional(),
	}),
	'projects.getChannels': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		partialName: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'projects.createChannel': z
		.strictObject({
			spaceId: z.union([z.string().min(1), z.number().int()]),
			projectId: z.union([z.string().min(1), z.number().int()]),
			body: requestCreateChannelCommand,
		})
		.refine(
			(v) =>
				![
					'AutomaticEphemeralEnvironmentDeployments',
					'IsDefault',
					'EphemeralEnvironmentNameTemplate',
					'Rules',
				].some((key) => v.body && Object.hasOwn(v.body, key)),
			{
				message:
					'Use projects.createDeploymentChannel to change AutomaticEphemeralEnvironmentDeployments, IsDefault, EphemeralEnvironmentNameTemplate, Rules',
			},
		),
	'dashboard.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		highestLatestVersionPerProjectAndEnvironment: z.boolean().optional(),
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
		releaseId: z.union([z.string().min(1), z.number().int()]).optional(),
		selectedTags: z.array(z.string()).optional(),
		selectedTenants: z.array(z.string()).optional(),
		showAll: z.boolean().optional(),
	}),
	'dashboard.getDynamicDashboard': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		environments: z.array(z.string()).optional(),
		includePrevious: z.boolean().optional(),
		projects: z.array(z.string()).optional(),
	}),
	'dashboardConfiguration.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'dashboardConfiguration.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyDashboardConfigurationCommand,
	}),
	'deployments.createFreezeOverride': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateDeploymentFreezeOverrideCommand,
	}),
	'deploymentprocesses.getReleaseSnapshotTemplate': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		deploymentProcessId: z.union([z.string().min(1), z.number().int()]),
		channel: z.string().optional(),
		releaseId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'projects.getDeploymentProcess': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.updateDeploymentProcess': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyDeploymentProcessInDatabaseCommand,
	}),
	'deployments.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getDeploymentSettings': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.updateDeploymentSettings': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyDeploymentSettingsInDatabaseCommand,
	}),
	'machines.createDeploymentTarget': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateDeploymentTargetCommand,
	}),
	'machines.getAllDeploymentTargets': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
		thumbprint: z.string().optional(),
	}),
	'machines.getDeploymentTargetsSummary': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		commStyles: z.array(z.string()).optional(),
		deploymentTargetTypes: z.array(z.string()).optional(),
		environmentIds: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		operatingSystemNames: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		roles: z.array(z.string()).optional(),
		shellNames: z.array(z.string()).optional(),
		targetTags: z.array(z.string()).optional(),
		tenantIds: z.array(z.string()).optional(),
		tenantTags: z.array(z.string()).optional(),
	}),
	'machines.getDeploymentTargetsV': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		commStyles: z.array(z.string()).optional(),
		deploymentTargetTypes: z.array(z.string()).optional(),
		environmentIds: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		name: z.string().optional(),
		operatingSystemNames: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		roles: z.array(z.string()).optional(),
		shellNames: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		targetTags: z.array(z.string()).optional(),
		tenantIds: z.array(z.string()).optional(),
		tenantTags: z.array(z.string()).optional(),
	}),
	'machines.deleteDeploymentTarget': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'machines.getLatestDeploymentPerProjectForDeploymentTarget': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		partialName: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'machines.getTasksForDeploymentTarget': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		type: z.enum(['Deployment', 'RunbookRun']).optional(),
	}),
	'machines.updateDeploymentTarget': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		machineid: z.string().min(1),
		body: requestModifyDeploymentTargetCommand,
	}),
	'machines.getVariablesScopedToSingleDeploymentTarget': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		machineId: z.union([z.string().min(1), z.number().int()]),
	}),
	'deploymenttargettags.getDeploymentTargetTags': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		machineIds: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		tags: z.array(z.string()).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'deploymenttargettags.createDeploymentTargetTag': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateDeploymentTargetTagCommand,
	}),
	'deploymentTargetTags.getByTag': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		tag: z.string().min(1),
	}),
	'deploymenttargettags.deleteDeploymentTargetTag': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		tag: z.string().min(1),
	}),
	'environments.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateEnvironmentCommand,
	}),
	'environments.getAllEnvironments': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		channelId: z.union([z.string().min(1), z.number().int()]).optional(),
		ids: z.array(z.string()).optional(),
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'environments.sortEnvironments': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: z.array(z.string()),
	}),
	'environments.getSummary': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		commStyles: z.array(z.string()).optional(),
		deploymentTargetTypes: z.array(z.string()).optional(),
		environmentTags: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		hideEmptyEnvironments: z.boolean().optional(),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		machinePartialName: z.string().optional(),
		partialName: z.string().optional(),
		roles: z.array(z.string()).optional(),
		shellNames: z.array(z.string()).optional(),
		targetTags: z.array(z.string()).optional(),
		tenantIds: z.array(z.string()).optional(),
		tenantTags: z.array(z.string()).optional(),
	}),
	'environments.getSummaryV': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		commStyles: z.array(z.string()).optional(),
		deploymentTargetTypes: z.array(z.string()).optional(),
		environmentTags: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		hideEmptyEnvironments: z.boolean().optional(),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		machinePartialName: z.string().optional(),
		partialName: z.string().optional(),
		roles: z.array(z.string()).optional(),
		shellNames: z.array(z.string()).optional(),
		targetTags: z.array(z.string()).optional(),
		tenantIds: z.array(z.string()).optional(),
		tenantTags: z.array(z.string()).optional(),
		type: z.array(z.string()).optional(),
	}),
	'environments.getV': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
		name: z.string().optional(),
		partialName: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647),
		take: z.number().int().min(0).max(2147483647),
		type: z.array(z.string()).optional(),
	}),
	'environments.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		environmentId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyEnvironmentCommand,
	}),
	'environments.getMetadata': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		environmentId: z.union([z.string().min(1), z.number().int()]),
	}),
	'environments.getVariablesScopedToSingleEnvironment': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		environmentId: z.union([z.string().min(1), z.number().int()]),
	}),
	'environments.deleteDeploymentEnvironment': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'environments.getMachines': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		commStyles: z.array(z.string()).optional(),
		deploymentTargetTypes: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		partialName: z.string().optional(),
		roles: z.array(z.string()).optional(),
		shellNames: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		targetTags: z.array(z.string()).optional(),
		tenantIds: z.array(z.string()).optional(),
		tenantTags: z.array(z.string()).optional(),
	}),
	'environments.getDeploymentEnvironmentV': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getEnvironments': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		partialName: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647),
		take: z.number().int().min(0).max(2147483647),
		type: z.array(z.string()).optional(),
	}),
	'events.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		aiEventsOnly: z.boolean().optional(),
		apiKeyIds: z.array(z.string()).optional(),
		asCsv: z.boolean().optional(),
		documentTypes: z.array(z.string()).optional(),
		environments: z.array(z.string()).optional(),
		eventAgents: z.array(z.string()).optional(),
		eventCategories: z.array(z.string()).optional(),
		eventGroups: z.array(z.string()).optional(),
		excludeDifference: z.boolean().optional(),
		from: z.string().optional(),
		fromAutoId: z.union([z.string().min(1), z.number().int()]).optional(),
		ids: z.string().optional(),
		includeInternalEvents: z.boolean().optional(),
		projectGroups: z.array(z.string()).optional(),
		projects: z.array(z.string()).optional(),
		regarding: z.array(z.string()).optional(),
		regardingAny: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		tags: z.array(z.string()).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		tenants: z.array(z.string()).optional(),
		to: z.string().optional(),
		toAutoId: z.union([z.string().min(1), z.number().int()]).optional(),
		user: z.string().optional(),
		users: z.array(z.string()).optional(),
	}),
	'events.getAgents': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'events.getCategories': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		appliesTo: z.string().optional(),
	}),
	'events.getDocumentTypes': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'events.getGroups': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		appliesTo: z.string().optional(),
	}),
	'events.getById': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'feeds.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateFeedCommand,
	}),
	'feeds.getAllFeeds': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'feeds.getStats': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'feeds.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyFeedCommand,
	}),
	'feeds.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'github.getGitHubAppConnections': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647),
		take: z.number().int().min(0).max(2147483647),
	}),
	'github.createGitHubAppConnection': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateGitHubAppConnectionCommand,
	}),
	'github.getGitHubAppConnection': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'github.updateGitHubAppConnection': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyGitHubAppConnectionCommand,
	}),
	'github.deleteGitHubAppConnection': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'github.getGitHubAppInstallationsForUser': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		excludeConnected: z.boolean().optional(),
	}),
	'insights.getReports': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'insights.createReport': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateInsightsReportCommand,
	}),
	'insights.getReport': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'insights.updateReport': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyInsightsReportCommand,
	}),
	'insights.deleteReport': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'interruptions.getResponsibleUser': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'interruptions.takeResponsibility': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'interruptions.submitInterruption': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestSubmitInterruptionCommand,
	}),
	'users.createInvitation': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateInvitationCommand,
	}),
	'users.getInvitation': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'libraryVariableSets.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateLibraryVariableSetsCommand,
	}),
	'libraryVariableSets.getAllLibraryVariableSets': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		contentType: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'libraryVariableSets.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyLibraryVariableSetCommand,
	}),
	'libraryVariableSets.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'libraryVariableSets.getUsage': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'lifecycles.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateLifecycleCommand,
	}),
	'lifecycles.getAllLifecycles': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'lifecycles.getPreviews': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()),
	}),
	'lifecycles.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyLifecycleCommand,
	}),
	'lifecycles.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'lifecycles.getPreview': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'lifecycles.getProjectsByLifecycle': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'machinePolicies.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateMachinePolicyCommand,
	}),
	'machinePolicies.getAllMachinePolicies': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'machinePolicies.getTemplate': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'machinePolicies.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyMachinePolicyCommand,
	}),
	'machinePolicies.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'machinePolicies.getMachines': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'machinePolicies.getWorkers': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'machineroles.getAllMachineRoles': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'machines.getConnection': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'nuget.uploadNugetPackage': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: FileInputSchema,
	}),
	'observability.registerKubernetesMonitor': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestRegisterKubernetesMonitorCommand,
	}),
	'observability.getKubernetesMonitor': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'observability.deleteKubernetesMonitor': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'feeds.getPackages': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		feedId: z.union([z.string().min(1), z.number().int()]),
		descriptionsOptional: z.boolean().optional(),
		includeMultipleVersions: z.boolean().optional(),
		includeNotes: z.boolean().optional(),
		includePreRelease: z.boolean().optional(),
		includeWorkItems: z.boolean().optional(),
		packageId: z.union([z.string().min(1), z.number().int()]).optional(),
		packageIds: z.array(z.string()).optional(),
		partialMatch: z.boolean().optional(),
		preReleaseTag: z.string().optional(),
		take: z.number().int().optional(),
		versioningStrategy: z.string().optional(),
		versionRange: z.string().optional(),
		versionTagRegex: z.string().optional(),
	}),
	'packages.bulkDeletePackages': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestBulkDeletePackagesCommand,
	}),
	'packages.listNotes': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		packageIds: z.array(z.string()).optional(),
	}),
	'packages.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'parentEnvironments.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateParentEnvironmentCommand,
	}),
	'parentEnvironments.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		environmentId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyParentEnvironmentCommand,
	}),
	'parentEnvironments.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'parentEnvironments.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'processtemplates.getProcessTemplateByVersionMask': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		slug: z.string().min(1),
		versionMask: z.string().min(1),
	}),
	'progression.getRunbookProgressionTaskRuns': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		actorTypes: z
			.array(z.enum(['Unknown', 'System', 'User', 'Agent', 'ServiceAccount']))
			.optional(),
		environmentIds: z.array(z.string()).optional(),
		projectIds: z.array(z.string()).optional(),
		runbookIds: z.array(z.string()).optional(),
		runbookTags: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		taskIds: z.array(z.string()).optional(),
		tenantIds: z.array(z.string()).optional(),
		tenantTags: z.array(z.string()).optional(),
	}),
	'progression.getRunbookProgression': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		runbookId: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getProgression': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		releaseHistoryCount: z.number().int().min(1).max(100).optional(),
	}),
	'projectGroups.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateProjectGroupCommand,
	}),
	'projectGroups.getAllProjectGroups': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'projectGroups.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyProjectGroupCommand,
	}),
	'projectGroups.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'projectGroups.getProjects': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'projects.create': z
		.strictObject({
			spaceId: z.union([z.string().min(1), z.number().int()]),
			body: requestCreateProjectCommand,
		})
		.refine(
			(v) =>
				![
					'AllowIgnoreChannelRules',
					'AutoCreateRelease',
					'AutoDeployReleaseOverrides',
					'Clone',
					'IsDisabled',
					'ReleaseCreationStrategy',
					'ProjectConnectivityPolicy',
					'Templates',
					'ExtensionSettings',
					'TenantedDeploymentMode',
					'PersistenceSettings',
				].some((key) => v.body && Object.hasOwn(v.body, key)),
			{
				message:
					'Use projects.createWithDeploymentSettings to change AllowIgnoreChannelRules, AutoCreateRelease, AutoDeployReleaseOverrides, Clone, IsDisabled, ReleaseCreationStrategy, ProjectConnectivityPolicy, Templates, ExtensionSettings, TenantedDeploymentMode, PersistenceSettings',
			},
		),
	'projects.getAllProjects': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
	}),
	'projects.getLogo': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyProjectCommand,
	}),
	'projects.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.updateLogo': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: FileInputSchema,
	}),
	'projects.getSettingsMetadata': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getSummary': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getByIdOrSlug': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		unusedGitRef: z.string().min(1),
	}),
	'projects.getTriggers': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		partialName: z.string().optional(),
		runbooks: z.array(z.string()).optional(),
		runbookTags: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		triggerActionCategory: z.enum(['Deployment', 'Runbook']).optional(),
		triggerActionType: z
			.enum([
				'AutoDeploy',
				'DeployLatestRelease',
				'DeployNewRelease',
				'DeployLatestReleaseToEnvironment',
				'RunRunbook',
				'CreateRelease',
			])
			.optional(),
	}),
	'projects.createTrigger': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateProjectTriggerCommand,
	}),
	'proxies.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'proxies.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateProxyCommand,
	}),
	'proxies.getAllProxies': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'proxies.getById': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'proxies.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyProxyCommand,
	}),
	'proxies.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getReleases': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		searchByVersion: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'releases.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyReleaseCommand,
	}),
	'releases.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'releases.getDefects': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		releaseId: z.union([z.string().min(1), z.number().int()]),
	}),
	'releases.createDefect': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		releaseId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateReleaseDefectCommand,
	}),
	'releases.getDeployments': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		releaseId: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'releases.getMissingPackages': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		releaseId: z.union([z.string().min(1), z.number().int()]),
	}),
	'releases.getProgression': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		releaseId: z.union([z.string().min(1), z.number().int()]),
	}),
	'releases.updateNotes': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		releaseId: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateReleaseNotesCommand,
	}),
	'releases.updateVariablesSnapshot': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		releaseId: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateReleaseVariablesSnapshotCommandV1,
	}),
	'reporting.getDeploymentsXmlReport': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		environmentId: z.union([z.string().min(1), z.number().int()]).optional(),
		fromCompletedTime: z.string().optional(),
		fromStartTime: z.string().optional(),
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
		toCompletedTime: z.string().optional(),
		toStartTime: z.string().optional(),
	}),
	'retentionPolicies.getDefaultRetentionPolicyByType': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		retentionType: z.string(),
	}),
	'retentionPolicies.updateDefaultRetentionPolicy': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyDefaultRetentionPolicyCommand,
	}),
	'projects.getRunbookProcessesWithProjectId': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'runbookProcesses.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'runbookProcesses.getRunbookProcess': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getRunbookRuns': z.strictObject({
		projectId: z.union([z.string().min(1), z.number().int()]),
		spaceId: z.union([z.string().min(1), z.number().int()]),
		environments: z.array(z.string()).optional(),
		ids: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		projects: z.array(z.string()).optional(),
		runbooks: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		taskState: z
			.enum([
				'Queued',
				'Executing',
				'Failed',
				'Canceled',
				'TimedOut',
				'Success',
				'Cancelling',
			])
			.optional(),
		tenants: z.array(z.string()).optional(),
	}),
	'projects.createRunbookRun': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateRunbookRunCommand,
	}),
	'runbookruns.deleteRunbookRun': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getRunbooks': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		excludedRunbookTags: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		runbookTags: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'projects.createOrCloneRunbook': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateOrCloneRunbookInDatabaseCommand,
	}),
	'runbooks.getAllRunbooks': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
		projectIds: z.array(z.string()).optional(),
	}),
	'projects.getRunbookSnapshots': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		searchByName: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'projects.createRunbookSnapshot': z
		.strictObject({
			spaceId: z.union([z.string().min(1), z.number().int()]),
			projectId: z.union([z.string().min(1), z.number().int()]),
			body: requestCreateRunbookSnapshotCommand,
		})
		.refine(
			(v) => !['Publish'].some((key) => v.body && Object.hasOwn(v.body, key)),
			{ message: 'Use projects.publishRunbookSnapshot to change Publish' },
		),
	'runbookSnapshots.getRunbookRuns': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'scopedUserRoles.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'scopedUserRoles.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateScopedUserRoleCommand,
	}),
	'scopedUserRoles.getById': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'scopedUserRoles.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyScopedUserRoleCommand,
	}),
	'scopedUserRoles.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'spaces.search': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		keyword: z.string(),
	}),
	'subscriptions.get': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'subscriptions.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateSubscriptionCommand,
	}),
	'subscriptions.getAllSubscriptions': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'subscriptions.getById': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'subscriptions.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifySubscriptionCommand,
	}),
	'subscriptions.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'tagSets.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateTagSetCommand,
	}),
	'tagSets.getAllTagSets': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		scopes: z.array(z.string()).optional(),
	}),
	'tagSets.sortTagSets': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: z.array(z.string()),
	}),
	'tagSets.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyTagSetCommand,
	}),
	'tagSets.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'tasks.createServerTask': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateServerTaskCommand,
	}),
	'tasks.rerunServerTask': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'tasks.listServerTaskTypes': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'tasks.abandonServerTask': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'tasks.cancelServerTask': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'tasks.getServerTaskDetails': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		ranges: z.string().optional(),
		tail: z.number().int().optional(),
		verbose: z.boolean().optional(),
	}),
	'tasks.prioritizeServerTask': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'tasks.getServerTaskQueuedBehind': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'tasks.updateServerTaskState': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyServerTaskStateCommand,
	}),
	'teams.getMembershipPreview': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestGetTeamMembershipPreviewRequest,
	}),
	'users.getTeamMembershipByUserId': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		userId: z.union([z.string().min(1), z.number().int()]),
	}),
	'teams.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateTeamCommand,
	}),
	'teams.getAllTeams': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'teams.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyTeamCommand,
	}),
	'teams.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'teams.getScopedUserRoles': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'tenants.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateTenantCommand,
	}),
	'tenants.getAllTenants': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		name: z.string().optional(),
		partialName: z.string().optional(),
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
		tags: z.array(z.string()).optional(),
	}),
	'tenants.getStatus': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'tenants.testTenantTag': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		tags: z.array(z.string()).optional(),
		tenantIds: z.array(z.string()).optional(),
	}),
	'tenants.getMissingVariables': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		environmentId: z.union([z.string().min(1), z.number().int()]).optional(),
		includeDetails: z.boolean().optional(),
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
		tenantId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'tenants.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyTenantCommand,
	}),
	'tenants.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'tenants.getLogo': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'tenants.updateLogo': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: FileInputSchema,
	}),
	'tenants.getVariables': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'tenants.updateVariables': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyVariablesByTenantIdCommand,
	}),
	'tenants.getCommonVariables': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		tenantId: z.union([z.string().min(1), z.number().int()]),
		includeMissingVariables: z.boolean().optional(),
	}),
	'tenants.updateCommonVariables': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		tenantId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyCommonVariablesByTenantIdCommand,
	}),
	'tenants.getProjectVariables': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		tenantId: z.union([z.string().min(1), z.number().int()]),
		includeMissingVariables: z.boolean().optional(),
	}),
	'tenants.updateProjectVariables': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		tenantId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyProjectVariablesByTenantIdCommand,
	}),
	'tenantvariables.getAllTenantVariables': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'users.getPermissions': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		includeSystem: z.boolean().optional(),
	}),
	'projects.getVariableSet': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.updateVariableSet': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyProjectVariableSetInDatabaseCommand,
	}),
	'variables.getAllVariables': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
	}),
	'variables.getNames': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		gitRef: z.string().optional(),
		project: z.string().optional(),
		projectEnvironmentsFilter: z.array(z.string()).optional(),
		runbook: z.string().optional(),
	}),
	'variables.getSetPreview': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		action: z.string().optional(),
		channel: z.string().optional(),
		environment: z.string().optional(),
		gitRef: z.string().optional(),
		machine: z.string().optional(),
		project: z.string(),
		role: z.string().optional(),
		runbook: z.string().optional(),
		tenant: z.string().optional(),
	}),
	'variables.getSet': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'variables.updateSet': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyVariableSetCommand,
	}),
	'workerPools.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateWorkerPoolCommand,
	}),
	'workerPools.getAllWorkerPools': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
	}),
	'workerPools.getDynamicWorkerTypes': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workerPools.sortWorkerPools': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: z.array(z.string()),
	}),
	'workerPools.getSummary': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		commStyles: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		hideEmptyWorkerPools: z.boolean().optional(),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		machinePartialName: z.string().optional(),
		partialName: z.string().optional(),
		shellNames: z.array(z.string()).optional(),
	}),
	'workerPools.getSupportedTypes': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workerPools.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyWorkerPoolCommand,
	}),
	'workerPools.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'workerPools.getWorkersByWorkerPool': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		commStyles: z.array(z.string()).optional(),
		deploymentTargetTypes: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		operatingSystemNames: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		shellNames: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
	}),
	'workers.create': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateWorkerCommand,
	}),
	'workers.getAllWorkers': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		ids: z.array(z.string()).optional(),
		thumbprint: z.string().optional(),
	}),
	'workers.getV': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		commStyles: z.array(z.string()).optional(),
		healthStatuses: z.array(z.string()).optional(),
		ids: z.array(z.string()).optional(),
		isDisabled: z.boolean().optional(),
		name: z.string().optional(),
		operatingSystemNames: z.array(z.string()).optional(),
		partialName: z.string().optional(),
		shellNames: z.array(z.string()).optional(),
		skip: z.number().int().min(0).max(2147483647).optional(),
		take: z.number().int().min(0).max(2147483647).optional(),
		workerPoolIds: z.array(z.string()).optional(),
	}),
	'workers.update': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestModifyWorkerCommand,
	}),
	'workers.delete': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'workers.getConnectionStatus': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'workertaskleases.getWorkerTaskLeases': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		skip: z.number().int().min(0).max(2147483647),
		take: z.number().int().min(0).max(2147483647),
	}),
	'spaces.updateIcon': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestModifySpaceIconCommand,
	}),
	'serverStatus.get': z.strictObject({}),
	'serverStatus.getServerDocumentCounts': z.strictObject({}),
	'serverStatus.triggerGarbageCollection': z.strictObject({}),
	'serverStatus.getHealth': z.strictObject({}),
	'buildInformation.overwrite': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateBuildInformationCommand,
	}),
	'projects.createDeploymentChannel': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateChannelCommand,
	}),
	'projects.createWithDeploymentSettings': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateProjectCommand,
	}),
	'projects.publishRunbookSnapshot': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		projectId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateRunbookSnapshotCommand,
	}),
	'releases.resolveDefect': z.strictObject({
		spaceId: z.union([z.string().min(1), z.number().int()]),
		releaseId: z.union([z.string().min(1), z.number().int()]),
	}),
};
export const octopusdeployEndpointOutputSchemas = {
	'users.current': z.looseObject({
		Id: text,
		Username: text.nullish(),
		DisplayName: text.nullish(),
	}),
	'actionTemplates.list': page(actionTemplateResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'actionTemplates.get': actionTemplateResource,
	'artifacts.list': page(artifactResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'artifacts.get': artifactResource,
	'certificates.list': page(certificateResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'certificates.get': certificateResource,
	'deploymentprocesses.list': page(deploymentProcessResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'deploymentprocesses.get': deploymentProcessResource.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['Steps'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'deployments.list': page(deploymentResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'deployments.get': deploymentResource,
	'machines.list': page(machineResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'machines.get': machineResource,
	'environments.list': page(environmentResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'environments.get': environmentResource,
	'feeds.list': page(feedResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'feeds.get': feedResource,
	'interruptions.list': page(interruptionResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'interruptions.get': interruptionResource,
	'libraryVariableSets.list': page(libraryVariableSetResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'libraryVariableSets.get': libraryVariableSetResource,
	'lifecycles.list': page(lifecycleResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'lifecycles.get': lifecycleResource,
	'machinePolicies.list': page(machinePolicyResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'machinePolicies.get': machinePolicyResource,
	'packages.list': page(packageFromBuiltInFeedResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'packages.get': packageResource,
	'projectGroups.list': page(projectGroupResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'projectGroups.get': projectGroupResource,
	'projects.list': page(projectResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'projects.get': projectResource,
	'projectTriggers.list': page(projectTriggerResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'projectTriggers.get': projectTriggerResource,
	'releases.list': page(releaseResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'releases.get': releaseResource,
	'runbookRuns.list': page(runbookRunResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'runbookRuns.get': runbookRunResource,
	'runbooks.list': page(runbookResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'runbooks.get': runbookResource,
	'runbookSnapshots.list': page(runbookSnapshotResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'runbookSnapshots.get': runbookSnapshotResource,
	'spaces.list': page(spaceResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'spaces.get': spaceResource,
	'tagSets.list': page(tagSetResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'tagSets.get': tagSetResource,
	'tasks.list': page(taskResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'tasks.get': taskResource,
	'teams.list': page(teamResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'teams.get': teamResource,
	'tenants.list': page(tenantResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'tenants.get': tenantResource,
	'users.list': page(userResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'users.get': userResource,
	'workerPools.list': page(workerPoolResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'workerPools.get': workerPoolResource,
	'workers.list': page(workerResource).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'workers.get': workerResource,
	'deployments.create': deploymentResource,
	'releases.create': releaseResource,
	'accounts.get': responseAccountResourceCollection,
	'accounts.create': z.union([
		responseAccountResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'accounts.getAllAccounts': z.array(jsonObject),
	'accounts.update': responseAccountResource,
	'accounts.getById': responseAccountResource,
	'accounts.delete': z.null(),
	'accounts.getCertificate': FileOutputSchema,
	'accounts.getAzureResourceGroupsList': z.union([
		jsonObject,
		z.array(jsonValue),
	]),
	'accounts.getAzureStorageAccountsList': z.union([
		jsonObject,
		z.array(jsonValue),
	]),
	'accounts.getUsage': responseAccountUsageResource,
	'accounts.getAzureWebSitesList': z.union([jsonObject, z.array(jsonValue)]),
	'actionTemplates.create': responseActionTemplateResource,
	'actionTemplates.getAllActionTemplates': z.array(jsonObject),
	'actionTemplates.getCategories': z.array(jsonObject),
	'actionTemplates.search': z.array(jsonObject),
	'actionTemplates.update': responseActionTemplateResource,
	'actionTemplates.delete': z.null(),
	'actionTemplates.updateActions': z.union([
		z.array(jsonObject),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'actionTemplates.getLogo': FileOutputSchema,
	'actionTemplates.updateLogo': jsonObject,
	'actionTemplates.getUsages': z.array(jsonObject),
	'actionTemplates.getAllActionTemplateVersions': z.array(jsonObject),
	'approvalRules.list': responseApprovalRuleResourcePaginatedCollection.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'Items') != null,
		'Missing Items list',
	),
	'approvalRules.create': z.union([
		responseApprovalRuleResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'approvalRules.get': responseApprovalRuleResource,
	'approvalRules.update': responseApprovalRuleResource,
	'approvalRules.delete': jsonObject,
	'servertaskapprovals.listApprovals': z.array(jsonObject),
	'servertaskapprovals.createApproval': z.union([
		responseApprovalResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'artifacts.create': responseArtifactResource,
	'artifacts.update': responseArtifactResource,
	'artifacts.delete': z.null(),
	'artifacts.getContent': FileOutputSchema,
	'artifacts.updateContent': z.null(),
	'buildInformation.getAllBuildInformation':
		responseOctopusPackageVersionBuildInformationMappedResourceCollection.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'Items') != null,
			'Missing Items list',
		),
	'buildInformation.create':
		responseOctopusPackageVersionBuildInformationMappedResource,
	'buildInformation.bulkDeleteBuildInformation': z.null(),
	'buildInformation.get':
		responseOctopusPackageVersionBuildInformationMappedResource,
	'buildInformation.delete': z.null(),
	'certificates.create': z.union([
		responseCertificateResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'certificates.getAllCertificates': z.array(jsonObject),
	'certificates.createSelfSignedCertificate': z.union([
		responseCertificateResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'certificates.getV': responseCertificateResourcePaginatedCollection,
	'certificates.update': responseCertificateResource,
	'certificates.delete': z.null(),
	'certificates.archiveCertificate': z.null(),
	'certificates.export': FileOutputSchema,
	'certificates.replace': z.union([
		responseCertificateResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'certificates.unarchiveCertificate': z.null(),
	'certificates.getUsages': responseCertificateUsageResource,
	'channels.getAllChannels': z.array(jsonObject),
	'channels.testChannelVersionRules':
		responseTestChannelVersionRulesResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['Errors'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'projects.getChannels': responseChannelResourceCollection,
	'projects.createChannel': responseChannelResource,
	'dashboard.get': responseDashboardResource,
	'dashboard.getDynamicDashboard': responseDashboardResource,
	'dashboardConfiguration.get': responseDashboardConfigurationResource,
	'dashboardConfiguration.update': responseDashboardConfigurationResource,
	'deployments.createFreezeOverride': z.union([
		responseCreateDeploymentFreezeOverrideResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'deploymentprocesses.getReleaseSnapshotTemplate':
		responseReleaseTemplateResource,
	'projects.getDeploymentProcess': responseDeploymentProcessResource.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['Steps'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'projects.updateDeploymentProcess': responseDeploymentProcessResource,
	'deployments.delete': z.null(),
	'projects.getDeploymentSettings': responseDeploymentSettingsResource,
	'projects.updateDeploymentSettings': responseDeploymentSettingsResource,
	'machines.createDeploymentTarget': z.union([
		responseMachineResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'machines.getAllDeploymentTargets': z.array(jsonObject),
	'machines.getDeploymentTargetsSummary':
		responseGetDeploymentTargetsSummaryResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['DeploymentTargetTypeSummaries'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'machines.getDeploymentTargetsV': responseGetDeploymentTargetsResponseV2,
	'machines.deleteDeploymentTarget': z.null(),
	'machines.getLatestDeploymentPerProjectForDeploymentTarget':
		responseLatestProjectDeploymentPaginatedCollection,
	'machines.getTasksForDeploymentTarget': responseTaskResourceCollection,
	'machines.updateDeploymentTarget': responseMachineResource,
	'machines.getVariablesScopedToSingleDeploymentTarget':
		responseGetVariablesScopedToSingleDeploymentTargetResponse,
	'deploymenttargettags.getDeploymentTargetTags':
		responseGetDeploymentTargetTagsResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['DeploymentTargetTags'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'deploymenttargettags.createDeploymentTargetTag':
		responseCreateDeploymentTargetTagResponse,
	'deploymentTargetTags.getByTag': responseGetDeploymentTargetTagByTagResponse,
	'deploymenttargettags.deleteDeploymentTargetTag': z.null(),
	'environments.create': z.union([
		responseEnvironmentResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'environments.getAllEnvironments': z.array(jsonObject),
	'environments.sortEnvironments': z.null(),
	'environments.getSummary': responseEnvironmentsSummaryResource,
	'environments.getSummaryV': responseGetEnvironmentsSummaryResponseV2.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['EnvironmentSummaries', 'MachineIdsForCalamariUpgrade'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'environments.getV': responseBaseEnvironmentV2ResourcePaginatedCollection,
	'environments.update': responseEnvironmentResource,
	'environments.getMetadata': z.array(jsonObject),
	'environments.getVariablesScopedToSingleEnvironment':
		responseVariablesScopedToDocumentResource,
	'environments.deleteDeploymentEnvironment': z.null(),
	'environments.getMachines': responseMachineResourceCollection,
	'environments.getDeploymentEnvironmentV': responseBaseEnvironmentV2Resource,
	'projects.getEnvironments':
		responseBaseEnvironmentV2ResourcePaginatedCollection,
	'events.get': z.union([
		FileOutputSchema,
		z.union([z.string(), responseEventResourceCollection]),
	]),
	'events.getAgents': z.array(jsonObject),
	'events.getCategories': z.array(jsonObject),
	'events.getDocumentTypes': z.array(jsonObject),
	'events.getGroups': z.array(jsonObject),
	'events.getById': responseEventResource,
	'feeds.create': z.union([
		responseFeedResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'feeds.getAllFeeds': z.array(jsonObject),
	'feeds.getStats': responseBuiltInFeedStatsResource,
	'feeds.update': responseFeedResource,
	'feeds.delete': z.null(),
	'github.getGitHubAppConnections':
		responseGetGitHubAppConnectionsResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['Connections'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'github.createGitHubAppConnection': z.union([
		z.string(),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'github.getGitHubAppConnection':
		responseGetGitHubAppConnectionByIdResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['Repositories', 'UnknownRepositories'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'github.updateGitHubAppConnection': jsonObject,
	'github.deleteGitHubAppConnection': jsonObject,
	'github.getGitHubAppInstallationsForUser':
		responseGetGitHubAppInstallationsForUserResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['Installations'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'insights.getReports': responseInsightsReportResourceCollection,
	'insights.createReport': responseInsightsReportResource,
	'insights.getReport': responseInsightsReportResource.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				[
					'ChannelIds',
					'EnvironmentGroups',
					'ProjectGroupIds',
					'ProjectIds',
					'TenantIds',
					'TenantTags',
				].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'insights.updateReport': responseInsightsReportResource,
	'insights.deleteReport': z.null(),
	'interruptions.getResponsibleUser': z.union([jsonObject, z.array(jsonValue)]),
	'interruptions.takeResponsibility': responseUserResource,
	'interruptions.submitInterruption': z.union([
		responseInterruptionResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'users.createInvitation': z.union([
		responseInvitationResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'users.getInvitation': responseInvitationResource.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['AddToTeamIds'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'libraryVariableSets.create': z.union([
		responseLibraryVariableSetResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'libraryVariableSets.getAllLibraryVariableSets': z.array(jsonObject),
	'libraryVariableSets.update': responseLibraryVariableSetResource,
	'libraryVariableSets.delete': z.null(),
	'libraryVariableSets.getUsage':
		responseGetLibraryVariableSetUsageResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['Projects'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'lifecycles.create': z.union([
		responseLifecycleResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'lifecycles.getAllLifecycles': z.array(jsonObject),
	'lifecycles.getPreviews': z.array(jsonObject),
	'lifecycles.update': responseLifecycleResource,
	'lifecycles.delete': jsonObject,
	'lifecycles.getPreview': responseLifecycleResource,
	'lifecycles.getProjectsByLifecycle': z.array(jsonObject),
	'machinePolicies.create': z.union([
		responseMachinePolicyResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'machinePolicies.getAllMachinePolicies': z.array(jsonObject),
	'machinePolicies.getTemplate': responseMachinePolicyResource,
	'machinePolicies.update': responseMachinePolicyResource,
	'machinePolicies.delete': z.null(),
	'machinePolicies.getMachines': responseMachineResourceCollection,
	'machinePolicies.getWorkers': responseWorkerResourceCollection,
	'machineroles.getAllMachineRoles': z.array(z.string()),
	'machines.getConnection': responseMachineConnectionStatus,
	'nuget.uploadNugetPackage': responsePackageFromBuiltInFeedResource,
	'observability.registerKubernetesMonitor': z.union([
		responseRegisterKubernetesMonitorResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'observability.getKubernetesMonitor':
		responseGetKubernetesMonitorByIdResponse,
	'observability.deleteKubernetesMonitor': jsonObject,
	'feeds.getPackages': z.array(jsonObject),
	'packages.bulkDeletePackages': z.null(),
	'packages.listNotes': responsePackageNoteListResource.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'packages.delete': z.null(),
	'parentEnvironments.create': z.union([
		responseCreateParentEnvironmentResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'parentEnvironments.update': responseModifyParentEnvironmentResponse,
	'parentEnvironments.get': responseGetParentEnvironmentResponse,
	'parentEnvironments.delete': z.null(),
	'processtemplates.getProcessTemplateByVersionMask':
		responseGetProcessTemplateByVersionMaskResponse,
	'progression.getRunbookProgressionTaskRuns':
		responseRunbooksDashboardItemResourceCollection,
	'progression.getRunbookProgression': responseRunbooksProgressionResource,
	'projects.getProgression': responseProgressionResource,
	'projectGroups.create': responseProjectGroupResource,
	'projectGroups.getAllProjectGroups': z.array(jsonObject),
	'projectGroups.update': responseProjectGroupResource,
	'projectGroups.delete': z.null(),
	'projectGroups.getProjects': responseProjectResourceCollection,
	'projects.create': responseProjectResource,
	'projects.getAllProjects': z.array(jsonObject),
	'projects.getLogo': FileOutputSchema,
	'projects.update': responseProjectResource,
	'projects.delete': z.null(),
	'projects.updateLogo': z.null(),
	'projects.getSettingsMetadata': z.array(jsonObject),
	'projects.getSummary': responseGetProjectSummaryInDatabaseResponse,
	'projects.getByIdOrSlug': responseProjectResource,
	'projects.getTriggers': responseProjectTriggerResourceCollection,
	'projects.createTrigger': z.union([
		responseProjectTriggerResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'proxies.get': responseProxyResourceCollection,
	'proxies.create': z.union([
		responseProxyResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'proxies.getAllProxies': z.array(jsonObject),
	'proxies.getById': responseProxyResource,
	'proxies.update': responseProxyResource,
	'proxies.delete': z.null(),
	'projects.getReleases': responseReleaseResourceCollection,
	'releases.update': responseReleaseResource,
	'releases.delete': z.null(),
	'releases.getDefects': responseDefectResourceCollection,
	'releases.createDefect': responseDefectResource,
	'releases.getDeployments': responseDeploymentResourceCollection,
	'releases.getMissingPackages':
		responseGetMissingPackagesForReleaseResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['Packages'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'releases.getProgression': responseLifecycleProgressionResource,
	'releases.updateNotes': responseReleaseResource,
	'releases.updateVariablesSnapshot': z.union([
		responseReleaseResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'reporting.getDeploymentsXmlReport': FileOutputSchema,
	'retentionPolicies.getDefaultRetentionPolicyByType':
		responseSpaceDefaultRetentionPolicyResource,
	'retentionPolicies.updateDefaultRetentionPolicy':
		responseSpaceDefaultRetentionPolicyResource,
	'projects.getRunbookProcessesWithProjectId':
		responseRunbookProcessResourceCollection,
	'runbookProcesses.get': responseRunbookProcessResourceCollection,
	'runbookProcesses.getRunbookProcess': responseRunbookProcessResource,
	'projects.getRunbookRuns': responseRunbookRunResourceCollection,
	'projects.createRunbookRun': z.union([
		responseRunbookRunResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'runbookruns.deleteRunbookRun': z.null(),
	'projects.getRunbooks': responseRunbookResourceCollection,
	'projects.createOrCloneRunbook': z.union([
		responseRunbookResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'runbooks.getAllRunbooks': z.array(jsonObject),
	'projects.getRunbookSnapshots': responseRunbookSnapshotResourceCollection,
	'projects.createRunbookSnapshot': responseRunbookSnapshotResource,
	'runbookSnapshots.getRunbookRuns': responseRunbookRunResourceCollection,
	'scopedUserRoles.get': responseScopedUserRoleResourceCollection,
	'scopedUserRoles.create': z.union([
		responseScopedUserRoleResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'scopedUserRoles.getById': responseScopedUserRoleResource,
	'scopedUserRoles.update': responseScopedUserRoleResource,
	'scopedUserRoles.delete': z.null(),
	'spaces.search': z.array(jsonObject),
	'subscriptions.get': responseSubscriptionResourceCollection,
	'subscriptions.create': z.union([
		responseSubscriptionResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'subscriptions.getAllSubscriptions': z.array(jsonObject),
	'subscriptions.getById': responseSubscriptionResource,
	'subscriptions.update': responseSubscriptionResource,
	'subscriptions.delete': jsonObject,
	'tagSets.create': responseTagSetResource,
	'tagSets.getAllTagSets': z.array(jsonObject),
	'tagSets.sortTagSets': z.null(),
	'tagSets.update': responseTagSetResource,
	'tagSets.delete': z.null(),
	'tasks.createServerTask': z.union([
		responseTaskResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'tasks.rerunServerTask': z.union([
		responseTaskResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'tasks.listServerTaskTypes': z.array(jsonObject),
	'tasks.abandonServerTask': z.union([
		responseTaskResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'tasks.cancelServerTask': z.union([
		responseTaskResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'tasks.getServerTaskDetails': responseTaskDetailsResource,
	'tasks.prioritizeServerTask': z.null(),
	'tasks.getServerTaskQueuedBehind': responseTaskResourceCollection,
	'tasks.updateServerTaskState': z.union([
		responseTaskResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'teams.getMembershipPreview': z.array(jsonObject),
	'users.getTeamMembershipByUserId': z.array(jsonObject),
	'teams.create': z.union([
		responseTeamResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'teams.getAllTeams': z.array(jsonObject),
	'teams.update': responseTeamResource,
	'teams.delete': z.null(),
	'teams.getScopedUserRoles': responseScopedUserRoleResourceCollection,
	'tenants.create': responseTenantResource,
	'tenants.getAllTenants': z.array(jsonObject),
	'tenants.getStatus': responseMultiTenancyStatusResource,
	'tenants.testTenantTag': jsonObject,
	'tenants.getMissingVariables': z.array(jsonObject),
	'tenants.update': responseTenantResource,
	'tenants.delete': z.null(),
	'tenants.getLogo': FileOutputSchema,
	'tenants.updateLogo': z.null(),
	'tenants.getVariables': responseTenantVariableResource,
	'tenants.updateVariables': responseTenantVariableResource,
	'tenants.getCommonVariables':
		responseGetCommonVariablesByTenantIdResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['Variables'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'tenants.updateCommonVariables':
		responseModifyCommonVariablesByTenantIdResponse,
	'tenants.getProjectVariables':
		responseGetProjectVariablesByTenantIdResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['Variables'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'tenants.updateProjectVariables':
		responseModifyProjectVariablesByTenantIdResponse,
	'tenantvariables.getAllTenantVariables': z.array(jsonObject),
	'users.getPermissions': responseUserPermissionSetResource,
	'projects.getVariableSet': responseProjectVariablesResource,
	'projects.updateVariableSet': jsonObject,
	'variables.getAllVariables': z.array(jsonObject),
	'variables.getNames': z.array(z.string()),
	'variables.getSetPreview': responseVariableSetResource,
	'variables.getSet': responseVariableSetResource,
	'variables.updateSet': responseVariableSetResource,
	'workerPools.create': z.union([
		responseWorkerPoolResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'workerPools.getAllWorkerPools': z.array(jsonObject),
	'workerPools.getDynamicWorkerTypes':
		responseWorkerPoolDynamicWorkerTypesResource,
	'workerPools.sortWorkerPools': z.null(),
	'workerPools.getSummary': responseWorkerPoolsSummaryResource,
	'workerPools.getSupportedTypes': responseWorkerPoolSupportedTypesResource,
	'workerPools.update': responseWorkerPoolResource,
	'workerPools.delete': z.null(),
	'workerPools.getWorkersByWorkerPool': responseWorkerResourceCollection,
	'workers.create': z.union([
		responseWorkerResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'workers.getAllWorkers': z.array(jsonObject),
	'workers.getV': responseGetWorkersResponseV2,
	'workers.update': responseWorkerResource,
	'workers.delete': z.null(),
	'workers.getConnectionStatus': responseMachineConnectionStatus,
	'workertaskleases.getWorkerTaskLeases': responseGetWorkerTaskLeasesResponse,
	'spaces.updateIcon': jsonObject,
	'serverStatus.get': responseServerStatusResource,
	'serverStatus.getServerDocumentCounts': responseServerDocumentCounts,
	'serverStatus.triggerGarbageCollection': z.null(),
	'serverStatus.getHealth': responseServerStatusHealthResource,
	'buildInformation.overwrite': z.union([
		responseOctopusPackageVersionBuildInformationMappedResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.createDeploymentChannel': z.union([
		responseChannelResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.createWithDeploymentSettings': z.union([
		responseProjectResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.publishRunbookSnapshot': z.union([
		responseRunbookSnapshotResource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'releases.resolveDefect': responseDefectResource,
};
