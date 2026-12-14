// Generated from Infisical's published OpenAPI document by scripts/generate-contracts.py.

// Infisical leaves conflict payloads and reference-tree children unconstrained in OpenAPI.
type UnspecifiedApiValue = unknown;

type EnvironmentsCreateInput = {
	projectId: string;
	name: string;
	position?: number;
	slug: string;
};
type EnvironmentsCreateOutputEnvironment = {
	id: string;
	name: string;
	slug: string;
	position: number;
	projectId: string;
	createdAt: string;
	updatedAt: string;
	deleteAfter?: string | null;
	softDeletedAt?: string | null;
	deletedByUserId?: string | null;
	deletedByIdentityId?: string | null;
};
type EnvironmentsCreateOutput = {
	message: string;
	projectId: string;
	environment: EnvironmentsCreateOutputEnvironment;
};
type EnvironmentsDeleteInput = {
	hardDelete?: boolean;
	projectId: string;
	id: string;
};
type EnvironmentsGetInput = { envId: string; projectId: string };
type EnvironmentsGetOutput = {
	environment: EnvironmentsCreateOutputEnvironment;
};
type EnvironmentsGetBySlugInput = { projectId: string; envSlug: string };
type EnvironmentsRestoreInput = { projectId: string; id: string };
type EnvironmentsUpdateInput = {
	projectId: string;
	id: string;
	slug?: string;
	name?: string;
	position?: number;
};
type FoldersMoveInput = {
	projectId: string;
	folderId: string;
	destinationEnvironment: string;
	destinationPath?: string;
};
type FoldersMoveOutput = {
	folderId: string;
	sourceEnvironment: string;
	sourcePath: string;
	destinationEnvironment: string;
	destinationPath: string;
};
type FoldersUpdateManyInputFoldersItem = {
	id: string;
	environment: string;
	name: string;
	path?: string;
	description?: string | null;
};
type FoldersUpdateManyInput = {
	projectId: string;
	folders: Array<FoldersUpdateManyInputFoldersItem>;
};
type FoldersUpdateManyOutputFoldersItem = {
	id: string;
	name: string;
	version?: number | null;
	createdAt: string;
	updatedAt: string;
	envId: string;
	parentId?: string | null;
	isReserved?: boolean | null;
	description?: string | null;
	lastSecretModified?: string | null;
};
type FoldersUpdateManyOutput = {
	folders: Array<FoldersUpdateManyOutputFoldersItem>;
};
type ImportsGetSecretsInput = {
	projectId: string;
	environment: string;
	path?: string;
};
type ImportsGetSecretsOutputSecretsItemEnvironmentInfo = {
	id: string;
	name: string;
	slug: string;
};
type ImportsGetSecretsOutputSecretsItemSecretsItemActor = {
	actorId?: string | null;
	actorType?: string | null;
	name?: string | null;
	membershipId?: string | null;
	groupId?: string | null;
};
type ImportsGetSecretsOutputSecretsItemSecretsItem = {
	id: string;
	_id: string;
	workspace: string;
	environment: string;
	version: number;
	type: string;
	secretKey: string;
	secretValue: string;
	secretComment: string;
	secretReminderNote?: string | null;
	secretReminderRepeatDays?: number | null;
	skipMultilineEncoding?: boolean | null;
	createdAt: string;
	updatedAt: string;
	actor?: ImportsGetSecretsOutputSecretsItemSecretsItemActor | null;
	isRotatedSecret?: boolean;
	rotationId?: string | null;
};
type ImportsGetSecretsOutputSecretsItem = {
	secretPath: string;
	environment: string;
	environmentInfo: ImportsGetSecretsOutputSecretsItemEnvironmentInfo;
	folderId?: string;
	secrets: Array<ImportsGetSecretsOutputSecretsItemSecretsItem>;
};
type ImportsGetSecretsOutput = {
	secrets: Array<ImportsGetSecretsOutputSecretsItem>;
};
type RotationsCheckCredentialsPostgresCredentialsInput = { rotationId: string };
type RotationsCreatePostgresCredentialsInputRotateAtUtc = {
	hours: number;
	minutes: number;
};
type RotationsCreatePostgresCredentialsInputParametersPasswordRequirementsRequired =
	{ digits: number; lowercase: number; uppercase: number; symbols: number };
type RotationsCreatePostgresCredentialsInputParametersPasswordRequirements = {
	length: number;
	required: RotationsCreatePostgresCredentialsInputParametersPasswordRequirementsRequired;
	allowedSymbols?: string;
};
type RotationsCreatePostgresCredentialsInputParameters = {
	username1: string;
	username2: string;
	rotationStatement?: string;
	passwordRequirements?: RotationsCreatePostgresCredentialsInputParametersPasswordRequirements;
};
type RotationsCreatePostgresCredentialsInputSecretsMapping = {
	username: string;
	password: string;
};
type RotationsCreatePostgresCredentialsInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreatePostgresCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreatePostgresCredentialsOutputSecretRotationConnection = {
	app: 'postgres';
	name: string;
	id: string;
};
type RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment = {
	slug: string;
	name: string;
	id: string;
};
type RotationsCreatePostgresCredentialsOutputSecretRotationFolder = {
	id: string;
	path: string;
};
type RotationsCreatePostgresCredentialsOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreatePostgresCredentialsOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'postgres-credentials';
	parameters: RotationsCreatePostgresCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreatePostgresCredentialsOutput = {
	secretRotation: RotationsCreatePostgresCredentialsOutputSecretRotation;
};
type RotationsCreateMssqlCredentialsOutputSecretRotationConnection = {
	app: 'mssql';
	name: string;
	id: string;
};
type RotationsCreateMssqlCredentialsOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateMssqlCredentialsOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'mssql-credentials';
	parameters: RotationsCreatePostgresCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateMssqlCredentialsOutput = {
	secretRotation: RotationsCreateMssqlCredentialsOutputSecretRotation;
};
type RotationsCreateMysqlCredentialsOutputSecretRotationConnection = {
	app: 'mysql';
	name: string;
	id: string;
};
type RotationsCreateMysqlCredentialsOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateMysqlCredentialsOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'mysql-credentials';
	parameters: RotationsCreatePostgresCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateMysqlCredentialsOutput = {
	secretRotation: RotationsCreateMysqlCredentialsOutputSecretRotation;
};
type RotationsCreateOracledbCredentialsOutputSecretRotationConnection = {
	app: 'oracledb';
	name: string;
	id: string;
};
type RotationsCreateOracledbCredentialsOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateOracledbCredentialsOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'oracledb-credentials';
	parameters: RotationsCreatePostgresCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateOracledbCredentialsOutput = {
	secretRotation: RotationsCreateOracledbCredentialsOutputSecretRotation;
};
type RotationsCreateAuth0ClientSecretInputParameters = { clientId: string };
type RotationsCreateAuth0ClientSecretInputSecretsMapping = {
	clientId: string;
	clientSecret: string;
};
type RotationsCreateAuth0ClientSecretInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateAuth0ClientSecretInputParameters;
	secretsMapping: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsCreateAuth0ClientSecretOutputSecretRotationConnection = {
	app: 'auth0';
	name: string;
	id: string;
};
type RotationsCreateAuth0ClientSecretOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateAuth0ClientSecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'auth0-client-secret';
	parameters: RotationsCreateAuth0ClientSecretInputParameters;
	secretsMapping: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsCreateAuth0ClientSecretOutput = {
	secretRotation: RotationsCreateAuth0ClientSecretOutputSecretRotation;
};
type RotationsCreateAzureClientSecretInputParameters = {
	objectId: string;
	appName?: string;
	clientId: string;
};
type RotationsCreateAzureClientSecretInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateAzureClientSecretInputParameters;
	secretsMapping: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsCreateAzureClientSecretOutputSecretRotationConnection = {
	app: 'azure-client-secrets';
	name: string;
	id: string;
};
type RotationsCreateAzureClientSecretOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateAzureClientSecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'azure-client-secret';
	parameters: RotationsCreateAzureClientSecretInputParameters;
	secretsMapping: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsCreateAzureClientSecretOutput = {
	secretRotation: RotationsCreateAzureClientSecretOutputSecretRotation;
};
type RotationsCreateAwsIamUserSecretInputParameters = {
	userName: string;
	region?:
		| 'us-east-1'
		| 'us-east-2'
		| 'us-west-1'
		| 'us-west-2'
		| 'us-gov-east-1'
		| 'us-gov-west-1'
		| 'af-south-1'
		| 'ap-east-1'
		| 'ap-south-1'
		| 'ap-south-2'
		| 'ap-northeast-1'
		| 'ap-northeast-2'
		| 'ap-northeast-3'
		| 'ap-southeast-1'
		| 'ap-southeast-2'
		| 'ap-southeast-3'
		| 'ap-southeast-4'
		| 'ca-central-1'
		| 'eu-central-1'
		| 'eu-central-2'
		| 'eu-west-1'
		| 'eu-west-2'
		| 'eu-west-3'
		| 'eu-south-1'
		| 'eu-south-2'
		| 'eu-north-1'
		| 'me-south-1'
		| 'me-central-1'
		| 'sa-east-1';
};
type RotationsCreateAwsIamUserSecretInputSecretsMapping = {
	accessKeyId: string;
	secretAccessKey: string;
};
type RotationsCreateAwsIamUserSecretInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateAwsIamUserSecretInputParameters;
	secretsMapping: RotationsCreateAwsIamUserSecretInputSecretsMapping;
};
type RotationsCreateAwsIamUserSecretOutputSecretRotationConnection = {
	app: 'aws';
	name: string;
	id: string;
};
type RotationsCreateAwsIamUserSecretOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateAwsIamUserSecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'aws-iam-user-secret';
	parameters: RotationsCreateAwsIamUserSecretInputParameters;
	secretsMapping: RotationsCreateAwsIamUserSecretInputSecretsMapping;
};
type RotationsCreateAwsIamUserSecretOutput = {
	secretRotation: RotationsCreateAwsIamUserSecretOutputSecretRotation;
};
type RotationsCreateLdapPasswordInputParameters = {
	dn: string;
	passwordRequirements?: RotationsCreatePostgresCredentialsInputParametersPasswordRequirements;
	rotationMethod?: 'connection-principal' | 'target-principal';
};
type RotationsCreateLdapPasswordInputSecretsMapping = {
	dn: string;
	password: string;
};
type RotationsCreateLdapPasswordInputTemporaryParameters = { password: string };
type RotationsCreateLdapPasswordInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateLdapPasswordInputParameters;
	secretsMapping: RotationsCreateLdapPasswordInputSecretsMapping;
	temporaryParameters?: RotationsCreateLdapPasswordInputTemporaryParameters;
};
type RotationsCreateLdapPasswordOutputSecretRotationConnection = {
	app: 'ldap';
	name: string;
	id: string;
};
type RotationsCreateLdapPasswordOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateLdapPasswordOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'ldap-password';
	parameters: RotationsCreateLdapPasswordInputParameters;
	secretsMapping: RotationsCreateLdapPasswordInputSecretsMapping;
};
type RotationsCreateLdapPasswordOutput = {
	secretRotation: RotationsCreateLdapPasswordOutputSecretRotation;
};
type RotationsCreateOktaClientSecretOutputSecretRotationConnection = {
	app: 'okta';
	name: string;
	id: string;
};
type RotationsCreateOktaClientSecretOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateOktaClientSecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'okta-client-secret';
	parameters: RotationsCreateAuth0ClientSecretInputParameters;
	secretsMapping: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsCreateOktaClientSecretOutput = {
	secretRotation: RotationsCreateOktaClientSecretOutputSecretRotation;
};
type RotationsCreateRedisCredentialsInputParameters = {
	passwordRequirements?: RotationsCreatePostgresCredentialsInputParametersPasswordRequirements;
	permissionScope: string;
};
type RotationsCreateRedisCredentialsInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateRedisCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateRedisCredentialsOutputSecretRotationConnection = {
	app: 'redis';
	name: string;
	id: string;
};
type RotationsCreateRedisCredentialsOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateRedisCredentialsOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'redis-credentials';
	parameters: RotationsCreateRedisCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateRedisCredentialsOutput = {
	secretRotation: RotationsCreateRedisCredentialsOutputSecretRotation;
};
type RotationsCreateMongodbCredentialsInputParameters = {
	username1: string;
	username2: string;
};
type RotationsCreateMongodbCredentialsInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateMongodbCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateMongodbCredentialsOutputSecretRotationConnection = {
	app: 'mongodb';
	name: string;
	id: string;
};
type RotationsCreateMongodbCredentialsOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateMongodbCredentialsOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'mongodb-credentials';
	parameters: RotationsCreateMongodbCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateMongodbCredentialsOutput = {
	secretRotation: RotationsCreateMongodbCredentialsOutputSecretRotation;
};
type RotationsCreateDatabricksServicePrincipalSecretInputParameters = {
	servicePrincipalId: string;
	servicePrincipalName?: string;
	clientId: string;
};
type RotationsCreateDatabricksServicePrincipalSecretInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateDatabricksServicePrincipalSecretInputParameters;
	secretsMapping: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsCreateDatabricksServicePrincipalSecretOutputSecretRotationConnection =
	{ app: 'databricks'; name: string; id: string };
type RotationsCreateDatabricksServicePrincipalSecretOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateDatabricksServicePrincipalSecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'databricks-service-principal-secret';
	parameters: RotationsCreateDatabricksServicePrincipalSecretInputParameters;
	secretsMapping: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsCreateDatabricksServicePrincipalSecretOutput = {
	secretRotation: RotationsCreateDatabricksServicePrincipalSecretOutputSecretRotation;
};
type RotationsCreateUnixLinuxLocalAccountInputParameters = {
	username: string;
	passwordRequirements?: RotationsCreatePostgresCredentialsInputParametersPasswordRequirements;
	rotationMethod?: 'login-as-target' | 'login-as-root';
	useSudo?: boolean;
};
type RotationsCreateUnixLinuxLocalAccountInputTemporaryParameters = {
	password?: string;
};
type RotationsCreateUnixLinuxLocalAccountInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateUnixLinuxLocalAccountInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
	temporaryParameters?: RotationsCreateUnixLinuxLocalAccountInputTemporaryParameters;
};
type RotationsCreateUnixLinuxLocalAccountOutputSecretRotationConnection = {
	app: 'ssh';
	name: string;
	id: string;
};
type RotationsCreateUnixLinuxLocalAccountOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateUnixLinuxLocalAccountOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'unix-linux-local-account';
	parameters: RotationsCreateUnixLinuxLocalAccountInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateUnixLinuxLocalAccountOutput = {
	secretRotation: RotationsCreateUnixLinuxLocalAccountOutputSecretRotation;
};
type RotationsCreateDbtServiceTokenInputParametersPermissionGrantsItem = {
	permissionSet:
		| 'account_admin'
		| 'account_viewer'
		| 'admin'
		| 'analyst'
		| 'billing_admin'
		| 'cost_insights_admin'
		| 'cost_insights_viewer'
		| 'cost_management_admin'
		| 'cost_management_viewer'
		| 'database_admin'
		| 'developer'
		| 'fusion_admin'
		| 'git_admin'
		| 'job_admin'
		| 'job_runner'
		| 'job_viewer'
		| 'manage_marketplace_apps'
		| 'member'
		| 'metadata_only'
		| 'owner'
		| 'project_creator'
		| 'readonly'
		| 'scim_only'
		| 'security_admin'
		| 'semantic_layer_only'
		| 'stakeholder'
		| 'team_admin'
		| 'webhooks_only';
	projectId?: number;
};
type RotationsCreateDbtServiceTokenInputParameters = {
	tokenName: string;
	permissionGrants: Array<RotationsCreateDbtServiceTokenInputParametersPermissionGrantsItem>;
};
type RotationsCreateDbtServiceTokenInputSecretsMapping = {
	serviceToken: string;
};
type RotationsCreateDbtServiceTokenInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateDbtServiceTokenInputParameters;
	secretsMapping: RotationsCreateDbtServiceTokenInputSecretsMapping;
};
type RotationsCreateDbtServiceTokenOutputSecretRotationConnection = {
	app: 'dbt';
	name: string;
	id: string;
};
type RotationsCreateDbtServiceTokenOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateDbtServiceTokenOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'dbt-service-token';
	parameters: RotationsCreateDbtServiceTokenInputParameters;
	secretsMapping: RotationsCreateDbtServiceTokenInputSecretsMapping;
};
type RotationsCreateDbtServiceTokenOutput = {
	secretRotation: RotationsCreateDbtServiceTokenOutputSecretRotation;
};
type RotationsCreateWindowsLocalAccountInputParameters = {
	username: string;
	passwordRequirements?: RotationsCreatePostgresCredentialsInputParametersPasswordRequirements;
	rotationMethod?: 'login-as-target' | 'login-as-root';
};
type RotationsCreateWindowsLocalAccountInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateWindowsLocalAccountInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
	temporaryParameters?: RotationsCreateUnixLinuxLocalAccountInputTemporaryParameters;
};
type RotationsCreateWindowsLocalAccountOutputSecretRotationConnection = {
	app: 'smb';
	name: string;
	id: string;
};
type RotationsCreateWindowsLocalAccountOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateWindowsLocalAccountOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'windows-local-account';
	parameters: RotationsCreateWindowsLocalAccountInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateWindowsLocalAccountOutput = {
	secretRotation: RotationsCreateWindowsLocalAccountOutputSecretRotation;
};
type RotationsCreateOpenRouterApiKeyInputParameters = {
	name: string;
	workspaceId?: string;
	limit?: number | null;
	limitReset?: ('daily' | 'weekly' | 'monthly') | null;
	includeByokInLimit?: boolean | null;
};
type RotationsCreateOpenRouterApiKeyInputSecretsMapping = { apiKey: string };
type RotationsCreateOpenRouterApiKeyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateOpenRouterApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateOpenRouterApiKeyOutputSecretRotationConnection = {
	app: 'open-router';
	name: string;
	id: string;
};
type RotationsCreateOpenRouterApiKeyOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateOpenRouterApiKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'open-router-api-key';
	parameters: RotationsCreateOpenRouterApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateOpenRouterApiKeyOutput = {
	secretRotation: RotationsCreateOpenRouterApiKeyOutputSecretRotation;
};
type RotationsCreateLitellmApiKeyInputParameters = {
	name: string;
	additionalOptions?: string;
	userId?: string;
	teamId?: string;
	models?: Array<string>;
};
type RotationsCreateLitellmApiKeyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateLitellmApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateLitellmApiKeyOutputSecretRotationConnection = {
	app: 'litellm';
	name: string;
	id: string;
};
type RotationsCreateLitellmApiKeyOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateLitellmApiKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'litellm-api-key';
	parameters: RotationsCreateLitellmApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateLitellmApiKeyOutput = {
	secretRotation: RotationsCreateLitellmApiKeyOutputSecretRotation;
};
type RotationsCreateOpenaiServiceAccountInputParameters = {
	projectId: string;
	name: string;
};
type RotationsCreateOpenaiServiceAccountInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateOpenaiServiceAccountInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateOpenaiServiceAccountOutputSecretRotationConnection = {
	app: 'openai';
	name: string;
	id: string;
};
type RotationsCreateOpenaiServiceAccountOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateOpenaiServiceAccountOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'openai-service-account';
	parameters: RotationsCreateOpenaiServiceAccountInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateOpenaiServiceAccountOutput = {
	secretRotation: RotationsCreateOpenaiServiceAccountOutputSecretRotation;
};
type RotationsCreateHpIloLocalAccountOutputSecretRotationConnection = {
	app: 'ssh' | 'redfish';
	name: string;
	id: string;
};
type RotationsCreateHpIloLocalAccountOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateHpIloLocalAccountOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'hp-ilo-local-account';
	parameters: RotationsCreateWindowsLocalAccountInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateHpIloLocalAccountOutput = {
	secretRotation: RotationsCreateHpIloLocalAccountOutputSecretRotation;
};
type RotationsCreateSupabaseApiKeyInputParameters = {
	projectRef: string;
	keyType: 'publishable' | 'secret';
};
type RotationsCreateSupabaseApiKeyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateSupabaseApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateSupabaseApiKeyOutputSecretRotationConnection = {
	app: 'supabase';
	name: string;
	id: string;
};
type RotationsCreateSupabaseApiKeyOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateSupabaseApiKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'supabase-api-key';
	parameters: RotationsCreateSupabaseApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateSupabaseApiKeyOutput = {
	secretRotation: RotationsCreateSupabaseApiKeyOutputSecretRotation;
};
type RotationsCreateSalesforceOauthCredentialsInputParameters = {
	appId: string;
	appName: string;
};
type RotationsCreateSalesforceOauthCredentialsInputSecretsMapping = {
	consumerKey: string;
	consumerSecret: string;
};
type RotationsCreateSalesforceOauthCredentialsInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateSalesforceOauthCredentialsInputParameters;
	secretsMapping: RotationsCreateSalesforceOauthCredentialsInputSecretsMapping;
};
type RotationsCreateSalesforceOauthCredentialsOutputSecretRotationConnection = {
	app: 'salesforce';
	name: string;
	id: string;
};
type RotationsCreateSalesforceOauthCredentialsOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateSalesforceOauthCredentialsOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'salesforce-oauth-credentials';
	parameters: RotationsCreateSalesforceOauthCredentialsInputParameters;
	secretsMapping: RotationsCreateSalesforceOauthCredentialsInputSecretsMapping;
};
type RotationsCreateSalesforceOauthCredentialsOutput = {
	secretRotation: RotationsCreateSalesforceOauthCredentialsOutputSecretRotation;
};
type RotationsCreateDatadogApplicationKeySecretInputParameters = {
	serviceAccountId: string;
};
type RotationsCreateDatadogApplicationKeySecretInputSecretsMapping = {
	applicationKeyId: string;
	applicationKey: string;
};
type RotationsCreateDatadogApplicationKeySecretInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateDatadogApplicationKeySecretInputParameters;
	secretsMapping: RotationsCreateDatadogApplicationKeySecretInputSecretsMapping;
};
type RotationsCreateDatadogApplicationKeySecretOutputSecretRotationConnection =
	{ app: 'datadog'; name: string; id: string };
type RotationsCreateDatadogApplicationKeySecretOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateDatadogApplicationKeySecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'datadog-application-key-secret';
	parameters: RotationsCreateDatadogApplicationKeySecretInputParameters;
	secretsMapping: RotationsCreateDatadogApplicationKeySecretInputSecretsMapping;
};
type RotationsCreateDatadogApplicationKeySecretOutput = {
	secretRotation: RotationsCreateDatadogApplicationKeySecretOutputSecretRotation;
};
type RotationsCreateDatadogApiKeyInputParameters = { name: string };
type RotationsCreateDatadogApiKeyInputSecretsMapping = {
	apiKeyId: string;
	apiKey: string;
};
type RotationsCreateDatadogApiKeyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateDatadogApiKeyInputParameters;
	secretsMapping: RotationsCreateDatadogApiKeyInputSecretsMapping;
};
type RotationsCreateDatadogApiKeyOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateDatadogApplicationKeySecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'datadog-api-key';
	parameters: RotationsCreateDatadogApiKeyInputParameters;
	secretsMapping: RotationsCreateDatadogApiKeyInputSecretsMapping;
};
type RotationsCreateDatadogApiKeyOutput = {
	secretRotation: RotationsCreateDatadogApiKeyOutputSecretRotation;
};
type RotationsCreateConvexAccessKeyInputParameters = { namePrefix: string };
type RotationsCreateConvexAccessKeyInputSecretsMapping = { accessKey: string };
type RotationsCreateConvexAccessKeyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateConvexAccessKeyInputParameters;
	secretsMapping: RotationsCreateConvexAccessKeyInputSecretsMapping;
};
type RotationsCreateConvexAccessKeyOutputSecretRotationConnection = {
	app: 'convex';
	name: string;
	id: string;
};
type RotationsCreateConvexAccessKeyOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateConvexAccessKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'convex-access-key';
	parameters: RotationsCreateConvexAccessKeyInputParameters;
	secretsMapping: RotationsCreateConvexAccessKeyInputSecretsMapping;
};
type RotationsCreateConvexAccessKeyOutput = {
	secretRotation: RotationsCreateConvexAccessKeyOutputSecretRotation;
};
type RotationsCreateFireworksApiKeyInputParameters = {
	serviceAccountUserId: string;
};
type RotationsCreateFireworksApiKeyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateFireworksApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateFireworksApiKeyOutputSecretRotationConnection = {
	app: 'fireworks';
	name: string;
	id: string;
};
type RotationsCreateFireworksApiKeyOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateFireworksApiKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'fireworks-api-key';
	parameters: RotationsCreateFireworksApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateFireworksApiKeyOutput = {
	secretRotation: RotationsCreateFireworksApiKeyOutputSecretRotation;
};
type RotationsCreateSnowflakeUserKeyPairInputParametersModulusLength =
	| 2048
	| 4096;
type RotationsCreateSnowflakeUserKeyPairInputParameters = {
	username: string;
	modulusLength?: RotationsCreateSnowflakeUserKeyPairInputParametersModulusLength;
};
type RotationsCreateSnowflakeUserKeyPairInputSecretsMapping = {
	privateKey: string;
	publicKey: string;
};
type RotationsCreateSnowflakeUserKeyPairInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateSnowflakeUserKeyPairInputParameters;
	secretsMapping: RotationsCreateSnowflakeUserKeyPairInputSecretsMapping;
};
type RotationsCreateSnowflakeUserKeyPairOutputSecretRotationConnection = {
	app: 'snowflake';
	name: string;
	id: string;
};
type RotationsCreateSnowflakeUserKeyPairOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateSnowflakeUserKeyPairOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'snowflake-user-key-pair';
	parameters: RotationsCreateSnowflakeUserKeyPairInputParameters;
	secretsMapping: RotationsCreateSnowflakeUserKeyPairInputSecretsMapping;
};
type RotationsCreateSnowflakeUserKeyPairOutput = {
	secretRotation: RotationsCreateSnowflakeUserKeyPairOutputSecretRotation;
};
type RotationsCreateCloudflareApiTokenInputParametersPoliciesItem = {
	effect: 'allow' | 'deny';
	scope: 'account' | 'all-zones' | 'zones';
	zoneIds?: Array<string>;
	permissionGroupIds: Array<string>;
};
type RotationsCreateCloudflareApiTokenInputParameters = {
	name: string;
	policies: Array<RotationsCreateCloudflareApiTokenInputParametersPoliciesItem>;
	allowedIps?: Array<string>;
	disallowedIps?: Array<string>;
};
type RotationsCreateCloudflareApiTokenInputSecretsMapping = {
	tokenId: string;
	apiToken: string;
};
type RotationsCreateCloudflareApiTokenInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateCloudflareApiTokenInputParameters;
	secretsMapping: RotationsCreateCloudflareApiTokenInputSecretsMapping;
};
type RotationsCreateCloudflareApiTokenOutputSecretRotationConnection = {
	app: 'cloudflare';
	name: string;
	id: string;
};
type RotationsCreateCloudflareApiTokenOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateCloudflareApiTokenOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'cloudflare-api-token';
	parameters: RotationsCreateCloudflareApiTokenInputParameters;
	secretsMapping: RotationsCreateCloudflareApiTokenInputSecretsMapping;
};
type RotationsCreateCloudflareApiTokenOutput = {
	secretRotation: RotationsCreateCloudflareApiTokenOutputSecretRotation;
};
type RotationsCreateCloudflareR2AccessKeyInputParametersBucketsItem = {
	name: string;
	jurisdiction?: 'default' | 'eu' | 'fedramp';
};
type RotationsCreateCloudflareR2AccessKeyInputParameters = {
	name: string;
	buckets: Array<RotationsCreateCloudflareR2AccessKeyInputParametersBucketsItem>;
	accessLevel?: 'object-read' | 'object-read-write';
	allowedIps?: Array<string>;
	disallowedIps?: Array<string>;
};
type RotationsCreateCloudflareR2AccessKeyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateCloudflareR2AccessKeyInputParameters;
	secretsMapping: RotationsCreateAwsIamUserSecretInputSecretsMapping;
};
type RotationsCreateCloudflareR2AccessKeyOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateCloudflareApiTokenOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'cloudflare-r2-access-key';
	parameters: RotationsCreateCloudflareR2AccessKeyInputParameters;
	secretsMapping: RotationsCreateAwsIamUserSecretInputSecretsMapping;
};
type RotationsCreateCloudflareR2AccessKeyOutput = {
	secretRotation: RotationsCreateCloudflareR2AccessKeyOutputSecretRotation;
};
type RotationsCreateStripeApiKeyInputParameters = {
	keyName?: string;
	permissions: Array<
		| 'account_link_write'
		| 'adjustment_read'
		| 'api_key_write'
		| 'apple_pay_domain_read'
		| 'apple_pay_domain_write'
		| 'application_fee_read'
		| 'application_fee_write'
		| 'balance_read'
		| 'balance_transaction_source_read'
		| 'billing_analytics_meter_usage_read'
		| 'billing_clock_read'
		| 'billing_clock_write'
		| 'billing_intent_read'
		| 'billing_meter_event_read'
		| 'billing_meter_event_write'
		| 'billing_meter_read'
		| 'billing_meter_write'
		| 'billing_profile_read'
		| 'billing_profile_write'
		| 'billing_settings_read'
		| 'billing_settings_write'
		| 'capital_for_platforms_financing_offer_read'
		| 'capital_for_platforms_financing_offer_write'
		| 'capital_for_platforms_financing_summary_read'
		| 'capital_for_platforms_financing_transaction_read'
		| 'charge_read'
		| 'charge_write'
		| 'checkout_session_read'
		| 'checkout_session_write'
		| 'confirmation_token_client_read'
		| 'confirmation_token_client_write'
		| 'confirmation_token_read'
		| 'connected_account_read'
		| 'connected_account_write'
		| 'coupon_read'
		| 'coupon_write'
		| 'credit_note_read'
		| 'credit_note_write'
		| 'customer_portal_read'
		| 'customer_portal_write'
		| 'customer_read'
		| 'customer_session_read'
		| 'customer_session_write'
		| 'customer_write'
		| 'dispute_read'
		| 'dispute_write'
		| 'edit_link_write'
		| 'entitlement_read'
		| 'event_read'
		| 'fee_domain_resources_read'
		| 'file_read'
		| 'file_write'
		| 'financial_account_read'
		| 'inbound_transfer_read'
		| 'invoice_read'
		| 'invoice_write'
		| 'issuing_authorization_read'
		| 'issuing_authorization_write'
		| 'issuing_card_read'
		| 'issuing_card_write'
		| 'issuing_cardholder_read'
		| 'issuing_cardholder_write'
		| 'issuing_credit_ledger_read'
		| 'issuing_credit_ledger_write'
		| 'issuing_dispute_read'
		| 'issuing_dispute_write'
		| 'issuing_read'
		| 'issuing_token_network_data_read'
		| 'issuing_token_read'
		| 'issuing_token_write'
		| 'issuing_transaction_read'
		| 'issuing_transaction_write'
		| 'issuing_verification_write'
		| 'issuing_write'
		| 'mandate_read'
		| 'mandate_write'
		| 'order_read'
		| 'order_write'
		| 'outbound_payment_read'
		| 'outbound_transfer_read'
		| 'payment_intent_read'
		| 'payment_intent_write'
		| 'payment_links_read'
		| 'payment_links_write'
		| 'payment_method_configurations_read'
		| 'payment_method_configurations_write'
		| 'payment_method_domain_read'
		| 'payment_method_domain_write'
		| 'payment_method_read'
		| 'payment_method_write'
		| 'payment_records_read'
		| 'payment_records_write'
		| 'payout_intent_read'
		| 'payout_read'
		| 'payout_write'
		| 'plan_read'
		| 'plan_write'
		| 'product_catalog_import_read'
		| 'product_catalog_import_write'
		| 'product_read'
		| 'product_write'
		| 'promotion_code_read'
		| 'promotion_code_write'
		| 'provisioning_account_request_read'
		| 'provisioning_account_request_write'
		| 'provisioning_project_read'
		| 'provisioning_project_write'
		| 'provisioning_resource_read'
		| 'provisioning_resource_write'
		| 'quote_read'
		| 'quote_write'
		| 'rate_card_subscription_write'
		| 'rate_card_write'
		| 'received_credit_read'
		| 'received_debit_read'
		| 'recipient_verification_read'
		| 'report_runs_and_report_types_read'
		| 'report_runs_and_report_types_write'
		| 'review_read'
		| 'review_write'
		| 'secret_read'
		| 'secret_write'
		| 'setup_intent_read'
		| 'setup_intent_write'
		| 'shipping_rate_read'
		| 'shipping_rate_write'
		| 'sku_read'
		| 'sku_write'
		| 'source_read'
		| 'source_write'
		| 'subscription_read'
		| 'subscription_write'
		| 'tax_calculations_and_transactions_read'
		| 'tax_calculations_and_transactions_write'
		| 'tax_locations_read'
		| 'tax_locations_write'
		| 'tax_rate_read'
		| 'tax_rate_write'
		| 'tax_settings_read'
		| 'tax_settings_write'
		| 'terminal_configuration_read'
		| 'terminal_configuration_write'
		| 'terminal_connection_token_write'
		| 'terminal_location_read'
		| 'terminal_location_write'
		| 'terminal_reader_read'
		| 'terminal_reader_write'
		| 'token_read'
		| 'token_write'
		| 'top_up_read'
		| 'top_up_write'
		| 'transaction_read'
		| 'transfer_read'
		| 'transfer_write'
		| 'treasury_transaction_read'
		| 'usage_record_read'
		| 'usage_record_write'
		| 'webhook_read'
		| 'webhook_write'
	>;
};
type RotationsCreateStripeApiKeyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateStripeApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateStripeApiKeyOutputSecretRotationConnection = {
	app: 'stripe';
	name: string;
	id: string;
};
type RotationsCreateStripeApiKeyOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateStripeApiKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'stripe-api-key';
	parameters: RotationsCreateStripeApiKeyInputParameters;
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsCreateStripeApiKeyOutput = {
	secretRotation: RotationsCreateStripeApiKeyOutputSecretRotation;
};
type RotationsCreateGcpServiceAccountKeyInputParameters = {
	serviceAccountEmail: string;
};
type RotationsCreateGcpServiceAccountKeyInputSecretsMapping = {
	serviceAccountKey: string;
};
type RotationsCreateGcpServiceAccountKeyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateGcpServiceAccountKeyInputParameters;
	secretsMapping: RotationsCreateGcpServiceAccountKeyInputSecretsMapping;
};
type RotationsCreateGcpServiceAccountKeyOutputSecretRotationConnection = {
	app: 'gcp';
	name: string;
	id: string;
};
type RotationsCreateGcpServiceAccountKeyOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateGcpServiceAccountKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'gcp-service-account-key';
	parameters: RotationsCreateGcpServiceAccountKeyInputParameters;
	secretsMapping: RotationsCreateGcpServiceAccountKeyInputSecretsMapping;
};
type RotationsCreateGcpServiceAccountKeyOutput = {
	secretRotation: RotationsCreateGcpServiceAccountKeyOutputSecretRotation;
};
type RotationsCreateClickhouseCredentialsOutputSecretRotationConnection = {
	app: 'clickhouse';
	name: string;
	id: string;
};
type RotationsCreateClickhouseCredentialsOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateClickhouseCredentialsOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'clickhouse-credentials';
	parameters: RotationsCreateMongodbCredentialsInputParameters;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsCreateClickhouseCredentialsOutput = {
	secretRotation: RotationsCreateClickhouseCredentialsOutputSecretRotation;
};
type RotationsCreateGitlabServiceAccountTokenInputParameters = {
	groupId: string;
	serviceAccountId: string;
	name: string;
	description?: string;
	scopes: Array<
		| 'api'
		| 'read_api'
		| 'read_user'
		| 'read_repository'
		| 'write_repository'
		| 'read_registry'
		| 'write_registry'
		| 'read_virtual_registry'
		| 'write_virtual_registry'
		| 'create_runner'
		| 'manage_runner'
		| 'ai_features'
		| 'k8s_proxy'
		| 'self_rotate'
	>;
};
type RotationsCreateGitlabServiceAccountTokenInputSecretsMapping = {
	tokenId: string;
	token: string;
};
type RotationsCreateGitlabServiceAccountTokenInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateGitlabServiceAccountTokenInputParameters;
	secretsMapping: RotationsCreateGitlabServiceAccountTokenInputSecretsMapping;
};
type RotationsCreateGitlabServiceAccountTokenOutputSecretRotationConnection = {
	app: 'gitlab';
	name: string;
	id: string;
};
type RotationsCreateGitlabServiceAccountTokenOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateGitlabServiceAccountTokenOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'gitlab-service-account-token';
	parameters: RotationsCreateGitlabServiceAccountTokenInputParameters;
	secretsMapping: RotationsCreateGitlabServiceAccountTokenInputSecretsMapping;
};
type RotationsCreateGitlabServiceAccountTokenOutput = {
	secretRotation: RotationsCreateGitlabServiceAccountTokenOutputSecretRotation;
};
type RotationsCreateGitlabGroupAccessTokenInputParameters = {
	groupId: string;
	name: string;
	description?: string;
	scopes: Array<
		| 'api'
		| 'read_api'
		| 'read_user'
		| 'read_repository'
		| 'write_repository'
		| 'read_registry'
		| 'write_registry'
		| 'read_virtual_registry'
		| 'write_virtual_registry'
		| 'create_runner'
		| 'manage_runner'
		| 'ai_features'
		| 'k8s_proxy'
		| 'self_rotate'
	>;
	accessLevel?: 10 | 15 | 20 | 25 | 30 | 40 | 50;
};
type RotationsCreateGitlabGroupAccessTokenInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	isAutoRotationEnabled?: boolean;
	rotationInterval: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters: RotationsCreateGitlabGroupAccessTokenInputParameters;
	secretsMapping: RotationsCreateGitlabServiceAccountTokenInputSecretsMapping;
};
type RotationsCreateGitlabGroupAccessTokenOutputSecretRotation = {
	id: string;
	name: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	activeIndex?: number;
	folderId: string;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	rotationInterval: number;
	rotationStatus: string;
	lastRotationAttemptedAt: string;
	lastRotatedAt: string;
	lastRotationJobId?: string | null;
	nextRotationAt?: string | null;
	isLastRotationManual?: boolean;
	connection: RotationsCreateGitlabServiceAccountTokenOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment;
	projectId: string;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder;
	rotateAtUtc: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	lastRotationMessage?: string | null;
	type: 'gitlab-group-access-token';
	parameters: RotationsCreateGitlabGroupAccessTokenInputParameters;
	secretsMapping: RotationsCreateGitlabServiceAccountTokenInputSecretsMapping;
};
type RotationsCreateGitlabGroupAccessTokenOutput = {
	secretRotation: RotationsCreateGitlabGroupAccessTokenOutputSecretRotation;
};
type RotationsDeletePostgresCredentialsInput = {
	deleteSecrets?: boolean;
	revokeGeneratedCredentials?: boolean;
	rotationId: string;
};
type RotationsGetByNamePostgresCredentialsInput = {
	projectId: string;
	secretPath: string;
	environment: string;
	rotationName: string;
};
type RotationsGetGeneratedCredentialsPostgresCredentialsOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'postgres-credentials';
};
type RotationsGetGeneratedCredentialsMssqlCredentialsOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'mssql-credentials';
};
type RotationsGetGeneratedCredentialsMysqlCredentialsOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'mysql-credentials';
};
type RotationsGetGeneratedCredentialsOracledbCredentialsOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'oracledb-credentials';
};
type RotationsGetGeneratedCredentialsAuth0ClientSecretOutput = {
	generatedCredentials: Array<RotationsCreateAuth0ClientSecretInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'auth0-client-secret';
};
type RotationsGetGeneratedCredentialsAzureClientSecretOutputGeneratedCredentialsItem =
	{ clientId: string; clientSecret: string; keyId: string };
type RotationsGetGeneratedCredentialsAzureClientSecretOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsAzureClientSecretOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'azure-client-secret';
};
type RotationsGetGeneratedCredentialsAwsIamUserSecretOutput = {
	generatedCredentials: Array<RotationsCreateAwsIamUserSecretInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'aws-iam-user-secret';
};
type RotationsGetGeneratedCredentialsLdapPasswordOutput = {
	generatedCredentials: Array<RotationsCreateLdapPasswordInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'ldap-password';
};
type RotationsGetGeneratedCredentialsOktaClientSecretOutputGeneratedCredentialsItem =
	{ clientId: string; clientSecret: string; secretId: string };
type RotationsGetGeneratedCredentialsOktaClientSecretOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsOktaClientSecretOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'okta-client-secret';
};
type RotationsGetGeneratedCredentialsRedisCredentialsOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'redis-credentials';
};
type RotationsGetGeneratedCredentialsMongodbCredentialsOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'mongodb-credentials';
};
type RotationsGetGeneratedCredentialsDatabricksServicePrincipalSecretOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsOktaClientSecretOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'databricks-service-principal-secret';
};
type RotationsGetGeneratedCredentialsUnixLinuxLocalAccountOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'unix-linux-local-account';
};
type RotationsGetGeneratedCredentialsDbtServiceTokenOutputGeneratedCredentialsItem =
	{ serviceToken: string; tokenId: number; tokenName: string };
type RotationsGetGeneratedCredentialsDbtServiceTokenOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsDbtServiceTokenOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'dbt-service-token';
};
type RotationsGetGeneratedCredentialsWindowsLocalAccountOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'windows-local-account';
};
type RotationsGetGeneratedCredentialsOpenRouterApiKeyOutputGeneratedCredentialsItem =
	{ apiKey: string; keyHash: string };
type RotationsGetGeneratedCredentialsOpenRouterApiKeyOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsOpenRouterApiKeyOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'open-router-api-key';
};
type RotationsGetGeneratedCredentialsLitellmApiKeyOutput = {
	generatedCredentials: Array<RotationsCreateOpenRouterApiKeyInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'litellm-api-key';
};
type RotationsGetGeneratedCredentialsOpenaiServiceAccountOutputGeneratedCredentialsItem =
	{ apiKey: string; serviceAccountId: string };
type RotationsGetGeneratedCredentialsOpenaiServiceAccountOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsOpenaiServiceAccountOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'openai-service-account';
};
type RotationsGetGeneratedCredentialsHpIloLocalAccountOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'hp-ilo-local-account';
};
type RotationsGetGeneratedCredentialsSupabaseApiKeyOutputGeneratedCredentialsItem =
	{ apiKey: string; keyId: string };
type RotationsGetGeneratedCredentialsSupabaseApiKeyOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsSupabaseApiKeyOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'supabase-api-key';
};
type RotationsGetGeneratedCredentialsSalesforceOauthCredentialsOutputGeneratedCredentialsItem =
	{ consumerKey: string; consumerSecret: string; stagedCredentialUrl: string };
type RotationsGetGeneratedCredentialsSalesforceOauthCredentialsOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsSalesforceOauthCredentialsOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'salesforce-oauth-credentials';
};
type RotationsGetGeneratedCredentialsDatadogApplicationKeySecretOutput = {
	generatedCredentials: Array<RotationsCreateDatadogApplicationKeySecretInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'datadog-application-key-secret';
};
type RotationsGetGeneratedCredentialsDatadogApiKeyOutput = {
	generatedCredentials: Array<RotationsCreateDatadogApiKeyInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'datadog-api-key';
};
type RotationsGetGeneratedCredentialsConvexAccessKeyOutputGeneratedCredentialsItem =
	{ accessKeyId: string; accessKey: string };
type RotationsGetGeneratedCredentialsConvexAccessKeyOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsConvexAccessKeyOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'convex-access-key';
};
type RotationsGetGeneratedCredentialsFireworksApiKeyOutputGeneratedCredentialsItem =
	{ keyId: string; apiKey: string };
type RotationsGetGeneratedCredentialsFireworksApiKeyOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsFireworksApiKeyOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'fireworks-api-key';
};
type RotationsGetGeneratedCredentialsSnowflakeUserKeyPairOutput = {
	generatedCredentials: Array<RotationsCreateSnowflakeUserKeyPairInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'snowflake-user-key-pair';
};
type RotationsGetGeneratedCredentialsCloudflareApiTokenOutput = {
	generatedCredentials: Array<RotationsCreateCloudflareApiTokenInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'cloudflare-api-token';
};
type RotationsGetGeneratedCredentialsCloudflareR2AccessKeyOutput = {
	generatedCredentials: Array<RotationsCreateAwsIamUserSecretInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'cloudflare-r2-access-key';
};
type RotationsGetGeneratedCredentialsStripeApiKeyOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsFireworksApiKeyOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'stripe-api-key';
};
type RotationsGetGeneratedCredentialsGcpServiceAccountKeyOutputGeneratedCredentialsItem =
	{ keyId: string; serviceAccountKey: string };
type RotationsGetGeneratedCredentialsGcpServiceAccountKeyOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsGcpServiceAccountKeyOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'gcp-service-account-key';
};
type RotationsGetGeneratedCredentialsClickhouseCredentialsOutput = {
	generatedCredentials: Array<RotationsCreatePostgresCredentialsInputSecretsMapping>;
	activeIndex: number;
	rotationId: string;
	type: 'clickhouse-credentials';
};
type RotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItemSettings =
	{
		name: string;
		description?: string;
		scopes: Array<string>;
		accessLevel?: number;
	};
type RotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItem =
	{
		tokenId: string;
		token: string;
		settings?: RotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItemSettings;
		instanceUrl?: string;
	};
type RotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'gitlab-service-account-token';
};
type RotationsGetGeneratedCredentialsGitlabGroupAccessTokenOutput = {
	generatedCredentials: Array<RotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItem>;
	activeIndex: number;
	rotationId: string;
	type: 'gitlab-group-access-token';
};
type RotationsListInput = { projectId: string };
type RotationsListOutputSecretRotationsItem =
	| RotationsCreatePostgresCredentialsOutputSecretRotation
	| RotationsCreateMssqlCredentialsOutputSecretRotation
	| RotationsCreateMysqlCredentialsOutputSecretRotation
	| RotationsCreateOracledbCredentialsOutputSecretRotation
	| RotationsCreateAuth0ClientSecretOutputSecretRotation
	| RotationsCreateAzureClientSecretOutputSecretRotation
	| RotationsCreateLdapPasswordOutputSecretRotation
	| RotationsCreateAwsIamUserSecretOutputSecretRotation
	| RotationsCreateOktaClientSecretOutputSecretRotation
	| RotationsCreateRedisCredentialsOutputSecretRotation
	| RotationsCreateMongodbCredentialsOutputSecretRotation
	| RotationsCreateDatabricksServicePrincipalSecretOutputSecretRotation
	| RotationsCreateUnixLinuxLocalAccountOutputSecretRotation
	| RotationsCreateDbtServiceTokenOutputSecretRotation
	| RotationsCreateWindowsLocalAccountOutputSecretRotation
	| RotationsCreateOpenRouterApiKeyOutputSecretRotation
	| RotationsCreateLitellmApiKeyOutputSecretRotation
	| RotationsCreateOpenaiServiceAccountOutputSecretRotation
	| RotationsCreateHpIloLocalAccountOutputSecretRotation
	| RotationsCreateSupabaseApiKeyOutputSecretRotation
	| RotationsCreateSalesforceOauthCredentialsOutputSecretRotation
	| RotationsCreateDatadogApplicationKeySecretOutputSecretRotation
	| RotationsCreateDatadogApiKeyOutputSecretRotation
	| RotationsCreateConvexAccessKeyOutputSecretRotation
	| RotationsCreateFireworksApiKeyOutputSecretRotation
	| RotationsCreateSnowflakeUserKeyPairOutputSecretRotation
	| RotationsCreateCloudflareApiTokenOutputSecretRotation
	| RotationsCreateCloudflareR2AccessKeyOutputSecretRotation
	| RotationsCreateStripeApiKeyOutputSecretRotation
	| RotationsCreateGcpServiceAccountKeyOutputSecretRotation
	| RotationsCreateClickhouseCredentialsOutputSecretRotation
	| RotationsCreateGitlabServiceAccountTokenOutputSecretRotation
	| RotationsCreateGitlabGroupAccessTokenOutputSecretRotation;
type RotationsListOutput = {
	secretRotations: Array<RotationsListOutputSecretRotationsItem>;
};
type RotationsListByProviderPostgresCredentialsOutput = {
	secretRotations: Array<RotationsCreatePostgresCredentialsOutputSecretRotation>;
};
type RotationsListByProviderMssqlCredentialsOutput = {
	secretRotations: Array<RotationsCreateMssqlCredentialsOutputSecretRotation>;
};
type RotationsListByProviderMysqlCredentialsOutput = {
	secretRotations: Array<RotationsCreateMysqlCredentialsOutputSecretRotation>;
};
type RotationsListByProviderOracledbCredentialsOutput = {
	secretRotations: Array<RotationsCreateOracledbCredentialsOutputSecretRotation>;
};
type RotationsListByProviderAuth0ClientSecretOutput = {
	secretRotations: Array<RotationsCreateAuth0ClientSecretOutputSecretRotation>;
};
type RotationsListByProviderAzureClientSecretOutput = {
	secretRotations: Array<RotationsCreateAzureClientSecretOutputSecretRotation>;
};
type RotationsListByProviderAwsIamUserSecretOutput = {
	secretRotations: Array<RotationsCreateAwsIamUserSecretOutputSecretRotation>;
};
type RotationsListByProviderLdapPasswordOutput = {
	secretRotations: Array<RotationsCreateLdapPasswordOutputSecretRotation>;
};
type RotationsListByProviderOktaClientSecretOutput = {
	secretRotations: Array<RotationsCreateOktaClientSecretOutputSecretRotation>;
};
type RotationsListByProviderRedisCredentialsOutput = {
	secretRotations: Array<RotationsCreateRedisCredentialsOutputSecretRotation>;
};
type RotationsListByProviderMongodbCredentialsOutput = {
	secretRotations: Array<RotationsCreateMongodbCredentialsOutputSecretRotation>;
};
type RotationsListByProviderDatabricksServicePrincipalSecretOutput = {
	secretRotations: Array<RotationsCreateDatabricksServicePrincipalSecretOutputSecretRotation>;
};
type RotationsListByProviderUnixLinuxLocalAccountOutput = {
	secretRotations: Array<RotationsCreateUnixLinuxLocalAccountOutputSecretRotation>;
};
type RotationsListByProviderDbtServiceTokenOutput = {
	secretRotations: Array<RotationsCreateDbtServiceTokenOutputSecretRotation>;
};
type RotationsListByProviderWindowsLocalAccountOutput = {
	secretRotations: Array<RotationsCreateWindowsLocalAccountOutputSecretRotation>;
};
type RotationsListByProviderOpenRouterApiKeyOutput = {
	secretRotations: Array<RotationsCreateOpenRouterApiKeyOutputSecretRotation>;
};
type RotationsListByProviderLitellmApiKeyOutput = {
	secretRotations: Array<RotationsCreateLitellmApiKeyOutputSecretRotation>;
};
type RotationsListByProviderOpenaiServiceAccountOutput = {
	secretRotations: Array<RotationsCreateOpenaiServiceAccountOutputSecretRotation>;
};
type RotationsListByProviderHpIloLocalAccountOutput = {
	secretRotations: Array<RotationsCreateHpIloLocalAccountOutputSecretRotation>;
};
type RotationsListByProviderSupabaseApiKeyOutput = {
	secretRotations: Array<RotationsCreateSupabaseApiKeyOutputSecretRotation>;
};
type RotationsListByProviderSalesforceOauthCredentialsOutput = {
	secretRotations: Array<RotationsCreateSalesforceOauthCredentialsOutputSecretRotation>;
};
type RotationsListByProviderDatadogApplicationKeySecretOutput = {
	secretRotations: Array<RotationsCreateDatadogApplicationKeySecretOutputSecretRotation>;
};
type RotationsListByProviderDatadogApiKeyOutput = {
	secretRotations: Array<RotationsCreateDatadogApiKeyOutputSecretRotation>;
};
type RotationsListByProviderConvexAccessKeyOutput = {
	secretRotations: Array<RotationsCreateConvexAccessKeyOutputSecretRotation>;
};
type RotationsListByProviderFireworksApiKeyOutput = {
	secretRotations: Array<RotationsCreateFireworksApiKeyOutputSecretRotation>;
};
type RotationsListByProviderSnowflakeUserKeyPairOutput = {
	secretRotations: Array<RotationsCreateSnowflakeUserKeyPairOutputSecretRotation>;
};
type RotationsListByProviderCloudflareApiTokenOutput = {
	secretRotations: Array<RotationsCreateCloudflareApiTokenOutputSecretRotation>;
};
type RotationsListByProviderCloudflareR2AccessKeyOutput = {
	secretRotations: Array<RotationsCreateCloudflareR2AccessKeyOutputSecretRotation>;
};
type RotationsListByProviderStripeApiKeyOutput = {
	secretRotations: Array<RotationsCreateStripeApiKeyOutputSecretRotation>;
};
type RotationsListByProviderGcpServiceAccountKeyOutput = {
	secretRotations: Array<RotationsCreateGcpServiceAccountKeyOutputSecretRotation>;
};
type RotationsListByProviderClickhouseCredentialsOutput = {
	secretRotations: Array<RotationsCreateClickhouseCredentialsOutputSecretRotation>;
};
type RotationsListByProviderGitlabServiceAccountTokenOutput = {
	secretRotations: Array<RotationsCreateGitlabServiceAccountTokenOutputSecretRotation>;
};
type RotationsListByProviderGitlabGroupAccessTokenOutput = {
	secretRotations: Array<RotationsCreateGitlabGroupAccessTokenOutputSecretRotation>;
};
type RotationsListOptionsInput = {};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant1Template = {
	createUserStatement: string;
	rotationStatement: string;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant1 = {
	name: 'PostgreSQL Credentials';
	connection: 'postgres';
	type: 'postgres-credentials';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant1Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant2 = {
	name: 'Microsoft SQL Server Credentials';
	connection: 'mssql';
	type: 'mssql-credentials';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant1Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant3 = {
	name: 'MySQL Credentials';
	connection: 'mysql';
	type: 'mysql-credentials';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant1Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant4 = {
	name: 'OracleDB Credentials';
	connection: 'oracledb';
	type: 'oracledb-credentials';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant1Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant5Template = {
	secretsMapping: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant5 = {
	name: 'Auth0 Client Secret';
	connection: 'auth0';
	type: 'auth0-client-secret';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant5Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant6 = {
	name: 'Azure Client Secret';
	connection: 'azure-client-secrets';
	type: 'azure-client-secret';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant5Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant7Template = {
	secretsMapping: RotationsCreateAwsIamUserSecretInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant7 = {
	name: 'AWS IAM User Secret';
	connection: 'aws';
	type: 'aws-iam-user-secret';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant7Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant8Template = {
	secretsMapping: RotationsCreateLdapPasswordInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant8 = {
	name: 'LDAP Password';
	connection: 'ldap';
	type: 'ldap-password';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant8Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant9 = {
	name: 'Okta Client Secret';
	connection: 'okta';
	type: 'okta-client-secret';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant5Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant10Template = {
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant10 = {
	name: 'Redis Credentials';
	connection: 'redis';
	type: 'redis-credentials';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant10Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant11Template = {
	createUserStatement: string;
	secretsMapping: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant11 = {
	name: 'MongoDB Credentials';
	connection: 'mongodb';
	type: 'mongodb-credentials';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant11Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant12 = {
	name: 'Databricks Service Principal Secret';
	connection: 'databricks';
	type: 'databricks-service-principal-secret';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant5Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant13 = {
	name: 'Unix/Linux Local Account';
	connection: 'ssh';
	type: 'unix-linux-local-account';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant10Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant14Template = {
	secretsMapping: RotationsCreateDbtServiceTokenInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant14 = {
	name: 'DBT Service Token';
	connection: 'dbt';
	type: 'dbt-service-token';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant14Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant15 = {
	name: 'Windows Local Account';
	connection: 'smb';
	type: 'windows-local-account';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant10Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant16Template = {
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant16 = {
	name: 'OpenRouter API Key';
	connection: 'open-router';
	type: 'open-router-api-key';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant16Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant17 = {
	name: 'LiteLLM API Key';
	connection: 'litellm';
	type: 'litellm-api-key';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant16Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant18 = {
	name: 'OpenAI Service Account';
	connection: 'openai';
	type: 'openai-service-account';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant16Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant19 = {
	name: 'HP iLO Local Account';
	connection: 'ssh';
	additionalConnections?: Array<
		| 'github'
		| 'github-radar'
		| 'aws'
		| 'databricks'
		| 'gcp'
		| 'azure-key-vault'
		| 'azure-app-configuration'
		| 'azure-client-secrets'
		| 'azure-devops'
		| 'azure-adcs'
		| 'adcs'
		| 'azure-dns'
		| 'humanitec'
		| 'terraform-cloud'
		| 'vercel'
		| 'postgres'
		| 'mssql'
		| 'mysql'
		| 'camunda'
		| 'windmill'
		| 'auth0'
		| 'hashicorp-vault'
		| 'ldap'
		| 'teamcity'
		| 'oci'
		| 'oracledb'
		| '1password'
		| 'heroku'
		| 'render'
		| 'flyio'
		| 'trigger-dev'
		| 'gitlab'
		| 'cloudflare'
		| 'dns-made-easy'
		| 'ultradns'
		| 'zabbix'
		| 'railway'
		| 'bitbucket'
		| 'checkly'
		| 'supabase'
		| 'digital-ocean'
		| 'netlify'
		| 'okta'
		| 'redis'
		| 'mongodb'
		| 'laravel-forge'
		| 'chef'
		| 'northflank'
		| 'octopus-deploy'
		| 'ssh'
		| 'dbt'
		| 'smb'
		| 'winrm'
		| 'open-router'
		| 'openai'
		| 'circleci'
		| 'azure-entra-id'
		| 'venafi'
		| 'venafi-tpp'
		| 'external-infisical'
		| 'doppler'
		| 'netscaler'
		| 'palo-alto-networks'
		| 'anthropic'
		| 'ovh'
		| 'devin'
		| 'ona'
		| 'digicert'
		| 'travis-ci'
		| 'salesforce'
		| 'snowflake'
		| 'datadog'
		| 'f5-big-ip'
		| 'godaddy'
		| 'convex'
		| 'rundeck'
		| 'portainer'
		| 'hasura-cloud'
		| 'qovery'
		| 'cloud-66'
		| 'litellm'
		| 'fireworks'
		| 'kemp-loadmaster'
		| 'imperva'
		| 'microsoft-intune'
		| 'nutanix-prism-central'
		| 'powerdns'
		| 'spacelift'
		| 'daytona'
		| 'stripe'
		| 'keeper'
		| 'redfish'
		| 'servicenow'
		| 's3-compatible'
		| 'azure-blob-storage'
		| 'jira'
		| 'clickhouse'
		| 'incident-io'
		| 'sentinelone'
		| 'linear'
		| 'jenkins'
		| 'coolify'
		| 'buildkite'
		| 'rfc2136'
	>;
	type: 'hp-ilo-local-account';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant10Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant20 = {
	name: 'Supabase API Key';
	connection: 'supabase';
	type: 'supabase-api-key';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant16Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant21Template = {
	secretsMapping: RotationsCreateSalesforceOauthCredentialsInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant21 = {
	name: 'Salesforce OAuth Credentials';
	connection: 'salesforce';
	type: 'salesforce-oauth-credentials';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant21Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant22Template = {
	secretsMapping: RotationsCreateDatadogApplicationKeySecretInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant22 = {
	name: 'Datadog Application Key Secret';
	connection: 'datadog';
	type: 'datadog-application-key-secret';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant22Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant23Template = {
	secretsMapping: RotationsCreateDatadogApiKeyInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant23 = {
	name: 'Datadog API Key';
	connection: 'datadog';
	type: 'datadog-api-key';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant23Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant24Template = {
	secretsMapping: RotationsCreateConvexAccessKeyInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant24 = {
	name: 'Convex Access Key';
	connection: 'convex';
	type: 'convex-access-key';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant24Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant25 = {
	name: 'Fireworks Secret';
	connection: 'fireworks';
	type: 'fireworks-api-key';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant16Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant26Template = {
	secretsMapping: RotationsCreateSnowflakeUserKeyPairInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant26 = {
	name: 'Snowflake User Key Pair';
	connection: 'snowflake';
	type: 'snowflake-user-key-pair';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant26Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant27Template = {
	secretsMapping: RotationsCreateCloudflareApiTokenInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant27 = {
	name: 'Cloudflare API Token';
	connection: 'cloudflare';
	type: 'cloudflare-api-token';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant27Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant28TemplateParameters =
	{ accessLevel: 'object-read' | 'object-read-write' };
type RotationsListOptionsOutputSecretRotationOptionsItemVariant28Template = {
	parameters: RotationsListOptionsOutputSecretRotationOptionsItemVariant28TemplateParameters;
	secretsMapping: RotationsCreateAwsIamUserSecretInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant28 = {
	name: 'Cloudflare R2 Access Key';
	connection: 'cloudflare';
	type: 'cloudflare-r2-access-key';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant28Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant29TemplatePermissionGroupsItemResourcesItem =
	{ name: string; read?: string; write?: string };
type RotationsListOptionsOutputSecretRotationOptionsItemVariant29TemplatePermissionGroupsItem =
	{
		name: string;
		resources: Array<RotationsListOptionsOutputSecretRotationOptionsItemVariant29TemplatePermissionGroupsItemResourcesItem>;
	};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant29Template = {
	secretsMapping: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
	permissionGroups: Array<RotationsListOptionsOutputSecretRotationOptionsItemVariant29TemplatePermissionGroupsItem>;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant29 = {
	name: 'Stripe API Key';
	connection: 'stripe';
	type: 'stripe-api-key';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant29Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant30Template = {
	secretsMapping: RotationsCreateGcpServiceAccountKeyInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant30 = {
	name: 'GCP Service Account Key';
	connection: 'gcp';
	type: 'gcp-service-account-key';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant30Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant31 = {
	name: 'ClickHouse Credentials';
	connection: 'clickhouse';
	type: 'clickhouse-credentials';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant11Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant32Template = {
	secretsMapping: RotationsCreateGitlabServiceAccountTokenInputSecretsMapping;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant32 = {
	name: 'GitLab Service Account Token';
	connection: 'gitlab';
	type: 'gitlab-service-account-token';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant32Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItemVariant33 = {
	name: 'GitLab Group Access Token';
	connection: 'gitlab';
	type: 'gitlab-group-access-token';
	template: RotationsListOptionsOutputSecretRotationOptionsItemVariant32Template;
};
type RotationsListOptionsOutputSecretRotationOptionsItem =
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant1
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant2
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant3
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant4
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant5
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant6
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant7
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant8
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant9
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant10
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant11
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant12
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant13
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant14
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant15
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant16
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant17
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant18
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant19
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant20
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant21
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant22
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant23
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant24
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant25
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant26
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant27
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant28
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant29
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant30
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant31
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant32
	| RotationsListOptionsOutputSecretRotationOptionsItemVariant33;
type RotationsListOptionsOutput = {
	secretRotationOptions: Array<RotationsListOptionsOutputSecretRotationOptionsItem>;
};
type RotationsMovePostgresCredentialsInput = {
	rotationId: string;
	destinationEnvironment: string;
	destinationSecretPath: string;
	overwriteDestination?: boolean;
};
type RotationsReconcileUnixLinuxLocalAccountOutput = {
	message: string;
	reconciled: boolean;
	secretRotation: RotationsCreateUnixLinuxLocalAccountOutputSecretRotation;
};
type RotationsReconcileWindowsLocalAccountOutput = {
	message: string;
	reconciled: boolean;
	secretRotation: RotationsCreateWindowsLocalAccountOutputSecretRotation;
};
type RotationsReconcileHpIloLocalAccountOutput = {
	message: string;
	reconciled: boolean;
	secretRotation: RotationsCreateHpIloLocalAccountOutputSecretRotation;
};
type RotationsUpdatePostgresCredentialsInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreatePostgresCredentialsInputParameters;
	secretsMapping?: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsUpdateAuth0ClientSecretInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateAuth0ClientSecretInputParameters;
	secretsMapping?: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsUpdateAzureClientSecretInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateAzureClientSecretInputParameters;
	secretsMapping?: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsUpdateAwsIamUserSecretInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateAwsIamUserSecretInputParameters;
	secretsMapping?: RotationsCreateAwsIamUserSecretInputSecretsMapping;
};
type RotationsUpdateLdapPasswordInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateLdapPasswordInputParameters;
	secretsMapping?: RotationsCreateLdapPasswordInputSecretsMapping;
};
type RotationsUpdateRedisCredentialsInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateRedisCredentialsInputParameters;
	secretsMapping?: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsUpdateMongodbCredentialsInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateMongodbCredentialsInputParameters;
	secretsMapping?: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsUpdateDatabricksServicePrincipalSecretInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateDatabricksServicePrincipalSecretInputParameters;
	secretsMapping?: RotationsCreateAuth0ClientSecretInputSecretsMapping;
};
type RotationsUpdateUnixLinuxLocalAccountInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateUnixLinuxLocalAccountInputParameters;
	secretsMapping?: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsUpdateDbtServiceTokenInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateDbtServiceTokenInputParameters;
	secretsMapping?: RotationsCreateDbtServiceTokenInputSecretsMapping;
};
type RotationsUpdateWindowsLocalAccountInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateWindowsLocalAccountInputParameters;
	secretsMapping?: RotationsCreatePostgresCredentialsInputSecretsMapping;
};
type RotationsUpdateOpenRouterApiKeyInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateOpenRouterApiKeyInputParameters;
	secretsMapping?: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsUpdateLitellmApiKeyInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateLitellmApiKeyInputParameters;
	secretsMapping?: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsUpdateOpenaiServiceAccountInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateOpenaiServiceAccountInputParameters;
	secretsMapping?: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsUpdateSupabaseApiKeyInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateSupabaseApiKeyInputParameters;
	secretsMapping?: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsUpdateSalesforceOauthCredentialsInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateSalesforceOauthCredentialsInputParameters;
	secretsMapping?: RotationsCreateSalesforceOauthCredentialsInputSecretsMapping;
};
type RotationsUpdateDatadogApplicationKeySecretInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateDatadogApplicationKeySecretInputParameters;
	secretsMapping?: RotationsCreateDatadogApplicationKeySecretInputSecretsMapping;
};
type RotationsUpdateDatadogApiKeyInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateDatadogApiKeyInputParameters;
	secretsMapping?: RotationsCreateDatadogApiKeyInputSecretsMapping;
};
type RotationsUpdateConvexAccessKeyInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateConvexAccessKeyInputParameters;
	secretsMapping?: RotationsCreateConvexAccessKeyInputSecretsMapping;
};
type RotationsUpdateFireworksApiKeyInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateFireworksApiKeyInputParameters;
	secretsMapping?: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsUpdateSnowflakeUserKeyPairInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateSnowflakeUserKeyPairInputParameters;
	secretsMapping?: RotationsCreateSnowflakeUserKeyPairInputSecretsMapping;
};
type RotationsUpdateCloudflareApiTokenInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateCloudflareApiTokenInputParameters;
	secretsMapping?: RotationsCreateCloudflareApiTokenInputSecretsMapping;
};
type RotationsUpdateCloudflareR2AccessKeyInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateCloudflareR2AccessKeyInputParameters;
	secretsMapping?: RotationsCreateAwsIamUserSecretInputSecretsMapping;
};
type RotationsUpdateStripeApiKeyInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateStripeApiKeyInputParameters;
	secretsMapping?: RotationsCreateOpenRouterApiKeyInputSecretsMapping;
};
type RotationsUpdateGcpServiceAccountKeyInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateGcpServiceAccountKeyInputParameters;
	secretsMapping?: RotationsCreateGcpServiceAccountKeyInputSecretsMapping;
};
type RotationsUpdateGitlabServiceAccountTokenInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateGitlabServiceAccountTokenInputParameters;
	secretsMapping?: RotationsCreateGitlabServiceAccountTokenInputSecretsMapping;
};
type RotationsUpdateGitlabGroupAccessTokenInput = {
	rotationId: string;
	name?: string;
	description?: string | null;
	isAutoRotationEnabled?: boolean;
	rotationInterval?: number;
	rotateAtUtc?: RotationsCreatePostgresCredentialsInputRotateAtUtc;
	parameters?: RotationsCreateGitlabGroupAccessTokenInputParameters;
	secretsMapping?: RotationsCreateGitlabServiceAccountTokenInputSecretsMapping;
};
type SecretsCreateManyInputSecretsItemMetadata = { [key: string]: string };
type SecretsCreateManyInputSecretsItemSecretMetadataItem = {
	key: string;
	value?: string;
	isEncrypted?: boolean;
};
type SecretsCreateManyInputSecretsItem = {
	secretKey: string;
	secretValue: string;
	secretComment?: string;
	skipMultilineEncoding?: boolean | null;
	metadata?: SecretsCreateManyInputSecretsItemMetadata;
	secretMetadata?: Array<SecretsCreateManyInputSecretsItemSecretMetadataItem>;
	tagIds?: Array<string>;
};
type SecretsCreateManyInput = {
	projectId: string;
	environment: string;
	secretPath?: string;
	secrets: Array<SecretsCreateManyInputSecretsItem>;
};
type SecretsCreateManyOutputVariant1 = {
	secrets: Array<ImportsGetSecretsOutputSecretsItemSecretsItem>;
};
type SecretsCreateManyOutputVariant2Approval = {
	id: string;
	policyId: string;
	hasMerged?: boolean;
	status?: string;
	conflicts?: UnspecifiedApiValue | null;
	slug: string;
	folderId: string;
	createdAt: string;
	updatedAt: string;
	isReplicated?: boolean | null;
	committerUserId?: string | null;
	statusChangedByUserId?: string | null;
	bypassReason?: string | null;
	commitMessage?: string | null;
	committerIdentityId?: string | null;
};
type SecretsCreateManyOutputVariant2 = {
	approval: SecretsCreateManyOutputVariant2Approval;
};
type SecretsCreateManyOutput =
	| SecretsCreateManyOutputVariant1
	| SecretsCreateManyOutputVariant2;
type SecretsDeleteManyInputSecretsItem = {
	secretKey: string;
	type?: 'shared' | 'personal';
};
type SecretsDeleteManyInput = {
	projectId: string;
	environment: string;
	secretPath?: string;
	secrets: Array<SecretsDeleteManyInputSecretsItem>;
};
type SecretsDeleteManyOutputVariant1SecretsItem = {
	id: string;
	_id: string;
	workspace: string;
	environment: string;
	version: number;
	type: string;
	secretKey: string;
	secretValue: string;
	secretComment: string;
	secretReminderNote?: string | null;
	secretReminderRepeatDays?: number | null;
	skipMultilineEncoding?: boolean | null;
	createdAt: string;
	updatedAt: string;
	actor?: ImportsGetSecretsOutputSecretsItemSecretsItemActor | null;
	isRotatedSecret?: boolean;
	rotationId?: string | null;
	secretValueHidden: boolean;
};
type SecretsDeleteManyOutputVariant1 = {
	secrets: Array<SecretsDeleteManyOutputVariant1SecretsItem>;
};
type SecretsDeleteManyOutput =
	| SecretsDeleteManyOutputVariant1
	| SecretsCreateManyOutputVariant2;
type SecretsDuplicateInputAttributesToCopy = {
	value?: boolean;
	comment?: boolean;
	tags?: boolean;
	metadata?: boolean;
	skipMultilineEncoding?: boolean;
};
type SecretsDuplicateInput = {
	projectId: string;
	sourceEnvironment: string;
	sourceSecretPath?: string;
	destinationEnvironment: string;
	destinationSecretPath?: string;
	secretIds: Array<string>;
	shouldOverwrite?: boolean;
	attributesToCopy?: SecretsDuplicateInputAttributesToCopy;
};
type SecretsDuplicateOutputResultsItemVariant1 = {
	sourceSecretId: string;
	sourceSecretKey: string;
	destinationSecretId: string;
};
type SecretsDuplicateOutputResultsItemVariant2 = {
	sourceSecretId: string;
	sourceSecretKey: string;
	approval: SecretsCreateManyOutputVariant2Approval;
};
type SecretsDuplicateOutputResultsItem =
	| SecretsDuplicateOutputResultsItemVariant1
	| SecretsDuplicateOutputResultsItemVariant2;
type SecretsDuplicateOutput = {
	results: Array<SecretsDuplicateOutputResultsItem>;
};
type SecretsGetReferenceDependenciesInput = {
	projectId: string;
	environment: string;
	secretPath?: string;
	secretName: string;
};
type SecretsGetReferenceDependenciesOutputTreeProject = {
	id: string;
	slug: string;
	name: string;
};
type SecretsGetReferenceDependenciesOutputTree = {
	key: string;
	value?: string;
	environment: string;
	secretPath: string;
	project?: SecretsGetReferenceDependenciesOutputTreeProject;
	children: Array<UnspecifiedApiValue>;
};
type SecretsGetReferenceDependenciesOutput = {
	tree: SecretsGetReferenceDependenciesOutputTree;
};
type SecretsGetReferenceTreeOutput = {
	tree: SecretsGetReferenceDependenciesOutputTree;
	value?: string;
};
type SecretsMoveInput = {
	projectId: string;
	sourceEnvironment: string;
	sourceSecretPath?: string;
	destinationEnvironment: string;
	destinationSecretPath?: string;
	secretIds: Array<string>;
	shouldOverwrite?: boolean;
};
type SecretsMoveOutput = {
	isSourceUpdated: boolean;
	isDestinationUpdated: boolean;
};
type SecretsUpdateManyInputSecretsItem = {
	secretKey: string;
	secretValue?: string;
	secretPath?: string;
	secretComment?: string;
	skipMultilineEncoding?: boolean;
	newSecretName?: string;
	tagIds?: Array<string>;
	secretReminderNote?: string | null;
	secretMetadata?: Array<SecretsCreateManyInputSecretsItemSecretMetadataItem>;
	secretReminderRepeatDays?: number | null;
};
type SecretsUpdateManyInput = {
	projectId: string;
	environment: string;
	secretPath?: string;
	mode?: 'ignore' | 'upsert' | 'failOnNotFound';
	secrets: Array<SecretsUpdateManyInputSecretsItem>;
};
type SyncsCreateAwsParameterStoreInputSyncOptionsTagsItem = {
	key: string;
	value: string;
};
type SyncsCreateAwsParameterStoreInputSyncOptions = {
	initialSyncBehavior:
		| 'overwrite-destination'
		| 'import-prioritize-source'
		| 'import-prioritize-destination';
	keySchema?: string;
	disableSecretDeletion?: boolean;
	keyId?: string;
	tags?: Array<SyncsCreateAwsParameterStoreInputSyncOptionsTagsItem>;
	syncSecretMetadataAsTags?: boolean;
	preserveFolderStructure?: boolean;
};
type SyncsCreateAwsParameterStoreInputDestinationConfig = {
	region:
		| 'us-east-1'
		| 'us-east-2'
		| 'us-west-1'
		| 'us-west-2'
		| 'us-gov-east-1'
		| 'us-gov-west-1'
		| 'af-south-1'
		| 'ap-east-1'
		| 'ap-south-1'
		| 'ap-south-2'
		| 'ap-northeast-1'
		| 'ap-northeast-2'
		| 'ap-northeast-3'
		| 'ap-southeast-1'
		| 'ap-southeast-2'
		| 'ap-southeast-3'
		| 'ap-southeast-4'
		| 'ca-central-1'
		| 'eu-central-1'
		| 'eu-central-2'
		| 'eu-west-1'
		| 'eu-west-2'
		| 'eu-west-3'
		| 'eu-south-1'
		| 'eu-south-2'
		| 'eu-north-1'
		| 'me-south-1'
		| 'me-central-1'
		| 'sa-east-1';
	path: string;
};
type SyncsCreateAwsParameterStoreInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateAwsParameterStoreInputSyncOptions;
	destinationConfig: SyncsCreateAwsParameterStoreInputDestinationConfig;
};
type SyncsCreateAwsParameterStoreOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateAwsParameterStoreInputSyncOptions;
	connection: RotationsCreateAwsIamUserSecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'aws-parameter-store';
	destinationConfig: SyncsCreateAwsParameterStoreInputDestinationConfig;
};
type SyncsCreateAwsParameterStoreOutput = {
	secretSync: SyncsCreateAwsParameterStoreOutputSecretSync;
};
type SyncsCreateAwsSecretsManagerInputDestinationConfigVariant1 = {
	mappingBehavior: 'one-to-one';
	region:
		| 'us-east-1'
		| 'us-east-2'
		| 'us-west-1'
		| 'us-west-2'
		| 'us-gov-east-1'
		| 'us-gov-west-1'
		| 'af-south-1'
		| 'ap-east-1'
		| 'ap-south-1'
		| 'ap-south-2'
		| 'ap-northeast-1'
		| 'ap-northeast-2'
		| 'ap-northeast-3'
		| 'ap-southeast-1'
		| 'ap-southeast-2'
		| 'ap-southeast-3'
		| 'ap-southeast-4'
		| 'ca-central-1'
		| 'eu-central-1'
		| 'eu-central-2'
		| 'eu-west-1'
		| 'eu-west-2'
		| 'eu-west-3'
		| 'eu-south-1'
		| 'eu-south-2'
		| 'eu-north-1'
		| 'me-south-1'
		| 'me-central-1'
		| 'sa-east-1';
};
type SyncsCreateAwsSecretsManagerInputDestinationConfigVariant2 = {
	mappingBehavior: 'many-to-one';
	secretName: string;
	region:
		| 'us-east-1'
		| 'us-east-2'
		| 'us-west-1'
		| 'us-west-2'
		| 'us-gov-east-1'
		| 'us-gov-west-1'
		| 'af-south-1'
		| 'ap-east-1'
		| 'ap-south-1'
		| 'ap-south-2'
		| 'ap-northeast-1'
		| 'ap-northeast-2'
		| 'ap-northeast-3'
		| 'ap-southeast-1'
		| 'ap-southeast-2'
		| 'ap-southeast-3'
		| 'ap-southeast-4'
		| 'ca-central-1'
		| 'eu-central-1'
		| 'eu-central-2'
		| 'eu-west-1'
		| 'eu-west-2'
		| 'eu-west-3'
		| 'eu-south-1'
		| 'eu-south-2'
		| 'eu-north-1'
		| 'me-south-1'
		| 'me-central-1'
		| 'sa-east-1';
};
type SyncsCreateAwsSecretsManagerInputDestinationConfig =
	| SyncsCreateAwsSecretsManagerInputDestinationConfigVariant1
	| SyncsCreateAwsSecretsManagerInputDestinationConfigVariant2;
type SyncsCreateAwsSecretsManagerInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateAwsParameterStoreInputSyncOptions;
	destinationConfig: SyncsCreateAwsSecretsManagerInputDestinationConfig;
};
type SyncsCreateAwsSecretsManagerOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateAwsParameterStoreInputSyncOptions;
	connection: RotationsCreateAwsIamUserSecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'aws-secrets-manager';
	destinationConfig: SyncsCreateAwsSecretsManagerInputDestinationConfig;
};
type SyncsCreateAwsSecretsManagerOutput = {
	secretSync: SyncsCreateAwsSecretsManagerOutputSecretSync;
};
type SyncsCreateGithubInputSyncOptions = {
	initialSyncBehavior: 'overwrite-destination';
	keySchema?: string;
	disableSecretDeletion?: boolean;
};
type SyncsCreateGithubInputDestinationConfigVariant1 = {
	scope: 'organization';
	secretType?: 'actions' | 'dependabot' | 'codespaces';
	org: string;
	visibility: 'all' | 'private' | 'selected';
	selectedRepositoryIds?: Array<number>;
};
type SyncsCreateGithubInputDestinationConfigVariant2 = {
	scope: 'repository';
	secretType?: 'actions' | 'dependabot' | 'codespaces';
	owner: string;
	repo: string;
};
type SyncsCreateGithubInputDestinationConfigVariant3 = {
	scope: 'repository-environment';
	secretType?: 'actions' | 'dependabot' | 'codespaces';
	owner: string;
	repo: string;
	env: string;
};
type SyncsCreateGithubInputDestinationConfig =
	| SyncsCreateGithubInputDestinationConfigVariant1
	| SyncsCreateGithubInputDestinationConfigVariant2
	| SyncsCreateGithubInputDestinationConfigVariant3;
type SyncsCreateGithubInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateGithubInputDestinationConfig;
};
type SyncsCreateGithubOutputSecretSyncConnection = {
	app: 'github';
	name: string;
	id: string;
};
type SyncsCreateGithubOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateGithubOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'github';
	destinationConfig: SyncsCreateGithubInputDestinationConfig;
};
type SyncsCreateGithubOutput = {
	secretSync: SyncsCreateGithubOutputSecretSync;
};
type SyncsCreateGcpSecretManagerInputSyncOptions = {
	initialSyncBehavior:
		| 'overwrite-destination'
		| 'import-prioritize-source'
		| 'import-prioritize-destination';
	keySchema?: string;
	disableSecretDeletion?: boolean;
};
type SyncsCreateGcpSecretManagerInputDestinationConfigVariant1 = {
	scope: 'global';
	projectId: string;
	locationId?:
		| 'asia-southeast3'
		| 'asia-south2'
		| 'asia-east2'
		| 'asia-southeast2'
		| 'australia-southeast2'
		| 'asia-south1'
		| 'asia-northeast2'
		| 'asia-northeast3'
		| 'asia-southeast1'
		| 'australia-southeast1'
		| 'asia-east1'
		| 'asia-northeast1'
		| 'europe-west1'
		| 'europe-west10'
		| 'europe-north1'
		| 'europe-north2'
		| 'europe-west3'
		| 'europe-west2'
		| 'europe-southwest1'
		| 'europe-west8'
		| 'europe-west4'
		| 'europe-west12'
		| 'europe-west9'
		| 'europe-central2'
		| 'europe-west6'
		| 'us-central1'
		| 'us-west4'
		| 'us-west2'
		| 'northamerica-south1'
		| 'northamerica-northeast1'
		| 'us-east4'
		| 'us-central2'
		| 'us-west1'
		| 'us-west3'
		| 'us-east1'
		| 'northamerica-northeast2'
		| 'us-east5'
		| 'us-south1'
		| 'us-west8'
		| 'southamerica-east1'
		| 'southamerica-west1'
		| 'me-central2'
		| 'me-central1'
		| 'me-west1'
		| 'africa-south1';
	userReplicaLocationIds?: Array<
		| 'asia-southeast3'
		| 'asia-south2'
		| 'asia-east2'
		| 'asia-southeast2'
		| 'australia-southeast2'
		| 'asia-south1'
		| 'asia-northeast2'
		| 'asia-northeast3'
		| 'asia-southeast1'
		| 'australia-southeast1'
		| 'asia-east1'
		| 'asia-northeast1'
		| 'europe-west1'
		| 'europe-west10'
		| 'europe-north1'
		| 'europe-north2'
		| 'europe-west3'
		| 'europe-west2'
		| 'europe-southwest1'
		| 'europe-west8'
		| 'europe-west4'
		| 'europe-west12'
		| 'europe-west9'
		| 'europe-central2'
		| 'europe-west6'
		| 'us-central1'
		| 'us-west4'
		| 'us-west2'
		| 'northamerica-south1'
		| 'northamerica-northeast1'
		| 'us-east4'
		| 'us-central2'
		| 'us-west1'
		| 'us-west3'
		| 'us-east1'
		| 'northamerica-northeast2'
		| 'us-east5'
		| 'us-south1'
		| 'us-west8'
		| 'southamerica-east1'
		| 'southamerica-west1'
		| 'me-central2'
		| 'me-central1'
		| 'me-west1'
		| 'africa-south1'
	>;
};
type SyncsCreateGcpSecretManagerInputDestinationConfigVariant2 = {
	scope: 'region';
	projectId: string;
	locationId:
		| 'asia-southeast3'
		| 'asia-south2'
		| 'asia-east2'
		| 'asia-southeast2'
		| 'australia-southeast2'
		| 'asia-south1'
		| 'asia-northeast2'
		| 'asia-northeast3'
		| 'asia-southeast1'
		| 'australia-southeast1'
		| 'asia-east1'
		| 'asia-northeast1'
		| 'europe-west1'
		| 'europe-west10'
		| 'europe-north1'
		| 'europe-north2'
		| 'europe-west3'
		| 'europe-west2'
		| 'europe-southwest1'
		| 'europe-west8'
		| 'europe-west4'
		| 'europe-west12'
		| 'europe-west9'
		| 'europe-central2'
		| 'europe-west6'
		| 'us-central1'
		| 'us-west4'
		| 'us-west2'
		| 'northamerica-south1'
		| 'northamerica-northeast1'
		| 'us-east4'
		| 'us-central2'
		| 'us-west1'
		| 'us-west3'
		| 'us-east1'
		| 'northamerica-northeast2'
		| 'us-east5'
		| 'us-south1'
		| 'us-west8'
		| 'southamerica-east1'
		| 'southamerica-west1'
		| 'me-central2'
		| 'me-central1'
		| 'me-west1'
		| 'africa-south1';
};
type SyncsCreateGcpSecretManagerInputDestinationConfig =
	| SyncsCreateGcpSecretManagerInputDestinationConfigVariant1
	| SyncsCreateGcpSecretManagerInputDestinationConfigVariant2;
type SyncsCreateGcpSecretManagerInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateGcpSecretManagerInputDestinationConfig;
};
type SyncsCreateGcpSecretManagerOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: RotationsCreateGcpServiceAccountKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'gcp-secret-manager';
	destinationConfig: SyncsCreateGcpSecretManagerInputDestinationConfig;
};
type SyncsCreateGcpSecretManagerOutput = {
	secretSync: SyncsCreateGcpSecretManagerOutputSecretSync;
};
type SyncsCreateAzureKeyVaultInputSyncOptions = {
	initialSyncBehavior:
		| 'overwrite-destination'
		| 'import-prioritize-source'
		| 'import-prioritize-destination';
	keySchema?: string;
	disableSecretDeletion?: boolean;
	disableCertificateImport?: boolean;
};
type SyncsCreateAzureKeyVaultInputDestinationConfig = { vaultBaseUrl: string };
type SyncsCreateAzureKeyVaultInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateAzureKeyVaultInputSyncOptions;
	destinationConfig: SyncsCreateAzureKeyVaultInputDestinationConfig;
};
type SyncsCreateAzureKeyVaultOutputSecretSyncConnection = {
	app: 'azure-key-vault';
	name: string;
	id: string;
};
type SyncsCreateAzureKeyVaultOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateAzureKeyVaultInputSyncOptions;
	connection: SyncsCreateAzureKeyVaultOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'azure-key-vault';
	destinationConfig: SyncsCreateAzureKeyVaultInputDestinationConfig;
};
type SyncsCreateAzureKeyVaultOutput = {
	secretSync: SyncsCreateAzureKeyVaultOutputSecretSync;
};
type SyncsCreateAzureAppConfigurationInputDestinationConfig = {
	configurationUrl: string;
	label?: string;
};
type SyncsCreateAzureAppConfigurationInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateAzureAppConfigurationInputDestinationConfig;
};
type SyncsCreateAzureAppConfigurationOutputSecretSyncConnection = {
	app: 'azure-app-configuration';
	name: string;
	id: string;
};
type SyncsCreateAzureAppConfigurationOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateAzureAppConfigurationOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'azure-app-configuration';
	destinationConfig: SyncsCreateAzureAppConfigurationInputDestinationConfig;
};
type SyncsCreateAzureAppConfigurationOutput = {
	secretSync: SyncsCreateAzureAppConfigurationOutputSecretSync;
};
type SyncsCreateAzureDevopsInputDestinationConfig = {
	devopsProjectId: string;
	devopsProjectName?: string;
};
type SyncsCreateAzureDevopsInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateAzureDevopsInputDestinationConfig;
};
type SyncsCreateAzureDevopsOutputSecretSyncConnection = {
	app: 'azure-devops';
	name: string;
	id: string;
};
type SyncsCreateAzureDevopsOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateAzureDevopsOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'azure-devops';
	destinationConfig: SyncsCreateAzureDevopsInputDestinationConfig;
};
type SyncsCreateAzureDevopsOutput = {
	secretSync: SyncsCreateAzureDevopsOutputSecretSync;
};
type SyncsCreateDatabricksInputDestinationConfig = { scope: string };
type SyncsCreateDatabricksInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateDatabricksInputDestinationConfig;
};
type SyncsCreateDatabricksOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: RotationsCreateDatabricksServicePrincipalSecretOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'databricks';
	destinationConfig: SyncsCreateDatabricksInputDestinationConfig;
};
type SyncsCreateDatabricksOutput = {
	secretSync: SyncsCreateDatabricksOutputSecretSync;
};
type SyncsCreateHumanitecInputDestinationConfigVariant1 = {
	scope: 'application';
	org: string;
	app: string;
};
type SyncsCreateHumanitecInputDestinationConfigVariant2 = {
	scope: 'environment';
	org: string;
	app: string;
	env: string;
};
type SyncsCreateHumanitecInputDestinationConfig =
	| SyncsCreateHumanitecInputDestinationConfigVariant1
	| SyncsCreateHumanitecInputDestinationConfigVariant2;
type SyncsCreateHumanitecInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateHumanitecInputDestinationConfig;
};
type SyncsCreateHumanitecOutputSecretSyncConnection = {
	app: 'humanitec';
	name: string;
	id: string;
};
type SyncsCreateHumanitecOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateHumanitecOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'humanitec';
	destinationConfig: SyncsCreateHumanitecInputDestinationConfig;
};
type SyncsCreateHumanitecOutput = {
	secretSync: SyncsCreateHumanitecOutputSecretSync;
};
type SyncsCreateTerraformCloudInputDestinationConfigVariant1 = {
	scope: 'variable-set';
	org: string;
	variableSetName: string;
	variableSetId: string;
	category: 'env' | 'terraform';
};
type SyncsCreateTerraformCloudInputDestinationConfigVariant2 = {
	scope: 'workspace';
	org: string;
	workspaceName: string;
	workspaceId: string;
	category: 'env' | 'terraform';
};
type SyncsCreateTerraformCloudInputDestinationConfig =
	| SyncsCreateTerraformCloudInputDestinationConfigVariant1
	| SyncsCreateTerraformCloudInputDestinationConfigVariant2;
type SyncsCreateTerraformCloudInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateTerraformCloudInputDestinationConfig;
};
type SyncsCreateTerraformCloudOutputSecretSyncConnection = {
	app: 'terraform-cloud';
	name: string;
	id: string;
};
type SyncsCreateTerraformCloudOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateTerraformCloudOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'terraform-cloud';
	destinationConfig: SyncsCreateTerraformCloudInputDestinationConfig;
};
type SyncsCreateTerraformCloudOutput = {
	secretSync: SyncsCreateTerraformCloudOutputSecretSync;
};
type SyncsCreateCamundaInputDestinationConfig = {
	scope: string;
	clusterUUID: string;
};
type SyncsCreateCamundaInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateCamundaInputDestinationConfig;
};
type SyncsCreateCamundaOutputSecretSyncConnection = {
	app: 'camunda';
	name: string;
	id: string;
};
type SyncsCreateCamundaOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateCamundaOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'camunda';
	destinationConfig: SyncsCreateCamundaInputDestinationConfig;
};
type SyncsCreateCamundaOutput = {
	secretSync: SyncsCreateCamundaOutputSecretSync;
};
type SyncsCreateVercelInputDestinationConfigVariant1Env =
	| ('development' | 'preview' | 'production')
	| string;
type SyncsCreateVercelInputDestinationConfigVariant1 = {
	scope: 'project';
	app: string;
	appName: string;
	env: SyncsCreateVercelInputDestinationConfigVariant1Env;
	branch?: string;
	teamId: string;
	sensitive?: boolean;
};
type SyncsCreateVercelInputDestinationConfigVariant2 = {
	scope: 'team';
	teamId: string;
	teamName?: string;
	targetEnvironments?: Array<'development' | 'preview' | 'production'>;
	applyToAllCustomEnvironments?: boolean;
	targetProjects?: Array<string>;
	sensitive?: boolean;
};
type SyncsCreateVercelInputDestinationConfig =
	| SyncsCreateVercelInputDestinationConfigVariant1
	| SyncsCreateVercelInputDestinationConfigVariant2;
type SyncsCreateVercelInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateVercelInputDestinationConfig;
};
type SyncsCreateVercelOutputSecretSyncConnection = {
	app: 'vercel';
	name: string;
	id: string;
};
type SyncsCreateVercelOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateVercelOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'vercel';
	destinationConfig: SyncsCreateVercelInputDestinationConfig;
};
type SyncsCreateVercelOutput = {
	secretSync: SyncsCreateVercelOutputSecretSync;
};
type SyncsCreateWindmillInputDestinationConfig = {
	workspace: string;
	path: string;
};
type SyncsCreateWindmillInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateWindmillInputDestinationConfig;
};
type SyncsCreateWindmillOutputSecretSyncConnection = {
	app: 'windmill';
	name: string;
	id: string;
};
type SyncsCreateWindmillOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateWindmillOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'windmill';
	destinationConfig: SyncsCreateWindmillInputDestinationConfig;
};
type SyncsCreateWindmillOutput = {
	secretSync: SyncsCreateWindmillOutputSecretSync;
};
type SyncsCreateHashicorpVaultInputDestinationConfig = {
	mount: string;
	path: string;
};
type SyncsCreateHashicorpVaultInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateHashicorpVaultInputDestinationConfig;
};
type SyncsCreateHashicorpVaultOutputSecretSyncConnection = {
	app: 'hashicorp-vault';
	name: string;
	id: string;
};
type SyncsCreateHashicorpVaultOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateHashicorpVaultOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'hashicorp-vault';
	destinationConfig: SyncsCreateHashicorpVaultInputDestinationConfig;
};
type SyncsCreateHashicorpVaultOutput = {
	secretSync: SyncsCreateHashicorpVaultOutputSecretSync;
};
type SyncsCreateTeamcityInputDestinationConfig = {
	project: string;
	buildConfig?: string;
};
type SyncsCreateTeamcityInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateTeamcityInputDestinationConfig;
};
type SyncsCreateTeamcityOutputSecretSyncConnection = {
	app: 'teamcity';
	name: string;
	id: string;
};
type SyncsCreateTeamcityOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateTeamcityOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'teamcity';
	destinationConfig: SyncsCreateTeamcityInputDestinationConfig;
};
type SyncsCreateTeamcityOutput = {
	secretSync: SyncsCreateTeamcityOutputSecretSync;
};
type SyncsCreateOciVaultInputDestinationConfig = {
	compartmentOcid: string;
	vaultOcid: string;
	keyOcid: string;
};
type SyncsCreateOciVaultInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateOciVaultInputDestinationConfig;
};
type SyncsCreateOciVaultOutputSecretSyncConnection = {
	app: 'oci';
	name: string;
	id: string;
};
type SyncsCreateOciVaultOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateOciVaultOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'oci-vault';
	destinationConfig: SyncsCreateOciVaultInputDestinationConfig;
};
type SyncsCreateOciVaultOutput = {
	secretSync: SyncsCreateOciVaultOutputSecretSync;
};
type SyncsCreate1passwordInputDestinationConfig = {
	vaultId: string;
	valueLabel?: string;
};
type SyncsCreate1passwordInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreate1passwordInputDestinationConfig;
};
type SyncsCreate1passwordOutputSecretSyncConnection = {
	app: '1password';
	name: string;
	id: string;
};
type SyncsCreate1passwordOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreate1passwordOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: '1password';
	destinationConfig: SyncsCreate1passwordInputDestinationConfig;
};
type SyncsCreate1passwordOutput = {
	secretSync: SyncsCreate1passwordOutputSecretSync;
};
type SyncsCreateHerokuInputDestinationConfig = { app: string; appName: string };
type SyncsCreateHerokuInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateHerokuInputDestinationConfig;
};
type SyncsCreateHerokuOutputSecretSyncConnection = {
	app: 'heroku';
	name: string;
	id: string;
};
type SyncsCreateHerokuOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateHerokuOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'heroku';
	destinationConfig: SyncsCreateHerokuInputDestinationConfig;
};
type SyncsCreateHerokuOutput = {
	secretSync: SyncsCreateHerokuOutputSecretSync;
};
type SyncsCreateRenderInputSyncOptions = {
	initialSyncBehavior:
		| 'overwrite-destination'
		| 'import-prioritize-source'
		| 'import-prioritize-destination';
	keySchema?: string;
	disableSecretDeletion?: boolean;
	autoRedeployServices?: boolean;
};
type SyncsCreateRenderInputDestinationConfigVariant1 = {
	scope: 'service';
	serviceId: string;
	type: 'env' | 'file';
};
type SyncsCreateRenderInputDestinationConfigVariant2 = {
	scope: 'environment-group';
	environmentGroupId: string;
	type: 'env' | 'file';
};
type SyncsCreateRenderInputDestinationConfig =
	| SyncsCreateRenderInputDestinationConfigVariant1
	| SyncsCreateRenderInputDestinationConfigVariant2;
type SyncsCreateRenderInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateRenderInputSyncOptions;
	destinationConfig: SyncsCreateRenderInputDestinationConfig;
};
type SyncsCreateRenderOutputSecretSyncConnection = {
	app: 'render';
	name: string;
	id: string;
};
type SyncsCreateRenderOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateRenderInputSyncOptions;
	connection: SyncsCreateRenderOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'render';
	destinationConfig: SyncsCreateRenderInputDestinationConfig;
};
type SyncsCreateRenderOutput = {
	secretSync: SyncsCreateRenderOutputSecretSync;
};
type SyncsCreateFlyioInputSyncOptions = {
	initialSyncBehavior: 'overwrite-destination';
	keySchema?: string;
	disableSecretDeletion?: boolean;
	autoRedeploy?: boolean;
};
type SyncsCreateFlyioInputDestinationConfig = { appId: string };
type SyncsCreateFlyioInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateFlyioInputSyncOptions;
	destinationConfig: SyncsCreateFlyioInputDestinationConfig;
};
type SyncsCreateFlyioOutputSecretSyncConnection = {
	app: 'flyio';
	name: string;
	id: string;
};
type SyncsCreateFlyioOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateFlyioInputSyncOptions;
	connection: SyncsCreateFlyioOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'flyio';
	destinationConfig: SyncsCreateFlyioInputDestinationConfig;
};
type SyncsCreateFlyioOutput = { secretSync: SyncsCreateFlyioOutputSecretSync };
type SyncsCreateTriggerDevInputSyncOptions = {
	initialSyncBehavior: 'overwrite-destination';
	keySchema?: string;
	disableSecretDeletion?: boolean;
	markAsSecret?: boolean;
};
type SyncsCreateTriggerDevInputDestinationConfig = {
	projectRef: string;
	environment: string;
};
type SyncsCreateTriggerDevInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateTriggerDevInputSyncOptions;
	destinationConfig: SyncsCreateTriggerDevInputDestinationConfig;
};
type SyncsCreateTriggerDevOutputSecretSyncConnection = {
	app: 'trigger-dev';
	name: string;
	id: string;
};
type SyncsCreateTriggerDevOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateTriggerDevInputSyncOptions;
	connection: SyncsCreateTriggerDevOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'trigger-dev';
	destinationConfig: SyncsCreateTriggerDevInputDestinationConfig;
};
type SyncsCreateTriggerDevOutput = {
	secretSync: SyncsCreateTriggerDevOutputSecretSync;
};
type SyncsCreateGitlabInputDestinationConfigVariant1 = {
	scope: 'project';
	projectId: string;
	projectName: string;
	targetEnvironment?: string;
	shouldProtectSecrets?: boolean;
	shouldMaskSecrets?: boolean;
	shouldHideSecrets?: boolean;
};
type SyncsCreateGitlabInputDestinationConfigVariant2 = {
	scope: 'group';
	groupId: string;
	groupName: string;
	targetEnvironment?: string;
	shouldProtectSecrets?: boolean;
	shouldMaskSecrets?: boolean;
	shouldHideSecrets?: boolean;
};
type SyncsCreateGitlabInputDestinationConfig =
	| SyncsCreateGitlabInputDestinationConfigVariant1
	| SyncsCreateGitlabInputDestinationConfigVariant2;
type SyncsCreateGitlabInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateGitlabInputDestinationConfig;
};
type SyncsCreateGitlabOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: RotationsCreateGitlabServiceAccountTokenOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'gitlab';
	destinationConfig: SyncsCreateGitlabInputDestinationConfig;
};
type SyncsCreateGitlabOutput = {
	secretSync: SyncsCreateGitlabOutputSecretSync;
};
type SyncsCreateCloudflarePagesInputDestinationConfig = {
	projectName: string;
	environment: string;
	variableType?: 'secret_text' | 'plain_text';
};
type SyncsCreateCloudflarePagesInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateCloudflarePagesInputDestinationConfig;
};
type SyncsCreateCloudflarePagesOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: RotationsCreateCloudflareApiTokenOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'cloudflare-pages';
	destinationConfig: SyncsCreateCloudflarePagesInputDestinationConfig;
};
type SyncsCreateCloudflarePagesOutput = {
	secretSync: SyncsCreateCloudflarePagesOutputSecretSync;
};
type SyncsCreateCloudflareWorkersInputSyncOptions = {
	initialSyncBehavior: 'overwrite-destination';
	keySchema?: string;
	disableSecretDeletion?: boolean;
	syncNonSecretBindings?: boolean;
};
type SyncsCreateCloudflareWorkersInputDestinationConfig = {
	scriptId: string;
	variableType?: 'secret_text' | 'plain_text' | 'json';
	previewName?: string;
};
type SyncsCreateCloudflareWorkersInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateCloudflareWorkersInputSyncOptions;
	destinationConfig: SyncsCreateCloudflareWorkersInputDestinationConfig;
};
type SyncsCreateCloudflareWorkersOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateCloudflareWorkersInputSyncOptions;
	connection: RotationsCreateCloudflareApiTokenOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'cloudflare-workers';
	destinationConfig: SyncsCreateCloudflareWorkersInputDestinationConfig;
};
type SyncsCreateCloudflareWorkersOutput = {
	secretSync: SyncsCreateCloudflareWorkersOutputSecretSync;
};
type SyncsCreateCloudflareSecretsStoreInputDestinationConfig = {
	storeId: string;
	storeName?: string;
	scopes: Array<'workers' | 'ai_gateway' | 'containers'>;
};
type SyncsCreateCloudflareSecretsStoreInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateCloudflareSecretsStoreInputDestinationConfig;
};
type SyncsCreateCloudflareSecretsStoreOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: RotationsCreateCloudflareApiTokenOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'cloudflare-secrets-store';
	destinationConfig: SyncsCreateCloudflareSecretsStoreInputDestinationConfig;
};
type SyncsCreateCloudflareSecretsStoreOutput = {
	secretSync: SyncsCreateCloudflareSecretsStoreOutputSecretSync;
};
type SyncsCreateConvexInputDestinationConfig = { deploymentName: string };
type SyncsCreateConvexInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateConvexInputDestinationConfig;
};
type SyncsCreateConvexOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: RotationsCreateConvexAccessKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'convex';
	destinationConfig: SyncsCreateConvexInputDestinationConfig;
};
type SyncsCreateConvexOutput = {
	secretSync: SyncsCreateConvexOutputSecretSync;
};
type SyncsCreateSupabaseInputDestinationConfig = {
	projectId: string;
	projectName: string;
};
type SyncsCreateSupabaseInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateSupabaseInputDestinationConfig;
};
type SyncsCreateSupabaseOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: RotationsCreateSupabaseApiKeyOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'supabase';
	destinationConfig: SyncsCreateSupabaseInputDestinationConfig;
};
type SyncsCreateSupabaseOutput = {
	secretSync: SyncsCreateSupabaseOutputSecretSync;
};
type SyncsCreateRundeckInputDestinationConfig = {
	project: string;
	path: string;
};
type SyncsCreateRundeckInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateRundeckInputDestinationConfig;
};
type SyncsCreateRundeckOutputSecretSyncConnection = {
	app: 'rundeck';
	name: string;
	id: string;
};
type SyncsCreateRundeckOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateRundeckOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'rundeck';
	destinationConfig: SyncsCreateRundeckInputDestinationConfig;
};
type SyncsCreateRundeckOutput = {
	secretSync: SyncsCreateRundeckOutputSecretSync;
};
type SyncsCreatePortainerInputDestinationConfig = {
	environmentId: number;
	stackId: number;
};
type SyncsCreatePortainerInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreatePortainerInputDestinationConfig;
};
type SyncsCreatePortainerOutputSecretSyncConnection = {
	app: 'portainer';
	name: string;
	id: string;
};
type SyncsCreatePortainerOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreatePortainerOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'portainer';
	destinationConfig: SyncsCreatePortainerInputDestinationConfig;
};
type SyncsCreatePortainerOutput = {
	secretSync: SyncsCreatePortainerOutputSecretSync;
};
type SyncsCreateZabbixInputDestinationConfigVariant1 = {
	scope: 'host';
	hostId: string;
	hostName: string;
	macroType: number;
};
type SyncsCreateZabbixInputDestinationConfigVariant2 = {
	scope: 'global';
	macroType: number;
};
type SyncsCreateZabbixInputDestinationConfig =
	| SyncsCreateZabbixInputDestinationConfigVariant1
	| SyncsCreateZabbixInputDestinationConfigVariant2;
type SyncsCreateZabbixInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateZabbixInputDestinationConfig;
};
type SyncsCreateZabbixOutputSecretSyncConnection = {
	app: 'zabbix';
	name: string;
	id: string;
};
type SyncsCreateZabbixOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateZabbixOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'zabbix';
	destinationConfig: SyncsCreateZabbixInputDestinationConfig;
};
type SyncsCreateZabbixOutput = {
	secretSync: SyncsCreateZabbixOutputSecretSync;
};
type SyncsCreateRailwayInputDestinationConfig = {
	projectId: string;
	projectName: string;
	environmentId: string;
	environmentName: string;
	serviceId?: string;
	serviceName?: string;
};
type SyncsCreateRailwayInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateRailwayInputDestinationConfig;
};
type SyncsCreateRailwayOutputSecretSyncConnection = {
	app: 'railway';
	name: string;
	id: string;
};
type SyncsCreateRailwayOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateRailwayOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'railway';
	destinationConfig: SyncsCreateRailwayInputDestinationConfig;
};
type SyncsCreateRailwayOutput = {
	secretSync: SyncsCreateRailwayOutputSecretSync;
};
type SyncsCreateChecklyInputDestinationConfig = {
	accountId: string;
	accountName?: string;
	groupId?: string;
	groupName?: string;
};
type SyncsCreateChecklyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateChecklyInputDestinationConfig;
};
type SyncsCreateChecklyOutputSecretSyncConnection = {
	app: 'checkly';
	name: string;
	id: string;
};
type SyncsCreateChecklyOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateChecklyOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'checkly';
	destinationConfig: SyncsCreateChecklyInputDestinationConfig;
};
type SyncsCreateChecklyOutput = {
	secretSync: SyncsCreateChecklyOutputSecretSync;
};
type SyncsCreateDigitalOceanAppPlatformInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: RotationsCreateSalesforceOauthCredentialsInputParameters;
};
type SyncsCreateDigitalOceanAppPlatformOutputSecretSyncConnection = {
	app: 'digital-ocean';
	name: string;
	id: string;
};
type SyncsCreateDigitalOceanAppPlatformOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateDigitalOceanAppPlatformOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'digital-ocean-app-platform';
	destinationConfig: RotationsCreateSalesforceOauthCredentialsInputParameters;
};
type SyncsCreateDigitalOceanAppPlatformOutput = {
	secretSync: SyncsCreateDigitalOceanAppPlatformOutputSecretSync;
};
type SyncsCreateNetlifyInputDestinationConfig = {
	accountId: string;
	accountName?: string;
	siteId?: string;
	siteName?: string;
	context?:
		| 'all'
		| 'deploy-preview'
		| 'production'
		| 'branch-deploy'
		| 'dev'
		| 'branch';
};
type SyncsCreateNetlifyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateNetlifyInputDestinationConfig;
};
type SyncsCreateNetlifyOutputSecretSyncConnection = {
	app: 'netlify';
	name: string;
	id: string;
};
type SyncsCreateNetlifyOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateNetlifyOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'netlify';
	destinationConfig: SyncsCreateNetlifyInputDestinationConfig;
};
type SyncsCreateNetlifyOutput = {
	secretSync: SyncsCreateNetlifyOutputSecretSync;
};
type SyncsCreateNorthflankInputDestinationConfig = {
	projectId: string;
	projectName?: string;
	secretGroupId: string;
	secretGroupName?: string;
};
type SyncsCreateNorthflankInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateNorthflankInputDestinationConfig;
};
type SyncsCreateNorthflankOutputSecretSyncConnection = {
	app: 'northflank';
	name: string;
	id: string;
};
type SyncsCreateNorthflankOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateNorthflankOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'northflank';
	destinationConfig: SyncsCreateNorthflankInputDestinationConfig;
};
type SyncsCreateNorthflankOutput = {
	secretSync: SyncsCreateNorthflankOutputSecretSync;
};
type SyncsCreateBitbucketInputDestinationConfig = {
	repositorySlug: string;
	environmentId?: string;
	workspaceSlug: string;
};
type SyncsCreateBitbucketInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateBitbucketInputDestinationConfig;
};
type SyncsCreateBitbucketOutputSecretSyncConnection = {
	app: 'bitbucket';
	name: string;
	id: string;
};
type SyncsCreateBitbucketOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateBitbucketOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'bitbucket';
	destinationConfig: SyncsCreateBitbucketInputDestinationConfig;
};
type SyncsCreateBitbucketOutput = {
	secretSync: SyncsCreateBitbucketOutputSecretSync;
};
type SyncsCreateLaravelForgeInputDestinationConfig = {
	orgSlug: string;
	orgName?: string;
	serverId: string;
	serverName?: string;
	siteId: string;
	siteName?: string;
};
type SyncsCreateLaravelForgeInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateLaravelForgeInputDestinationConfig;
};
type SyncsCreateLaravelForgeOutputSecretSyncConnection = {
	app: 'laravel-forge';
	name: string;
	id: string;
};
type SyncsCreateLaravelForgeOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateLaravelForgeOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'laravel-forge';
	destinationConfig: SyncsCreateLaravelForgeInputDestinationConfig;
};
type SyncsCreateLaravelForgeOutput = {
	secretSync: SyncsCreateLaravelForgeOutputSecretSync;
};
type SyncsCreateChefInputDestinationConfig = {
	dataBagName: string;
	dataBagItemName: string;
	shouldEncryptSecrets?: boolean;
};
type SyncsCreateChefInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateChefInputDestinationConfig;
};
type SyncsCreateChefOutputSecretSyncConnection = {
	app: 'chef';
	name: string;
	id: string;
};
type SyncsCreateChefOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateChefOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'chef';
	destinationConfig: SyncsCreateChefInputDestinationConfig;
};
type SyncsCreateChefOutput = { secretSync: SyncsCreateChefOutputSecretSync };
type SyncsCreateOctopusDeployInputDestinationConfigScope = 'project' &
	'project';
type SyncsCreateOctopusDeployInputDestinationConfigScopeValues = {
	environments?: Array<string>;
	roles?: Array<string>;
	machines?: Array<string>;
	processes?: Array<string>;
	actions?: Array<string>;
	channels?: Array<string>;
};
type SyncsCreateOctopusDeployInputDestinationConfig = {
	spaceId: string;
	spaceName?: string;
	scope: SyncsCreateOctopusDeployInputDestinationConfigScope;
	projectId: string;
	projectName?: string;
	scopeValues?: SyncsCreateOctopusDeployInputDestinationConfigScopeValues;
};
type SyncsCreateOctopusDeployInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateOctopusDeployInputDestinationConfig;
};
type SyncsCreateOctopusDeployOutputSecretSyncConnection = {
	app: 'octopus-deploy';
	name: string;
	id: string;
};
type SyncsCreateOctopusDeployOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateOctopusDeployOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'octopus-deploy';
	destinationConfig: SyncsCreateOctopusDeployInputDestinationConfig;
};
type SyncsCreateOctopusDeployOutput = {
	secretSync: SyncsCreateOctopusDeployOutputSecretSync;
};
type SyncsCreateCircleciInputDestinationConfig = {
	orgName: string;
	projectName: string;
	projectId: string;
};
type SyncsCreateCircleciInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateCircleciInputDestinationConfig;
};
type SyncsCreateCircleciOutputSecretSyncConnection = {
	app: 'circleci';
	name: string;
	id: string;
};
type SyncsCreateCircleciOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateCircleciOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'circleci';
	destinationConfig: SyncsCreateCircleciInputDestinationConfig;
};
type SyncsCreateCircleciOutput = {
	secretSync: SyncsCreateCircleciOutputSecretSync;
};
type SyncsCreateAzureEntraIdScimInputSyncOptionsDisableSecretDeletion =
	| false
	| never;
type SyncsCreateAzureEntraIdScimInputSyncOptions = {
	initialSyncBehavior: 'overwrite-destination';
	keySchema?: string;
	disableSecretDeletion?: SyncsCreateAzureEntraIdScimInputSyncOptionsDisableSecretDeletion;
	secretKey: string;
};
type SyncsCreateAzureEntraIdScimInputDestinationConfig = {
	servicePrincipalId: string;
	servicePrincipalDisplayName?: string;
};
type SyncsCreateAzureEntraIdScimInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateAzureEntraIdScimInputSyncOptions;
	destinationConfig: SyncsCreateAzureEntraIdScimInputDestinationConfig;
};
type SyncsCreateAzureEntraIdScimOutputSecretSyncSyncOptions = {
	initialSyncBehavior: 'overwrite-destination';
	keySchema?: string;
	disableSecretDeletion?: SyncsCreateAzureEntraIdScimInputSyncOptionsDisableSecretDeletion;
	secretId?: string;
};
type SyncsCreateAzureEntraIdScimOutputSecretSyncConnection = {
	app: 'azure-entra-id';
	name: string;
	id: string;
};
type SyncsCreateAzureEntraIdScimOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateAzureEntraIdScimOutputSecretSyncSyncOptions;
	connection: SyncsCreateAzureEntraIdScimOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'azure-entra-id-scim';
	destinationConfig: SyncsCreateAzureEntraIdScimInputDestinationConfig;
};
type SyncsCreateAzureEntraIdScimOutput = {
	secretSync: SyncsCreateAzureEntraIdScimOutputSecretSync;
};
type SyncsCreateExternalInfisicalInputDestinationConfig = {
	projectId: string;
	environment: string;
	secretPath: string;
};
type SyncsCreateExternalInfisicalInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateExternalInfisicalInputDestinationConfig;
};
type SyncsCreateExternalInfisicalOutputSecretSyncConnection = {
	app: 'external-infisical';
	name: string;
	id: string;
};
type SyncsCreateExternalInfisicalOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateExternalInfisicalOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'external-infisical';
	destinationConfig: SyncsCreateExternalInfisicalInputDestinationConfig;
};
type SyncsCreateExternalInfisicalOutput = {
	secretSync: SyncsCreateExternalInfisicalOutputSecretSync;
};
type SyncsCreateOvhInputDestinationConfig = { path: string };
type SyncsCreateOvhInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateOvhInputDestinationConfig;
};
type SyncsCreateOvhOutputSecretSyncConnection = {
	app: 'ovh';
	name: string;
	id: string;
};
type SyncsCreateOvhOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateOvhOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'ovh';
	destinationConfig: SyncsCreateOvhInputDestinationConfig;
};
type SyncsCreateOvhOutput = { secretSync: SyncsCreateOvhOutputSecretSync };
type SyncsCreateDevinInputDestinationConfig = { orgId: string };
type SyncsCreateDevinInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateDevinInputDestinationConfig;
};
type SyncsCreateDevinOutputSecretSyncConnection = {
	app: 'devin';
	name: string;
	id: string;
};
type SyncsCreateDevinOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateDevinOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'devin';
	destinationConfig: SyncsCreateDevinInputDestinationConfig;
};
type SyncsCreateDevinOutput = { secretSync: SyncsCreateDevinOutputSecretSync };
type SyncsCreateOnaInputDestinationConfig = {
	projectId: string;
	projectName?: string;
};
type SyncsCreateOnaInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateOnaInputDestinationConfig;
};
type SyncsCreateOnaOutputSecretSyncConnection = {
	app: 'ona';
	name: string;
	id: string;
};
type SyncsCreateOnaOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateOnaOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'ona';
	destinationConfig: SyncsCreateOnaInputDestinationConfig;
};
type SyncsCreateOnaOutput = { secretSync: SyncsCreateOnaOutputSecretSync };
type SyncsCreateTravisCiInputDestinationConfig = {
	repositoryId: string;
	repositorySlug: string;
	branch?: string;
};
type SyncsCreateTravisCiInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateTravisCiInputDestinationConfig;
};
type SyncsCreateTravisCiOutputSecretSyncConnection = {
	app: 'travis-ci';
	name: string;
	id: string;
};
type SyncsCreateTravisCiOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateTravisCiOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'travis-ci';
	destinationConfig: SyncsCreateTravisCiInputDestinationConfig;
};
type SyncsCreateTravisCiOutput = {
	secretSync: SyncsCreateTravisCiOutputSecretSync;
};
type SyncsCreateSnowflakeInputDestinationConfig = {
	database: string;
	schema: string;
};
type SyncsCreateSnowflakeInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateSnowflakeInputDestinationConfig;
};
type SyncsCreateSnowflakeOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: RotationsCreateSnowflakeUserKeyPairOutputSecretRotationConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'snowflake';
	destinationConfig: SyncsCreateSnowflakeInputDestinationConfig;
};
type SyncsCreateSnowflakeOutput = {
	secretSync: SyncsCreateSnowflakeOutputSecretSync;
};
type SyncsCreateHasuraCloudInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateSupabaseInputDestinationConfig;
};
type SyncsCreateHasuraCloudOutputSecretSyncConnection = {
	app: 'hasura-cloud';
	name: string;
	id: string;
};
type SyncsCreateHasuraCloudOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateHasuraCloudOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'hasura-cloud';
	destinationConfig: SyncsCreateSupabaseInputDestinationConfig;
};
type SyncsCreateHasuraCloudOutput = {
	secretSync: SyncsCreateHasuraCloudOutputSecretSync;
};
type SyncsCreateQoveryInputDestinationConfig = {
	organizationId: string;
	organizationName?: string;
	projectId: string;
	projectName?: string;
	environmentId?: string;
	environmentName?: string;
	variableType?: 'secret' | 'variable';
};
type SyncsCreateQoveryInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateQoveryInputDestinationConfig;
};
type SyncsCreateQoveryOutputSecretSyncConnection = {
	app: 'qovery';
	name: string;
	id: string;
};
type SyncsCreateQoveryOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateQoveryOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'qovery';
	destinationConfig: SyncsCreateQoveryInputDestinationConfig;
};
type SyncsCreateQoveryOutput = {
	secretSync: SyncsCreateQoveryOutputSecretSync;
};
type SyncsCreateCloud66InputDestinationConfig = {
	stackId: string;
	stackName: string;
};
type SyncsCreateCloud66Input = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateCloud66InputDestinationConfig;
};
type SyncsCreateCloud66OutputSecretSyncConnection = {
	app: 'cloud-66';
	name: string;
	id: string;
};
type SyncsCreateCloud66OutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateCloud66OutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'cloud-66';
	destinationConfig: SyncsCreateCloud66InputDestinationConfig;
};
type SyncsCreateCloud66Output = {
	secretSync: SyncsCreateCloud66OutputSecretSync;
};
type SyncsCreateSpaceliftInputSyncOptions = {
	initialSyncBehavior: 'overwrite-destination';
	keySchema?: string;
	disableSecretDeletion?: boolean;
	writeOnly?: boolean;
};
type SyncsCreateSpaceliftInputDestinationConfig = {
	contextId: string;
	contextName: string;
	configType: 'environment-variable' | 'file-mount';
	mountPath?: string;
	fileMountFormat?: 'dot-env' | 'secret-per-file';
};
type SyncsCreateSpaceliftInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateSpaceliftInputSyncOptions;
	destinationConfig: SyncsCreateSpaceliftInputDestinationConfig;
};
type SyncsCreateSpaceliftOutputSecretSyncConnection = {
	app: 'spacelift';
	name: string;
	id: string;
};
type SyncsCreateSpaceliftOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateSpaceliftInputSyncOptions;
	connection: SyncsCreateSpaceliftOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'spacelift';
	destinationConfig: SyncsCreateSpaceliftInputDestinationConfig;
};
type SyncsCreateSpaceliftOutput = {
	secretSync: SyncsCreateSpaceliftOutputSecretSync;
};
type SyncsCreateDaytonaInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: RotationsListOptionsInput;
};
type SyncsCreateDaytonaOutputSecretSyncConnection = {
	app: 'daytona';
	name: string;
	id: string;
};
type SyncsCreateDaytonaOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateDaytonaOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'daytona';
	destinationConfig: RotationsListOptionsInput;
};
type SyncsCreateDaytonaOutput = {
	secretSync: SyncsCreateDaytonaOutputSecretSync;
};
type SyncsCreateKeeperPasswordManagerInputDestinationConfig = {
	folderUid: string;
	folderName?: string;
};
type SyncsCreateKeeperPasswordManagerInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateKeeperPasswordManagerInputDestinationConfig;
};
type SyncsCreateKeeperPasswordManagerOutputSecretSyncConnection = {
	app: 'keeper';
	name: string;
	id: string;
};
type SyncsCreateKeeperPasswordManagerOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateKeeperPasswordManagerOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'keeper-password-manager';
	destinationConfig: SyncsCreateKeeperPasswordManagerInputDestinationConfig;
};
type SyncsCreateKeeperPasswordManagerOutput = {
	secretSync: SyncsCreateKeeperPasswordManagerOutputSecretSync;
};
type SyncsCreateJenkinsInputDestinationConfigVariant1 = { scope: 'global' };
type SyncsCreateJenkinsInputDestinationConfigVariant2 = {
	scope: 'folder';
	folderPath: string;
};
type SyncsCreateJenkinsInputDestinationConfig =
	| SyncsCreateJenkinsInputDestinationConfigVariant1
	| SyncsCreateJenkinsInputDestinationConfigVariant2;
type SyncsCreateJenkinsInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateJenkinsInputDestinationConfig;
};
type SyncsCreateJenkinsOutputSecretSyncConnection = {
	app: 'jenkins';
	name: string;
	id: string;
};
type SyncsCreateJenkinsOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateJenkinsOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'jenkins';
	destinationConfig: SyncsCreateJenkinsInputDestinationConfig;
};
type SyncsCreateJenkinsOutput = {
	secretSync: SyncsCreateJenkinsOutputSecretSync;
};
type SyncsCreateCoolifyInputDestinationConfig = {
	resourceType: 'application' | 'service' | 'database';
	resourceId: string;
	resourceName: string;
	scope?: 'production' | 'preview';
};
type SyncsCreateCoolifyInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig: SyncsCreateCoolifyInputDestinationConfig;
};
type SyncsCreateCoolifyOutputSecretSyncConnection = {
	app: 'coolify';
	name: string;
	id: string;
};
type SyncsCreateCoolifyOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGcpSecretManagerInputSyncOptions;
	connection: SyncsCreateCoolifyOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'coolify';
	destinationConfig: SyncsCreateCoolifyInputDestinationConfig;
};
type SyncsCreateCoolifyOutput = {
	secretSync: SyncsCreateCoolifyOutputSecretSync;
};
type SyncsCreateBuildkiteInputDestinationConfigPipelinesItem = {
	id: string;
	name: string;
};
type SyncsCreateBuildkiteInputDestinationConfig = {
	organizationSlug: string;
	clusterId: string;
	clusterName: string;
	pipelines?: Array<SyncsCreateBuildkiteInputDestinationConfigPipelinesItem>;
};
type SyncsCreateBuildkiteInput = {
	name: string;
	projectId: string;
	description?: string | null;
	connectionId: string;
	environment: string;
	secretPath: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	destinationConfig: SyncsCreateBuildkiteInputDestinationConfig;
};
type SyncsCreateBuildkiteOutputSecretSyncConnection = {
	app: 'buildkite';
	name: string;
	id: string;
};
type SyncsCreateBuildkiteOutputSecretSync = {
	id: string;
	name: string;
	description?: string | null;
	isAutoSyncEnabled?: boolean;
	version?: number;
	projectId: string;
	folderId?: string | null;
	connectionId: string;
	createdAt: string;
	updatedAt: string;
	syncStatus?: string | null;
	lastSyncJobId?: string | null;
	lastSyncMessage?: string | null;
	lastSyncedAt?: string | null;
	importStatus?: string | null;
	lastImportJobId?: string | null;
	lastImportMessage?: string | null;
	lastImportedAt?: string | null;
	removeStatus?: string | null;
	lastRemoveJobId?: string | null;
	lastRemoveMessage?: string | null;
	lastRemovedAt?: string | null;
	lastSyncResult?: string | null;
	includeAllSubFolders?: boolean;
	syncOptions: SyncsCreateGithubInputSyncOptions;
	connection: SyncsCreateBuildkiteOutputSecretSyncConnection;
	environment: RotationsCreatePostgresCredentialsOutputSecretRotationEnvironment | null;
	folder: RotationsCreatePostgresCredentialsOutputSecretRotationFolder | null;
	destination: 'buildkite';
	destinationConfig: SyncsCreateBuildkiteInputDestinationConfig;
};
type SyncsCreateBuildkiteOutput = {
	secretSync: SyncsCreateBuildkiteOutputSecretSync;
};
type SyncsDeleteAwsParameterStoreInput = {
	removeSecrets?: boolean;
	syncId: string;
};
type SyncsGetAwsParameterStoreInput = { syncId: string };
type SyncsGetByNameAwsParameterStoreInput = {
	projectId: string;
	syncName: string;
};
type SyncsImportSecretsAwsParameterStoreInput = {
	importBehavior: 'prioritize-source' | 'prioritize-destination';
	syncId: string;
};
type SyncsListOutputSecretSyncsItem =
	| SyncsCreateAwsParameterStoreOutputSecretSync
	| SyncsCreateAwsSecretsManagerOutputSecretSync
	| SyncsCreateGithubOutputSecretSync
	| SyncsCreateGcpSecretManagerOutputSecretSync
	| SyncsCreateAzureKeyVaultOutputSecretSync
	| SyncsCreateAzureAppConfigurationOutputSecretSync
	| SyncsCreateAzureDevopsOutputSecretSync
	| SyncsCreateDatabricksOutputSecretSync
	| SyncsCreateHumanitecOutputSecretSync
	| SyncsCreateTerraformCloudOutputSecretSync
	| SyncsCreateCamundaOutputSecretSync
	| SyncsCreateVercelOutputSecretSync
	| SyncsCreateWindmillOutputSecretSync
	| SyncsCreateHashicorpVaultOutputSecretSync
	| SyncsCreateTeamcityOutputSecretSync
	| SyncsCreateOciVaultOutputSecretSync
	| SyncsCreate1passwordOutputSecretSync
	| SyncsCreateHerokuOutputSecretSync
	| SyncsCreateRenderOutputSecretSync
	| SyncsCreateFlyioOutputSecretSync
	| SyncsCreateTriggerDevOutputSecretSync
	| SyncsCreateGitlabOutputSecretSync
	| SyncsCreateCloudflarePagesOutputSecretSync
	| SyncsCreateCloudflareWorkersOutputSecretSync
	| SyncsCreateCloudflareSecretsStoreOutputSecretSync
	| SyncsCreateConvexOutputSecretSync
	| SyncsCreateSupabaseOutputSecretSync
	| SyncsCreateRundeckOutputSecretSync
	| SyncsCreatePortainerOutputSecretSync
	| SyncsCreateJenkinsOutputSecretSync
	| SyncsCreateCoolifyOutputSecretSync
	| SyncsCreateBuildkiteOutputSecretSync
	| SyncsCreateZabbixOutputSecretSync
	| SyncsCreateRailwayOutputSecretSync
	| SyncsCreateChecklyOutputSecretSync
	| SyncsCreateDigitalOceanAppPlatformOutputSecretSync
	| SyncsCreateNetlifyOutputSecretSync
	| SyncsCreateNorthflankOutputSecretSync
	| SyncsCreateBitbucketOutputSecretSync
	| SyncsCreateLaravelForgeOutputSecretSync
	| SyncsCreateChefOutputSecretSync
	| SyncsCreateOctopusDeployOutputSecretSync
	| SyncsCreateCircleciOutputSecretSync
	| SyncsCreateAzureEntraIdScimOutputSecretSync
	| SyncsCreateExternalInfisicalOutputSecretSync
	| SyncsCreateOvhOutputSecretSync
	| SyncsCreateDevinOutputSecretSync
	| SyncsCreateOnaOutputSecretSync
	| SyncsCreateTravisCiOutputSecretSync
	| SyncsCreateSnowflakeOutputSecretSync
	| SyncsCreateHasuraCloudOutputSecretSync
	| SyncsCreateQoveryOutputSecretSync
	| SyncsCreateCloud66OutputSecretSync
	| SyncsCreateSpaceliftOutputSecretSync
	| SyncsCreateDaytonaOutputSecretSync
	| SyncsCreateKeeperPasswordManagerOutputSecretSync;
type SyncsListOutput = { secretSyncs: Array<SyncsListOutputSecretSyncsItem> };
type SyncsListByProviderAwsParameterStoreOutput = {
	secretSyncs: Array<SyncsCreateAwsParameterStoreOutputSecretSync>;
};
type SyncsListByProviderAwsSecretsManagerOutput = {
	secretSyncs: Array<SyncsCreateAwsSecretsManagerOutputSecretSync>;
};
type SyncsListByProviderGithubOutput = {
	secretSyncs: Array<SyncsCreateGithubOutputSecretSync>;
};
type SyncsListByProviderGcpSecretManagerOutput = {
	secretSyncs: Array<SyncsCreateGcpSecretManagerOutputSecretSync>;
};
type SyncsListByProviderAzureKeyVaultOutput = {
	secretSyncs: Array<SyncsCreateAzureKeyVaultOutputSecretSync>;
};
type SyncsListByProviderAzureAppConfigurationOutput = {
	secretSyncs: Array<SyncsCreateAzureAppConfigurationOutputSecretSync>;
};
type SyncsListByProviderAzureDevopsOutput = {
	secretSyncs: Array<SyncsCreateAzureDevopsOutputSecretSync>;
};
type SyncsListByProviderDatabricksOutput = {
	secretSyncs: Array<SyncsCreateDatabricksOutputSecretSync>;
};
type SyncsListByProviderHumanitecOutput = {
	secretSyncs: Array<SyncsCreateHumanitecOutputSecretSync>;
};
type SyncsListByProviderTerraformCloudOutput = {
	secretSyncs: Array<SyncsCreateTerraformCloudOutputSecretSync>;
};
type SyncsListByProviderCamundaOutput = {
	secretSyncs: Array<SyncsCreateCamundaOutputSecretSync>;
};
type SyncsListByProviderVercelOutput = {
	secretSyncs: Array<SyncsCreateVercelOutputSecretSync>;
};
type SyncsListByProviderWindmillOutput = {
	secretSyncs: Array<SyncsCreateWindmillOutputSecretSync>;
};
type SyncsListByProviderHashicorpVaultOutput = {
	secretSyncs: Array<SyncsCreateHashicorpVaultOutputSecretSync>;
};
type SyncsListByProviderTeamcityOutput = {
	secretSyncs: Array<SyncsCreateTeamcityOutputSecretSync>;
};
type SyncsListByProviderOciVaultOutput = {
	secretSyncs: Array<SyncsCreateOciVaultOutputSecretSync>;
};
type SyncsListByProvider1passwordOutput = {
	secretSyncs: Array<SyncsCreate1passwordOutputSecretSync>;
};
type SyncsListByProviderHerokuOutput = {
	secretSyncs: Array<SyncsCreateHerokuOutputSecretSync>;
};
type SyncsListByProviderRenderOutput = {
	secretSyncs: Array<SyncsCreateRenderOutputSecretSync>;
};
type SyncsListByProviderFlyioOutput = {
	secretSyncs: Array<SyncsCreateFlyioOutputSecretSync>;
};
type SyncsListByProviderTriggerDevOutput = {
	secretSyncs: Array<SyncsCreateTriggerDevOutputSecretSync>;
};
type SyncsListByProviderGitlabOutput = {
	secretSyncs: Array<SyncsCreateGitlabOutputSecretSync>;
};
type SyncsListByProviderCloudflarePagesOutput = {
	secretSyncs: Array<SyncsCreateCloudflarePagesOutputSecretSync>;
};
type SyncsListByProviderCloudflareWorkersOutput = {
	secretSyncs: Array<SyncsCreateCloudflareWorkersOutputSecretSync>;
};
type SyncsListByProviderCloudflareSecretsStoreOutput = {
	secretSyncs: Array<SyncsCreateCloudflareSecretsStoreOutputSecretSync>;
};
type SyncsListByProviderConvexOutput = {
	secretSyncs: Array<SyncsCreateConvexOutputSecretSync>;
};
type SyncsListByProviderSupabaseOutput = {
	secretSyncs: Array<SyncsCreateSupabaseOutputSecretSync>;
};
type SyncsListByProviderRundeckOutput = {
	secretSyncs: Array<SyncsCreateRundeckOutputSecretSync>;
};
type SyncsListByProviderPortainerOutput = {
	secretSyncs: Array<SyncsCreatePortainerOutputSecretSync>;
};
type SyncsListByProviderZabbixOutput = {
	secretSyncs: Array<SyncsCreateZabbixOutputSecretSync>;
};
type SyncsListByProviderRailwayOutput = {
	secretSyncs: Array<SyncsCreateRailwayOutputSecretSync>;
};
type SyncsListByProviderChecklyOutput = {
	secretSyncs: Array<SyncsCreateChecklyOutputSecretSync>;
};
type SyncsListByProviderDigitalOceanAppPlatformOutput = {
	secretSyncs: Array<SyncsCreateDigitalOceanAppPlatformOutputSecretSync>;
};
type SyncsListByProviderNetlifyOutput = {
	secretSyncs: Array<SyncsCreateNetlifyOutputSecretSync>;
};
type SyncsListByProviderNorthflankOutput = {
	secretSyncs: Array<SyncsCreateNorthflankOutputSecretSync>;
};
type SyncsListByProviderBitbucketOutput = {
	secretSyncs: Array<SyncsCreateBitbucketOutputSecretSync>;
};
type SyncsListByProviderLaravelForgeOutput = {
	secretSyncs: Array<SyncsCreateLaravelForgeOutputSecretSync>;
};
type SyncsListByProviderChefOutput = {
	secretSyncs: Array<SyncsCreateChefOutputSecretSync>;
};
type SyncsListByProviderOctopusDeployOutput = {
	secretSyncs: Array<SyncsCreateOctopusDeployOutputSecretSync>;
};
type SyncsListByProviderCircleciOutput = {
	secretSyncs: Array<SyncsCreateCircleciOutputSecretSync>;
};
type SyncsListByProviderAzureEntraIdScimOutput = {
	secretSyncs: Array<SyncsCreateAzureEntraIdScimOutputSecretSync>;
};
type SyncsListByProviderExternalInfisicalOutput = {
	secretSyncs: Array<SyncsCreateExternalInfisicalOutputSecretSync>;
};
type SyncsListByProviderOvhOutput = {
	secretSyncs: Array<SyncsCreateOvhOutputSecretSync>;
};
type SyncsListByProviderDevinOutput = {
	secretSyncs: Array<SyncsCreateDevinOutputSecretSync>;
};
type SyncsListByProviderOnaOutput = {
	secretSyncs: Array<SyncsCreateOnaOutputSecretSync>;
};
type SyncsListByProviderTravisCiOutput = {
	secretSyncs: Array<SyncsCreateTravisCiOutputSecretSync>;
};
type SyncsListByProviderSnowflakeOutput = {
	secretSyncs: Array<SyncsCreateSnowflakeOutputSecretSync>;
};
type SyncsListByProviderHasuraCloudOutput = {
	secretSyncs: Array<SyncsCreateHasuraCloudOutputSecretSync>;
};
type SyncsListByProviderQoveryOutput = {
	secretSyncs: Array<SyncsCreateQoveryOutputSecretSync>;
};
type SyncsListByProviderCloud66Output = {
	secretSyncs: Array<SyncsCreateCloud66OutputSecretSync>;
};
type SyncsListByProviderSpaceliftOutput = {
	secretSyncs: Array<SyncsCreateSpaceliftOutputSecretSync>;
};
type SyncsListByProviderDaytonaOutput = {
	secretSyncs: Array<SyncsCreateDaytonaOutputSecretSync>;
};
type SyncsListByProviderKeeperPasswordManagerOutput = {
	secretSyncs: Array<SyncsCreateKeeperPasswordManagerOutputSecretSync>;
};
type SyncsListByProviderJenkinsOutput = {
	secretSyncs: Array<SyncsCreateJenkinsOutputSecretSync>;
};
type SyncsListByProviderCoolifyOutput = {
	secretSyncs: Array<SyncsCreateCoolifyOutputSecretSync>;
};
type SyncsListByProviderBuildkiteOutput = {
	secretSyncs: Array<SyncsCreateBuildkiteOutputSecretSync>;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant1 = {
	name: 'AWS Parameter Store';
	connection: 'aws';
	destination: 'aws-parameter-store';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
	supportsPreserveFolderStructure: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant2 = {
	name: 'AWS Secrets Manager';
	connection: 'aws';
	destination: 'aws-secrets-manager';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
	supportsPreserveFolderStructure: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant3 = {
	name: 'GitHub';
	connection: 'github';
	destination: 'github';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant4 = {
	name: 'GCP Secret Manager';
	connection: 'gcp';
	destination: 'gcp-secret-manager';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant5 = {
	name: 'Azure Key Vault';
	connection: 'azure-key-vault';
	destination: 'azure-key-vault';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant6 = {
	name: 'Azure App Configuration';
	connection: 'azure-app-configuration';
	destination: 'azure-app-configuration';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant7 = {
	name: 'Azure DevOps';
	connection: 'azure-devops';
	destination: 'azure-devops';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant8 = {
	name: 'Databricks';
	connection: 'databricks';
	destination: 'databricks';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant9 = {
	name: 'Humanitec';
	connection: 'humanitec';
	destination: 'humanitec';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant10 = {
	name: 'Terraform Cloud';
	connection: 'terraform-cloud';
	destination: 'terraform-cloud';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant11 = {
	name: 'Camunda';
	connection: 'camunda';
	destination: 'camunda';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant12 = {
	name: 'Vercel';
	connection: 'vercel';
	destination: 'vercel';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant13 = {
	name: 'Windmill';
	connection: 'windmill';
	destination: 'windmill';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant14 = {
	name: 'Hashicorp Vault';
	connection: 'hashicorp-vault';
	destination: 'hashicorp-vault';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant15 = {
	name: 'TeamCity';
	connection: 'teamcity';
	destination: 'teamcity';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant16 = {
	name: 'OCI Vault';
	connection: 'oci';
	destination: 'oci-vault';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
	enterprise: boolean;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant17 = {
	name: '1Password';
	connection: '1password';
	destination: '1password';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant18 = {
	name: 'Heroku';
	connection: 'heroku';
	destination: 'heroku';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant19 = {
	name: 'Render';
	connection: 'render';
	destination: 'render';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant20 = {
	name: 'Fly.io';
	connection: 'flyio';
	destination: 'flyio';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant21 = {
	name: 'Trigger.dev';
	connection: 'trigger-dev';
	destination: 'trigger-dev';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant22 = {
	name: 'GitLab';
	connection: 'gitlab';
	destination: 'gitlab';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant23 = {
	name: 'Cloudflare Pages';
	connection: 'cloudflare';
	destination: 'cloudflare-pages';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant24 = {
	name: 'Cloudflare Workers';
	connection: 'cloudflare';
	destination: 'cloudflare-workers';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant25 = {
	name: 'Cloudflare Secrets Store';
	connection: 'cloudflare';
	destination: 'cloudflare-secrets-store';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant26 = {
	name: 'Convex';
	connection: 'convex';
	destination: 'convex';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant27 = {
	name: 'Digital Ocean App Platform';
	connection: 'digital-ocean';
	destination: 'digital-ocean-app-platform';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant28 = {
	name: 'Zabbix';
	connection: 'zabbix';
	destination: 'zabbix';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant29 = {
	name: 'Railway';
	connection: 'railway';
	destination: 'railway';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant30 = {
	name: 'Checkly';
	connection: 'checkly';
	destination: 'checkly';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant31 = {
	name: 'Supabase';
	connection: 'supabase';
	destination: 'supabase';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant32 = {
	name: 'Rundeck';
	connection: 'rundeck';
	destination: 'rundeck';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant33 = {
	name: 'Portainer';
	connection: 'portainer';
	destination: 'portainer';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant34 = {
	name: 'Jenkins';
	connection: 'jenkins';
	destination: 'jenkins';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant35 = {
	name: 'Coolify';
	connection: 'coolify';
	destination: 'coolify';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant36 = {
	name: 'Buildkite';
	connection: 'buildkite';
	destination: 'buildkite';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant37 = {
	name: 'Netlify';
	connection: 'netlify';
	destination: 'netlify';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant38 = {
	name: 'Northflank';
	connection: 'northflank';
	destination: 'northflank';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant39 = {
	name: 'Bitbucket';
	connection: 'bitbucket';
	destination: 'bitbucket';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant40 = {
	name: 'Laravel Forge';
	connection: 'laravel-forge';
	destination: 'laravel-forge';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant41 = {
	name: 'Chef';
	connection: 'chef';
	destination: 'chef';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
	enterprise: boolean;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant42 = {
	name: 'Octopus Deploy';
	connection: 'octopus-deploy';
	destination: 'octopus-deploy';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant43 = {
	name: 'CircleCI';
	connection: 'circleci';
	destination: 'circleci';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant44 = {
	name: 'Azure Entra ID SCIM';
	connection: 'azure-entra-id';
	destination: 'azure-entra-id-scim';
	canImportSecrets: false;
	supportsKeySchema: false;
	supportsDisableSecretDeletion: false;
	canRemoveSecretsOnDeletion: false;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant45 = {
	name: 'Infisical';
	connection: 'external-infisical';
	destination: 'external-infisical';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
	supportsKeySchema: false;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant46 = {
	name: 'OVHcloud';
	connection: 'ovh';
	destination: 'ovh';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant47 = {
	name: 'Devin';
	connection: 'devin';
	destination: 'devin';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant48 = {
	name: 'Ona';
	connection: 'ona';
	destination: 'ona';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant49 = {
	name: 'Travis CI';
	connection: 'travis-ci';
	destination: 'travis-ci';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant50 = {
	name: 'Snowflake';
	connection: 'snowflake';
	destination: 'snowflake';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant51 = {
	name: 'Hasura Cloud';
	connection: 'hasura-cloud';
	destination: 'hasura-cloud';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant52 = {
	name: 'Qovery';
	connection: 'qovery';
	destination: 'qovery';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant53 = {
	name: 'Cloud 66';
	connection: 'cloud-66';
	destination: 'cloud-66';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant54 = {
	name: 'Spacelift';
	connection: 'spacelift';
	destination: 'spacelift';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant55 = {
	name: 'Daytona';
	connection: 'daytona';
	destination: 'daytona';
	canImportSecrets: false;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItemVariant56 = {
	name: 'Keeper Password Manager';
	connection: 'keeper';
	destination: 'keeper-password-manager';
	canImportSecrets: true;
	canRemoveSecretsOnDeletion: true;
};
type SyncsListOptionsOutputSecretSyncOptionsItem =
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant1
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant2
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant3
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant4
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant5
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant6
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant7
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant8
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant9
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant10
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant11
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant12
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant13
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant14
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant15
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant16
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant17
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant18
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant19
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant20
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant21
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant22
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant23
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant24
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant25
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant26
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant27
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant28
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant29
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant30
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant31
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant32
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant33
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant34
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant35
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant36
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant37
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant38
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant39
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant40
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant41
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant42
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant43
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant44
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant45
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant46
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant47
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant48
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant49
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant50
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant51
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant52
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant53
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant54
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant55
	| SyncsListOptionsOutputSecretSyncOptionsItemVariant56;
type SyncsListOptionsOutput = {
	secretSyncOptions: Array<SyncsListOptionsOutputSecretSyncOptionsItem>;
};
type SyncsUpdateAwsParameterStoreInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateAwsParameterStoreInputSyncOptions;
	destinationConfig?: SyncsCreateAwsParameterStoreInputDestinationConfig;
};
type SyncsUpdateAwsSecretsManagerInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateAwsParameterStoreInputSyncOptions;
	destinationConfig?: SyncsCreateAwsSecretsManagerInputDestinationConfig;
};
type SyncsUpdateGithubInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateGithubInputDestinationConfig;
};
type SyncsUpdateGcpSecretManagerInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateGcpSecretManagerInputDestinationConfig;
};
type SyncsUpdateAzureKeyVaultInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateAzureKeyVaultInputSyncOptions;
	destinationConfig?: SyncsCreateAzureKeyVaultInputDestinationConfig;
};
type SyncsUpdateAzureAppConfigurationInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateAzureAppConfigurationInputDestinationConfig;
};
type SyncsUpdateAzureDevopsInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateAzureDevopsInputDestinationConfig;
};
type SyncsUpdateDatabricksInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateDatabricksInputDestinationConfig;
};
type SyncsUpdateHumanitecInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateHumanitecInputDestinationConfig;
};
type SyncsUpdateTerraformCloudInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateTerraformCloudInputDestinationConfig;
};
type SyncsUpdateCamundaInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateCamundaInputDestinationConfig;
};
type SyncsUpdateVercelInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateVercelInputDestinationConfig;
};
type SyncsUpdateWindmillInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateWindmillInputDestinationConfig;
};
type SyncsUpdateHashicorpVaultInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateHashicorpVaultInputDestinationConfig;
};
type SyncsUpdateTeamcityInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateTeamcityInputDestinationConfig;
};
type SyncsUpdateOciVaultInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateOciVaultInputDestinationConfig;
};
type SyncsUpdate1passwordInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreate1passwordInputDestinationConfig;
};
type SyncsUpdateHerokuInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateHerokuInputDestinationConfig;
};
type SyncsUpdateRenderInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateRenderInputSyncOptions;
	destinationConfig?: SyncsCreateRenderInputDestinationConfig;
};
type SyncsUpdateFlyioInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateFlyioInputSyncOptions;
	destinationConfig?: SyncsCreateFlyioInputDestinationConfig;
};
type SyncsUpdateTriggerDevInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateTriggerDevInputSyncOptions;
	destinationConfig?: SyncsCreateTriggerDevInputDestinationConfig;
};
type SyncsUpdateGitlabInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateGitlabInputDestinationConfig;
};
type SyncsUpdateCloudflarePagesInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateCloudflarePagesInputDestinationConfig;
};
type SyncsUpdateCloudflareWorkersInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateCloudflareWorkersInputSyncOptions;
	destinationConfig?: SyncsCreateCloudflareWorkersInputDestinationConfig;
};
type SyncsUpdateCloudflareSecretsStoreInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateCloudflareSecretsStoreInputDestinationConfig;
};
type SyncsUpdateConvexInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateConvexInputDestinationConfig;
};
type SyncsUpdateSupabaseInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateSupabaseInputDestinationConfig;
};
type SyncsUpdateRundeckInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateRundeckInputDestinationConfig;
};
type SyncsUpdatePortainerInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreatePortainerInputDestinationConfig;
};
type SyncsUpdateZabbixInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateZabbixInputDestinationConfig;
};
type SyncsUpdateRailwayInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateRailwayInputDestinationConfig;
};
type SyncsUpdateChecklyInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateChecklyInputDestinationConfig;
};
type SyncsUpdateDigitalOceanAppPlatformInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: RotationsCreateSalesforceOauthCredentialsInputParameters;
};
type SyncsUpdateNetlifyInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateNetlifyInputDestinationConfig;
};
type SyncsUpdateNorthflankInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateNorthflankInputDestinationConfig;
};
type SyncsUpdateBitbucketInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateBitbucketInputDestinationConfig;
};
type SyncsUpdateLaravelForgeInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateLaravelForgeInputDestinationConfig;
};
type SyncsUpdateChefInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateChefInputDestinationConfig;
};
type SyncsUpdateOctopusDeployInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateOctopusDeployInputDestinationConfig;
};
type SyncsUpdateCircleciInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateCircleciInputDestinationConfig;
};
type SyncsUpdateAzureEntraIdScimInputSyncOptions = {
	initialSyncBehavior: 'overwrite-destination';
	keySchema?: string;
	disableSecretDeletion?: SyncsCreateAzureEntraIdScimInputSyncOptionsDisableSecretDeletion;
	secretKey?: string;
};
type SyncsUpdateAzureEntraIdScimInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsUpdateAzureEntraIdScimInputSyncOptions;
	destinationConfig?: SyncsCreateAzureEntraIdScimInputDestinationConfig;
};
type SyncsUpdateExternalInfisicalInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateExternalInfisicalInputDestinationConfig;
};
type SyncsUpdateOvhInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateOvhInputDestinationConfig;
};
type SyncsUpdateDevinInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateDevinInputDestinationConfig;
};
type SyncsUpdateOnaInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateOnaInputDestinationConfig;
};
type SyncsUpdateTravisCiInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateTravisCiInputDestinationConfig;
};
type SyncsUpdateSnowflakeInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateSnowflakeInputDestinationConfig;
};
type SyncsUpdateHasuraCloudInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateSupabaseInputDestinationConfig;
};
type SyncsUpdateQoveryInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateQoveryInputDestinationConfig;
};
type SyncsUpdateCloud66Input = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateCloud66InputDestinationConfig;
};
type SyncsUpdateSpaceliftInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateSpaceliftInputSyncOptions;
	destinationConfig?: SyncsCreateSpaceliftInputDestinationConfig;
};
type SyncsUpdateDaytonaInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: RotationsListOptionsInput;
};
type SyncsUpdateKeeperPasswordManagerInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateKeeperPasswordManagerInputDestinationConfig;
};
type SyncsUpdateJenkinsInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateJenkinsInputDestinationConfig;
};
type SyncsUpdateCoolifyInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGcpSecretManagerInputSyncOptions;
	destinationConfig?: SyncsCreateCoolifyInputDestinationConfig;
};
type SyncsUpdateBuildkiteInput = {
	syncId: string;
	name?: string;
	connectionId?: string;
	description?: string | null;
	environment?: string;
	secretPath?: string;
	includeAllSubFolders?: boolean;
	isAutoSyncEnabled?: boolean;
	syncOptions?: SyncsCreateGithubInputSyncOptions;
	destinationConfig?: SyncsCreateBuildkiteInputDestinationConfig;
};
type TagsCreateInput = { projectId: string; slug: string; color: string };
type TagsCreateOutputTag = {
	id: string;
	slug: string;
	color?: string | null;
	createdAt: string;
	updatedAt: string;
	createdBy?: string | null;
	projectId: string;
	createdByActorType?: string;
};
type TagsCreateOutput = { tag: TagsCreateOutputTag };
type TagsDeleteInput = { projectId: string; tagId: string };
type TagsGetOutputTag = {
	id: string;
	slug: string;
	color?: string | null;
	createdAt: string;
	updatedAt: string;
	createdBy?: string | null;
	projectId: string;
	createdByActorType?: string;
	name: string;
};
type TagsGetOutput = { tag: TagsGetOutputTag };
type TagsGetBySlugInput = { projectId: string; tagSlug: string };
type TagsListOutput = { tags: Array<TagsCreateOutputTag> };
type TagsUpdateInput = {
	projectId: string;
	tagId: string;
	slug: string;
	color: string;
};

export type ExpandedInputs = {
	'environments.create': EnvironmentsCreateInput;
	'environments.delete': EnvironmentsDeleteInput;
	'environments.get': EnvironmentsGetInput;
	'environments.getBySlug': EnvironmentsGetBySlugInput;
	'environments.restore': EnvironmentsRestoreInput;
	'environments.update': EnvironmentsUpdateInput;
	'folders.move': FoldersMoveInput;
	'folders.updateMany': FoldersUpdateManyInput;
	'imports.getSecrets': ImportsGetSecretsInput;
	'rotations.checkCredentials': RotationsCheckCredentialsPostgresCredentialsInput & {
		rotationType:
			| 'postgres-credentials'
			| 'mssql-credentials'
			| 'mysql-credentials'
			| 'oracledb-credentials'
			| 'auth0-client-secret'
			| 'azure-client-secret'
			| 'aws-iam-user-secret'
			| 'ldap-password'
			| 'okta-client-secret'
			| 'redis-credentials'
			| 'mongodb-credentials'
			| 'databricks-service-principal-secret'
			| 'unix-linux-local-account'
			| 'dbt-service-token'
			| 'windows-local-account'
			| 'open-router-api-key'
			| 'litellm-api-key'
			| 'openai-service-account'
			| 'hp-ilo-local-account'
			| 'supabase-api-key'
			| 'salesforce-oauth-credentials'
			| 'datadog-application-key-secret'
			| 'datadog-api-key'
			| 'convex-access-key'
			| 'fireworks-api-key'
			| 'snowflake-user-key-pair'
			| 'cloudflare-api-token'
			| 'cloudflare-r2-access-key'
			| 'stripe-api-key'
			| 'gcp-service-account-key'
			| 'clickhouse-credentials'
			| 'gitlab-service-account-token'
			| 'gitlab-group-access-token';
	};
	'rotations.create':
		| (RotationsCreatePostgresCredentialsInput & {
				rotationType:
					| 'postgres-credentials'
					| 'mssql-credentials'
					| 'mysql-credentials'
					| 'oracledb-credentials';
		  })
		| (RotationsCreateAuth0ClientSecretInput & {
				rotationType: 'auth0-client-secret' | 'okta-client-secret';
		  })
		| (RotationsCreateAzureClientSecretInput & {
				rotationType: 'azure-client-secret';
		  })
		| (RotationsCreateAwsIamUserSecretInput & {
				rotationType: 'aws-iam-user-secret';
		  })
		| (RotationsCreateLdapPasswordInput & { rotationType: 'ldap-password' })
		| (RotationsCreateRedisCredentialsInput & {
				rotationType: 'redis-credentials';
		  })
		| (RotationsCreateMongodbCredentialsInput & {
				rotationType: 'mongodb-credentials';
		  })
		| (RotationsCreateDatabricksServicePrincipalSecretInput & {
				rotationType: 'databricks-service-principal-secret';
		  })
		| (RotationsCreateUnixLinuxLocalAccountInput & {
				rotationType: 'unix-linux-local-account';
		  })
		| (RotationsCreateDbtServiceTokenInput & {
				rotationType: 'dbt-service-token';
		  })
		| (RotationsCreateWindowsLocalAccountInput & {
				rotationType: 'windows-local-account';
		  })
		| (RotationsCreateOpenRouterApiKeyInput & {
				rotationType: 'open-router-api-key';
		  })
		| (RotationsCreateLitellmApiKeyInput & { rotationType: 'litellm-api-key' })
		| (RotationsCreateOpenaiServiceAccountInput & {
				rotationType: 'openai-service-account';
		  })
		| (RotationsCreateWindowsLocalAccountInput & {
				rotationType: 'hp-ilo-local-account';
		  })
		| (RotationsCreateSupabaseApiKeyInput & {
				rotationType: 'supabase-api-key';
		  })
		| (RotationsCreateSalesforceOauthCredentialsInput & {
				rotationType: 'salesforce-oauth-credentials';
		  })
		| (RotationsCreateDatadogApplicationKeySecretInput & {
				rotationType: 'datadog-application-key-secret';
		  })
		| (RotationsCreateDatadogApiKeyInput & { rotationType: 'datadog-api-key' })
		| (RotationsCreateConvexAccessKeyInput & {
				rotationType: 'convex-access-key';
		  })
		| (RotationsCreateFireworksApiKeyInput & {
				rotationType: 'fireworks-api-key';
		  })
		| (RotationsCreateSnowflakeUserKeyPairInput & {
				rotationType: 'snowflake-user-key-pair';
		  })
		| (RotationsCreateCloudflareApiTokenInput & {
				rotationType: 'cloudflare-api-token';
		  })
		| (RotationsCreateCloudflareR2AccessKeyInput & {
				rotationType: 'cloudflare-r2-access-key';
		  })
		| (RotationsCreateStripeApiKeyInput & { rotationType: 'stripe-api-key' })
		| (RotationsCreateGcpServiceAccountKeyInput & {
				rotationType: 'gcp-service-account-key';
		  })
		| (RotationsCreateMongodbCredentialsInput & {
				rotationType: 'clickhouse-credentials';
		  })
		| (RotationsCreateGitlabServiceAccountTokenInput & {
				rotationType: 'gitlab-service-account-token';
		  })
		| (RotationsCreateGitlabGroupAccessTokenInput & {
				rotationType: 'gitlab-group-access-token';
		  });
	'rotations.delete': RotationsDeletePostgresCredentialsInput & {
		rotationType:
			| 'postgres-credentials'
			| 'mssql-credentials'
			| 'mysql-credentials'
			| 'oracledb-credentials'
			| 'auth0-client-secret'
			| 'azure-client-secret'
			| 'aws-iam-user-secret'
			| 'ldap-password'
			| 'okta-client-secret'
			| 'redis-credentials'
			| 'mongodb-credentials'
			| 'databricks-service-principal-secret'
			| 'unix-linux-local-account'
			| 'dbt-service-token'
			| 'windows-local-account'
			| 'open-router-api-key'
			| 'litellm-api-key'
			| 'openai-service-account'
			| 'hp-ilo-local-account'
			| 'supabase-api-key'
			| 'salesforce-oauth-credentials'
			| 'datadog-application-key-secret'
			| 'datadog-api-key'
			| 'convex-access-key'
			| 'fireworks-api-key'
			| 'snowflake-user-key-pair'
			| 'cloudflare-api-token'
			| 'cloudflare-r2-access-key'
			| 'stripe-api-key'
			| 'gcp-service-account-key'
			| 'clickhouse-credentials'
			| 'gitlab-service-account-token'
			| 'gitlab-group-access-token';
	};
	'rotations.get': RotationsCheckCredentialsPostgresCredentialsInput & {
		rotationType:
			| 'postgres-credentials'
			| 'mssql-credentials'
			| 'mysql-credentials'
			| 'oracledb-credentials'
			| 'auth0-client-secret'
			| 'azure-client-secret'
			| 'aws-iam-user-secret'
			| 'ldap-password'
			| 'okta-client-secret'
			| 'redis-credentials'
			| 'mongodb-credentials'
			| 'databricks-service-principal-secret'
			| 'unix-linux-local-account'
			| 'dbt-service-token'
			| 'windows-local-account'
			| 'open-router-api-key'
			| 'litellm-api-key'
			| 'openai-service-account'
			| 'hp-ilo-local-account'
			| 'supabase-api-key'
			| 'salesforce-oauth-credentials'
			| 'datadog-application-key-secret'
			| 'datadog-api-key'
			| 'convex-access-key'
			| 'fireworks-api-key'
			| 'snowflake-user-key-pair'
			| 'cloudflare-api-token'
			| 'cloudflare-r2-access-key'
			| 'stripe-api-key'
			| 'gcp-service-account-key'
			| 'clickhouse-credentials'
			| 'gitlab-service-account-token'
			| 'gitlab-group-access-token';
	};
	'rotations.getByName': RotationsGetByNamePostgresCredentialsInput & {
		rotationType:
			| 'postgres-credentials'
			| 'mssql-credentials'
			| 'mysql-credentials'
			| 'oracledb-credentials'
			| 'auth0-client-secret'
			| 'azure-client-secret'
			| 'aws-iam-user-secret'
			| 'ldap-password'
			| 'okta-client-secret'
			| 'redis-credentials'
			| 'mongodb-credentials'
			| 'databricks-service-principal-secret'
			| 'unix-linux-local-account'
			| 'dbt-service-token'
			| 'windows-local-account'
			| 'open-router-api-key'
			| 'litellm-api-key'
			| 'openai-service-account'
			| 'hp-ilo-local-account'
			| 'supabase-api-key'
			| 'salesforce-oauth-credentials'
			| 'datadog-application-key-secret'
			| 'datadog-api-key'
			| 'convex-access-key'
			| 'fireworks-api-key'
			| 'snowflake-user-key-pair'
			| 'cloudflare-api-token'
			| 'cloudflare-r2-access-key'
			| 'stripe-api-key'
			| 'gcp-service-account-key'
			| 'clickhouse-credentials'
			| 'gitlab-service-account-token'
			| 'gitlab-group-access-token';
	};
	'rotations.getGeneratedCredentials': RotationsCheckCredentialsPostgresCredentialsInput & {
		rotationType:
			| 'postgres-credentials'
			| 'mssql-credentials'
			| 'mysql-credentials'
			| 'oracledb-credentials'
			| 'auth0-client-secret'
			| 'azure-client-secret'
			| 'aws-iam-user-secret'
			| 'ldap-password'
			| 'okta-client-secret'
			| 'redis-credentials'
			| 'mongodb-credentials'
			| 'databricks-service-principal-secret'
			| 'unix-linux-local-account'
			| 'dbt-service-token'
			| 'windows-local-account'
			| 'open-router-api-key'
			| 'litellm-api-key'
			| 'openai-service-account'
			| 'hp-ilo-local-account'
			| 'supabase-api-key'
			| 'salesforce-oauth-credentials'
			| 'datadog-application-key-secret'
			| 'datadog-api-key'
			| 'convex-access-key'
			| 'fireworks-api-key'
			| 'snowflake-user-key-pair'
			| 'cloudflare-api-token'
			| 'cloudflare-r2-access-key'
			| 'stripe-api-key'
			| 'gcp-service-account-key'
			| 'clickhouse-credentials'
			| 'gitlab-service-account-token'
			| 'gitlab-group-access-token';
	};
	'rotations.list': RotationsListInput;
	'rotations.listByProvider': RotationsListInput & {
		rotationType:
			| 'postgres-credentials'
			| 'mssql-credentials'
			| 'mysql-credentials'
			| 'oracledb-credentials'
			| 'auth0-client-secret'
			| 'azure-client-secret'
			| 'aws-iam-user-secret'
			| 'ldap-password'
			| 'okta-client-secret'
			| 'redis-credentials'
			| 'mongodb-credentials'
			| 'databricks-service-principal-secret'
			| 'unix-linux-local-account'
			| 'dbt-service-token'
			| 'windows-local-account'
			| 'open-router-api-key'
			| 'litellm-api-key'
			| 'openai-service-account'
			| 'hp-ilo-local-account'
			| 'supabase-api-key'
			| 'salesforce-oauth-credentials'
			| 'datadog-application-key-secret'
			| 'datadog-api-key'
			| 'convex-access-key'
			| 'fireworks-api-key'
			| 'snowflake-user-key-pair'
			| 'cloudflare-api-token'
			| 'cloudflare-r2-access-key'
			| 'stripe-api-key'
			| 'gcp-service-account-key'
			| 'clickhouse-credentials'
			| 'gitlab-service-account-token'
			| 'gitlab-group-access-token';
	};
	'rotations.listOptions': RotationsListOptionsInput;
	'rotations.move': RotationsMovePostgresCredentialsInput & {
		rotationType:
			| 'postgres-credentials'
			| 'mssql-credentials'
			| 'mysql-credentials'
			| 'oracledb-credentials'
			| 'auth0-client-secret'
			| 'azure-client-secret'
			| 'aws-iam-user-secret'
			| 'ldap-password'
			| 'okta-client-secret'
			| 'redis-credentials'
			| 'mongodb-credentials'
			| 'databricks-service-principal-secret'
			| 'unix-linux-local-account'
			| 'dbt-service-token'
			| 'windows-local-account'
			| 'open-router-api-key'
			| 'litellm-api-key'
			| 'openai-service-account'
			| 'hp-ilo-local-account'
			| 'supabase-api-key'
			| 'salesforce-oauth-credentials'
			| 'datadog-application-key-secret'
			| 'datadog-api-key'
			| 'convex-access-key'
			| 'fireworks-api-key'
			| 'snowflake-user-key-pair'
			| 'cloudflare-api-token'
			| 'cloudflare-r2-access-key'
			| 'stripe-api-key'
			| 'gcp-service-account-key'
			| 'clickhouse-credentials'
			| 'gitlab-service-account-token'
			| 'gitlab-group-access-token';
	};
	'rotations.reconcile': RotationsCheckCredentialsPostgresCredentialsInput & {
		rotationType:
			| 'unix-linux-local-account'
			| 'windows-local-account'
			| 'hp-ilo-local-account';
	};
	'rotations.rotate': RotationsCheckCredentialsPostgresCredentialsInput & {
		rotationType:
			| 'postgres-credentials'
			| 'mssql-credentials'
			| 'mysql-credentials'
			| 'oracledb-credentials'
			| 'auth0-client-secret'
			| 'azure-client-secret'
			| 'aws-iam-user-secret'
			| 'ldap-password'
			| 'okta-client-secret'
			| 'redis-credentials'
			| 'mongodb-credentials'
			| 'databricks-service-principal-secret'
			| 'unix-linux-local-account'
			| 'dbt-service-token'
			| 'windows-local-account'
			| 'open-router-api-key'
			| 'litellm-api-key'
			| 'openai-service-account'
			| 'hp-ilo-local-account'
			| 'supabase-api-key'
			| 'salesforce-oauth-credentials'
			| 'datadog-application-key-secret'
			| 'datadog-api-key'
			| 'convex-access-key'
			| 'fireworks-api-key'
			| 'snowflake-user-key-pair'
			| 'cloudflare-api-token'
			| 'cloudflare-r2-access-key'
			| 'stripe-api-key'
			| 'gcp-service-account-key'
			| 'clickhouse-credentials'
			| 'gitlab-service-account-token'
			| 'gitlab-group-access-token';
	};
	'rotations.update':
		| (RotationsUpdatePostgresCredentialsInput & {
				rotationType:
					| 'postgres-credentials'
					| 'mssql-credentials'
					| 'mysql-credentials'
					| 'oracledb-credentials';
		  })
		| (RotationsUpdateAuth0ClientSecretInput & {
				rotationType: 'auth0-client-secret' | 'okta-client-secret';
		  })
		| (RotationsUpdateAzureClientSecretInput & {
				rotationType: 'azure-client-secret';
		  })
		| (RotationsUpdateAwsIamUserSecretInput & {
				rotationType: 'aws-iam-user-secret';
		  })
		| (RotationsUpdateLdapPasswordInput & { rotationType: 'ldap-password' })
		| (RotationsUpdateRedisCredentialsInput & {
				rotationType: 'redis-credentials';
		  })
		| (RotationsUpdateMongodbCredentialsInput & {
				rotationType: 'mongodb-credentials';
		  })
		| (RotationsUpdateDatabricksServicePrincipalSecretInput & {
				rotationType: 'databricks-service-principal-secret';
		  })
		| (RotationsUpdateUnixLinuxLocalAccountInput & {
				rotationType: 'unix-linux-local-account';
		  })
		| (RotationsUpdateDbtServiceTokenInput & {
				rotationType: 'dbt-service-token';
		  })
		| (RotationsUpdateWindowsLocalAccountInput & {
				rotationType: 'windows-local-account';
		  })
		| (RotationsUpdateOpenRouterApiKeyInput & {
				rotationType: 'open-router-api-key';
		  })
		| (RotationsUpdateLitellmApiKeyInput & { rotationType: 'litellm-api-key' })
		| (RotationsUpdateOpenaiServiceAccountInput & {
				rotationType: 'openai-service-account';
		  })
		| (RotationsUpdateWindowsLocalAccountInput & {
				rotationType: 'hp-ilo-local-account';
		  })
		| (RotationsUpdateSupabaseApiKeyInput & {
				rotationType: 'supabase-api-key';
		  })
		| (RotationsUpdateSalesforceOauthCredentialsInput & {
				rotationType: 'salesforce-oauth-credentials';
		  })
		| (RotationsUpdateDatadogApplicationKeySecretInput & {
				rotationType: 'datadog-application-key-secret';
		  })
		| (RotationsUpdateDatadogApiKeyInput & { rotationType: 'datadog-api-key' })
		| (RotationsUpdateConvexAccessKeyInput & {
				rotationType: 'convex-access-key';
		  })
		| (RotationsUpdateFireworksApiKeyInput & {
				rotationType: 'fireworks-api-key';
		  })
		| (RotationsUpdateSnowflakeUserKeyPairInput & {
				rotationType: 'snowflake-user-key-pair';
		  })
		| (RotationsUpdateCloudflareApiTokenInput & {
				rotationType: 'cloudflare-api-token';
		  })
		| (RotationsUpdateCloudflareR2AccessKeyInput & {
				rotationType: 'cloudflare-r2-access-key';
		  })
		| (RotationsUpdateStripeApiKeyInput & { rotationType: 'stripe-api-key' })
		| (RotationsUpdateGcpServiceAccountKeyInput & {
				rotationType: 'gcp-service-account-key';
		  })
		| (RotationsUpdateMongodbCredentialsInput & {
				rotationType: 'clickhouse-credentials';
		  })
		| (RotationsUpdateGitlabServiceAccountTokenInput & {
				rotationType: 'gitlab-service-account-token';
		  })
		| (RotationsUpdateGitlabGroupAccessTokenInput & {
				rotationType: 'gitlab-group-access-token';
		  });
	'secrets.createMany': SecretsCreateManyInput;
	'secrets.deleteMany': SecretsDeleteManyInput;
	'secrets.duplicate': SecretsDuplicateInput;
	'secrets.getReferenceDependencies': SecretsGetReferenceDependenciesInput;
	'secrets.getReferenceTree': SecretsGetReferenceDependenciesInput;
	'secrets.move': SecretsMoveInput;
	'secrets.updateMany': SecretsUpdateManyInput;
	'syncs.create':
		| (SyncsCreateAwsParameterStoreInput & {
				destination: 'aws-parameter-store';
		  })
		| (SyncsCreateAwsSecretsManagerInput & {
				destination: 'aws-secrets-manager';
		  })
		| (SyncsCreateGithubInput & { destination: 'github' })
		| (SyncsCreateGcpSecretManagerInput & { destination: 'gcp-secret-manager' })
		| (SyncsCreateAzureKeyVaultInput & { destination: 'azure-key-vault' })
		| (SyncsCreateAzureAppConfigurationInput & {
				destination: 'azure-app-configuration';
		  })
		| (SyncsCreateAzureDevopsInput & { destination: 'azure-devops' })
		| (SyncsCreateDatabricksInput & { destination: 'databricks' })
		| (SyncsCreateHumanitecInput & { destination: 'humanitec' })
		| (SyncsCreateTerraformCloudInput & { destination: 'terraform-cloud' })
		| (SyncsCreateCamundaInput & { destination: 'camunda' })
		| (SyncsCreateVercelInput & { destination: 'vercel' })
		| (SyncsCreateWindmillInput & { destination: 'windmill' })
		| (SyncsCreateHashicorpVaultInput & { destination: 'hashicorp-vault' })
		| (SyncsCreateTeamcityInput & { destination: 'teamcity' })
		| (SyncsCreateOciVaultInput & { destination: 'oci-vault' })
		| (SyncsCreate1passwordInput & { destination: '1password' })
		| (SyncsCreateHerokuInput & { destination: 'heroku' })
		| (SyncsCreateRenderInput & { destination: 'render' })
		| (SyncsCreateFlyioInput & { destination: 'flyio' })
		| (SyncsCreateTriggerDevInput & { destination: 'trigger-dev' })
		| (SyncsCreateGitlabInput & { destination: 'gitlab' })
		| (SyncsCreateCloudflarePagesInput & { destination: 'cloudflare-pages' })
		| (SyncsCreateCloudflareWorkersInput & {
				destination: 'cloudflare-workers';
		  })
		| (SyncsCreateCloudflareSecretsStoreInput & {
				destination: 'cloudflare-secrets-store';
		  })
		| (SyncsCreateConvexInput & { destination: 'convex' })
		| (SyncsCreateSupabaseInput & { destination: 'supabase' })
		| (SyncsCreateRundeckInput & { destination: 'rundeck' })
		| (SyncsCreatePortainerInput & { destination: 'portainer' })
		| (SyncsCreateZabbixInput & { destination: 'zabbix' })
		| (SyncsCreateRailwayInput & { destination: 'railway' })
		| (SyncsCreateChecklyInput & { destination: 'checkly' })
		| (SyncsCreateDigitalOceanAppPlatformInput & {
				destination: 'digital-ocean-app-platform';
		  })
		| (SyncsCreateNetlifyInput & { destination: 'netlify' })
		| (SyncsCreateNorthflankInput & { destination: 'northflank' })
		| (SyncsCreateBitbucketInput & { destination: 'bitbucket' })
		| (SyncsCreateLaravelForgeInput & { destination: 'laravel-forge' })
		| (SyncsCreateChefInput & { destination: 'chef' })
		| (SyncsCreateOctopusDeployInput & { destination: 'octopus-deploy' })
		| (SyncsCreateCircleciInput & { destination: 'circleci' })
		| (SyncsCreateAzureEntraIdScimInput & {
				destination: 'azure-entra-id-scim';
		  })
		| (SyncsCreateExternalInfisicalInput & {
				destination: 'external-infisical';
		  })
		| (SyncsCreateOvhInput & { destination: 'ovh' })
		| (SyncsCreateDevinInput & { destination: 'devin' })
		| (SyncsCreateOnaInput & { destination: 'ona' })
		| (SyncsCreateTravisCiInput & { destination: 'travis-ci' })
		| (SyncsCreateSnowflakeInput & { destination: 'snowflake' })
		| (SyncsCreateHasuraCloudInput & { destination: 'hasura-cloud' })
		| (SyncsCreateQoveryInput & { destination: 'qovery' })
		| (SyncsCreateCloud66Input & { destination: 'cloud-66' })
		| (SyncsCreateSpaceliftInput & { destination: 'spacelift' })
		| (SyncsCreateDaytonaInput & { destination: 'daytona' })
		| (SyncsCreateKeeperPasswordManagerInput & {
				destination: 'keeper-password-manager';
		  })
		| (SyncsCreateJenkinsInput & { destination: 'jenkins' })
		| (SyncsCreateCoolifyInput & { destination: 'coolify' })
		| (SyncsCreateBuildkiteInput & { destination: 'buildkite' });
	'syncs.delete': SyncsDeleteAwsParameterStoreInput & {
		destination:
			| 'aws-parameter-store'
			| 'aws-secrets-manager'
			| 'github'
			| 'gcp-secret-manager'
			| 'azure-key-vault'
			| 'azure-app-configuration'
			| 'azure-devops'
			| 'databricks'
			| 'humanitec'
			| 'terraform-cloud'
			| 'camunda'
			| 'vercel'
			| 'windmill'
			| 'hashicorp-vault'
			| 'teamcity'
			| 'oci-vault'
			| '1password'
			| 'heroku'
			| 'render'
			| 'flyio'
			| 'trigger-dev'
			| 'gitlab'
			| 'cloudflare-pages'
			| 'cloudflare-workers'
			| 'cloudflare-secrets-store'
			| 'convex'
			| 'supabase'
			| 'rundeck'
			| 'portainer'
			| 'zabbix'
			| 'railway'
			| 'checkly'
			| 'digital-ocean-app-platform'
			| 'netlify'
			| 'northflank'
			| 'bitbucket'
			| 'laravel-forge'
			| 'chef'
			| 'octopus-deploy'
			| 'circleci'
			| 'azure-entra-id-scim'
			| 'external-infisical'
			| 'ovh'
			| 'devin'
			| 'ona'
			| 'travis-ci'
			| 'snowflake'
			| 'hasura-cloud'
			| 'qovery'
			| 'cloud-66'
			| 'spacelift'
			| 'daytona'
			| 'keeper-password-manager'
			| 'jenkins'
			| 'coolify'
			| 'buildkite';
	};
	'syncs.get': SyncsGetAwsParameterStoreInput & {
		destination:
			| 'aws-parameter-store'
			| 'aws-secrets-manager'
			| 'github'
			| 'gcp-secret-manager'
			| 'azure-key-vault'
			| 'azure-app-configuration'
			| 'azure-devops'
			| 'databricks'
			| 'humanitec'
			| 'terraform-cloud'
			| 'camunda'
			| 'vercel'
			| 'windmill'
			| 'hashicorp-vault'
			| 'teamcity'
			| 'oci-vault'
			| '1password'
			| 'heroku'
			| 'render'
			| 'flyio'
			| 'trigger-dev'
			| 'gitlab'
			| 'cloudflare-pages'
			| 'cloudflare-workers'
			| 'cloudflare-secrets-store'
			| 'convex'
			| 'supabase'
			| 'rundeck'
			| 'portainer'
			| 'zabbix'
			| 'railway'
			| 'checkly'
			| 'digital-ocean-app-platform'
			| 'netlify'
			| 'northflank'
			| 'bitbucket'
			| 'laravel-forge'
			| 'chef'
			| 'octopus-deploy'
			| 'circleci'
			| 'azure-entra-id-scim'
			| 'external-infisical'
			| 'ovh'
			| 'devin'
			| 'ona'
			| 'travis-ci'
			| 'snowflake'
			| 'hasura-cloud'
			| 'qovery'
			| 'cloud-66'
			| 'spacelift'
			| 'daytona'
			| 'keeper-password-manager'
			| 'jenkins'
			| 'coolify'
			| 'buildkite';
	};
	'syncs.getByName': SyncsGetByNameAwsParameterStoreInput & {
		destination:
			| 'aws-parameter-store'
			| 'aws-secrets-manager'
			| 'github'
			| 'gcp-secret-manager'
			| 'azure-key-vault'
			| 'azure-app-configuration'
			| 'azure-devops'
			| 'databricks'
			| 'humanitec'
			| 'terraform-cloud'
			| 'camunda'
			| 'vercel'
			| 'windmill'
			| 'hashicorp-vault'
			| 'teamcity'
			| 'oci-vault'
			| '1password'
			| 'heroku'
			| 'render'
			| 'flyio'
			| 'trigger-dev'
			| 'gitlab'
			| 'cloudflare-pages'
			| 'cloudflare-workers'
			| 'cloudflare-secrets-store'
			| 'convex'
			| 'supabase'
			| 'rundeck'
			| 'portainer'
			| 'zabbix'
			| 'railway'
			| 'checkly'
			| 'digital-ocean-app-platform'
			| 'netlify'
			| 'northflank'
			| 'bitbucket'
			| 'laravel-forge'
			| 'chef'
			| 'octopus-deploy'
			| 'circleci'
			| 'azure-entra-id-scim'
			| 'external-infisical'
			| 'ovh'
			| 'devin'
			| 'ona'
			| 'travis-ci'
			| 'snowflake'
			| 'hasura-cloud'
			| 'qovery'
			| 'cloud-66'
			| 'spacelift'
			| 'daytona'
			| 'keeper-password-manager'
			| 'jenkins'
			| 'coolify'
			| 'buildkite';
	};
	'syncs.importSecrets': SyncsImportSecretsAwsParameterStoreInput & {
		destination:
			| 'aws-parameter-store'
			| 'aws-secrets-manager'
			| 'github'
			| 'gcp-secret-manager'
			| 'azure-key-vault'
			| 'azure-app-configuration'
			| 'azure-devops'
			| 'databricks'
			| 'humanitec'
			| 'terraform-cloud'
			| 'camunda'
			| 'vercel'
			| 'windmill'
			| 'hashicorp-vault'
			| 'teamcity'
			| 'oci-vault'
			| '1password'
			| 'heroku'
			| 'render'
			| 'flyio'
			| 'trigger-dev'
			| 'gitlab'
			| 'cloudflare-pages'
			| 'cloudflare-workers'
			| 'cloudflare-secrets-store'
			| 'convex'
			| 'supabase'
			| 'rundeck'
			| 'portainer'
			| 'zabbix'
			| 'railway'
			| 'checkly'
			| 'digital-ocean-app-platform'
			| 'netlify'
			| 'northflank'
			| 'bitbucket'
			| 'laravel-forge'
			| 'chef'
			| 'octopus-deploy'
			| 'circleci'
			| 'azure-entra-id-scim'
			| 'external-infisical'
			| 'ovh'
			| 'devin'
			| 'ona'
			| 'travis-ci'
			| 'snowflake'
			| 'hasura-cloud'
			| 'qovery'
			| 'cloud-66'
			| 'spacelift'
			| 'daytona'
			| 'keeper-password-manager'
			| 'jenkins'
			| 'coolify'
			| 'buildkite';
	};
	'syncs.list': RotationsListInput;
	'syncs.listByProvider': RotationsListInput & {
		destination:
			| 'aws-parameter-store'
			| 'aws-secrets-manager'
			| 'github'
			| 'gcp-secret-manager'
			| 'azure-key-vault'
			| 'azure-app-configuration'
			| 'azure-devops'
			| 'databricks'
			| 'humanitec'
			| 'terraform-cloud'
			| 'camunda'
			| 'vercel'
			| 'windmill'
			| 'hashicorp-vault'
			| 'teamcity'
			| 'oci-vault'
			| '1password'
			| 'heroku'
			| 'render'
			| 'flyio'
			| 'trigger-dev'
			| 'gitlab'
			| 'cloudflare-pages'
			| 'cloudflare-workers'
			| 'cloudflare-secrets-store'
			| 'convex'
			| 'supabase'
			| 'rundeck'
			| 'portainer'
			| 'zabbix'
			| 'railway'
			| 'checkly'
			| 'digital-ocean-app-platform'
			| 'netlify'
			| 'northflank'
			| 'bitbucket'
			| 'laravel-forge'
			| 'chef'
			| 'octopus-deploy'
			| 'circleci'
			| 'azure-entra-id-scim'
			| 'external-infisical'
			| 'ovh'
			| 'devin'
			| 'ona'
			| 'travis-ci'
			| 'snowflake'
			| 'hasura-cloud'
			| 'qovery'
			| 'cloud-66'
			| 'spacelift'
			| 'daytona'
			| 'keeper-password-manager'
			| 'jenkins'
			| 'coolify'
			| 'buildkite';
	};
	'syncs.listOptions': RotationsListOptionsInput;
	'syncs.removeSecrets': SyncsGetAwsParameterStoreInput & {
		destination:
			| 'aws-parameter-store'
			| 'aws-secrets-manager'
			| 'github'
			| 'gcp-secret-manager'
			| 'azure-key-vault'
			| 'azure-app-configuration'
			| 'azure-devops'
			| 'databricks'
			| 'humanitec'
			| 'terraform-cloud'
			| 'camunda'
			| 'vercel'
			| 'windmill'
			| 'hashicorp-vault'
			| 'teamcity'
			| 'oci-vault'
			| '1password'
			| 'heroku'
			| 'render'
			| 'flyio'
			| 'trigger-dev'
			| 'gitlab'
			| 'cloudflare-pages'
			| 'cloudflare-workers'
			| 'cloudflare-secrets-store'
			| 'convex'
			| 'supabase'
			| 'rundeck'
			| 'portainer'
			| 'zabbix'
			| 'railway'
			| 'checkly'
			| 'digital-ocean-app-platform'
			| 'netlify'
			| 'northflank'
			| 'bitbucket'
			| 'laravel-forge'
			| 'chef'
			| 'octopus-deploy'
			| 'circleci'
			| 'azure-entra-id-scim'
			| 'external-infisical'
			| 'ovh'
			| 'devin'
			| 'ona'
			| 'travis-ci'
			| 'snowflake'
			| 'hasura-cloud'
			| 'qovery'
			| 'cloud-66'
			| 'spacelift'
			| 'daytona'
			| 'keeper-password-manager'
			| 'jenkins'
			| 'coolify'
			| 'buildkite';
	};
	'syncs.sync': SyncsGetAwsParameterStoreInput & {
		destination:
			| 'aws-parameter-store'
			| 'aws-secrets-manager'
			| 'github'
			| 'gcp-secret-manager'
			| 'azure-key-vault'
			| 'azure-app-configuration'
			| 'azure-devops'
			| 'databricks'
			| 'humanitec'
			| 'terraform-cloud'
			| 'camunda'
			| 'vercel'
			| 'windmill'
			| 'hashicorp-vault'
			| 'teamcity'
			| 'oci-vault'
			| '1password'
			| 'heroku'
			| 'render'
			| 'flyio'
			| 'trigger-dev'
			| 'gitlab'
			| 'cloudflare-pages'
			| 'cloudflare-workers'
			| 'cloudflare-secrets-store'
			| 'convex'
			| 'supabase'
			| 'rundeck'
			| 'portainer'
			| 'zabbix'
			| 'railway'
			| 'checkly'
			| 'digital-ocean-app-platform'
			| 'netlify'
			| 'northflank'
			| 'bitbucket'
			| 'laravel-forge'
			| 'chef'
			| 'octopus-deploy'
			| 'circleci'
			| 'azure-entra-id-scim'
			| 'external-infisical'
			| 'ovh'
			| 'devin'
			| 'ona'
			| 'travis-ci'
			| 'snowflake'
			| 'hasura-cloud'
			| 'qovery'
			| 'cloud-66'
			| 'spacelift'
			| 'daytona'
			| 'keeper-password-manager'
			| 'jenkins'
			| 'coolify'
			| 'buildkite';
	};
	'syncs.update':
		| (SyncsUpdateAwsParameterStoreInput & {
				destination: 'aws-parameter-store';
		  })
		| (SyncsUpdateAwsSecretsManagerInput & {
				destination: 'aws-secrets-manager';
		  })
		| (SyncsUpdateGithubInput & { destination: 'github' })
		| (SyncsUpdateGcpSecretManagerInput & { destination: 'gcp-secret-manager' })
		| (SyncsUpdateAzureKeyVaultInput & { destination: 'azure-key-vault' })
		| (SyncsUpdateAzureAppConfigurationInput & {
				destination: 'azure-app-configuration';
		  })
		| (SyncsUpdateAzureDevopsInput & { destination: 'azure-devops' })
		| (SyncsUpdateDatabricksInput & { destination: 'databricks' })
		| (SyncsUpdateHumanitecInput & { destination: 'humanitec' })
		| (SyncsUpdateTerraformCloudInput & { destination: 'terraform-cloud' })
		| (SyncsUpdateCamundaInput & { destination: 'camunda' })
		| (SyncsUpdateVercelInput & { destination: 'vercel' })
		| (SyncsUpdateWindmillInput & { destination: 'windmill' })
		| (SyncsUpdateHashicorpVaultInput & { destination: 'hashicorp-vault' })
		| (SyncsUpdateTeamcityInput & { destination: 'teamcity' })
		| (SyncsUpdateOciVaultInput & { destination: 'oci-vault' })
		| (SyncsUpdate1passwordInput & { destination: '1password' })
		| (SyncsUpdateHerokuInput & { destination: 'heroku' })
		| (SyncsUpdateRenderInput & { destination: 'render' })
		| (SyncsUpdateFlyioInput & { destination: 'flyio' })
		| (SyncsUpdateTriggerDevInput & { destination: 'trigger-dev' })
		| (SyncsUpdateGitlabInput & { destination: 'gitlab' })
		| (SyncsUpdateCloudflarePagesInput & { destination: 'cloudflare-pages' })
		| (SyncsUpdateCloudflareWorkersInput & {
				destination: 'cloudflare-workers';
		  })
		| (SyncsUpdateCloudflareSecretsStoreInput & {
				destination: 'cloudflare-secrets-store';
		  })
		| (SyncsUpdateConvexInput & { destination: 'convex' })
		| (SyncsUpdateSupabaseInput & { destination: 'supabase' })
		| (SyncsUpdateRundeckInput & { destination: 'rundeck' })
		| (SyncsUpdatePortainerInput & { destination: 'portainer' })
		| (SyncsUpdateZabbixInput & { destination: 'zabbix' })
		| (SyncsUpdateRailwayInput & { destination: 'railway' })
		| (SyncsUpdateChecklyInput & { destination: 'checkly' })
		| (SyncsUpdateDigitalOceanAppPlatformInput & {
				destination: 'digital-ocean-app-platform';
		  })
		| (SyncsUpdateNetlifyInput & { destination: 'netlify' })
		| (SyncsUpdateNorthflankInput & { destination: 'northflank' })
		| (SyncsUpdateBitbucketInput & { destination: 'bitbucket' })
		| (SyncsUpdateLaravelForgeInput & { destination: 'laravel-forge' })
		| (SyncsUpdateChefInput & { destination: 'chef' })
		| (SyncsUpdateOctopusDeployInput & { destination: 'octopus-deploy' })
		| (SyncsUpdateCircleciInput & { destination: 'circleci' })
		| (SyncsUpdateAzureEntraIdScimInput & {
				destination: 'azure-entra-id-scim';
		  })
		| (SyncsUpdateExternalInfisicalInput & {
				destination: 'external-infisical';
		  })
		| (SyncsUpdateOvhInput & { destination: 'ovh' })
		| (SyncsUpdateDevinInput & { destination: 'devin' })
		| (SyncsUpdateOnaInput & { destination: 'ona' })
		| (SyncsUpdateTravisCiInput & { destination: 'travis-ci' })
		| (SyncsUpdateSnowflakeInput & { destination: 'snowflake' })
		| (SyncsUpdateHasuraCloudInput & { destination: 'hasura-cloud' })
		| (SyncsUpdateQoveryInput & { destination: 'qovery' })
		| (SyncsUpdateCloud66Input & { destination: 'cloud-66' })
		| (SyncsUpdateSpaceliftInput & { destination: 'spacelift' })
		| (SyncsUpdateDaytonaInput & { destination: 'daytona' })
		| (SyncsUpdateKeeperPasswordManagerInput & {
				destination: 'keeper-password-manager';
		  })
		| (SyncsUpdateJenkinsInput & { destination: 'jenkins' })
		| (SyncsUpdateCoolifyInput & { destination: 'coolify' })
		| (SyncsUpdateBuildkiteInput & { destination: 'buildkite' });
	'tags.create': TagsCreateInput;
	'tags.delete': TagsDeleteInput;
	'tags.get': TagsDeleteInput;
	'tags.getBySlug': TagsGetBySlugInput;
	'tags.list': RotationsListInput;
	'tags.update': TagsUpdateInput;
};
export type ExpandedOutputs = {
	'environments.create': EnvironmentsCreateOutput;
	'environments.delete': EnvironmentsCreateOutput;
	'environments.get': EnvironmentsGetOutput;
	'environments.getBySlug': EnvironmentsGetOutput;
	'environments.restore': EnvironmentsCreateOutput;
	'environments.update': EnvironmentsCreateOutput;
	'folders.move': FoldersMoveOutput;
	'folders.updateMany': FoldersUpdateManyOutput;
	'imports.getSecrets': ImportsGetSecretsOutput;
	'rotations.checkCredentials': '' | undefined;
	'rotations.create':
		| RotationsCreatePostgresCredentialsOutput
		| RotationsCreateMssqlCredentialsOutput
		| RotationsCreateMysqlCredentialsOutput
		| RotationsCreateOracledbCredentialsOutput
		| RotationsCreateAuth0ClientSecretOutput
		| RotationsCreateAzureClientSecretOutput
		| RotationsCreateAwsIamUserSecretOutput
		| RotationsCreateLdapPasswordOutput
		| RotationsCreateOktaClientSecretOutput
		| RotationsCreateRedisCredentialsOutput
		| RotationsCreateMongodbCredentialsOutput
		| RotationsCreateDatabricksServicePrincipalSecretOutput
		| RotationsCreateUnixLinuxLocalAccountOutput
		| RotationsCreateDbtServiceTokenOutput
		| RotationsCreateWindowsLocalAccountOutput
		| RotationsCreateOpenRouterApiKeyOutput
		| RotationsCreateLitellmApiKeyOutput
		| RotationsCreateOpenaiServiceAccountOutput
		| RotationsCreateHpIloLocalAccountOutput
		| RotationsCreateSupabaseApiKeyOutput
		| RotationsCreateSalesforceOauthCredentialsOutput
		| RotationsCreateDatadogApplicationKeySecretOutput
		| RotationsCreateDatadogApiKeyOutput
		| RotationsCreateConvexAccessKeyOutput
		| RotationsCreateFireworksApiKeyOutput
		| RotationsCreateSnowflakeUserKeyPairOutput
		| RotationsCreateCloudflareApiTokenOutput
		| RotationsCreateCloudflareR2AccessKeyOutput
		| RotationsCreateStripeApiKeyOutput
		| RotationsCreateGcpServiceAccountKeyOutput
		| RotationsCreateClickhouseCredentialsOutput
		| RotationsCreateGitlabServiceAccountTokenOutput
		| RotationsCreateGitlabGroupAccessTokenOutput;
	'rotations.delete':
		| RotationsCreatePostgresCredentialsOutput
		| RotationsCreateMssqlCredentialsOutput
		| RotationsCreateMysqlCredentialsOutput
		| RotationsCreateOracledbCredentialsOutput
		| RotationsCreateAuth0ClientSecretOutput
		| RotationsCreateAzureClientSecretOutput
		| RotationsCreateAwsIamUserSecretOutput
		| RotationsCreateLdapPasswordOutput
		| RotationsCreateOktaClientSecretOutput
		| RotationsCreateRedisCredentialsOutput
		| RotationsCreateMongodbCredentialsOutput
		| RotationsCreateDatabricksServicePrincipalSecretOutput
		| RotationsCreateUnixLinuxLocalAccountOutput
		| RotationsCreateDbtServiceTokenOutput
		| RotationsCreateWindowsLocalAccountOutput
		| RotationsCreateOpenRouterApiKeyOutput
		| RotationsCreateLitellmApiKeyOutput
		| RotationsCreateOpenaiServiceAccountOutput
		| RotationsCreateHpIloLocalAccountOutput
		| RotationsCreateSupabaseApiKeyOutput
		| RotationsCreateSalesforceOauthCredentialsOutput
		| RotationsCreateDatadogApplicationKeySecretOutput
		| RotationsCreateDatadogApiKeyOutput
		| RotationsCreateConvexAccessKeyOutput
		| RotationsCreateFireworksApiKeyOutput
		| RotationsCreateSnowflakeUserKeyPairOutput
		| RotationsCreateCloudflareApiTokenOutput
		| RotationsCreateCloudflareR2AccessKeyOutput
		| RotationsCreateStripeApiKeyOutput
		| RotationsCreateGcpServiceAccountKeyOutput
		| RotationsCreateClickhouseCredentialsOutput
		| RotationsCreateGitlabServiceAccountTokenOutput
		| RotationsCreateGitlabGroupAccessTokenOutput;
	'rotations.get':
		| RotationsCreatePostgresCredentialsOutput
		| RotationsCreateMssqlCredentialsOutput
		| RotationsCreateMysqlCredentialsOutput
		| RotationsCreateOracledbCredentialsOutput
		| RotationsCreateAuth0ClientSecretOutput
		| RotationsCreateAzureClientSecretOutput
		| RotationsCreateAwsIamUserSecretOutput
		| RotationsCreateLdapPasswordOutput
		| RotationsCreateOktaClientSecretOutput
		| RotationsCreateRedisCredentialsOutput
		| RotationsCreateMongodbCredentialsOutput
		| RotationsCreateDatabricksServicePrincipalSecretOutput
		| RotationsCreateUnixLinuxLocalAccountOutput
		| RotationsCreateDbtServiceTokenOutput
		| RotationsCreateWindowsLocalAccountOutput
		| RotationsCreateOpenRouterApiKeyOutput
		| RotationsCreateLitellmApiKeyOutput
		| RotationsCreateOpenaiServiceAccountOutput
		| RotationsCreateHpIloLocalAccountOutput
		| RotationsCreateSupabaseApiKeyOutput
		| RotationsCreateSalesforceOauthCredentialsOutput
		| RotationsCreateDatadogApplicationKeySecretOutput
		| RotationsCreateDatadogApiKeyOutput
		| RotationsCreateConvexAccessKeyOutput
		| RotationsCreateFireworksApiKeyOutput
		| RotationsCreateSnowflakeUserKeyPairOutput
		| RotationsCreateCloudflareApiTokenOutput
		| RotationsCreateCloudflareR2AccessKeyOutput
		| RotationsCreateStripeApiKeyOutput
		| RotationsCreateGcpServiceAccountKeyOutput
		| RotationsCreateClickhouseCredentialsOutput
		| RotationsCreateGitlabServiceAccountTokenOutput
		| RotationsCreateGitlabGroupAccessTokenOutput;
	'rotations.getByName':
		| RotationsCreatePostgresCredentialsOutput
		| RotationsCreateMssqlCredentialsOutput
		| RotationsCreateMysqlCredentialsOutput
		| RotationsCreateOracledbCredentialsOutput
		| RotationsCreateAuth0ClientSecretOutput
		| RotationsCreateAzureClientSecretOutput
		| RotationsCreateAwsIamUserSecretOutput
		| RotationsCreateLdapPasswordOutput
		| RotationsCreateOktaClientSecretOutput
		| RotationsCreateRedisCredentialsOutput
		| RotationsCreateMongodbCredentialsOutput
		| RotationsCreateDatabricksServicePrincipalSecretOutput
		| RotationsCreateUnixLinuxLocalAccountOutput
		| RotationsCreateDbtServiceTokenOutput
		| RotationsCreateWindowsLocalAccountOutput
		| RotationsCreateOpenRouterApiKeyOutput
		| RotationsCreateLitellmApiKeyOutput
		| RotationsCreateOpenaiServiceAccountOutput
		| RotationsCreateHpIloLocalAccountOutput
		| RotationsCreateSupabaseApiKeyOutput
		| RotationsCreateSalesforceOauthCredentialsOutput
		| RotationsCreateDatadogApplicationKeySecretOutput
		| RotationsCreateDatadogApiKeyOutput
		| RotationsCreateConvexAccessKeyOutput
		| RotationsCreateFireworksApiKeyOutput
		| RotationsCreateSnowflakeUserKeyPairOutput
		| RotationsCreateCloudflareApiTokenOutput
		| RotationsCreateCloudflareR2AccessKeyOutput
		| RotationsCreateStripeApiKeyOutput
		| RotationsCreateGcpServiceAccountKeyOutput
		| RotationsCreateClickhouseCredentialsOutput
		| RotationsCreateGitlabServiceAccountTokenOutput
		| RotationsCreateGitlabGroupAccessTokenOutput;
	'rotations.getGeneratedCredentials':
		| RotationsGetGeneratedCredentialsPostgresCredentialsOutput
		| RotationsGetGeneratedCredentialsMssqlCredentialsOutput
		| RotationsGetGeneratedCredentialsMysqlCredentialsOutput
		| RotationsGetGeneratedCredentialsOracledbCredentialsOutput
		| RotationsGetGeneratedCredentialsAuth0ClientSecretOutput
		| RotationsGetGeneratedCredentialsAzureClientSecretOutput
		| RotationsGetGeneratedCredentialsAwsIamUserSecretOutput
		| RotationsGetGeneratedCredentialsLdapPasswordOutput
		| RotationsGetGeneratedCredentialsOktaClientSecretOutput
		| RotationsGetGeneratedCredentialsRedisCredentialsOutput
		| RotationsGetGeneratedCredentialsMongodbCredentialsOutput
		| RotationsGetGeneratedCredentialsDatabricksServicePrincipalSecretOutput
		| RotationsGetGeneratedCredentialsUnixLinuxLocalAccountOutput
		| RotationsGetGeneratedCredentialsDbtServiceTokenOutput
		| RotationsGetGeneratedCredentialsWindowsLocalAccountOutput
		| RotationsGetGeneratedCredentialsOpenRouterApiKeyOutput
		| RotationsGetGeneratedCredentialsLitellmApiKeyOutput
		| RotationsGetGeneratedCredentialsOpenaiServiceAccountOutput
		| RotationsGetGeneratedCredentialsHpIloLocalAccountOutput
		| RotationsGetGeneratedCredentialsSupabaseApiKeyOutput
		| RotationsGetGeneratedCredentialsSalesforceOauthCredentialsOutput
		| RotationsGetGeneratedCredentialsDatadogApplicationKeySecretOutput
		| RotationsGetGeneratedCredentialsDatadogApiKeyOutput
		| RotationsGetGeneratedCredentialsConvexAccessKeyOutput
		| RotationsGetGeneratedCredentialsFireworksApiKeyOutput
		| RotationsGetGeneratedCredentialsSnowflakeUserKeyPairOutput
		| RotationsGetGeneratedCredentialsCloudflareApiTokenOutput
		| RotationsGetGeneratedCredentialsCloudflareR2AccessKeyOutput
		| RotationsGetGeneratedCredentialsStripeApiKeyOutput
		| RotationsGetGeneratedCredentialsGcpServiceAccountKeyOutput
		| RotationsGetGeneratedCredentialsClickhouseCredentialsOutput
		| RotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutput
		| RotationsGetGeneratedCredentialsGitlabGroupAccessTokenOutput;
	'rotations.list': RotationsListOutput;
	'rotations.listByProvider':
		| RotationsListByProviderPostgresCredentialsOutput
		| RotationsListByProviderMssqlCredentialsOutput
		| RotationsListByProviderMysqlCredentialsOutput
		| RotationsListByProviderOracledbCredentialsOutput
		| RotationsListByProviderAuth0ClientSecretOutput
		| RotationsListByProviderAzureClientSecretOutput
		| RotationsListByProviderAwsIamUserSecretOutput
		| RotationsListByProviderLdapPasswordOutput
		| RotationsListByProviderOktaClientSecretOutput
		| RotationsListByProviderRedisCredentialsOutput
		| RotationsListByProviderMongodbCredentialsOutput
		| RotationsListByProviderDatabricksServicePrincipalSecretOutput
		| RotationsListByProviderUnixLinuxLocalAccountOutput
		| RotationsListByProviderDbtServiceTokenOutput
		| RotationsListByProviderWindowsLocalAccountOutput
		| RotationsListByProviderOpenRouterApiKeyOutput
		| RotationsListByProviderLitellmApiKeyOutput
		| RotationsListByProviderOpenaiServiceAccountOutput
		| RotationsListByProviderHpIloLocalAccountOutput
		| RotationsListByProviderSupabaseApiKeyOutput
		| RotationsListByProviderSalesforceOauthCredentialsOutput
		| RotationsListByProviderDatadogApplicationKeySecretOutput
		| RotationsListByProviderDatadogApiKeyOutput
		| RotationsListByProviderConvexAccessKeyOutput
		| RotationsListByProviderFireworksApiKeyOutput
		| RotationsListByProviderSnowflakeUserKeyPairOutput
		| RotationsListByProviderCloudflareApiTokenOutput
		| RotationsListByProviderCloudflareR2AccessKeyOutput
		| RotationsListByProviderStripeApiKeyOutput
		| RotationsListByProviderGcpServiceAccountKeyOutput
		| RotationsListByProviderClickhouseCredentialsOutput
		| RotationsListByProviderGitlabServiceAccountTokenOutput
		| RotationsListByProviderGitlabGroupAccessTokenOutput;
	'rotations.listOptions': RotationsListOptionsOutput;
	'rotations.move':
		| RotationsCreatePostgresCredentialsOutput
		| RotationsCreateMssqlCredentialsOutput
		| RotationsCreateMysqlCredentialsOutput
		| RotationsCreateOracledbCredentialsOutput
		| RotationsCreateAuth0ClientSecretOutput
		| RotationsCreateAzureClientSecretOutput
		| RotationsCreateAwsIamUserSecretOutput
		| RotationsCreateLdapPasswordOutput
		| RotationsCreateOktaClientSecretOutput
		| RotationsCreateRedisCredentialsOutput
		| RotationsCreateMongodbCredentialsOutput
		| RotationsCreateDatabricksServicePrincipalSecretOutput
		| RotationsCreateUnixLinuxLocalAccountOutput
		| RotationsCreateDbtServiceTokenOutput
		| RotationsCreateWindowsLocalAccountOutput
		| RotationsCreateOpenRouterApiKeyOutput
		| RotationsCreateLitellmApiKeyOutput
		| RotationsCreateOpenaiServiceAccountOutput
		| RotationsCreateHpIloLocalAccountOutput
		| RotationsCreateSupabaseApiKeyOutput
		| RotationsCreateSalesforceOauthCredentialsOutput
		| RotationsCreateDatadogApplicationKeySecretOutput
		| RotationsCreateDatadogApiKeyOutput
		| RotationsCreateConvexAccessKeyOutput
		| RotationsCreateFireworksApiKeyOutput
		| RotationsCreateSnowflakeUserKeyPairOutput
		| RotationsCreateCloudflareApiTokenOutput
		| RotationsCreateCloudflareR2AccessKeyOutput
		| RotationsCreateStripeApiKeyOutput
		| RotationsCreateGcpServiceAccountKeyOutput
		| RotationsCreateClickhouseCredentialsOutput
		| RotationsCreateGitlabServiceAccountTokenOutput
		| RotationsCreateGitlabGroupAccessTokenOutput;
	'rotations.reconcile':
		| RotationsReconcileUnixLinuxLocalAccountOutput
		| RotationsReconcileWindowsLocalAccountOutput
		| RotationsReconcileHpIloLocalAccountOutput;
	'rotations.rotate':
		| RotationsCreatePostgresCredentialsOutput
		| RotationsCreateMssqlCredentialsOutput
		| RotationsCreateMysqlCredentialsOutput
		| RotationsCreateOracledbCredentialsOutput
		| RotationsCreateAuth0ClientSecretOutput
		| RotationsCreateAzureClientSecretOutput
		| RotationsCreateAwsIamUserSecretOutput
		| RotationsCreateLdapPasswordOutput
		| RotationsCreateOktaClientSecretOutput
		| RotationsCreateRedisCredentialsOutput
		| RotationsCreateMongodbCredentialsOutput
		| RotationsCreateDatabricksServicePrincipalSecretOutput
		| RotationsCreateUnixLinuxLocalAccountOutput
		| RotationsCreateDbtServiceTokenOutput
		| RotationsCreateWindowsLocalAccountOutput
		| RotationsCreateOpenRouterApiKeyOutput
		| RotationsCreateLitellmApiKeyOutput
		| RotationsCreateOpenaiServiceAccountOutput
		| RotationsCreateHpIloLocalAccountOutput
		| RotationsCreateSupabaseApiKeyOutput
		| RotationsCreateSalesforceOauthCredentialsOutput
		| RotationsCreateDatadogApplicationKeySecretOutput
		| RotationsCreateDatadogApiKeyOutput
		| RotationsCreateConvexAccessKeyOutput
		| RotationsCreateFireworksApiKeyOutput
		| RotationsCreateSnowflakeUserKeyPairOutput
		| RotationsCreateCloudflareApiTokenOutput
		| RotationsCreateCloudflareR2AccessKeyOutput
		| RotationsCreateStripeApiKeyOutput
		| RotationsCreateGcpServiceAccountKeyOutput
		| RotationsCreateClickhouseCredentialsOutput
		| RotationsCreateGitlabServiceAccountTokenOutput
		| RotationsCreateGitlabGroupAccessTokenOutput;
	'rotations.update':
		| RotationsCreatePostgresCredentialsOutput
		| RotationsCreateMssqlCredentialsOutput
		| RotationsCreateMysqlCredentialsOutput
		| RotationsCreateOracledbCredentialsOutput
		| RotationsCreateAuth0ClientSecretOutput
		| RotationsCreateAzureClientSecretOutput
		| RotationsCreateAwsIamUserSecretOutput
		| RotationsCreateLdapPasswordOutput
		| RotationsCreateOktaClientSecretOutput
		| RotationsCreateRedisCredentialsOutput
		| RotationsCreateMongodbCredentialsOutput
		| RotationsCreateDatabricksServicePrincipalSecretOutput
		| RotationsCreateUnixLinuxLocalAccountOutput
		| RotationsCreateDbtServiceTokenOutput
		| RotationsCreateWindowsLocalAccountOutput
		| RotationsCreateOpenRouterApiKeyOutput
		| RotationsCreateLitellmApiKeyOutput
		| RotationsCreateOpenaiServiceAccountOutput
		| RotationsCreateHpIloLocalAccountOutput
		| RotationsCreateSupabaseApiKeyOutput
		| RotationsCreateSalesforceOauthCredentialsOutput
		| RotationsCreateDatadogApplicationKeySecretOutput
		| RotationsCreateDatadogApiKeyOutput
		| RotationsCreateConvexAccessKeyOutput
		| RotationsCreateFireworksApiKeyOutput
		| RotationsCreateSnowflakeUserKeyPairOutput
		| RotationsCreateCloudflareApiTokenOutput
		| RotationsCreateCloudflareR2AccessKeyOutput
		| RotationsCreateStripeApiKeyOutput
		| RotationsCreateGcpServiceAccountKeyOutput
		| RotationsCreateClickhouseCredentialsOutput
		| RotationsCreateGitlabServiceAccountTokenOutput
		| RotationsCreateGitlabGroupAccessTokenOutput;
	'secrets.createMany': SecretsCreateManyOutput;
	'secrets.deleteMany': SecretsDeleteManyOutput;
	'secrets.duplicate': SecretsDuplicateOutput;
	'secrets.getReferenceDependencies': SecretsGetReferenceDependenciesOutput;
	'secrets.getReferenceTree': SecretsGetReferenceTreeOutput;
	'secrets.move': SecretsMoveOutput;
	'secrets.updateMany': SecretsDeleteManyOutput;
	'syncs.create':
		| SyncsCreateAwsParameterStoreOutput
		| SyncsCreateAwsSecretsManagerOutput
		| SyncsCreateGithubOutput
		| SyncsCreateGcpSecretManagerOutput
		| SyncsCreateAzureKeyVaultOutput
		| SyncsCreateAzureAppConfigurationOutput
		| SyncsCreateAzureDevopsOutput
		| SyncsCreateDatabricksOutput
		| SyncsCreateHumanitecOutput
		| SyncsCreateTerraformCloudOutput
		| SyncsCreateCamundaOutput
		| SyncsCreateVercelOutput
		| SyncsCreateWindmillOutput
		| SyncsCreateHashicorpVaultOutput
		| SyncsCreateTeamcityOutput
		| SyncsCreateOciVaultOutput
		| SyncsCreate1passwordOutput
		| SyncsCreateHerokuOutput
		| SyncsCreateRenderOutput
		| SyncsCreateFlyioOutput
		| SyncsCreateTriggerDevOutput
		| SyncsCreateGitlabOutput
		| SyncsCreateCloudflarePagesOutput
		| SyncsCreateCloudflareWorkersOutput
		| SyncsCreateCloudflareSecretsStoreOutput
		| SyncsCreateConvexOutput
		| SyncsCreateSupabaseOutput
		| SyncsCreateRundeckOutput
		| SyncsCreatePortainerOutput
		| SyncsCreateZabbixOutput
		| SyncsCreateRailwayOutput
		| SyncsCreateChecklyOutput
		| SyncsCreateDigitalOceanAppPlatformOutput
		| SyncsCreateNetlifyOutput
		| SyncsCreateNorthflankOutput
		| SyncsCreateBitbucketOutput
		| SyncsCreateLaravelForgeOutput
		| SyncsCreateChefOutput
		| SyncsCreateOctopusDeployOutput
		| SyncsCreateCircleciOutput
		| SyncsCreateAzureEntraIdScimOutput
		| SyncsCreateExternalInfisicalOutput
		| SyncsCreateOvhOutput
		| SyncsCreateDevinOutput
		| SyncsCreateOnaOutput
		| SyncsCreateTravisCiOutput
		| SyncsCreateSnowflakeOutput
		| SyncsCreateHasuraCloudOutput
		| SyncsCreateQoveryOutput
		| SyncsCreateCloud66Output
		| SyncsCreateSpaceliftOutput
		| SyncsCreateDaytonaOutput
		| SyncsCreateKeeperPasswordManagerOutput
		| SyncsCreateJenkinsOutput
		| SyncsCreateCoolifyOutput
		| SyncsCreateBuildkiteOutput;
	'syncs.delete':
		| SyncsCreateAwsParameterStoreOutput
		| SyncsCreateAwsSecretsManagerOutput
		| SyncsCreateGithubOutput
		| SyncsCreateGcpSecretManagerOutput
		| SyncsCreateAzureKeyVaultOutput
		| SyncsCreateAzureAppConfigurationOutput
		| SyncsCreateAzureDevopsOutput
		| SyncsCreateDatabricksOutput
		| SyncsCreateHumanitecOutput
		| SyncsCreateTerraformCloudOutput
		| SyncsCreateCamundaOutput
		| SyncsCreateVercelOutput
		| SyncsCreateWindmillOutput
		| SyncsCreateHashicorpVaultOutput
		| SyncsCreateTeamcityOutput
		| SyncsCreateOciVaultOutput
		| SyncsCreate1passwordOutput
		| SyncsCreateHerokuOutput
		| SyncsCreateRenderOutput
		| SyncsCreateFlyioOutput
		| SyncsCreateTriggerDevOutput
		| SyncsCreateGitlabOutput
		| SyncsCreateCloudflarePagesOutput
		| SyncsCreateCloudflareWorkersOutput
		| SyncsCreateCloudflareSecretsStoreOutput
		| SyncsCreateConvexOutput
		| SyncsCreateSupabaseOutput
		| SyncsCreateRundeckOutput
		| SyncsCreatePortainerOutput
		| SyncsCreateZabbixOutput
		| SyncsCreateRailwayOutput
		| SyncsCreateChecklyOutput
		| SyncsCreateDigitalOceanAppPlatformOutput
		| SyncsCreateNetlifyOutput
		| SyncsCreateNorthflankOutput
		| SyncsCreateBitbucketOutput
		| SyncsCreateLaravelForgeOutput
		| SyncsCreateChefOutput
		| SyncsCreateOctopusDeployOutput
		| SyncsCreateCircleciOutput
		| SyncsCreateAzureEntraIdScimOutput
		| SyncsCreateExternalInfisicalOutput
		| SyncsCreateOvhOutput
		| SyncsCreateDevinOutput
		| SyncsCreateOnaOutput
		| SyncsCreateTravisCiOutput
		| SyncsCreateSnowflakeOutput
		| SyncsCreateHasuraCloudOutput
		| SyncsCreateQoveryOutput
		| SyncsCreateCloud66Output
		| SyncsCreateSpaceliftOutput
		| SyncsCreateDaytonaOutput
		| SyncsCreateKeeperPasswordManagerOutput
		| SyncsCreateJenkinsOutput
		| SyncsCreateCoolifyOutput
		| SyncsCreateBuildkiteOutput;
	'syncs.get':
		| SyncsCreateAwsParameterStoreOutput
		| SyncsCreateAwsSecretsManagerOutput
		| SyncsCreateGithubOutput
		| SyncsCreateGcpSecretManagerOutput
		| SyncsCreateAzureKeyVaultOutput
		| SyncsCreateAzureAppConfigurationOutput
		| SyncsCreateAzureDevopsOutput
		| SyncsCreateDatabricksOutput
		| SyncsCreateHumanitecOutput
		| SyncsCreateTerraformCloudOutput
		| SyncsCreateCamundaOutput
		| SyncsCreateVercelOutput
		| SyncsCreateWindmillOutput
		| SyncsCreateHashicorpVaultOutput
		| SyncsCreateTeamcityOutput
		| SyncsCreateOciVaultOutput
		| SyncsCreate1passwordOutput
		| SyncsCreateHerokuOutput
		| SyncsCreateRenderOutput
		| SyncsCreateFlyioOutput
		| SyncsCreateTriggerDevOutput
		| SyncsCreateGitlabOutput
		| SyncsCreateCloudflarePagesOutput
		| SyncsCreateCloudflareWorkersOutput
		| SyncsCreateCloudflareSecretsStoreOutput
		| SyncsCreateConvexOutput
		| SyncsCreateSupabaseOutput
		| SyncsCreateRundeckOutput
		| SyncsCreatePortainerOutput
		| SyncsCreateZabbixOutput
		| SyncsCreateRailwayOutput
		| SyncsCreateChecklyOutput
		| SyncsCreateDigitalOceanAppPlatformOutput
		| SyncsCreateNetlifyOutput
		| SyncsCreateNorthflankOutput
		| SyncsCreateBitbucketOutput
		| SyncsCreateLaravelForgeOutput
		| SyncsCreateChefOutput
		| SyncsCreateOctopusDeployOutput
		| SyncsCreateCircleciOutput
		| SyncsCreateAzureEntraIdScimOutput
		| SyncsCreateExternalInfisicalOutput
		| SyncsCreateOvhOutput
		| SyncsCreateDevinOutput
		| SyncsCreateOnaOutput
		| SyncsCreateTravisCiOutput
		| SyncsCreateSnowflakeOutput
		| SyncsCreateHasuraCloudOutput
		| SyncsCreateQoveryOutput
		| SyncsCreateCloud66Output
		| SyncsCreateSpaceliftOutput
		| SyncsCreateDaytonaOutput
		| SyncsCreateKeeperPasswordManagerOutput
		| SyncsCreateJenkinsOutput
		| SyncsCreateCoolifyOutput
		| SyncsCreateBuildkiteOutput;
	'syncs.getByName':
		| SyncsCreateAwsParameterStoreOutput
		| SyncsCreateAwsSecretsManagerOutput
		| SyncsCreateGithubOutput
		| SyncsCreateGcpSecretManagerOutput
		| SyncsCreateAzureKeyVaultOutput
		| SyncsCreateAzureAppConfigurationOutput
		| SyncsCreateAzureDevopsOutput
		| SyncsCreateDatabricksOutput
		| SyncsCreateHumanitecOutput
		| SyncsCreateTerraformCloudOutput
		| SyncsCreateCamundaOutput
		| SyncsCreateVercelOutput
		| SyncsCreateWindmillOutput
		| SyncsCreateHashicorpVaultOutput
		| SyncsCreateTeamcityOutput
		| SyncsCreateOciVaultOutput
		| SyncsCreate1passwordOutput
		| SyncsCreateHerokuOutput
		| SyncsCreateRenderOutput
		| SyncsCreateFlyioOutput
		| SyncsCreateTriggerDevOutput
		| SyncsCreateGitlabOutput
		| SyncsCreateCloudflarePagesOutput
		| SyncsCreateCloudflareWorkersOutput
		| SyncsCreateCloudflareSecretsStoreOutput
		| SyncsCreateConvexOutput
		| SyncsCreateSupabaseOutput
		| SyncsCreateRundeckOutput
		| SyncsCreatePortainerOutput
		| SyncsCreateZabbixOutput
		| SyncsCreateRailwayOutput
		| SyncsCreateChecklyOutput
		| SyncsCreateDigitalOceanAppPlatformOutput
		| SyncsCreateNetlifyOutput
		| SyncsCreateNorthflankOutput
		| SyncsCreateBitbucketOutput
		| SyncsCreateLaravelForgeOutput
		| SyncsCreateChefOutput
		| SyncsCreateOctopusDeployOutput
		| SyncsCreateCircleciOutput
		| SyncsCreateAzureEntraIdScimOutput
		| SyncsCreateExternalInfisicalOutput
		| SyncsCreateOvhOutput
		| SyncsCreateDevinOutput
		| SyncsCreateOnaOutput
		| SyncsCreateTravisCiOutput
		| SyncsCreateSnowflakeOutput
		| SyncsCreateHasuraCloudOutput
		| SyncsCreateQoveryOutput
		| SyncsCreateCloud66Output
		| SyncsCreateSpaceliftOutput
		| SyncsCreateDaytonaOutput
		| SyncsCreateKeeperPasswordManagerOutput
		| SyncsCreateJenkinsOutput
		| SyncsCreateCoolifyOutput
		| SyncsCreateBuildkiteOutput;
	'syncs.importSecrets':
		| SyncsCreateAwsParameterStoreOutput
		| SyncsCreateAwsSecretsManagerOutput
		| SyncsCreateGithubOutput
		| SyncsCreateGcpSecretManagerOutput
		| SyncsCreateAzureKeyVaultOutput
		| SyncsCreateAzureAppConfigurationOutput
		| SyncsCreateAzureDevopsOutput
		| SyncsCreateDatabricksOutput
		| SyncsCreateHumanitecOutput
		| SyncsCreateTerraformCloudOutput
		| SyncsCreateCamundaOutput
		| SyncsCreateVercelOutput
		| SyncsCreateWindmillOutput
		| SyncsCreateHashicorpVaultOutput
		| SyncsCreateTeamcityOutput
		| SyncsCreateOciVaultOutput
		| SyncsCreate1passwordOutput
		| SyncsCreateHerokuOutput
		| SyncsCreateRenderOutput
		| SyncsCreateFlyioOutput
		| SyncsCreateTriggerDevOutput
		| SyncsCreateGitlabOutput
		| SyncsCreateCloudflarePagesOutput
		| SyncsCreateCloudflareWorkersOutput
		| SyncsCreateCloudflareSecretsStoreOutput
		| SyncsCreateConvexOutput
		| SyncsCreateSupabaseOutput
		| SyncsCreateRundeckOutput
		| SyncsCreatePortainerOutput
		| SyncsCreateZabbixOutput
		| SyncsCreateRailwayOutput
		| SyncsCreateChecklyOutput
		| SyncsCreateDigitalOceanAppPlatformOutput
		| SyncsCreateNetlifyOutput
		| SyncsCreateNorthflankOutput
		| SyncsCreateBitbucketOutput
		| SyncsCreateLaravelForgeOutput
		| SyncsCreateChefOutput
		| SyncsCreateOctopusDeployOutput
		| SyncsCreateCircleciOutput
		| SyncsCreateAzureEntraIdScimOutput
		| SyncsCreateExternalInfisicalOutput
		| SyncsCreateOvhOutput
		| SyncsCreateDevinOutput
		| SyncsCreateOnaOutput
		| SyncsCreateTravisCiOutput
		| SyncsCreateSnowflakeOutput
		| SyncsCreateHasuraCloudOutput
		| SyncsCreateQoveryOutput
		| SyncsCreateCloud66Output
		| SyncsCreateSpaceliftOutput
		| SyncsCreateDaytonaOutput
		| SyncsCreateKeeperPasswordManagerOutput
		| SyncsCreateJenkinsOutput
		| SyncsCreateCoolifyOutput
		| SyncsCreateBuildkiteOutput;
	'syncs.list': SyncsListOutput;
	'syncs.listByProvider':
		| SyncsListByProviderAwsParameterStoreOutput
		| SyncsListByProviderAwsSecretsManagerOutput
		| SyncsListByProviderGithubOutput
		| SyncsListByProviderGcpSecretManagerOutput
		| SyncsListByProviderAzureKeyVaultOutput
		| SyncsListByProviderAzureAppConfigurationOutput
		| SyncsListByProviderAzureDevopsOutput
		| SyncsListByProviderDatabricksOutput
		| SyncsListByProviderHumanitecOutput
		| SyncsListByProviderTerraformCloudOutput
		| SyncsListByProviderCamundaOutput
		| SyncsListByProviderVercelOutput
		| SyncsListByProviderWindmillOutput
		| SyncsListByProviderHashicorpVaultOutput
		| SyncsListByProviderTeamcityOutput
		| SyncsListByProviderOciVaultOutput
		| SyncsListByProvider1passwordOutput
		| SyncsListByProviderHerokuOutput
		| SyncsListByProviderRenderOutput
		| SyncsListByProviderFlyioOutput
		| SyncsListByProviderTriggerDevOutput
		| SyncsListByProviderGitlabOutput
		| SyncsListByProviderCloudflarePagesOutput
		| SyncsListByProviderCloudflareWorkersOutput
		| SyncsListByProviderCloudflareSecretsStoreOutput
		| SyncsListByProviderConvexOutput
		| SyncsListByProviderSupabaseOutput
		| SyncsListByProviderRundeckOutput
		| SyncsListByProviderPortainerOutput
		| SyncsListByProviderZabbixOutput
		| SyncsListByProviderRailwayOutput
		| SyncsListByProviderChecklyOutput
		| SyncsListByProviderDigitalOceanAppPlatformOutput
		| SyncsListByProviderNetlifyOutput
		| SyncsListByProviderNorthflankOutput
		| SyncsListByProviderBitbucketOutput
		| SyncsListByProviderLaravelForgeOutput
		| SyncsListByProviderChefOutput
		| SyncsListByProviderOctopusDeployOutput
		| SyncsListByProviderCircleciOutput
		| SyncsListByProviderAzureEntraIdScimOutput
		| SyncsListByProviderExternalInfisicalOutput
		| SyncsListByProviderOvhOutput
		| SyncsListByProviderDevinOutput
		| SyncsListByProviderOnaOutput
		| SyncsListByProviderTravisCiOutput
		| SyncsListByProviderSnowflakeOutput
		| SyncsListByProviderHasuraCloudOutput
		| SyncsListByProviderQoveryOutput
		| SyncsListByProviderCloud66Output
		| SyncsListByProviderSpaceliftOutput
		| SyncsListByProviderDaytonaOutput
		| SyncsListByProviderKeeperPasswordManagerOutput
		| SyncsListByProviderJenkinsOutput
		| SyncsListByProviderCoolifyOutput
		| SyncsListByProviderBuildkiteOutput;
	'syncs.listOptions': SyncsListOptionsOutput;
	'syncs.removeSecrets':
		| SyncsCreateAwsParameterStoreOutput
		| SyncsCreateAwsSecretsManagerOutput
		| SyncsCreateGithubOutput
		| SyncsCreateGcpSecretManagerOutput
		| SyncsCreateAzureKeyVaultOutput
		| SyncsCreateAzureAppConfigurationOutput
		| SyncsCreateAzureDevopsOutput
		| SyncsCreateDatabricksOutput
		| SyncsCreateHumanitecOutput
		| SyncsCreateTerraformCloudOutput
		| SyncsCreateCamundaOutput
		| SyncsCreateVercelOutput
		| SyncsCreateWindmillOutput
		| SyncsCreateHashicorpVaultOutput
		| SyncsCreateTeamcityOutput
		| SyncsCreateOciVaultOutput
		| SyncsCreate1passwordOutput
		| SyncsCreateHerokuOutput
		| SyncsCreateRenderOutput
		| SyncsCreateFlyioOutput
		| SyncsCreateTriggerDevOutput
		| SyncsCreateGitlabOutput
		| SyncsCreateCloudflarePagesOutput
		| SyncsCreateCloudflareWorkersOutput
		| SyncsCreateCloudflareSecretsStoreOutput
		| SyncsCreateConvexOutput
		| SyncsCreateSupabaseOutput
		| SyncsCreateRundeckOutput
		| SyncsCreatePortainerOutput
		| SyncsCreateZabbixOutput
		| SyncsCreateRailwayOutput
		| SyncsCreateChecklyOutput
		| SyncsCreateDigitalOceanAppPlatformOutput
		| SyncsCreateNetlifyOutput
		| SyncsCreateNorthflankOutput
		| SyncsCreateBitbucketOutput
		| SyncsCreateLaravelForgeOutput
		| SyncsCreateChefOutput
		| SyncsCreateOctopusDeployOutput
		| SyncsCreateCircleciOutput
		| SyncsCreateAzureEntraIdScimOutput
		| SyncsCreateExternalInfisicalOutput
		| SyncsCreateOvhOutput
		| SyncsCreateDevinOutput
		| SyncsCreateOnaOutput
		| SyncsCreateTravisCiOutput
		| SyncsCreateSnowflakeOutput
		| SyncsCreateHasuraCloudOutput
		| SyncsCreateQoveryOutput
		| SyncsCreateCloud66Output
		| SyncsCreateSpaceliftOutput
		| SyncsCreateDaytonaOutput
		| SyncsCreateKeeperPasswordManagerOutput
		| SyncsCreateJenkinsOutput
		| SyncsCreateCoolifyOutput
		| SyncsCreateBuildkiteOutput;
	'syncs.sync':
		| SyncsCreateAwsParameterStoreOutput
		| SyncsCreateAwsSecretsManagerOutput
		| SyncsCreateGithubOutput
		| SyncsCreateGcpSecretManagerOutput
		| SyncsCreateAzureKeyVaultOutput
		| SyncsCreateAzureAppConfigurationOutput
		| SyncsCreateAzureDevopsOutput
		| SyncsCreateDatabricksOutput
		| SyncsCreateHumanitecOutput
		| SyncsCreateTerraformCloudOutput
		| SyncsCreateCamundaOutput
		| SyncsCreateVercelOutput
		| SyncsCreateWindmillOutput
		| SyncsCreateHashicorpVaultOutput
		| SyncsCreateTeamcityOutput
		| SyncsCreateOciVaultOutput
		| SyncsCreate1passwordOutput
		| SyncsCreateHerokuOutput
		| SyncsCreateRenderOutput
		| SyncsCreateFlyioOutput
		| SyncsCreateTriggerDevOutput
		| SyncsCreateGitlabOutput
		| SyncsCreateCloudflarePagesOutput
		| SyncsCreateCloudflareWorkersOutput
		| SyncsCreateCloudflareSecretsStoreOutput
		| SyncsCreateConvexOutput
		| SyncsCreateSupabaseOutput
		| SyncsCreateRundeckOutput
		| SyncsCreatePortainerOutput
		| SyncsCreateZabbixOutput
		| SyncsCreateRailwayOutput
		| SyncsCreateChecklyOutput
		| SyncsCreateDigitalOceanAppPlatformOutput
		| SyncsCreateNetlifyOutput
		| SyncsCreateNorthflankOutput
		| SyncsCreateBitbucketOutput
		| SyncsCreateLaravelForgeOutput
		| SyncsCreateChefOutput
		| SyncsCreateOctopusDeployOutput
		| SyncsCreateCircleciOutput
		| SyncsCreateAzureEntraIdScimOutput
		| SyncsCreateExternalInfisicalOutput
		| SyncsCreateOvhOutput
		| SyncsCreateDevinOutput
		| SyncsCreateOnaOutput
		| SyncsCreateTravisCiOutput
		| SyncsCreateSnowflakeOutput
		| SyncsCreateHasuraCloudOutput
		| SyncsCreateQoveryOutput
		| SyncsCreateCloud66Output
		| SyncsCreateSpaceliftOutput
		| SyncsCreateDaytonaOutput
		| SyncsCreateKeeperPasswordManagerOutput
		| SyncsCreateJenkinsOutput
		| SyncsCreateCoolifyOutput
		| SyncsCreateBuildkiteOutput;
	'syncs.update':
		| SyncsCreateAwsParameterStoreOutput
		| SyncsCreateAwsSecretsManagerOutput
		| SyncsCreateGithubOutput
		| SyncsCreateGcpSecretManagerOutput
		| SyncsCreateAzureKeyVaultOutput
		| SyncsCreateAzureAppConfigurationOutput
		| SyncsCreateAzureDevopsOutput
		| SyncsCreateDatabricksOutput
		| SyncsCreateHumanitecOutput
		| SyncsCreateTerraformCloudOutput
		| SyncsCreateCamundaOutput
		| SyncsCreateVercelOutput
		| SyncsCreateWindmillOutput
		| SyncsCreateHashicorpVaultOutput
		| SyncsCreateTeamcityOutput
		| SyncsCreateOciVaultOutput
		| SyncsCreate1passwordOutput
		| SyncsCreateHerokuOutput
		| SyncsCreateRenderOutput
		| SyncsCreateFlyioOutput
		| SyncsCreateTriggerDevOutput
		| SyncsCreateGitlabOutput
		| SyncsCreateCloudflarePagesOutput
		| SyncsCreateCloudflareWorkersOutput
		| SyncsCreateCloudflareSecretsStoreOutput
		| SyncsCreateConvexOutput
		| SyncsCreateSupabaseOutput
		| SyncsCreateRundeckOutput
		| SyncsCreatePortainerOutput
		| SyncsCreateZabbixOutput
		| SyncsCreateRailwayOutput
		| SyncsCreateChecklyOutput
		| SyncsCreateDigitalOceanAppPlatformOutput
		| SyncsCreateNetlifyOutput
		| SyncsCreateNorthflankOutput
		| SyncsCreateBitbucketOutput
		| SyncsCreateLaravelForgeOutput
		| SyncsCreateChefOutput
		| SyncsCreateOctopusDeployOutput
		| SyncsCreateCircleciOutput
		| SyncsCreateAzureEntraIdScimOutput
		| SyncsCreateExternalInfisicalOutput
		| SyncsCreateOvhOutput
		| SyncsCreateDevinOutput
		| SyncsCreateOnaOutput
		| SyncsCreateTravisCiOutput
		| SyncsCreateSnowflakeOutput
		| SyncsCreateHasuraCloudOutput
		| SyncsCreateQoveryOutput
		| SyncsCreateCloud66Output
		| SyncsCreateSpaceliftOutput
		| SyncsCreateDaytonaOutput
		| SyncsCreateKeeperPasswordManagerOutput
		| SyncsCreateJenkinsOutput
		| SyncsCreateCoolifyOutput
		| SyncsCreateBuildkiteOutput;
	'tags.create': TagsCreateOutput;
	'tags.delete': TagsCreateOutput;
	'tags.get': TagsGetOutput;
	'tags.getBySlug': TagsGetOutput;
	'tags.list': TagsListOutput;
	'tags.update': TagsCreateOutput;
};
