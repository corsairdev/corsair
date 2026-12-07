// Generated from Infisical's published OpenAPI document by scripts/generate-contracts.py.

import { z } from 'zod';
import type { ExpandedInputs, ExpandedOutputs } from './generated-types';
import { pathSegment } from './path-segment';
import type { WireContract } from './wire';
import { providerForm } from './wire';

// OpenAPI leaves these response values unspecified. Discovery forms also accept provider-defined
// fields here until the selected destination or rotation schema validates them.
const unspecifiedValue = z.unknown();

const environmentsCreateInput = z.strictObject({
	projectId: pathSegment,
	name: z.string().min(1).max(255),
	position: z.number().min(1).optional(),
	slug: z.string().min(1).max(64),
});
const environmentsCreateOutputEnvironment = z.looseObject({
	id: z.string(),
	name: z.string(),
	slug: z.string(),
	position: z.number(),
	projectId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	deleteAfter: z.string().nullable().optional(),
	softDeletedAt: z.string().nullable().optional(),
	deletedByUserId: z.string().nullable().optional(),
	deletedByIdentityId: z.string().nullable().optional(),
});
const environmentsCreateOutput = z.looseObject({
	message: z.string(),
	projectId: z.string(),
	environment: environmentsCreateOutputEnvironment,
});
const environmentsDeleteInput = z.strictObject({
	hardDelete: z.boolean().optional(),
	projectId: pathSegment,
	id: pathSegment,
});
const environmentsGetInput = z.strictObject({
	envId: pathSegment,
	projectId: pathSegment,
});
const environmentsGetOutput = z.looseObject({
	environment: environmentsCreateOutputEnvironment,
});
const environmentsGetBySlugInput = z.strictObject({
	projectId: pathSegment,
	envSlug: pathSegment.pipe(z.string().min(1).max(64)),
});
const environmentsRestoreInput = z.strictObject({
	projectId: pathSegment,
	id: pathSegment,
});
const environmentsUpdateInput = z.strictObject({
	projectId: pathSegment,
	id: pathSegment,
	slug: z.string().min(1).max(64).optional(),
	name: z.string().min(1).max(255).optional(),
	position: z.number().optional(),
});
const foldersMoveInput = z.strictObject({
	projectId: z.string(),
	folderId: z.uuid(),
	destinationEnvironment: z.string(),
	destinationPath: z.string().optional(),
});
const foldersMoveOutput = z.looseObject({
	folderId: z.string(),
	sourceEnvironment: z.string(),
	sourcePath: z.string(),
	destinationEnvironment: z.string(),
	destinationPath: z.string(),
});
const foldersUpdateManyInputFoldersItem = z.strictObject({
	id: z.string(),
	environment: z.string(),
	name: z.string().max(255),
	path: z.string().optional(),
	description: z.string().max(255).nullable().optional(),
});
const foldersUpdateManyInput = z.strictObject({
	projectId: z.string(),
	folders: z.array(foldersUpdateManyInputFoldersItem).min(1),
});
const foldersUpdateManyOutputFoldersItem = z.looseObject({
	id: z.string(),
	name: z.string(),
	version: z.number().nullable().optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
	envId: z.string(),
	parentId: z.string().nullable().optional(),
	isReserved: z.boolean().nullable().optional(),
	description: z.string().nullable().optional(),
	lastSecretModified: z.string().nullable().optional(),
});
const foldersUpdateManyOutput = z.looseObject({
	folders: z.array(foldersUpdateManyOutputFoldersItem),
});
const importsGetSecretsInput = z.strictObject({
	projectId: z.string(),
	environment: z.string(),
	path: z.string().optional(),
});
const importsGetSecretsOutputSecretsItemEnvironmentInfo = z.looseObject({
	id: z.string(),
	name: z.string(),
	slug: z.string(),
});
const importsGetSecretsOutputSecretsItemSecretsItemActor = z.looseObject({
	actorId: z.string().nullable().optional(),
	actorType: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	membershipId: z.string().nullable().optional(),
	groupId: z.string().nullable().optional(),
});
const importsGetSecretsOutputSecretsItemSecretsItem = z.looseObject({
	id: z.string(),
	_id: z.string(),
	workspace: z.string(),
	environment: z.string(),
	version: z.number(),
	type: z.string(),
	secretKey: z.string(),
	secretValue: z.string(),
	secretComment: z.string(),
	secretReminderNote: z.string().nullable().optional(),
	secretReminderRepeatDays: z.number().nullable().optional(),
	skipMultilineEncoding: z.boolean().nullable().optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
	actor: importsGetSecretsOutputSecretsItemSecretsItemActor
		.nullable()
		.optional(),
	isRotatedSecret: z.boolean().optional(),
	rotationId: z.string().nullable().optional(),
});
const importsGetSecretsOutputSecretsItem = z.looseObject({
	secretPath: z.string(),
	environment: z.string(),
	environmentInfo: importsGetSecretsOutputSecretsItemEnvironmentInfo,
	folderId: z.string().optional(),
	secrets: z.array(importsGetSecretsOutputSecretsItemSecretsItem),
});
const importsGetSecretsOutput = z.looseObject({
	secrets: z.array(importsGetSecretsOutputSecretsItem),
});
const rotationsCheckCredentialsPostgresCredentialsInput = z.strictObject({
	rotationId: z.uuid(),
});
const rotationsCheckCredentialsArgs =
	rotationsCheckCredentialsPostgresCredentialsInput.extend({
		rotationType: z.enum([
			'postgres-credentials',
			'mssql-credentials',
			'mysql-credentials',
			'oracledb-credentials',
			'auth0-client-secret',
			'azure-client-secret',
			'aws-iam-user-secret',
			'ldap-password',
			'okta-client-secret',
			'redis-credentials',
			'mongodb-credentials',
			'databricks-service-principal-secret',
			'unix-linux-local-account',
			'dbt-service-token',
			'windows-local-account',
			'open-router-api-key',
			'litellm-api-key',
			'openai-service-account',
			'hp-ilo-local-account',
			'supabase-api-key',
			'salesforce-oauth-credentials',
			'datadog-application-key-secret',
			'datadog-api-key',
			'convex-access-key',
			'fireworks-api-key',
			'snowflake-user-key-pair',
			'cloudflare-api-token',
			'cloudflare-r2-access-key',
			'stripe-api-key',
			'gcp-service-account-key',
			'clickhouse-credentials',
			'gitlab-service-account-token',
			'gitlab-group-access-token',
		]),
	});
const rotationsCreatePostgresCredentialsInputRotateAtUtc = z.strictObject({
	hours: z.number().min(0).max(23),
	minutes: z.number().min(0).max(59),
});
const rotationsCreatePostgresCredentialsInputParametersPasswordRequirementsRequired =
	z.strictObject({
		digits: z.number().min(0),
		lowercase: z.number().min(0),
		uppercase: z.number().min(0),
		symbols: z.number().min(0),
	});
const rotationsCreatePostgresCredentialsInputParametersPasswordRequirements =
	z.strictObject({
		length: z.number().min(1).max(250),
		required:
			rotationsCreatePostgresCredentialsInputParametersPasswordRequirementsRequired,
		allowedSymbols: z
			.string()
			.regex(new RegExp('[!@#$%^&*()_+\\-=\\[\\]{};\':"\\\\|,.<>\\/?~]'))
			.optional(),
	});
const rotationsCreatePostgresCredentialsInputParameters = z.strictObject({
	username1: z.string().min(1),
	username2: z.string().min(1),
	rotationStatement: z.string().min(1).optional(),
	passwordRequirements:
		rotationsCreatePostgresCredentialsInputParametersPasswordRequirements.optional(),
});
const rotationsCreatePostgresCredentialsInputSecretsMapping = z.strictObject({
	username: z.string().min(1),
	password: z.string().min(1),
});
const rotationsCreatePostgresCredentialsInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreatePostgresCredentialsInputParameters,
	secretsMapping: rotationsCreatePostgresCredentialsInputSecretsMapping,
});
const rotationsCreatePostgresCredentialsOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('postgres'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment =
	z.looseObject({ slug: z.string(), name: z.string(), id: z.string() });
const rotationsCreatePostgresCredentialsOutputSecretRotationFolder =
	z.looseObject({ id: z.string(), path: z.string() });
const rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc =
	z.looseObject({
		hours: z.number().min(0).max(23),
		minutes: z.number().min(0).max(59),
	});
const rotationsCreatePostgresCredentialsOutputSecretRotationParametersPasswordRequirementsRequired =
	z.looseObject({
		digits: z.number().min(0),
		lowercase: z.number().min(0),
		uppercase: z.number().min(0),
		symbols: z.number().min(0),
	});
const rotationsCreatePostgresCredentialsOutputSecretRotationParametersPasswordRequirements =
	z.looseObject({
		length: z.number().min(1).max(250),
		required:
			rotationsCreatePostgresCredentialsOutputSecretRotationParametersPasswordRequirementsRequired,
		allowedSymbols: z.string().optional(),
	});
const rotationsCreatePostgresCredentialsOutputSecretRotationParameters =
	z.looseObject({
		username1: z.string().min(1),
		username2: z.string().min(1),
		rotationStatement: z.string().min(1).optional(),
		passwordRequirements:
			rotationsCreatePostgresCredentialsOutputSecretRotationParametersPasswordRequirements.optional(),
	});
const rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping =
	z.looseObject({ username: z.string().min(1), password: z.string().min(1) });
const rotationsCreatePostgresCredentialsOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreatePostgresCredentialsOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('postgres-credentials'),
	parameters: rotationsCreatePostgresCredentialsOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreatePostgresCredentialsOutput = z.looseObject({
	secretRotation: rotationsCreatePostgresCredentialsOutputSecretRotation,
});
const rotationsCreateMssqlCredentialsOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('mssql'), name: z.string(), id: z.string() });
const rotationsCreateMssqlCredentialsOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateMssqlCredentialsOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('mssql-credentials'),
	parameters: rotationsCreatePostgresCredentialsOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreateMssqlCredentialsOutput = z.looseObject({
	secretRotation: rotationsCreateMssqlCredentialsOutputSecretRotation,
});
const rotationsCreateMysqlCredentialsOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('mysql'), name: z.string(), id: z.string() });
const rotationsCreateMysqlCredentialsOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateMysqlCredentialsOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('mysql-credentials'),
	parameters: rotationsCreatePostgresCredentialsOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreateMysqlCredentialsOutput = z.looseObject({
	secretRotation: rotationsCreateMysqlCredentialsOutputSecretRotation,
});
const rotationsCreateOracledbCredentialsOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('oracledb'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateOracledbCredentialsOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateOracledbCredentialsOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('oracledb-credentials'),
	parameters: rotationsCreatePostgresCredentialsOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreateOracledbCredentialsOutput = z.looseObject({
	secretRotation: rotationsCreateOracledbCredentialsOutputSecretRotation,
});
const rotationsCreateAuth0ClientSecretInputParameters = z.strictObject({
	clientId: z.string().min(1),
});
const rotationsCreateAuth0ClientSecretInputSecretsMapping = z.strictObject({
	clientId: z.string().min(1),
	clientSecret: z.string().min(1),
});
const rotationsCreateAuth0ClientSecretInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateAuth0ClientSecretInputParameters,
	secretsMapping: rotationsCreateAuth0ClientSecretInputSecretsMapping,
});
const rotationsCreateAuth0ClientSecretOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('auth0'), name: z.string(), id: z.string() });
const rotationsCreateAuth0ClientSecretOutputSecretRotationParameters =
	z.looseObject({ clientId: z.string().min(1) });
const rotationsCreateAuth0ClientSecretOutputSecretRotationSecretsMapping =
	z.looseObject({
		clientId: z.string().min(1),
		clientSecret: z.string().min(1),
	});
const rotationsCreateAuth0ClientSecretOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateAuth0ClientSecretOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('auth0-client-secret'),
	parameters: rotationsCreateAuth0ClientSecretOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateAuth0ClientSecretOutputSecretRotationSecretsMapping,
});
const rotationsCreateAuth0ClientSecretOutput = z.looseObject({
	secretRotation: rotationsCreateAuth0ClientSecretOutputSecretRotation,
});
const rotationsCreateAzureClientSecretInputParameters = z.strictObject({
	objectId: z.string().min(1),
	appName: z.string().optional(),
	clientId: z.string().min(1),
});
const rotationsCreateAzureClientSecretInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateAzureClientSecretInputParameters,
	secretsMapping: rotationsCreateAuth0ClientSecretInputSecretsMapping,
});
const rotationsCreateAzureClientSecretOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('azure-client-secrets'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateAzureClientSecretOutputSecretRotationParameters =
	z.looseObject({
		objectId: z.string().min(1),
		appName: z.string().optional(),
		clientId: z.string().min(1),
	});
const rotationsCreateAzureClientSecretOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateAzureClientSecretOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('azure-client-secret'),
	parameters: rotationsCreateAzureClientSecretOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateAuth0ClientSecretOutputSecretRotationSecretsMapping,
});
const rotationsCreateAzureClientSecretOutput = z.looseObject({
	secretRotation: rotationsCreateAzureClientSecretOutputSecretRotation,
});
const rotationsCreateAwsIamUserSecretInputParameters = z.strictObject({
	userName: z.string().min(1),
	region: z
		.enum([
			'us-east-1',
			'us-east-2',
			'us-west-1',
			'us-west-2',
			'us-gov-east-1',
			'us-gov-west-1',
			'af-south-1',
			'ap-east-1',
			'ap-south-1',
			'ap-south-2',
			'ap-northeast-1',
			'ap-northeast-2',
			'ap-northeast-3',
			'ap-southeast-1',
			'ap-southeast-2',
			'ap-southeast-3',
			'ap-southeast-4',
			'ca-central-1',
			'eu-central-1',
			'eu-central-2',
			'eu-west-1',
			'eu-west-2',
			'eu-west-3',
			'eu-south-1',
			'eu-south-2',
			'eu-north-1',
			'me-south-1',
			'me-central-1',
			'sa-east-1',
		])
		.optional(),
});
const rotationsCreateAwsIamUserSecretInputSecretsMapping = z.strictObject({
	accessKeyId: z.string().min(1),
	secretAccessKey: z.string().min(1),
});
const rotationsCreateAwsIamUserSecretInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateAwsIamUserSecretInputParameters,
	secretsMapping: rotationsCreateAwsIamUserSecretInputSecretsMapping,
});
const rotationsCreateAwsIamUserSecretOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('aws'), name: z.string(), id: z.string() });
const rotationsCreateAwsIamUserSecretOutputSecretRotationParameters =
	z.looseObject({
		userName: z.string().min(1),
		region: z
			.enum([
				'us-east-1',
				'us-east-2',
				'us-west-1',
				'us-west-2',
				'us-gov-east-1',
				'us-gov-west-1',
				'af-south-1',
				'ap-east-1',
				'ap-south-1',
				'ap-south-2',
				'ap-northeast-1',
				'ap-northeast-2',
				'ap-northeast-3',
				'ap-southeast-1',
				'ap-southeast-2',
				'ap-southeast-3',
				'ap-southeast-4',
				'ca-central-1',
				'eu-central-1',
				'eu-central-2',
				'eu-west-1',
				'eu-west-2',
				'eu-west-3',
				'eu-south-1',
				'eu-south-2',
				'eu-north-1',
				'me-south-1',
				'me-central-1',
				'sa-east-1',
			])
			.optional(),
	});
const rotationsCreateAwsIamUserSecretOutputSecretRotationSecretsMapping =
	z.looseObject({
		accessKeyId: z.string().min(1),
		secretAccessKey: z.string().min(1),
	});
const rotationsCreateAwsIamUserSecretOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateAwsIamUserSecretOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('aws-iam-user-secret'),
	parameters: rotationsCreateAwsIamUserSecretOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateAwsIamUserSecretOutputSecretRotationSecretsMapping,
});
const rotationsCreateAwsIamUserSecretOutput = z.looseObject({
	secretRotation: rotationsCreateAwsIamUserSecretOutputSecretRotation,
});
const rotationsCreateLdapPasswordInputParameters = z.strictObject({
	dn: z.string().min(1),
	passwordRequirements:
		rotationsCreatePostgresCredentialsInputParametersPasswordRequirements.optional(),
	rotationMethod: z
		.enum(['connection-principal', 'target-principal'])
		.optional(),
});
const rotationsCreateLdapPasswordInputSecretsMapping = z.strictObject({
	dn: z.string().min(1),
	password: z.string().min(1),
});
const rotationsCreateLdapPasswordInputTemporaryParameters = z.strictObject({
	password: z.string().min(1),
});
const rotationsCreateLdapPasswordInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateLdapPasswordInputParameters,
	secretsMapping: rotationsCreateLdapPasswordInputSecretsMapping,
	temporaryParameters:
		rotationsCreateLdapPasswordInputTemporaryParameters.optional(),
});
const rotationsCreateLdapPasswordOutputSecretRotationConnection = z.looseObject(
	{ app: z.literal('ldap'), name: z.string(), id: z.string() },
);
const rotationsCreateLdapPasswordOutputSecretRotationParameters = z.looseObject(
	{
		dn: z.string().min(1),
		passwordRequirements:
			rotationsCreatePostgresCredentialsOutputSecretRotationParametersPasswordRequirements.optional(),
		rotationMethod: z
			.enum(['connection-principal', 'target-principal'])
			.optional(),
	},
);
const rotationsCreateLdapPasswordOutputSecretRotationSecretsMapping =
	z.looseObject({ dn: z.string().min(1), password: z.string().min(1) });
const rotationsCreateLdapPasswordOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateLdapPasswordOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('ldap-password'),
	parameters: rotationsCreateLdapPasswordOutputSecretRotationParameters,
	secretsMapping: rotationsCreateLdapPasswordOutputSecretRotationSecretsMapping,
});
const rotationsCreateLdapPasswordOutput = z.looseObject({
	secretRotation: rotationsCreateLdapPasswordOutputSecretRotation,
});
const rotationsCreateOktaClientSecretOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('okta'), name: z.string(), id: z.string() });
const rotationsCreateOktaClientSecretOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateOktaClientSecretOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('okta-client-secret'),
	parameters: rotationsCreateAuth0ClientSecretOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateAuth0ClientSecretOutputSecretRotationSecretsMapping,
});
const rotationsCreateOktaClientSecretOutput = z.looseObject({
	secretRotation: rotationsCreateOktaClientSecretOutputSecretRotation,
});
const rotationsCreateRedisCredentialsInputParameters = z.strictObject({
	passwordRequirements:
		rotationsCreatePostgresCredentialsInputParametersPasswordRequirements.optional(),
	permissionScope: z.string().min(1),
});
const rotationsCreateRedisCredentialsInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateRedisCredentialsInputParameters,
	secretsMapping: rotationsCreatePostgresCredentialsInputSecretsMapping,
});
const rotationsCreateRedisCredentialsOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('redis'), name: z.string(), id: z.string() });
const rotationsCreateRedisCredentialsOutputSecretRotationParameters =
	z.looseObject({
		passwordRequirements:
			rotationsCreatePostgresCredentialsOutputSecretRotationParametersPasswordRequirements.optional(),
		permissionScope: z.string().min(1),
	});
const rotationsCreateRedisCredentialsOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateRedisCredentialsOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('redis-credentials'),
	parameters: rotationsCreateRedisCredentialsOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreateRedisCredentialsOutput = z.looseObject({
	secretRotation: rotationsCreateRedisCredentialsOutputSecretRotation,
});
const rotationsCreateMongodbCredentialsInputParameters = z.strictObject({
	username1: z.string().min(1),
	username2: z.string().min(1),
});
const rotationsCreateMongodbCredentialsInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateMongodbCredentialsInputParameters,
	secretsMapping: rotationsCreatePostgresCredentialsInputSecretsMapping,
});
const rotationsCreateMongodbCredentialsOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('mongodb'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateMongodbCredentialsOutputSecretRotationParameters =
	z.looseObject({ username1: z.string().min(1), username2: z.string().min(1) });
const rotationsCreateMongodbCredentialsOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateMongodbCredentialsOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('mongodb-credentials'),
	parameters: rotationsCreateMongodbCredentialsOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreateMongodbCredentialsOutput = z.looseObject({
	secretRotation: rotationsCreateMongodbCredentialsOutputSecretRotation,
});
const rotationsCreateDatabricksServicePrincipalSecretInputParameters =
	z.strictObject({
		servicePrincipalId: z.string().min(1),
		servicePrincipalName: z.string().optional(),
		clientId: z.string().min(1),
	});
const rotationsCreateDatabricksServicePrincipalSecretInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateDatabricksServicePrincipalSecretInputParameters,
	secretsMapping: rotationsCreateAuth0ClientSecretInputSecretsMapping,
});
const rotationsCreateDatabricksServicePrincipalSecretOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('databricks'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateDatabricksServicePrincipalSecretOutputSecretRotationParameters =
	z.looseObject({
		servicePrincipalId: z.string().min(1),
		servicePrincipalName: z.string().optional(),
		clientId: z.string().min(1),
	});
const rotationsCreateDatabricksServicePrincipalSecretOutputSecretRotation =
	z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable().optional(),
		isAutoRotationEnabled: z.boolean().optional(),
		activeIndex: z.number().optional(),
		folderId: z.string(),
		connectionId: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		rotationInterval: z.number(),
		rotationStatus: z.string(),
		lastRotationAttemptedAt: z.string(),
		lastRotatedAt: z.string(),
		lastRotationJobId: z.string().nullable().optional(),
		nextRotationAt: z.string().nullable().optional(),
		isLastRotationManual: z.boolean().optional(),
		connection:
			rotationsCreateDatabricksServicePrincipalSecretOutputSecretRotationConnection,
		environment:
			rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
		projectId: z.string(),
		folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
		rotateAtUtc:
			rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
		lastRotationMessage: z.string().nullable().optional(),
		type: z.literal('databricks-service-principal-secret'),
		parameters:
			rotationsCreateDatabricksServicePrincipalSecretOutputSecretRotationParameters,
		secretsMapping:
			rotationsCreateAuth0ClientSecretOutputSecretRotationSecretsMapping,
	});
const rotationsCreateDatabricksServicePrincipalSecretOutput = z.looseObject({
	secretRotation:
		rotationsCreateDatabricksServicePrincipalSecretOutputSecretRotation,
});
const rotationsCreateUnixLinuxLocalAccountInputParameters = z.strictObject({
	username: z.string().min(1),
	passwordRequirements:
		rotationsCreatePostgresCredentialsInputParametersPasswordRequirements.optional(),
	rotationMethod: z.enum(['login-as-target', 'login-as-root']).optional(),
	useSudo: z.boolean().optional(),
});
const rotationsCreateUnixLinuxLocalAccountInputTemporaryParameters =
	z.strictObject({ password: z.string().optional() });
const rotationsCreateUnixLinuxLocalAccountInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateUnixLinuxLocalAccountInputParameters,
	secretsMapping: rotationsCreatePostgresCredentialsInputSecretsMapping,
	temporaryParameters:
		rotationsCreateUnixLinuxLocalAccountInputTemporaryParameters.optional(),
});
const rotationsCreateUnixLinuxLocalAccountOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('ssh'), name: z.string(), id: z.string() });
const rotationsCreateUnixLinuxLocalAccountOutputSecretRotationParameters =
	z.looseObject({
		username: z.string().min(1),
		passwordRequirements:
			rotationsCreatePostgresCredentialsOutputSecretRotationParametersPasswordRequirements.optional(),
		rotationMethod: z.enum(['login-as-target', 'login-as-root']).optional(),
		useSudo: z.boolean().optional(),
	});
const rotationsCreateUnixLinuxLocalAccountOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection:
		rotationsCreateUnixLinuxLocalAccountOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('unix-linux-local-account'),
	parameters:
		rotationsCreateUnixLinuxLocalAccountOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreateUnixLinuxLocalAccountOutput = z.looseObject({
	secretRotation: rotationsCreateUnixLinuxLocalAccountOutputSecretRotation,
});
const rotationsCreateDbtServiceTokenInputParametersPermissionGrantsItem =
	z.strictObject({
		permissionSet: z.enum([
			'account_admin',
			'account_viewer',
			'admin',
			'analyst',
			'billing_admin',
			'cost_insights_admin',
			'cost_insights_viewer',
			'cost_management_admin',
			'cost_management_viewer',
			'database_admin',
			'developer',
			'fusion_admin',
			'git_admin',
			'job_admin',
			'job_runner',
			'job_viewer',
			'manage_marketplace_apps',
			'member',
			'metadata_only',
			'owner',
			'project_creator',
			'readonly',
			'scim_only',
			'security_admin',
			'semantic_layer_only',
			'stakeholder',
			'team_admin',
			'webhooks_only',
		]),
		projectId: z.number().optional(),
	});
const rotationsCreateDbtServiceTokenInputParameters = z.strictObject({
	tokenName: z.string().min(1).max(255),
	permissionGrants: z
		.array(rotationsCreateDbtServiceTokenInputParametersPermissionGrantsItem)
		.min(1),
});
const rotationsCreateDbtServiceTokenInputSecretsMapping = z.strictObject({
	serviceToken: z.string().min(1),
});
const rotationsCreateDbtServiceTokenInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateDbtServiceTokenInputParameters,
	secretsMapping: rotationsCreateDbtServiceTokenInputSecretsMapping,
});
const rotationsCreateDbtServiceTokenOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('dbt'), name: z.string(), id: z.string() });
const rotationsCreateDbtServiceTokenOutputSecretRotationParametersPermissionGrantsItem =
	z.looseObject({
		permissionSet: z.enum([
			'account_admin',
			'account_viewer',
			'admin',
			'analyst',
			'billing_admin',
			'cost_insights_admin',
			'cost_insights_viewer',
			'cost_management_admin',
			'cost_management_viewer',
			'database_admin',
			'developer',
			'fusion_admin',
			'git_admin',
			'job_admin',
			'job_runner',
			'job_viewer',
			'manage_marketplace_apps',
			'member',
			'metadata_only',
			'owner',
			'project_creator',
			'readonly',
			'scim_only',
			'security_admin',
			'semantic_layer_only',
			'stakeholder',
			'team_admin',
			'webhooks_only',
		]),
		projectId: z.number().optional(),
	});
const rotationsCreateDbtServiceTokenOutputSecretRotationParameters =
	z.looseObject({
		tokenName: z.string().min(1).max(255),
		permissionGrants: z
			.array(
				rotationsCreateDbtServiceTokenOutputSecretRotationParametersPermissionGrantsItem,
			)
			.min(1),
	});
const rotationsCreateDbtServiceTokenOutputSecretRotationSecretsMapping =
	z.looseObject({ serviceToken: z.string().min(1) });
const rotationsCreateDbtServiceTokenOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateDbtServiceTokenOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('dbt-service-token'),
	parameters: rotationsCreateDbtServiceTokenOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateDbtServiceTokenOutputSecretRotationSecretsMapping,
});
const rotationsCreateDbtServiceTokenOutput = z.looseObject({
	secretRotation: rotationsCreateDbtServiceTokenOutputSecretRotation,
});
const rotationsCreateWindowsLocalAccountInputParameters = z.strictObject({
	username: z.string().min(1).max(20),
	passwordRequirements:
		rotationsCreatePostgresCredentialsInputParametersPasswordRequirements.optional(),
	rotationMethod: z.enum(['login-as-target', 'login-as-root']).optional(),
});
const rotationsCreateWindowsLocalAccountInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateWindowsLocalAccountInputParameters,
	secretsMapping: rotationsCreatePostgresCredentialsInputSecretsMapping,
	temporaryParameters:
		rotationsCreateUnixLinuxLocalAccountInputTemporaryParameters.optional(),
});
const rotationsCreateWindowsLocalAccountOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('smb'), name: z.string(), id: z.string() });
const rotationsCreateWindowsLocalAccountOutputSecretRotationParameters =
	z.looseObject({
		username: z.string().min(1).max(20),
		passwordRequirements:
			rotationsCreatePostgresCredentialsOutputSecretRotationParametersPasswordRequirements.optional(),
		rotationMethod: z.enum(['login-as-target', 'login-as-root']).optional(),
	});
const rotationsCreateWindowsLocalAccountOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateWindowsLocalAccountOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('windows-local-account'),
	parameters: rotationsCreateWindowsLocalAccountOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreateWindowsLocalAccountOutput = z.looseObject({
	secretRotation: rotationsCreateWindowsLocalAccountOutputSecretRotation,
});
const rotationsCreateOpenRouterApiKeyInputParameters = z.strictObject({
	name: z.string().min(1).max(100),
	workspaceId: z.string().min(1).max(100).optional(),
	limit: z.number().gt(0).nullable().optional(),
	limitReset: z.enum(['daily', 'weekly', 'monthly']).nullable().optional(),
	includeByokInLimit: z.boolean().nullable().optional(),
});
const rotationsCreateOpenRouterApiKeyInputSecretsMapping = z.strictObject({
	apiKey: z.string().min(1),
});
const rotationsCreateOpenRouterApiKeyInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateOpenRouterApiKeyInputParameters,
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping,
});
const rotationsCreateOpenRouterApiKeyOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('open-router'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateOpenRouterApiKeyOutputSecretRotationParameters =
	z.looseObject({
		name: z.string().min(1).max(100),
		workspaceId: z.string().min(1).max(100).optional(),
		limit: z.number().gt(0).nullable().optional(),
		limitReset: z.enum(['daily', 'weekly', 'monthly']).nullable().optional(),
		includeByokInLimit: z.boolean().nullable().optional(),
	});
const rotationsCreateOpenRouterApiKeyOutputSecretRotationSecretsMapping =
	z.looseObject({ apiKey: z.string().min(1) });
const rotationsCreateOpenRouterApiKeyOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateOpenRouterApiKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('open-router-api-key'),
	parameters: rotationsCreateOpenRouterApiKeyOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateOpenRouterApiKeyOutputSecretRotationSecretsMapping,
});
const rotationsCreateOpenRouterApiKeyOutput = z.looseObject({
	secretRotation: rotationsCreateOpenRouterApiKeyOutputSecretRotation,
});
const rotationsCreateLitellmApiKeyInputParameters = z.strictObject({
	name: z.string().min(1).max(100),
	additionalOptions: z.string().optional(),
	userId: z.string().optional(),
	teamId: z.string().optional(),
	models: z.array(z.string()).optional(),
});
const rotationsCreateLitellmApiKeyInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateLitellmApiKeyInputParameters,
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping,
});
const rotationsCreateLitellmApiKeyOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('litellm'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateLitellmApiKeyOutputSecretRotationParameters =
	z.looseObject({
		name: z.string().min(1).max(100),
		additionalOptions: z.string().optional(),
		userId: z.string().optional(),
		teamId: z.string().optional(),
		models: z.array(z.string()).optional(),
	});
const rotationsCreateLitellmApiKeyOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateLitellmApiKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('litellm-api-key'),
	parameters: rotationsCreateLitellmApiKeyOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateOpenRouterApiKeyOutputSecretRotationSecretsMapping,
});
const rotationsCreateLitellmApiKeyOutput = z.looseObject({
	secretRotation: rotationsCreateLitellmApiKeyOutputSecretRotation,
});
const rotationsCreateOpenaiServiceAccountInputParameters = z.strictObject({
	projectId: z.string().min(1),
	name: z.string().min(1).max(86),
});
const rotationsCreateOpenaiServiceAccountInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateOpenaiServiceAccountInputParameters,
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping,
});
const rotationsCreateOpenaiServiceAccountOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('openai'), name: z.string(), id: z.string() });
const rotationsCreateOpenaiServiceAccountOutputSecretRotationParameters =
	z.looseObject({
		projectId: z.string().min(1),
		name: z.string().min(1).max(86),
	});
const rotationsCreateOpenaiServiceAccountOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateOpenaiServiceAccountOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('openai-service-account'),
	parameters: rotationsCreateOpenaiServiceAccountOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateOpenRouterApiKeyOutputSecretRotationSecretsMapping,
});
const rotationsCreateOpenaiServiceAccountOutput = z.looseObject({
	secretRotation: rotationsCreateOpenaiServiceAccountOutputSecretRotation,
});
const rotationsCreateHpIloLocalAccountInputParameters = z.strictObject({
	username: z.string().min(1),
	passwordRequirements:
		rotationsCreatePostgresCredentialsInputParametersPasswordRequirements.optional(),
	rotationMethod: z.enum(['login-as-target', 'login-as-root']).optional(),
});
const rotationsCreateHpIloLocalAccountInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateHpIloLocalAccountInputParameters,
	secretsMapping: rotationsCreatePostgresCredentialsInputSecretsMapping,
	temporaryParameters:
		rotationsCreateUnixLinuxLocalAccountInputTemporaryParameters.optional(),
});
const rotationsCreateHpIloLocalAccountOutputSecretRotationConnection =
	z.looseObject({
		app: z.enum(['ssh', 'redfish']),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateHpIloLocalAccountOutputSecretRotationParameters =
	z.looseObject({
		username: z.string().min(1),
		passwordRequirements:
			rotationsCreatePostgresCredentialsOutputSecretRotationParametersPasswordRequirements.optional(),
		rotationMethod: z.enum(['login-as-target', 'login-as-root']).optional(),
	});
const rotationsCreateHpIloLocalAccountOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateHpIloLocalAccountOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('hp-ilo-local-account'),
	parameters: rotationsCreateHpIloLocalAccountOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreateHpIloLocalAccountOutput = z.looseObject({
	secretRotation: rotationsCreateHpIloLocalAccountOutputSecretRotation,
});
const rotationsCreateSupabaseApiKeyInputParameters = z.strictObject({
	projectRef: z.string().min(1),
	keyType: z.enum(['publishable', 'secret']),
});
const rotationsCreateSupabaseApiKeyInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateSupabaseApiKeyInputParameters,
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping,
});
const rotationsCreateSupabaseApiKeyOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('supabase'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateSupabaseApiKeyOutputSecretRotationParameters =
	z.looseObject({
		projectRef: z.string().min(1),
		keyType: z.enum(['publishable', 'secret']),
	});
const rotationsCreateSupabaseApiKeyOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateSupabaseApiKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('supabase-api-key'),
	parameters: rotationsCreateSupabaseApiKeyOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateOpenRouterApiKeyOutputSecretRotationSecretsMapping,
});
const rotationsCreateSupabaseApiKeyOutput = z.looseObject({
	secretRotation: rotationsCreateSupabaseApiKeyOutputSecretRotation,
});
const rotationsCreateSalesforceOauthCredentialsInputParameters = z.strictObject(
	{ appId: z.string().min(1), appName: z.string().min(1) },
);
const rotationsCreateSalesforceOauthCredentialsInputSecretsMapping =
	z.strictObject({
		consumerKey: z.string().min(1),
		consumerSecret: z.string().min(1),
	});
const rotationsCreateSalesforceOauthCredentialsInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateSalesforceOauthCredentialsInputParameters,
	secretsMapping: rotationsCreateSalesforceOauthCredentialsInputSecretsMapping,
});
const rotationsCreateSalesforceOauthCredentialsOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('salesforce'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateSalesforceOauthCredentialsOutputSecretRotationParameters =
	z.looseObject({ appId: z.string().min(1), appName: z.string().min(1) });
const rotationsCreateSalesforceOauthCredentialsOutputSecretRotationSecretsMapping =
	z.looseObject({
		consumerKey: z.string().min(1),
		consumerSecret: z.string().min(1),
	});
const rotationsCreateSalesforceOauthCredentialsOutputSecretRotation =
	z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable().optional(),
		isAutoRotationEnabled: z.boolean().optional(),
		activeIndex: z.number().optional(),
		folderId: z.string(),
		connectionId: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		rotationInterval: z.number(),
		rotationStatus: z.string(),
		lastRotationAttemptedAt: z.string(),
		lastRotatedAt: z.string(),
		lastRotationJobId: z.string().nullable().optional(),
		nextRotationAt: z.string().nullable().optional(),
		isLastRotationManual: z.boolean().optional(),
		connection:
			rotationsCreateSalesforceOauthCredentialsOutputSecretRotationConnection,
		environment:
			rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
		projectId: z.string(),
		folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
		rotateAtUtc:
			rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
		lastRotationMessage: z.string().nullable().optional(),
		type: z.literal('salesforce-oauth-credentials'),
		parameters:
			rotationsCreateSalesforceOauthCredentialsOutputSecretRotationParameters,
		secretsMapping:
			rotationsCreateSalesforceOauthCredentialsOutputSecretRotationSecretsMapping,
	});
const rotationsCreateSalesforceOauthCredentialsOutput = z.looseObject({
	secretRotation: rotationsCreateSalesforceOauthCredentialsOutputSecretRotation,
});
const rotationsCreateDatadogApplicationKeySecretInputParameters =
	z.strictObject({ serviceAccountId: z.string().min(1) });
const rotationsCreateDatadogApplicationKeySecretInputSecretsMapping =
	z.strictObject({
		applicationKeyId: z.string().min(1),
		applicationKey: z.string().min(1),
	});
const rotationsCreateDatadogApplicationKeySecretInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateDatadogApplicationKeySecretInputParameters,
	secretsMapping: rotationsCreateDatadogApplicationKeySecretInputSecretsMapping,
});
const rotationsCreateDatadogApplicationKeySecretOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('datadog'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateDatadogApplicationKeySecretOutputSecretRotationParameters =
	z.looseObject({ serviceAccountId: z.string().min(1) });
const rotationsCreateDatadogApplicationKeySecretOutputSecretRotationSecretsMapping =
	z.looseObject({
		applicationKeyId: z.string().min(1),
		applicationKey: z.string().min(1),
	});
const rotationsCreateDatadogApplicationKeySecretOutputSecretRotation =
	z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable().optional(),
		isAutoRotationEnabled: z.boolean().optional(),
		activeIndex: z.number().optional(),
		folderId: z.string(),
		connectionId: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		rotationInterval: z.number(),
		rotationStatus: z.string(),
		lastRotationAttemptedAt: z.string(),
		lastRotatedAt: z.string(),
		lastRotationJobId: z.string().nullable().optional(),
		nextRotationAt: z.string().nullable().optional(),
		isLastRotationManual: z.boolean().optional(),
		connection:
			rotationsCreateDatadogApplicationKeySecretOutputSecretRotationConnection,
		environment:
			rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
		projectId: z.string(),
		folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
		rotateAtUtc:
			rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
		lastRotationMessage: z.string().nullable().optional(),
		type: z.literal('datadog-application-key-secret'),
		parameters:
			rotationsCreateDatadogApplicationKeySecretOutputSecretRotationParameters,
		secretsMapping:
			rotationsCreateDatadogApplicationKeySecretOutputSecretRotationSecretsMapping,
	});
const rotationsCreateDatadogApplicationKeySecretOutput = z.looseObject({
	secretRotation:
		rotationsCreateDatadogApplicationKeySecretOutputSecretRotation,
});
const rotationsCreateDatadogApiKeyInputParameters = z.strictObject({
	name: z.string().min(1).max(255),
});
const rotationsCreateDatadogApiKeyInputSecretsMapping = z.strictObject({
	apiKeyId: z.string().min(1),
	apiKey: z.string().min(1),
});
const rotationsCreateDatadogApiKeyInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateDatadogApiKeyInputParameters,
	secretsMapping: rotationsCreateDatadogApiKeyInputSecretsMapping,
});
const rotationsCreateDatadogApiKeyOutputSecretRotationParameters =
	z.looseObject({ name: z.string().min(1).max(255) });
const rotationsCreateDatadogApiKeyOutputSecretRotationSecretsMapping =
	z.looseObject({ apiKeyId: z.string().min(1), apiKey: z.string().min(1) });
const rotationsCreateDatadogApiKeyOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection:
		rotationsCreateDatadogApplicationKeySecretOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('datadog-api-key'),
	parameters: rotationsCreateDatadogApiKeyOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateDatadogApiKeyOutputSecretRotationSecretsMapping,
});
const rotationsCreateDatadogApiKeyOutput = z.looseObject({
	secretRotation: rotationsCreateDatadogApiKeyOutputSecretRotation,
});
const rotationsCreateConvexAccessKeyInputParameters = z.strictObject({
	namePrefix: z.string().min(1),
});
const rotationsCreateConvexAccessKeyInputSecretsMapping = z.strictObject({
	accessKey: z.string().min(1),
});
const rotationsCreateConvexAccessKeyInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateConvexAccessKeyInputParameters,
	secretsMapping: rotationsCreateConvexAccessKeyInputSecretsMapping,
});
const rotationsCreateConvexAccessKeyOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('convex'), name: z.string(), id: z.string() });
const rotationsCreateConvexAccessKeyOutputSecretRotationParameters =
	z.looseObject({ namePrefix: z.string().min(1) });
const rotationsCreateConvexAccessKeyOutputSecretRotationSecretsMapping =
	z.looseObject({ accessKey: z.string().min(1) });
const rotationsCreateConvexAccessKeyOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateConvexAccessKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('convex-access-key'),
	parameters: rotationsCreateConvexAccessKeyOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateConvexAccessKeyOutputSecretRotationSecretsMapping,
});
const rotationsCreateConvexAccessKeyOutput = z.looseObject({
	secretRotation: rotationsCreateConvexAccessKeyOutputSecretRotation,
});
const rotationsCreateFireworksApiKeyInputParameters = z.strictObject({
	serviceAccountUserId: z.string().regex(new RegExp('^[a-zA-Z0-9_-]+$')).min(1),
});
const rotationsCreateFireworksApiKeyInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateFireworksApiKeyInputParameters,
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping,
});
const rotationsCreateFireworksApiKeyOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('fireworks'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateFireworksApiKeyOutputSecretRotationParameters =
	z.looseObject({ serviceAccountUserId: z.string().min(1) });
const rotationsCreateFireworksApiKeyOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateFireworksApiKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('fireworks-api-key'),
	parameters: rotationsCreateFireworksApiKeyOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateOpenRouterApiKeyOutputSecretRotationSecretsMapping,
});
const rotationsCreateFireworksApiKeyOutput = z.looseObject({
	secretRotation: rotationsCreateFireworksApiKeyOutputSecretRotation,
});
const rotationsCreateSnowflakeUserKeyPairInputParametersModulusLength = z.union(
	[z.literal(2048), z.literal(4096)],
);
const rotationsCreateSnowflakeUserKeyPairInputParameters = z.strictObject({
	username: z.string().min(1),
	modulusLength:
		rotationsCreateSnowflakeUserKeyPairInputParametersModulusLength.optional(),
});
const rotationsCreateSnowflakeUserKeyPairInputSecretsMapping = z.strictObject({
	privateKey: z.string().min(1),
	publicKey: z.string().min(1),
});
const rotationsCreateSnowflakeUserKeyPairInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateSnowflakeUserKeyPairInputParameters,
	secretsMapping: rotationsCreateSnowflakeUserKeyPairInputSecretsMapping,
});
const rotationsCreateSnowflakeUserKeyPairOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('snowflake'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateSnowflakeUserKeyPairOutputSecretRotationParameters =
	z.looseObject({
		username: z.string().min(1),
		modulusLength:
			rotationsCreateSnowflakeUserKeyPairInputParametersModulusLength.optional(),
	});
const rotationsCreateSnowflakeUserKeyPairOutputSecretRotationSecretsMapping =
	z.looseObject({
		privateKey: z.string().min(1),
		publicKey: z.string().min(1),
	});
const rotationsCreateSnowflakeUserKeyPairOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateSnowflakeUserKeyPairOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('snowflake-user-key-pair'),
	parameters: rotationsCreateSnowflakeUserKeyPairOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateSnowflakeUserKeyPairOutputSecretRotationSecretsMapping,
});
const rotationsCreateSnowflakeUserKeyPairOutput = z.looseObject({
	secretRotation: rotationsCreateSnowflakeUserKeyPairOutputSecretRotation,
});
const rotationsCreateCloudflareApiTokenInputParametersPoliciesItem =
	z.strictObject({
		effect: z.enum(['allow', 'deny']),
		scope: z.enum(['account', 'all-zones', 'zones']),
		zoneIds: z.array(z.string()).optional(),
		permissionGroupIds: z.array(z.string()).min(1),
	});
const rotationsCreateCloudflareApiTokenInputParameters = z.strictObject({
	name: z.string().min(1).max(100),
	policies: z
		.array(rotationsCreateCloudflareApiTokenInputParametersPoliciesItem)
		.min(1),
	allowedIps: z.array(z.string()).optional(),
	disallowedIps: z.array(z.string()).optional(),
});
const rotationsCreateCloudflareApiTokenInputSecretsMapping = z.strictObject({
	tokenId: z.string().min(1),
	apiToken: z.string().min(1),
});
const rotationsCreateCloudflareApiTokenInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateCloudflareApiTokenInputParameters,
	secretsMapping: rotationsCreateCloudflareApiTokenInputSecretsMapping,
});
const rotationsCreateCloudflareApiTokenOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('cloudflare'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateCloudflareApiTokenOutputSecretRotationParametersPoliciesItem =
	z.looseObject({
		effect: z.enum(['allow', 'deny']),
		scope: z.enum(['account', 'all-zones', 'zones']),
		zoneIds: z.array(z.string()).optional(),
		permissionGroupIds: z.array(z.string()).min(1),
	});
const rotationsCreateCloudflareApiTokenOutputSecretRotationParameters =
	z.looseObject({
		name: z.string().min(1).max(100),
		policies: z
			.array(
				rotationsCreateCloudflareApiTokenOutputSecretRotationParametersPoliciesItem,
			)
			.min(1),
		allowedIps: z.array(z.string()).optional(),
		disallowedIps: z.array(z.string()).optional(),
	});
const rotationsCreateCloudflareApiTokenOutputSecretRotationSecretsMapping =
	z.looseObject({ tokenId: z.string().min(1), apiToken: z.string().min(1) });
const rotationsCreateCloudflareApiTokenOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateCloudflareApiTokenOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('cloudflare-api-token'),
	parameters: rotationsCreateCloudflareApiTokenOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateCloudflareApiTokenOutputSecretRotationSecretsMapping,
});
const rotationsCreateCloudflareApiTokenOutput = z.looseObject({
	secretRotation: rotationsCreateCloudflareApiTokenOutputSecretRotation,
});
const rotationsCreateCloudflareR2AccessKeyInputParametersBucketsItem =
	z.strictObject({
		name: z.string().min(1).max(64),
		jurisdiction: z.enum(['default', 'eu', 'fedramp']).optional(),
	});
const rotationsCreateCloudflareR2AccessKeyInputParameters = z.strictObject({
	name: z.string().min(1).max(100),
	buckets: z
		.array(rotationsCreateCloudflareR2AccessKeyInputParametersBucketsItem)
		.min(1),
	accessLevel: z.enum(['object-read', 'object-read-write']).optional(),
	allowedIps: z.array(z.string()).optional(),
	disallowedIps: z.array(z.string()).optional(),
});
const rotationsCreateCloudflareR2AccessKeyInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateCloudflareR2AccessKeyInputParameters,
	secretsMapping: rotationsCreateAwsIamUserSecretInputSecretsMapping,
});
const rotationsCreateCloudflareR2AccessKeyOutputSecretRotationParametersBucketsItem =
	z.looseObject({
		name: z.string().min(1).max(64),
		jurisdiction: z.enum(['default', 'eu', 'fedramp']).optional(),
	});
const rotationsCreateCloudflareR2AccessKeyOutputSecretRotationParameters =
	z.looseObject({
		name: z.string().min(1).max(100),
		buckets: z
			.array(
				rotationsCreateCloudflareR2AccessKeyOutputSecretRotationParametersBucketsItem,
			)
			.min(1),
		accessLevel: z.enum(['object-read', 'object-read-write']).optional(),
		allowedIps: z.array(z.string()).optional(),
		disallowedIps: z.array(z.string()).optional(),
	});
const rotationsCreateCloudflareR2AccessKeyOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateCloudflareApiTokenOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('cloudflare-r2-access-key'),
	parameters:
		rotationsCreateCloudflareR2AccessKeyOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateAwsIamUserSecretOutputSecretRotationSecretsMapping,
});
const rotationsCreateCloudflareR2AccessKeyOutput = z.looseObject({
	secretRotation: rotationsCreateCloudflareR2AccessKeyOutputSecretRotation,
});
const rotationsCreateStripeApiKeyInputParameters = z.strictObject({
	keyName: z.string().min(1).max(80).optional(),
	permissions: z
		.array(
			z.enum([
				'account_link_write',
				'adjustment_read',
				'api_key_write',
				'apple_pay_domain_read',
				'apple_pay_domain_write',
				'application_fee_read',
				'application_fee_write',
				'balance_read',
				'balance_transaction_source_read',
				'billing_analytics_meter_usage_read',
				'billing_clock_read',
				'billing_clock_write',
				'billing_intent_read',
				'billing_meter_event_read',
				'billing_meter_event_write',
				'billing_meter_read',
				'billing_meter_write',
				'billing_profile_read',
				'billing_profile_write',
				'billing_settings_read',
				'billing_settings_write',
				'capital_for_platforms_financing_offer_read',
				'capital_for_platforms_financing_offer_write',
				'capital_for_platforms_financing_summary_read',
				'capital_for_platforms_financing_transaction_read',
				'charge_read',
				'charge_write',
				'checkout_session_read',
				'checkout_session_write',
				'confirmation_token_client_read',
				'confirmation_token_client_write',
				'confirmation_token_read',
				'connected_account_read',
				'connected_account_write',
				'coupon_read',
				'coupon_write',
				'credit_note_read',
				'credit_note_write',
				'customer_portal_read',
				'customer_portal_write',
				'customer_read',
				'customer_session_read',
				'customer_session_write',
				'customer_write',
				'dispute_read',
				'dispute_write',
				'edit_link_write',
				'entitlement_read',
				'event_read',
				'fee_domain_resources_read',
				'file_read',
				'file_write',
				'financial_account_read',
				'inbound_transfer_read',
				'invoice_read',
				'invoice_write',
				'issuing_authorization_read',
				'issuing_authorization_write',
				'issuing_card_read',
				'issuing_card_write',
				'issuing_cardholder_read',
				'issuing_cardholder_write',
				'issuing_credit_ledger_read',
				'issuing_credit_ledger_write',
				'issuing_dispute_read',
				'issuing_dispute_write',
				'issuing_read',
				'issuing_token_network_data_read',
				'issuing_token_read',
				'issuing_token_write',
				'issuing_transaction_read',
				'issuing_transaction_write',
				'issuing_verification_write',
				'issuing_write',
				'mandate_read',
				'mandate_write',
				'order_read',
				'order_write',
				'outbound_payment_read',
				'outbound_transfer_read',
				'payment_intent_read',
				'payment_intent_write',
				'payment_links_read',
				'payment_links_write',
				'payment_method_configurations_read',
				'payment_method_configurations_write',
				'payment_method_domain_read',
				'payment_method_domain_write',
				'payment_method_read',
				'payment_method_write',
				'payment_records_read',
				'payment_records_write',
				'payout_intent_read',
				'payout_read',
				'payout_write',
				'plan_read',
				'plan_write',
				'product_catalog_import_read',
				'product_catalog_import_write',
				'product_read',
				'product_write',
				'promotion_code_read',
				'promotion_code_write',
				'provisioning_account_request_read',
				'provisioning_account_request_write',
				'provisioning_project_read',
				'provisioning_project_write',
				'provisioning_resource_read',
				'provisioning_resource_write',
				'quote_read',
				'quote_write',
				'rate_card_subscription_write',
				'rate_card_write',
				'received_credit_read',
				'received_debit_read',
				'recipient_verification_read',
				'report_runs_and_report_types_read',
				'report_runs_and_report_types_write',
				'review_read',
				'review_write',
				'secret_read',
				'secret_write',
				'setup_intent_read',
				'setup_intent_write',
				'shipping_rate_read',
				'shipping_rate_write',
				'sku_read',
				'sku_write',
				'source_read',
				'source_write',
				'subscription_read',
				'subscription_write',
				'tax_calculations_and_transactions_read',
				'tax_calculations_and_transactions_write',
				'tax_locations_read',
				'tax_locations_write',
				'tax_rate_read',
				'tax_rate_write',
				'tax_settings_read',
				'tax_settings_write',
				'terminal_configuration_read',
				'terminal_configuration_write',
				'terminal_connection_token_write',
				'terminal_location_read',
				'terminal_location_write',
				'terminal_reader_read',
				'terminal_reader_write',
				'token_read',
				'token_write',
				'top_up_read',
				'top_up_write',
				'transaction_read',
				'transfer_read',
				'transfer_write',
				'treasury_transaction_read',
				'usage_record_read',
				'usage_record_write',
				'webhook_read',
				'webhook_write',
			]),
		)
		.min(1)
		.max(159),
});
const rotationsCreateStripeApiKeyInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateStripeApiKeyInputParameters,
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping,
});
const rotationsCreateStripeApiKeyOutputSecretRotationConnection = z.looseObject(
	{ app: z.literal('stripe'), name: z.string(), id: z.string() },
);
const rotationsCreateStripeApiKeyOutputSecretRotationParameters = z.looseObject(
	{
		keyName: z.string().min(1).max(80).optional(),
		permissions: z
			.array(
				z.enum([
					'account_link_write',
					'adjustment_read',
					'api_key_write',
					'apple_pay_domain_read',
					'apple_pay_domain_write',
					'application_fee_read',
					'application_fee_write',
					'balance_read',
					'balance_transaction_source_read',
					'billing_analytics_meter_usage_read',
					'billing_clock_read',
					'billing_clock_write',
					'billing_intent_read',
					'billing_meter_event_read',
					'billing_meter_event_write',
					'billing_meter_read',
					'billing_meter_write',
					'billing_profile_read',
					'billing_profile_write',
					'billing_settings_read',
					'billing_settings_write',
					'capital_for_platforms_financing_offer_read',
					'capital_for_platforms_financing_offer_write',
					'capital_for_platforms_financing_summary_read',
					'capital_for_platforms_financing_transaction_read',
					'charge_read',
					'charge_write',
					'checkout_session_read',
					'checkout_session_write',
					'confirmation_token_client_read',
					'confirmation_token_client_write',
					'confirmation_token_read',
					'connected_account_read',
					'connected_account_write',
					'coupon_read',
					'coupon_write',
					'credit_note_read',
					'credit_note_write',
					'customer_portal_read',
					'customer_portal_write',
					'customer_read',
					'customer_session_read',
					'customer_session_write',
					'customer_write',
					'dispute_read',
					'dispute_write',
					'edit_link_write',
					'entitlement_read',
					'event_read',
					'fee_domain_resources_read',
					'file_read',
					'file_write',
					'financial_account_read',
					'inbound_transfer_read',
					'invoice_read',
					'invoice_write',
					'issuing_authorization_read',
					'issuing_authorization_write',
					'issuing_card_read',
					'issuing_card_write',
					'issuing_cardholder_read',
					'issuing_cardholder_write',
					'issuing_credit_ledger_read',
					'issuing_credit_ledger_write',
					'issuing_dispute_read',
					'issuing_dispute_write',
					'issuing_read',
					'issuing_token_network_data_read',
					'issuing_token_read',
					'issuing_token_write',
					'issuing_transaction_read',
					'issuing_transaction_write',
					'issuing_verification_write',
					'issuing_write',
					'mandate_read',
					'mandate_write',
					'order_read',
					'order_write',
					'outbound_payment_read',
					'outbound_transfer_read',
					'payment_intent_read',
					'payment_intent_write',
					'payment_links_read',
					'payment_links_write',
					'payment_method_configurations_read',
					'payment_method_configurations_write',
					'payment_method_domain_read',
					'payment_method_domain_write',
					'payment_method_read',
					'payment_method_write',
					'payment_records_read',
					'payment_records_write',
					'payout_intent_read',
					'payout_read',
					'payout_write',
					'plan_read',
					'plan_write',
					'product_catalog_import_read',
					'product_catalog_import_write',
					'product_read',
					'product_write',
					'promotion_code_read',
					'promotion_code_write',
					'provisioning_account_request_read',
					'provisioning_account_request_write',
					'provisioning_project_read',
					'provisioning_project_write',
					'provisioning_resource_read',
					'provisioning_resource_write',
					'quote_read',
					'quote_write',
					'rate_card_subscription_write',
					'rate_card_write',
					'received_credit_read',
					'received_debit_read',
					'recipient_verification_read',
					'report_runs_and_report_types_read',
					'report_runs_and_report_types_write',
					'review_read',
					'review_write',
					'secret_read',
					'secret_write',
					'setup_intent_read',
					'setup_intent_write',
					'shipping_rate_read',
					'shipping_rate_write',
					'sku_read',
					'sku_write',
					'source_read',
					'source_write',
					'subscription_read',
					'subscription_write',
					'tax_calculations_and_transactions_read',
					'tax_calculations_and_transactions_write',
					'tax_locations_read',
					'tax_locations_write',
					'tax_rate_read',
					'tax_rate_write',
					'tax_settings_read',
					'tax_settings_write',
					'terminal_configuration_read',
					'terminal_configuration_write',
					'terminal_connection_token_write',
					'terminal_location_read',
					'terminal_location_write',
					'terminal_reader_read',
					'terminal_reader_write',
					'token_read',
					'token_write',
					'top_up_read',
					'top_up_write',
					'transaction_read',
					'transfer_read',
					'transfer_write',
					'treasury_transaction_read',
					'usage_record_read',
					'usage_record_write',
					'webhook_read',
					'webhook_write',
				]),
			)
			.min(1)
			.max(159),
	},
);
const rotationsCreateStripeApiKeyOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateStripeApiKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('stripe-api-key'),
	parameters: rotationsCreateStripeApiKeyOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateOpenRouterApiKeyOutputSecretRotationSecretsMapping,
});
const rotationsCreateStripeApiKeyOutput = z.looseObject({
	secretRotation: rotationsCreateStripeApiKeyOutputSecretRotation,
});
const rotationsCreateGcpServiceAccountKeyInputParameters = z.strictObject({
	serviceAccountEmail: z.email().min(1).max(254),
});
const rotationsCreateGcpServiceAccountKeyInputSecretsMapping = z.strictObject({
	serviceAccountKey: z.string().min(1),
});
const rotationsCreateGcpServiceAccountKeyInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateGcpServiceAccountKeyInputParameters,
	secretsMapping: rotationsCreateGcpServiceAccountKeyInputSecretsMapping,
});
const rotationsCreateGcpServiceAccountKeyOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('gcp'), name: z.string(), id: z.string() });
const rotationsCreateGcpServiceAccountKeyOutputSecretRotationParameters =
	z.looseObject({ serviceAccountEmail: z.string().min(1).max(254) });
const rotationsCreateGcpServiceAccountKeyOutputSecretRotationSecretsMapping =
	z.looseObject({ serviceAccountKey: z.string().min(1) });
const rotationsCreateGcpServiceAccountKeyOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection: rotationsCreateGcpServiceAccountKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('gcp-service-account-key'),
	parameters: rotationsCreateGcpServiceAccountKeyOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreateGcpServiceAccountKeyOutputSecretRotationSecretsMapping,
});
const rotationsCreateGcpServiceAccountKeyOutput = z.looseObject({
	secretRotation: rotationsCreateGcpServiceAccountKeyOutputSecretRotation,
});
const rotationsCreateClickhouseCredentialsInputParameters = z.strictObject({
	username1: z.string().min(1).max(256),
	username2: z.string().min(1).max(256),
});
const rotationsCreateClickhouseCredentialsInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateClickhouseCredentialsInputParameters,
	secretsMapping: rotationsCreatePostgresCredentialsInputSecretsMapping,
});
const rotationsCreateClickhouseCredentialsOutputSecretRotationConnection =
	z.looseObject({
		app: z.literal('clickhouse'),
		name: z.string(),
		id: z.string(),
	});
const rotationsCreateClickhouseCredentialsOutputSecretRotationParameters =
	z.looseObject({
		username1: z.string().min(1).max(256),
		username2: z.string().min(1).max(256),
	});
const rotationsCreateClickhouseCredentialsOutputSecretRotation = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	activeIndex: z.number().optional(),
	folderId: z.string(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	rotationInterval: z.number(),
	rotationStatus: z.string(),
	lastRotationAttemptedAt: z.string(),
	lastRotatedAt: z.string(),
	lastRotationJobId: z.string().nullable().optional(),
	nextRotationAt: z.string().nullable().optional(),
	isLastRotationManual: z.boolean().optional(),
	connection:
		rotationsCreateClickhouseCredentialsOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
	projectId: z.string(),
	folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
	rotateAtUtc:
		rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
	lastRotationMessage: z.string().nullable().optional(),
	type: z.literal('clickhouse-credentials'),
	parameters:
		rotationsCreateClickhouseCredentialsOutputSecretRotationParameters,
	secretsMapping:
		rotationsCreatePostgresCredentialsOutputSecretRotationSecretsMapping,
});
const rotationsCreateClickhouseCredentialsOutput = z.looseObject({
	secretRotation: rotationsCreateClickhouseCredentialsOutputSecretRotation,
});
const rotationsCreateGitlabServiceAccountTokenInputParameters = z.strictObject({
	groupId: z.string().regex(new RegExp('^\\d+$')).min(1).max(20),
	serviceAccountId: z.string().regex(new RegExp('^\\d+$')).min(1).max(20),
	name: z.string().min(1).max(200),
	description: z.string().max(255).optional(),
	scopes: z
		.array(
			z.enum([
				'api',
				'read_api',
				'read_user',
				'read_repository',
				'write_repository',
				'read_registry',
				'write_registry',
				'read_virtual_registry',
				'write_virtual_registry',
				'create_runner',
				'manage_runner',
				'ai_features',
				'k8s_proxy',
				'self_rotate',
			]),
		)
		.min(1),
});
const rotationsCreateGitlabServiceAccountTokenInputSecretsMapping =
	z.strictObject({ tokenId: z.string().min(1), token: z.string().min(1) });
const rotationsCreateGitlabServiceAccountTokenInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().int().min(1).max(180),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateGitlabServiceAccountTokenInputParameters,
	secretsMapping: rotationsCreateGitlabServiceAccountTokenInputSecretsMapping,
});
const rotationsCreateGitlabServiceAccountTokenOutputSecretRotationConnection =
	z.looseObject({ app: z.literal('gitlab'), name: z.string(), id: z.string() });
const rotationsCreateGitlabServiceAccountTokenOutputSecretRotationParameters =
	z.looseObject({
		groupId: z.string().min(1).max(20),
		serviceAccountId: z.string().min(1).max(20),
		name: z.string().min(1).max(200),
		description: z.string().max(255).optional(),
		scopes: z
			.array(
				z.enum([
					'api',
					'read_api',
					'read_user',
					'read_repository',
					'write_repository',
					'read_registry',
					'write_registry',
					'read_virtual_registry',
					'write_virtual_registry',
					'create_runner',
					'manage_runner',
					'ai_features',
					'k8s_proxy',
					'self_rotate',
				]),
			)
			.min(1),
	});
const rotationsCreateGitlabServiceAccountTokenOutputSecretRotationSecretsMapping =
	z.looseObject({ tokenId: z.string().min(1), token: z.string().min(1) });
const rotationsCreateGitlabServiceAccountTokenOutputSecretRotation =
	z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable().optional(),
		isAutoRotationEnabled: z.boolean().optional(),
		activeIndex: z.number().optional(),
		folderId: z.string(),
		connectionId: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		rotationInterval: z.number(),
		rotationStatus: z.string(),
		lastRotationAttemptedAt: z.string(),
		lastRotatedAt: z.string(),
		lastRotationJobId: z.string().nullable().optional(),
		nextRotationAt: z.string().nullable().optional(),
		isLastRotationManual: z.boolean().optional(),
		connection:
			rotationsCreateGitlabServiceAccountTokenOutputSecretRotationConnection,
		environment:
			rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
		projectId: z.string(),
		folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
		rotateAtUtc:
			rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
		lastRotationMessage: z.string().nullable().optional(),
		type: z.literal('gitlab-service-account-token'),
		parameters:
			rotationsCreateGitlabServiceAccountTokenOutputSecretRotationParameters,
		secretsMapping:
			rotationsCreateGitlabServiceAccountTokenOutputSecretRotationSecretsMapping,
	});
const rotationsCreateGitlabServiceAccountTokenOutput = z.looseObject({
	secretRotation: rotationsCreateGitlabServiceAccountTokenOutputSecretRotation,
});
const rotationsCreateGitlabGroupAccessTokenInputParameters = z.strictObject({
	groupId: z.string().regex(new RegExp('^\\d+$')).min(1).max(20),
	name: z.string().min(1).max(200),
	description: z.string().max(255).optional(),
	scopes: z
		.array(
			z.enum([
				'api',
				'read_api',
				'read_user',
				'read_repository',
				'write_repository',
				'read_registry',
				'write_registry',
				'read_virtual_registry',
				'write_virtual_registry',
				'create_runner',
				'manage_runner',
				'ai_features',
				'k8s_proxy',
				'self_rotate',
			]),
		)
		.min(1),
	accessLevel: z
		.union([
			z.literal(10),
			z.literal(15),
			z.literal(20),
			z.literal(25),
			z.literal(30),
			z.literal(40),
			z.literal(50),
		])
		.optional(),
});
const rotationsCreateGitlabGroupAccessTokenInput = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().int().min(1).max(180),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateGitlabGroupAccessTokenInputParameters,
	secretsMapping: rotationsCreateGitlabServiceAccountTokenInputSecretsMapping,
});
const rotationsCreateGitlabGroupAccessTokenOutputSecretRotationParameters =
	z.looseObject({
		groupId: z.string().min(1).max(20),
		name: z.string().min(1).max(200),
		description: z.string().max(255).optional(),
		scopes: z
			.array(
				z.enum([
					'api',
					'read_api',
					'read_user',
					'read_repository',
					'write_repository',
					'read_registry',
					'write_registry',
					'read_virtual_registry',
					'write_virtual_registry',
					'create_runner',
					'manage_runner',
					'ai_features',
					'k8s_proxy',
					'self_rotate',
				]),
			)
			.min(1),
		accessLevel: z
			.union([
				z.literal(10),
				z.literal(15),
				z.literal(20),
				z.literal(25),
				z.literal(30),
				z.literal(40),
				z.literal(50),
			])
			.optional(),
	});
const rotationsCreateGitlabGroupAccessTokenOutputSecretRotation = z.looseObject(
	{
		id: z.string(),
		name: z.string(),
		description: z.string().nullable().optional(),
		isAutoRotationEnabled: z.boolean().optional(),
		activeIndex: z.number().optional(),
		folderId: z.string(),
		connectionId: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		rotationInterval: z.number(),
		rotationStatus: z.string(),
		lastRotationAttemptedAt: z.string(),
		lastRotatedAt: z.string(),
		lastRotationJobId: z.string().nullable().optional(),
		nextRotationAt: z.string().nullable().optional(),
		isLastRotationManual: z.boolean().optional(),
		connection:
			rotationsCreateGitlabServiceAccountTokenOutputSecretRotationConnection,
		environment:
			rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment,
		projectId: z.string(),
		folder: rotationsCreatePostgresCredentialsOutputSecretRotationFolder,
		rotateAtUtc:
			rotationsCreatePostgresCredentialsOutputSecretRotationRotateAtUtc,
		lastRotationMessage: z.string().nullable().optional(),
		type: z.literal('gitlab-group-access-token'),
		parameters:
			rotationsCreateGitlabGroupAccessTokenOutputSecretRotationParameters,
		secretsMapping:
			rotationsCreateGitlabServiceAccountTokenOutputSecretRotationSecretsMapping,
	},
);
const rotationsCreateGitlabGroupAccessTokenOutput = z.looseObject({
	secretRotation: rotationsCreateGitlabGroupAccessTokenOutputSecretRotation,
});
const rotationsCreateArgs = rotationsCreatePostgresCredentialsInput.extend({
	rotationType: z.enum([
		'postgres-credentials',
		'mssql-credentials',
		'mysql-credentials',
		'oracledb-credentials',
	]),
});
const rotationsCreateArgs2 = rotationsCreateAuth0ClientSecretInput.extend({
	rotationType: z.enum(['auth0-client-secret', 'okta-client-secret']),
});
const rotationsCreateArgs3 = rotationsCreateAzureClientSecretInput.extend({
	rotationType: z.enum(['azure-client-secret']),
});
const rotationsCreateArgs4 = rotationsCreateAwsIamUserSecretInput.extend({
	rotationType: z.enum(['aws-iam-user-secret']),
});
const rotationsCreateArgs5 = rotationsCreateLdapPasswordInput.extend({
	rotationType: z.enum(['ldap-password']),
});
const rotationsCreateArgs6 = rotationsCreateRedisCredentialsInput.extend({
	rotationType: z.enum(['redis-credentials']),
});
const rotationsCreateArgs7 = rotationsCreateMongodbCredentialsInput.extend({
	rotationType: z.enum(['mongodb-credentials']),
});
const rotationsCreateArgs8 =
	rotationsCreateDatabricksServicePrincipalSecretInput.extend({
		rotationType: z.enum(['databricks-service-principal-secret']),
	});
const rotationsCreateArgs9 = rotationsCreateUnixLinuxLocalAccountInput.extend({
	rotationType: z.enum(['unix-linux-local-account']),
});
const rotationsCreateArgs10 = rotationsCreateDbtServiceTokenInput.extend({
	rotationType: z.enum(['dbt-service-token']),
});
const rotationsCreateArgs11 = rotationsCreateWindowsLocalAccountInput.extend({
	rotationType: z.enum(['windows-local-account']),
});
const rotationsCreateArgs12 = rotationsCreateOpenRouterApiKeyInput.extend({
	rotationType: z.enum(['open-router-api-key']),
});
const rotationsCreateArgs13 = rotationsCreateLitellmApiKeyInput.extend({
	rotationType: z.enum(['litellm-api-key']),
});
const rotationsCreateArgs14 = rotationsCreateOpenaiServiceAccountInput.extend({
	rotationType: z.enum(['openai-service-account']),
});
const rotationsCreateArgs15 = rotationsCreateHpIloLocalAccountInput.extend({
	rotationType: z.enum(['hp-ilo-local-account']),
});
const rotationsCreateArgs16 = rotationsCreateSupabaseApiKeyInput.extend({
	rotationType: z.enum(['supabase-api-key']),
});
const rotationsCreateArgs17 =
	rotationsCreateSalesforceOauthCredentialsInput.extend({
		rotationType: z.enum(['salesforce-oauth-credentials']),
	});
const rotationsCreateArgs18 =
	rotationsCreateDatadogApplicationKeySecretInput.extend({
		rotationType: z.enum(['datadog-application-key-secret']),
	});
const rotationsCreateArgs19 = rotationsCreateDatadogApiKeyInput.extend({
	rotationType: z.enum(['datadog-api-key']),
});
const rotationsCreateArgs20 = rotationsCreateConvexAccessKeyInput.extend({
	rotationType: z.enum(['convex-access-key']),
});
const rotationsCreateArgs21 = rotationsCreateFireworksApiKeyInput.extend({
	rotationType: z.enum(['fireworks-api-key']),
});
const rotationsCreateArgs22 = rotationsCreateSnowflakeUserKeyPairInput.extend({
	rotationType: z.enum(['snowflake-user-key-pair']),
});
const rotationsCreateArgs23 = rotationsCreateCloudflareApiTokenInput.extend({
	rotationType: z.enum(['cloudflare-api-token']),
});
const rotationsCreateArgs24 = rotationsCreateCloudflareR2AccessKeyInput.extend({
	rotationType: z.enum(['cloudflare-r2-access-key']),
});
const rotationsCreateArgs25 = rotationsCreateStripeApiKeyInput.extend({
	rotationType: z.enum(['stripe-api-key']),
});
const rotationsCreateArgs26 = rotationsCreateGcpServiceAccountKeyInput.extend({
	rotationType: z.enum(['gcp-service-account-key']),
});
const rotationsCreateArgs27 = rotationsCreateClickhouseCredentialsInput.extend({
	rotationType: z.enum(['clickhouse-credentials']),
});
const rotationsCreateArgs28 =
	rotationsCreateGitlabServiceAccountTokenInput.extend({
		rotationType: z.enum(['gitlab-service-account-token']),
	});
const rotationsCreateArgs29 = rotationsCreateGitlabGroupAccessTokenInput.extend(
	{ rotationType: z.enum(['gitlab-group-access-token']) },
);
const rotationsCreateForm = z.strictObject({
	name: z.string().min(1).max(64),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: z.record(z.string(), unspecifiedValue),
	secretsMapping: z.record(z.string(), unspecifiedValue),
	temporaryParameters: z.record(z.string(), unspecifiedValue).optional(),
	rotationType: z.enum([
		'postgres-credentials',
		'mssql-credentials',
		'mysql-credentials',
		'oracledb-credentials',
		'auth0-client-secret',
		'azure-client-secret',
		'aws-iam-user-secret',
		'ldap-password',
		'okta-client-secret',
		'redis-credentials',
		'mongodb-credentials',
		'databricks-service-principal-secret',
		'unix-linux-local-account',
		'dbt-service-token',
		'windows-local-account',
		'open-router-api-key',
		'litellm-api-key',
		'openai-service-account',
		'hp-ilo-local-account',
		'supabase-api-key',
		'salesforce-oauth-credentials',
		'datadog-application-key-secret',
		'datadog-api-key',
		'convex-access-key',
		'fireworks-api-key',
		'snowflake-user-key-pair',
		'cloudflare-api-token',
		'cloudflare-r2-access-key',
		'stripe-api-key',
		'gcp-service-account-key',
		'clickhouse-credentials',
		'gitlab-service-account-token',
		'gitlab-group-access-token',
	]),
});
const rotationsDeletePostgresCredentialsInput = z.strictObject({
	deleteSecrets: z.boolean().optional(),
	revokeGeneratedCredentials: z.boolean().optional(),
	rotationId: z.uuid(),
});
const rotationsDeleteArgs = rotationsDeletePostgresCredentialsInput.extend({
	rotationType: z.enum([
		'postgres-credentials',
		'mssql-credentials',
		'mysql-credentials',
		'oracledb-credentials',
		'auth0-client-secret',
		'azure-client-secret',
		'aws-iam-user-secret',
		'ldap-password',
		'okta-client-secret',
		'redis-credentials',
		'mongodb-credentials',
		'databricks-service-principal-secret',
		'unix-linux-local-account',
		'dbt-service-token',
		'windows-local-account',
		'open-router-api-key',
		'litellm-api-key',
		'openai-service-account',
		'hp-ilo-local-account',
		'supabase-api-key',
		'salesforce-oauth-credentials',
		'datadog-application-key-secret',
		'datadog-api-key',
		'convex-access-key',
		'fireworks-api-key',
		'snowflake-user-key-pair',
		'cloudflare-api-token',
		'cloudflare-r2-access-key',
		'stripe-api-key',
		'gcp-service-account-key',
		'clickhouse-credentials',
		'gitlab-service-account-token',
		'gitlab-group-access-token',
	]),
});
const rotationsGetByNamePostgresCredentialsInput = z.strictObject({
	projectId: z.string().min(1),
	secretPath: z.string().min(1),
	environment: z.string().min(1),
	rotationName: pathSegment.pipe(z.string().min(1)),
});
const rotationsGetByNameArgs =
	rotationsGetByNamePostgresCredentialsInput.extend({
		rotationType: z.enum([
			'postgres-credentials',
			'mssql-credentials',
			'mysql-credentials',
			'oracledb-credentials',
			'auth0-client-secret',
			'azure-client-secret',
			'aws-iam-user-secret',
			'ldap-password',
			'okta-client-secret',
			'redis-credentials',
			'mongodb-credentials',
			'databricks-service-principal-secret',
			'unix-linux-local-account',
			'dbt-service-token',
			'windows-local-account',
			'open-router-api-key',
			'litellm-api-key',
			'openai-service-account',
			'hp-ilo-local-account',
			'supabase-api-key',
			'salesforce-oauth-credentials',
			'datadog-application-key-secret',
			'datadog-api-key',
			'convex-access-key',
			'fireworks-api-key',
			'snowflake-user-key-pair',
			'cloudflare-api-token',
			'cloudflare-r2-access-key',
			'stripe-api-key',
			'gcp-service-account-key',
			'clickhouse-credentials',
			'gitlab-service-account-token',
			'gitlab-group-access-token',
		]),
	});
const rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem =
	z.looseObject({ username: z.string(), password: z.string() });
const rotationsGetGeneratedCredentialsPostgresCredentialsOutput = z.looseObject(
	{
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('postgres-credentials'),
	},
);
const rotationsGetGeneratedCredentialsMssqlCredentialsOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('mssql-credentials'),
});
const rotationsGetGeneratedCredentialsMysqlCredentialsOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('mysql-credentials'),
});
const rotationsGetGeneratedCredentialsOracledbCredentialsOutput = z.looseObject(
	{
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('oracledb-credentials'),
	},
);
const rotationsGetGeneratedCredentialsAuth0ClientSecretOutputGeneratedCredentialsItem =
	z.looseObject({ clientId: z.string(), clientSecret: z.string() });
const rotationsGetGeneratedCredentialsAuth0ClientSecretOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsAuth0ClientSecretOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('auth0-client-secret'),
});
const rotationsGetGeneratedCredentialsAzureClientSecretOutputGeneratedCredentialsItem =
	z.looseObject({
		clientId: z.string(),
		clientSecret: z.string(),
		keyId: z.string(),
	});
const rotationsGetGeneratedCredentialsAzureClientSecretOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsAzureClientSecretOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('azure-client-secret'),
});
const rotationsGetGeneratedCredentialsAwsIamUserSecretOutputGeneratedCredentialsItem =
	z.looseObject({ accessKeyId: z.string(), secretAccessKey: z.string() });
const rotationsGetGeneratedCredentialsAwsIamUserSecretOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsAwsIamUserSecretOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('aws-iam-user-secret'),
});
const rotationsGetGeneratedCredentialsLdapPasswordOutputGeneratedCredentialsItem =
	z.looseObject({ dn: z.string(), password: z.string() });
const rotationsGetGeneratedCredentialsLdapPasswordOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsLdapPasswordOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('ldap-password'),
});
const rotationsGetGeneratedCredentialsOktaClientSecretOutputGeneratedCredentialsItem =
	z.looseObject({
		clientId: z.string(),
		clientSecret: z.string(),
		secretId: z.string(),
	});
const rotationsGetGeneratedCredentialsOktaClientSecretOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsOktaClientSecretOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('okta-client-secret'),
});
const rotationsGetGeneratedCredentialsRedisCredentialsOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('redis-credentials'),
});
const rotationsGetGeneratedCredentialsMongodbCredentialsOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('mongodb-credentials'),
});
const rotationsGetGeneratedCredentialsDatabricksServicePrincipalSecretOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsOktaClientSecretOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('databricks-service-principal-secret'),
	});
const rotationsGetGeneratedCredentialsUnixLinuxLocalAccountOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('unix-linux-local-account'),
	});
const rotationsGetGeneratedCredentialsDbtServiceTokenOutputGeneratedCredentialsItem =
	z.looseObject({
		serviceToken: z.string(),
		tokenId: z.number(),
		tokenName: z.string(),
	});
const rotationsGetGeneratedCredentialsDbtServiceTokenOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsDbtServiceTokenOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('dbt-service-token'),
});
const rotationsGetGeneratedCredentialsWindowsLocalAccountOutput = z.looseObject(
	{
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('windows-local-account'),
	},
);
const rotationsGetGeneratedCredentialsOpenRouterApiKeyOutputGeneratedCredentialsItem =
	z.looseObject({ apiKey: z.string(), keyHash: z.string() });
const rotationsGetGeneratedCredentialsOpenRouterApiKeyOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsOpenRouterApiKeyOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('open-router-api-key'),
});
const rotationsGetGeneratedCredentialsLitellmApiKeyOutputGeneratedCredentialsItem =
	z.looseObject({ apiKey: z.string() });
const rotationsGetGeneratedCredentialsLitellmApiKeyOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsLitellmApiKeyOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('litellm-api-key'),
});
const rotationsGetGeneratedCredentialsOpenaiServiceAccountOutputGeneratedCredentialsItem =
	z.looseObject({ apiKey: z.string(), serviceAccountId: z.string() });
const rotationsGetGeneratedCredentialsOpenaiServiceAccountOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsOpenaiServiceAccountOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('openai-service-account'),
	});
const rotationsGetGeneratedCredentialsHpIloLocalAccountOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('hp-ilo-local-account'),
});
const rotationsGetGeneratedCredentialsSupabaseApiKeyOutputGeneratedCredentialsItem =
	z.looseObject({ apiKey: z.string(), keyId: z.string() });
const rotationsGetGeneratedCredentialsSupabaseApiKeyOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsSupabaseApiKeyOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('supabase-api-key'),
});
const rotationsGetGeneratedCredentialsSalesforceOauthCredentialsOutputGeneratedCredentialsItem =
	z.looseObject({
		consumerKey: z.string(),
		consumerSecret: z.string(),
		stagedCredentialUrl: z.string(),
	});
const rotationsGetGeneratedCredentialsSalesforceOauthCredentialsOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsSalesforceOauthCredentialsOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('salesforce-oauth-credentials'),
	});
const rotationsGetGeneratedCredentialsDatadogApplicationKeySecretOutputGeneratedCredentialsItem =
	z.looseObject({ applicationKeyId: z.string(), applicationKey: z.string() });
const rotationsGetGeneratedCredentialsDatadogApplicationKeySecretOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsDatadogApplicationKeySecretOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('datadog-application-key-secret'),
	});
const rotationsGetGeneratedCredentialsDatadogApiKeyOutputGeneratedCredentialsItem =
	z.looseObject({ apiKeyId: z.string(), apiKey: z.string() });
const rotationsGetGeneratedCredentialsDatadogApiKeyOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsDatadogApiKeyOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('datadog-api-key'),
});
const rotationsGetGeneratedCredentialsConvexAccessKeyOutputGeneratedCredentialsItem =
	z.looseObject({ accessKeyId: z.string(), accessKey: z.string() });
const rotationsGetGeneratedCredentialsConvexAccessKeyOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsConvexAccessKeyOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('convex-access-key'),
});
const rotationsGetGeneratedCredentialsFireworksApiKeyOutputGeneratedCredentialsItem =
	z.looseObject({ keyId: z.string(), apiKey: z.string() });
const rotationsGetGeneratedCredentialsFireworksApiKeyOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsFireworksApiKeyOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('fireworks-api-key'),
});
const rotationsGetGeneratedCredentialsSnowflakeUserKeyPairOutputGeneratedCredentialsItem =
	z.looseObject({ privateKey: z.string(), publicKey: z.string() });
const rotationsGetGeneratedCredentialsSnowflakeUserKeyPairOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsSnowflakeUserKeyPairOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('snowflake-user-key-pair'),
	});
const rotationsGetGeneratedCredentialsCloudflareApiTokenOutputGeneratedCredentialsItem =
	z.looseObject({ tokenId: z.string(), apiToken: z.string() });
const rotationsGetGeneratedCredentialsCloudflareApiTokenOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsCloudflareApiTokenOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('cloudflare-api-token'),
});
const rotationsGetGeneratedCredentialsCloudflareR2AccessKeyOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsAwsIamUserSecretOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('cloudflare-r2-access-key'),
	});
const rotationsGetGeneratedCredentialsStripeApiKeyOutput = z.looseObject({
	generatedCredentials: z
		.array(
			rotationsGetGeneratedCredentialsFireworksApiKeyOutputGeneratedCredentialsItem,
		)
		.min(1)
		.max(2),
	activeIndex: z.number(),
	rotationId: z.string(),
	type: z.literal('stripe-api-key'),
});
const rotationsGetGeneratedCredentialsGcpServiceAccountKeyOutputGeneratedCredentialsItem =
	z.looseObject({ keyId: z.string(), serviceAccountKey: z.string() });
const rotationsGetGeneratedCredentialsGcpServiceAccountKeyOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsGcpServiceAccountKeyOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('gcp-service-account-key'),
	});
const rotationsGetGeneratedCredentialsClickhouseCredentialsOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('clickhouse-credentials'),
	});
const rotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItemSettings =
	z.looseObject({
		name: z.string(),
		description: z.string().optional(),
		scopes: z.array(z.string()),
		accessLevel: z.number().optional(),
	});
const rotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItem =
	z.looseObject({
		tokenId: z.string(),
		token: z.string(),
		settings:
			rotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItemSettings.optional(),
		instanceUrl: z.string().optional(),
	});
const rotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('gitlab-service-account-token'),
	});
const rotationsGetGeneratedCredentialsGitlabGroupAccessTokenOutput =
	z.looseObject({
		generatedCredentials: z
			.array(
				rotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutputGeneratedCredentialsItem,
			)
			.min(1)
			.max(2),
		activeIndex: z.number(),
		rotationId: z.string(),
		type: z.literal('gitlab-group-access-token'),
	});
const rotationsListInput = z.strictObject({ projectId: z.string().min(1) });
const rotationsListOutputSecretRotationsItem = z.union([
	rotationsCreatePostgresCredentialsOutputSecretRotation,
	rotationsCreateMssqlCredentialsOutputSecretRotation,
	rotationsCreateMysqlCredentialsOutputSecretRotation,
	rotationsCreateOracledbCredentialsOutputSecretRotation,
	rotationsCreateAuth0ClientSecretOutputSecretRotation,
	rotationsCreateAzureClientSecretOutputSecretRotation,
	rotationsCreateLdapPasswordOutputSecretRotation,
	rotationsCreateAwsIamUserSecretOutputSecretRotation,
	rotationsCreateOktaClientSecretOutputSecretRotation,
	rotationsCreateRedisCredentialsOutputSecretRotation,
	rotationsCreateMongodbCredentialsOutputSecretRotation,
	rotationsCreateDatabricksServicePrincipalSecretOutputSecretRotation,
	rotationsCreateUnixLinuxLocalAccountOutputSecretRotation,
	rotationsCreateDbtServiceTokenOutputSecretRotation,
	rotationsCreateWindowsLocalAccountOutputSecretRotation,
	rotationsCreateOpenRouterApiKeyOutputSecretRotation,
	rotationsCreateLitellmApiKeyOutputSecretRotation,
	rotationsCreateOpenaiServiceAccountOutputSecretRotation,
	rotationsCreateHpIloLocalAccountOutputSecretRotation,
	rotationsCreateSupabaseApiKeyOutputSecretRotation,
	rotationsCreateSalesforceOauthCredentialsOutputSecretRotation,
	rotationsCreateDatadogApplicationKeySecretOutputSecretRotation,
	rotationsCreateDatadogApiKeyOutputSecretRotation,
	rotationsCreateConvexAccessKeyOutputSecretRotation,
	rotationsCreateFireworksApiKeyOutputSecretRotation,
	rotationsCreateSnowflakeUserKeyPairOutputSecretRotation,
	rotationsCreateCloudflareApiTokenOutputSecretRotation,
	rotationsCreateCloudflareR2AccessKeyOutputSecretRotation,
	rotationsCreateStripeApiKeyOutputSecretRotation,
	rotationsCreateGcpServiceAccountKeyOutputSecretRotation,
	rotationsCreateClickhouseCredentialsOutputSecretRotation,
	rotationsCreateGitlabServiceAccountTokenOutputSecretRotation,
	rotationsCreateGitlabGroupAccessTokenOutputSecretRotation,
]);
const rotationsListOutput = z.looseObject({
	secretRotations: z.array(rotationsListOutputSecretRotationsItem),
});
const rotationsListByProviderPostgresCredentialsOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreatePostgresCredentialsOutputSecretRotation,
	),
});
const rotationsListByProviderMssqlCredentialsOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateMssqlCredentialsOutputSecretRotation),
});
const rotationsListByProviderMysqlCredentialsOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateMysqlCredentialsOutputSecretRotation),
});
const rotationsListByProviderOracledbCredentialsOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateOracledbCredentialsOutputSecretRotation,
	),
});
const rotationsListByProviderAuth0ClientSecretOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateAuth0ClientSecretOutputSecretRotation,
	),
});
const rotationsListByProviderAzureClientSecretOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateAzureClientSecretOutputSecretRotation,
	),
});
const rotationsListByProviderAwsIamUserSecretOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateAwsIamUserSecretOutputSecretRotation),
});
const rotationsListByProviderLdapPasswordOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateLdapPasswordOutputSecretRotation),
});
const rotationsListByProviderOktaClientSecretOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateOktaClientSecretOutputSecretRotation),
});
const rotationsListByProviderRedisCredentialsOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateRedisCredentialsOutputSecretRotation),
});
const rotationsListByProviderMongodbCredentialsOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateMongodbCredentialsOutputSecretRotation,
	),
});
const rotationsListByProviderDatabricksServicePrincipalSecretOutput =
	z.looseObject({
		secretRotations: z.array(
			rotationsCreateDatabricksServicePrincipalSecretOutputSecretRotation,
		),
	});
const rotationsListByProviderUnixLinuxLocalAccountOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateUnixLinuxLocalAccountOutputSecretRotation,
	),
});
const rotationsListByProviderDbtServiceTokenOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateDbtServiceTokenOutputSecretRotation),
});
const rotationsListByProviderWindowsLocalAccountOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateWindowsLocalAccountOutputSecretRotation,
	),
});
const rotationsListByProviderOpenRouterApiKeyOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateOpenRouterApiKeyOutputSecretRotation),
});
const rotationsListByProviderLitellmApiKeyOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateLitellmApiKeyOutputSecretRotation),
});
const rotationsListByProviderOpenaiServiceAccountOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateOpenaiServiceAccountOutputSecretRotation,
	),
});
const rotationsListByProviderHpIloLocalAccountOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateHpIloLocalAccountOutputSecretRotation,
	),
});
const rotationsListByProviderSupabaseApiKeyOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateSupabaseApiKeyOutputSecretRotation),
});
const rotationsListByProviderSalesforceOauthCredentialsOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateSalesforceOauthCredentialsOutputSecretRotation,
	),
});
const rotationsListByProviderDatadogApplicationKeySecretOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateDatadogApplicationKeySecretOutputSecretRotation,
	),
});
const rotationsListByProviderDatadogApiKeyOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateDatadogApiKeyOutputSecretRotation),
});
const rotationsListByProviderConvexAccessKeyOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateConvexAccessKeyOutputSecretRotation),
});
const rotationsListByProviderFireworksApiKeyOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateFireworksApiKeyOutputSecretRotation),
});
const rotationsListByProviderSnowflakeUserKeyPairOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateSnowflakeUserKeyPairOutputSecretRotation,
	),
});
const rotationsListByProviderCloudflareApiTokenOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateCloudflareApiTokenOutputSecretRotation,
	),
});
const rotationsListByProviderCloudflareR2AccessKeyOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateCloudflareR2AccessKeyOutputSecretRotation,
	),
});
const rotationsListByProviderStripeApiKeyOutput = z.looseObject({
	secretRotations: z.array(rotationsCreateStripeApiKeyOutputSecretRotation),
});
const rotationsListByProviderGcpServiceAccountKeyOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateGcpServiceAccountKeyOutputSecretRotation,
	),
});
const rotationsListByProviderClickhouseCredentialsOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateClickhouseCredentialsOutputSecretRotation,
	),
});
const rotationsListByProviderGitlabServiceAccountTokenOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateGitlabServiceAccountTokenOutputSecretRotation,
	),
});
const rotationsListByProviderGitlabGroupAccessTokenOutput = z.looseObject({
	secretRotations: z.array(
		rotationsCreateGitlabGroupAccessTokenOutputSecretRotation,
	),
});
const rotationsListByProviderArgs = rotationsListInput.extend({
	rotationType: z.enum([
		'postgres-credentials',
		'mssql-credentials',
		'mysql-credentials',
		'oracledb-credentials',
		'auth0-client-secret',
		'azure-client-secret',
		'aws-iam-user-secret',
		'ldap-password',
		'okta-client-secret',
		'redis-credentials',
		'mongodb-credentials',
		'databricks-service-principal-secret',
		'unix-linux-local-account',
		'dbt-service-token',
		'windows-local-account',
		'open-router-api-key',
		'litellm-api-key',
		'openai-service-account',
		'hp-ilo-local-account',
		'supabase-api-key',
		'salesforce-oauth-credentials',
		'datadog-application-key-secret',
		'datadog-api-key',
		'convex-access-key',
		'fireworks-api-key',
		'snowflake-user-key-pair',
		'cloudflare-api-token',
		'cloudflare-r2-access-key',
		'stripe-api-key',
		'gcp-service-account-key',
		'clickhouse-credentials',
		'gitlab-service-account-token',
		'gitlab-group-access-token',
	]),
});
const rotationsListOptionsInput = z.strictObject({});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant1Template =
	z.looseObject({
		createUserStatement: z.string(),
		rotationStatement: z.string(),
		secretsMapping:
			rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant1 =
	z.looseObject({
		name: z.literal('PostgreSQL Credentials'),
		connection: z.literal('postgres'),
		type: z.literal('postgres-credentials'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant1Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant2 =
	z.looseObject({
		name: z.literal('Microsoft SQL Server Credentials'),
		connection: z.literal('mssql'),
		type: z.literal('mssql-credentials'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant1Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant3 =
	z.looseObject({
		name: z.literal('MySQL Credentials'),
		connection: z.literal('mysql'),
		type: z.literal('mysql-credentials'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant1Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant4 =
	z.looseObject({
		name: z.literal('OracleDB Credentials'),
		connection: z.literal('oracledb'),
		type: z.literal('oracledb-credentials'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant1Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant5Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsAuth0ClientSecretOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant5 =
	z.looseObject({
		name: z.literal('Auth0 Client Secret'),
		connection: z.literal('auth0'),
		type: z.literal('auth0-client-secret'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant5Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant6 =
	z.looseObject({
		name: z.literal('Azure Client Secret'),
		connection: z.literal('azure-client-secrets'),
		type: z.literal('azure-client-secret'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant5Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant7Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsAwsIamUserSecretOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant7 =
	z.looseObject({
		name: z.literal('AWS IAM User Secret'),
		connection: z.literal('aws'),
		type: z.literal('aws-iam-user-secret'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant7Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant8Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsLdapPasswordOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant8 =
	z.looseObject({
		name: z.literal('LDAP Password'),
		connection: z.literal('ldap'),
		type: z.literal('ldap-password'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant8Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant9 =
	z.looseObject({
		name: z.literal('Okta Client Secret'),
		connection: z.literal('okta'),
		type: z.literal('okta-client-secret'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant5Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant10Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant10 =
	z.looseObject({
		name: z.literal('Redis Credentials'),
		connection: z.literal('redis'),
		type: z.literal('redis-credentials'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant10Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant11Template =
	z.looseObject({
		createUserStatement: z.string(),
		secretsMapping:
			rotationsGetGeneratedCredentialsPostgresCredentialsOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant11 =
	z.looseObject({
		name: z.literal('MongoDB Credentials'),
		connection: z.literal('mongodb'),
		type: z.literal('mongodb-credentials'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant11Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant12 =
	z.looseObject({
		name: z.literal('Databricks Service Principal Secret'),
		connection: z.literal('databricks'),
		type: z.literal('databricks-service-principal-secret'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant5Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant13 =
	z.looseObject({
		name: z.literal('Unix/Linux Local Account'),
		connection: z.literal('ssh'),
		type: z.literal('unix-linux-local-account'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant10Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant14TemplateSecretsMapping =
	z.looseObject({ serviceToken: z.string() });
const rotationsListOptionsOutputSecretRotationOptionsItemVariant14Template =
	z.looseObject({
		secretsMapping:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant14TemplateSecretsMapping,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant14 =
	z.looseObject({
		name: z.literal('DBT Service Token'),
		connection: z.literal('dbt'),
		type: z.literal('dbt-service-token'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant14Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant15 =
	z.looseObject({
		name: z.literal('Windows Local Account'),
		connection: z.literal('smb'),
		type: z.literal('windows-local-account'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant10Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant16Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsLitellmApiKeyOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant16 =
	z.looseObject({
		name: z.literal('OpenRouter API Key'),
		connection: z.literal('open-router'),
		type: z.literal('open-router-api-key'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant16Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant17 =
	z.looseObject({
		name: z.literal('LiteLLM API Key'),
		connection: z.literal('litellm'),
		type: z.literal('litellm-api-key'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant16Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant18 =
	z.looseObject({
		name: z.literal('OpenAI Service Account'),
		connection: z.literal('openai'),
		type: z.literal('openai-service-account'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant16Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant19 =
	z.looseObject({
		name: z.literal('HP iLO Local Account'),
		connection: z.literal('ssh'),
		additionalConnections: z
			.array(
				z.enum([
					'github',
					'github-radar',
					'aws',
					'databricks',
					'gcp',
					'azure-key-vault',
					'azure-app-configuration',
					'azure-client-secrets',
					'azure-devops',
					'azure-adcs',
					'adcs',
					'azure-dns',
					'humanitec',
					'terraform-cloud',
					'vercel',
					'postgres',
					'mssql',
					'mysql',
					'camunda',
					'windmill',
					'auth0',
					'hashicorp-vault',
					'ldap',
					'teamcity',
					'oci',
					'oracledb',
					'1password',
					'heroku',
					'render',
					'flyio',
					'trigger-dev',
					'gitlab',
					'cloudflare',
					'dns-made-easy',
					'ultradns',
					'zabbix',
					'railway',
					'bitbucket',
					'checkly',
					'supabase',
					'digital-ocean',
					'netlify',
					'okta',
					'redis',
					'mongodb',
					'laravel-forge',
					'chef',
					'northflank',
					'octopus-deploy',
					'ssh',
					'dbt',
					'smb',
					'winrm',
					'open-router',
					'openai',
					'circleci',
					'azure-entra-id',
					'venafi',
					'venafi-tpp',
					'external-infisical',
					'doppler',
					'netscaler',
					'palo-alto-networks',
					'anthropic',
					'ovh',
					'devin',
					'ona',
					'digicert',
					'travis-ci',
					'salesforce',
					'snowflake',
					'datadog',
					'f5-big-ip',
					'godaddy',
					'convex',
					'rundeck',
					'portainer',
					'hasura-cloud',
					'qovery',
					'cloud-66',
					'litellm',
					'fireworks',
					'kemp-loadmaster',
					'imperva',
					'microsoft-intune',
					'nutanix-prism-central',
					'powerdns',
					'spacelift',
					'daytona',
					'stripe',
					'keeper',
					'redfish',
					'servicenow',
					's3-compatible',
					'azure-blob-storage',
					'jira',
					'clickhouse',
					'incident-io',
					'sentinelone',
					'linear',
					'jenkins',
					'coolify',
					'buildkite',
					'rfc2136',
				]),
			)
			.optional(),
		type: z.literal('hp-ilo-local-account'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant10Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant20 =
	z.looseObject({
		name: z.literal('Supabase API Key'),
		connection: z.literal('supabase'),
		type: z.literal('supabase-api-key'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant16Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant21TemplateSecretsMapping =
	z.looseObject({ consumerKey: z.string(), consumerSecret: z.string() });
const rotationsListOptionsOutputSecretRotationOptionsItemVariant21Template =
	z.looseObject({
		secretsMapping:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant21TemplateSecretsMapping,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant21 =
	z.looseObject({
		name: z.literal('Salesforce OAuth Credentials'),
		connection: z.literal('salesforce'),
		type: z.literal('salesforce-oauth-credentials'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant21Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant22Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsDatadogApplicationKeySecretOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant22 =
	z.looseObject({
		name: z.literal('Datadog Application Key Secret'),
		connection: z.literal('datadog'),
		type: z.literal('datadog-application-key-secret'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant22Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant23Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsDatadogApiKeyOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant23 =
	z.looseObject({
		name: z.literal('Datadog API Key'),
		connection: z.literal('datadog'),
		type: z.literal('datadog-api-key'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant23Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant24TemplateSecretsMapping =
	z.looseObject({ accessKey: z.string() });
const rotationsListOptionsOutputSecretRotationOptionsItemVariant24Template =
	z.looseObject({
		secretsMapping:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant24TemplateSecretsMapping,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant24 =
	z.looseObject({
		name: z.literal('Convex Access Key'),
		connection: z.literal('convex'),
		type: z.literal('convex-access-key'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant24Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant25 =
	z.looseObject({
		name: z.literal('Fireworks Secret'),
		connection: z.literal('fireworks'),
		type: z.literal('fireworks-api-key'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant16Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant26Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsSnowflakeUserKeyPairOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant26 =
	z.looseObject({
		name: z.literal('Snowflake User Key Pair'),
		connection: z.literal('snowflake'),
		type: z.literal('snowflake-user-key-pair'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant26Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant27Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsCloudflareApiTokenOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant27 =
	z.looseObject({
		name: z.literal('Cloudflare API Token'),
		connection: z.literal('cloudflare'),
		type: z.literal('cloudflare-api-token'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant27Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant28TemplateParameters =
	z.looseObject({ accessLevel: z.enum(['object-read', 'object-read-write']) });
const rotationsListOptionsOutputSecretRotationOptionsItemVariant28Template =
	z.looseObject({
		parameters:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant28TemplateParameters,
		secretsMapping:
			rotationsGetGeneratedCredentialsAwsIamUserSecretOutputGeneratedCredentialsItem,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant28 =
	z.looseObject({
		name: z.literal('Cloudflare R2 Access Key'),
		connection: z.literal('cloudflare'),
		type: z.literal('cloudflare-r2-access-key'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant28Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant29TemplatePermissionGroupsItemResourcesItem =
	z.looseObject({
		name: z.string(),
		read: z.string().optional(),
		write: z.string().optional(),
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant29TemplatePermissionGroupsItem =
	z.looseObject({
		name: z.string(),
		resources: z.array(
			rotationsListOptionsOutputSecretRotationOptionsItemVariant29TemplatePermissionGroupsItemResourcesItem,
		),
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant29Template =
	z.looseObject({
		secretsMapping:
			rotationsGetGeneratedCredentialsLitellmApiKeyOutputGeneratedCredentialsItem,
		permissionGroups: z.array(
			rotationsListOptionsOutputSecretRotationOptionsItemVariant29TemplatePermissionGroupsItem,
		),
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant29 =
	z.looseObject({
		name: z.literal('Stripe API Key'),
		connection: z.literal('stripe'),
		type: z.literal('stripe-api-key'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant29Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant30TemplateSecretsMapping =
	z.looseObject({ serviceAccountKey: z.string() });
const rotationsListOptionsOutputSecretRotationOptionsItemVariant30Template =
	z.looseObject({
		secretsMapping:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant30TemplateSecretsMapping,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant30 =
	z.looseObject({
		name: z.literal('GCP Service Account Key'),
		connection: z.literal('gcp'),
		type: z.literal('gcp-service-account-key'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant30Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant31 =
	z.looseObject({
		name: z.literal('ClickHouse Credentials'),
		connection: z.literal('clickhouse'),
		type: z.literal('clickhouse-credentials'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant11Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant32TemplateSecretsMapping =
	z.looseObject({ tokenId: z.string(), token: z.string() });
const rotationsListOptionsOutputSecretRotationOptionsItemVariant32Template =
	z.looseObject({
		secretsMapping:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant32TemplateSecretsMapping,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant32 =
	z.looseObject({
		name: z.literal('GitLab Service Account Token'),
		connection: z.literal('gitlab'),
		type: z.literal('gitlab-service-account-token'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant32Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItemVariant33 =
	z.looseObject({
		name: z.literal('GitLab Group Access Token'),
		connection: z.literal('gitlab'),
		type: z.literal('gitlab-group-access-token'),
		template:
			rotationsListOptionsOutputSecretRotationOptionsItemVariant32Template,
	});
const rotationsListOptionsOutputSecretRotationOptionsItem = z.union([
	rotationsListOptionsOutputSecretRotationOptionsItemVariant1,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant2,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant3,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant4,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant5,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant6,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant7,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant8,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant9,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant10,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant11,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant12,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant13,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant14,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant15,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant16,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant17,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant18,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant19,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant20,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant21,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant22,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant23,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant24,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant25,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant26,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant27,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant28,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant29,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant30,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant31,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant32,
	rotationsListOptionsOutputSecretRotationOptionsItemVariant33,
]);
const rotationsListOptionsOutput = z.looseObject({
	secretRotationOptions: z.array(
		rotationsListOptionsOutputSecretRotationOptionsItem,
	),
});
const rotationsMovePostgresCredentialsInput = z.strictObject({
	rotationId: z.uuid(),
	destinationEnvironment: z.string().min(1),
	destinationSecretPath: z.string().min(1),
	overwriteDestination: z.boolean().optional(),
});
const rotationsMoveArgs = rotationsMovePostgresCredentialsInput.extend({
	rotationType: z.enum([
		'postgres-credentials',
		'mssql-credentials',
		'mysql-credentials',
		'oracledb-credentials',
		'auth0-client-secret',
		'azure-client-secret',
		'aws-iam-user-secret',
		'ldap-password',
		'okta-client-secret',
		'redis-credentials',
		'mongodb-credentials',
		'databricks-service-principal-secret',
		'unix-linux-local-account',
		'dbt-service-token',
		'windows-local-account',
		'open-router-api-key',
		'litellm-api-key',
		'openai-service-account',
		'hp-ilo-local-account',
		'supabase-api-key',
		'salesforce-oauth-credentials',
		'datadog-application-key-secret',
		'datadog-api-key',
		'convex-access-key',
		'fireworks-api-key',
		'snowflake-user-key-pair',
		'cloudflare-api-token',
		'cloudflare-r2-access-key',
		'stripe-api-key',
		'gcp-service-account-key',
		'clickhouse-credentials',
		'gitlab-service-account-token',
		'gitlab-group-access-token',
	]),
});
const rotationsReconcileUnixLinuxLocalAccountOutput = z.looseObject({
	message: z.string(),
	reconciled: z.boolean(),
	secretRotation: rotationsCreateUnixLinuxLocalAccountOutputSecretRotation,
});
const rotationsReconcileWindowsLocalAccountOutput = z.looseObject({
	message: z.string(),
	reconciled: z.boolean(),
	secretRotation: rotationsCreateWindowsLocalAccountOutputSecretRotation,
});
const rotationsReconcileHpIloLocalAccountOutput = z.looseObject({
	message: z.string(),
	reconciled: z.boolean(),
	secretRotation: rotationsCreateHpIloLocalAccountOutputSecretRotation,
});
const rotationsReconcileArgs =
	rotationsCheckCredentialsPostgresCredentialsInput.extend({
		rotationType: z.enum([
			'unix-linux-local-account',
			'windows-local-account',
			'hp-ilo-local-account',
		]),
	});
const rotationsUpdatePostgresCredentialsInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreatePostgresCredentialsInputParameters.optional(),
	secretsMapping:
		rotationsCreatePostgresCredentialsInputSecretsMapping.optional(),
});
const rotationsUpdateAuth0ClientSecretInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateAuth0ClientSecretInputParameters.optional(),
	secretsMapping:
		rotationsCreateAuth0ClientSecretInputSecretsMapping.optional(),
});
const rotationsUpdateAzureClientSecretInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateAzureClientSecretInputParameters.optional(),
	secretsMapping:
		rotationsCreateAuth0ClientSecretInputSecretsMapping.optional(),
});
const rotationsUpdateAwsIamUserSecretInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateAwsIamUserSecretInputParameters.optional(),
	secretsMapping: rotationsCreateAwsIamUserSecretInputSecretsMapping.optional(),
});
const rotationsUpdateLdapPasswordInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateLdapPasswordInputParameters.optional(),
	secretsMapping: rotationsCreateLdapPasswordInputSecretsMapping.optional(),
});
const rotationsUpdateRedisCredentialsInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateRedisCredentialsInputParameters.optional(),
	secretsMapping:
		rotationsCreatePostgresCredentialsInputSecretsMapping.optional(),
});
const rotationsUpdateMongodbCredentialsInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateMongodbCredentialsInputParameters.optional(),
	secretsMapping:
		rotationsCreatePostgresCredentialsInputSecretsMapping.optional(),
});
const rotationsUpdateDatabricksServicePrincipalSecretInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters:
		rotationsCreateDatabricksServicePrincipalSecretInputParameters.optional(),
	secretsMapping:
		rotationsCreateAuth0ClientSecretInputSecretsMapping.optional(),
});
const rotationsUpdateUnixLinuxLocalAccountInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateUnixLinuxLocalAccountInputParameters.optional(),
	secretsMapping:
		rotationsCreatePostgresCredentialsInputSecretsMapping.optional(),
});
const rotationsUpdateDbtServiceTokenInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateDbtServiceTokenInputParameters.optional(),
	secretsMapping: rotationsCreateDbtServiceTokenInputSecretsMapping.optional(),
});
const rotationsUpdateWindowsLocalAccountInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateWindowsLocalAccountInputParameters.optional(),
	secretsMapping:
		rotationsCreatePostgresCredentialsInputSecretsMapping.optional(),
});
const rotationsUpdateOpenRouterApiKeyInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateOpenRouterApiKeyInputParameters.optional(),
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping.optional(),
});
const rotationsUpdateLitellmApiKeyInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateLitellmApiKeyInputParameters.optional(),
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping.optional(),
});
const rotationsUpdateOpenaiServiceAccountInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateOpenaiServiceAccountInputParameters.optional(),
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping.optional(),
});
const rotationsUpdateHpIloLocalAccountInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateHpIloLocalAccountInputParameters.optional(),
	secretsMapping:
		rotationsCreatePostgresCredentialsInputSecretsMapping.optional(),
});
const rotationsUpdateSupabaseApiKeyInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateSupabaseApiKeyInputParameters.optional(),
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping.optional(),
});
const rotationsUpdateSalesforceOauthCredentialsInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters:
		rotationsCreateSalesforceOauthCredentialsInputParameters.optional(),
	secretsMapping:
		rotationsCreateSalesforceOauthCredentialsInputSecretsMapping.optional(),
});
const rotationsUpdateDatadogApplicationKeySecretInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters:
		rotationsCreateDatadogApplicationKeySecretInputParameters.optional(),
	secretsMapping:
		rotationsCreateDatadogApplicationKeySecretInputSecretsMapping.optional(),
});
const rotationsUpdateDatadogApiKeyInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateDatadogApiKeyInputParameters.optional(),
	secretsMapping: rotationsCreateDatadogApiKeyInputSecretsMapping.optional(),
});
const rotationsUpdateConvexAccessKeyInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateConvexAccessKeyInputParameters.optional(),
	secretsMapping: rotationsCreateConvexAccessKeyInputSecretsMapping.optional(),
});
const rotationsUpdateFireworksApiKeyInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateFireworksApiKeyInputParameters.optional(),
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping.optional(),
});
const rotationsUpdateSnowflakeUserKeyPairInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateSnowflakeUserKeyPairInputParameters.optional(),
	secretsMapping:
		rotationsCreateSnowflakeUserKeyPairInputSecretsMapping.optional(),
});
const rotationsUpdateCloudflareApiTokenInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateCloudflareApiTokenInputParameters.optional(),
	secretsMapping:
		rotationsCreateCloudflareApiTokenInputSecretsMapping.optional(),
});
const rotationsUpdateCloudflareR2AccessKeyInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateCloudflareR2AccessKeyInputParameters.optional(),
	secretsMapping: rotationsCreateAwsIamUserSecretInputSecretsMapping.optional(),
});
const rotationsUpdateStripeApiKeyInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateStripeApiKeyInputParameters.optional(),
	secretsMapping: rotationsCreateOpenRouterApiKeyInputSecretsMapping.optional(),
});
const rotationsUpdateGcpServiceAccountKeyInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateGcpServiceAccountKeyInputParameters.optional(),
	secretsMapping:
		rotationsCreateGcpServiceAccountKeyInputSecretsMapping.optional(),
});
const rotationsUpdateClickhouseCredentialsInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().min(1).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateClickhouseCredentialsInputParameters.optional(),
	secretsMapping:
		rotationsCreatePostgresCredentialsInputSecretsMapping.optional(),
});
const rotationsUpdateGitlabServiceAccountTokenInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().int().min(1).max(180).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters:
		rotationsCreateGitlabServiceAccountTokenInputParameters.optional(),
	secretsMapping:
		rotationsCreateGitlabServiceAccountTokenInputSecretsMapping.optional(),
});
const rotationsUpdateGitlabGroupAccessTokenInput = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().int().min(1).max(180).optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: rotationsCreateGitlabGroupAccessTokenInputParameters.optional(),
	secretsMapping:
		rotationsCreateGitlabServiceAccountTokenInputSecretsMapping.optional(),
});
const rotationsUpdateArgs = rotationsUpdatePostgresCredentialsInput.extend({
	rotationType: z.enum([
		'postgres-credentials',
		'mssql-credentials',
		'mysql-credentials',
		'oracledb-credentials',
	]),
});
const rotationsUpdateArgs2 = rotationsUpdateAuth0ClientSecretInput.extend({
	rotationType: z.enum(['auth0-client-secret', 'okta-client-secret']),
});
const rotationsUpdateArgs3 = rotationsUpdateAzureClientSecretInput.extend({
	rotationType: z.enum(['azure-client-secret']),
});
const rotationsUpdateArgs4 = rotationsUpdateAwsIamUserSecretInput.extend({
	rotationType: z.enum(['aws-iam-user-secret']),
});
const rotationsUpdateArgs5 = rotationsUpdateLdapPasswordInput.extend({
	rotationType: z.enum(['ldap-password']),
});
const rotationsUpdateArgs6 = rotationsUpdateRedisCredentialsInput.extend({
	rotationType: z.enum(['redis-credentials']),
});
const rotationsUpdateArgs7 = rotationsUpdateMongodbCredentialsInput.extend({
	rotationType: z.enum(['mongodb-credentials']),
});
const rotationsUpdateArgs8 =
	rotationsUpdateDatabricksServicePrincipalSecretInput.extend({
		rotationType: z.enum(['databricks-service-principal-secret']),
	});
const rotationsUpdateArgs9 = rotationsUpdateUnixLinuxLocalAccountInput.extend({
	rotationType: z.enum(['unix-linux-local-account']),
});
const rotationsUpdateArgs10 = rotationsUpdateDbtServiceTokenInput.extend({
	rotationType: z.enum(['dbt-service-token']),
});
const rotationsUpdateArgs11 = rotationsUpdateWindowsLocalAccountInput.extend({
	rotationType: z.enum(['windows-local-account']),
});
const rotationsUpdateArgs12 = rotationsUpdateOpenRouterApiKeyInput.extend({
	rotationType: z.enum(['open-router-api-key']),
});
const rotationsUpdateArgs13 = rotationsUpdateLitellmApiKeyInput.extend({
	rotationType: z.enum(['litellm-api-key']),
});
const rotationsUpdateArgs14 = rotationsUpdateOpenaiServiceAccountInput.extend({
	rotationType: z.enum(['openai-service-account']),
});
const rotationsUpdateArgs15 = rotationsUpdateHpIloLocalAccountInput.extend({
	rotationType: z.enum(['hp-ilo-local-account']),
});
const rotationsUpdateArgs16 = rotationsUpdateSupabaseApiKeyInput.extend({
	rotationType: z.enum(['supabase-api-key']),
});
const rotationsUpdateArgs17 =
	rotationsUpdateSalesforceOauthCredentialsInput.extend({
		rotationType: z.enum(['salesforce-oauth-credentials']),
	});
const rotationsUpdateArgs18 =
	rotationsUpdateDatadogApplicationKeySecretInput.extend({
		rotationType: z.enum(['datadog-application-key-secret']),
	});
const rotationsUpdateArgs19 = rotationsUpdateDatadogApiKeyInput.extend({
	rotationType: z.enum(['datadog-api-key']),
});
const rotationsUpdateArgs20 = rotationsUpdateConvexAccessKeyInput.extend({
	rotationType: z.enum(['convex-access-key']),
});
const rotationsUpdateArgs21 = rotationsUpdateFireworksApiKeyInput.extend({
	rotationType: z.enum(['fireworks-api-key']),
});
const rotationsUpdateArgs22 = rotationsUpdateSnowflakeUserKeyPairInput.extend({
	rotationType: z.enum(['snowflake-user-key-pair']),
});
const rotationsUpdateArgs23 = rotationsUpdateCloudflareApiTokenInput.extend({
	rotationType: z.enum(['cloudflare-api-token']),
});
const rotationsUpdateArgs24 = rotationsUpdateCloudflareR2AccessKeyInput.extend({
	rotationType: z.enum(['cloudflare-r2-access-key']),
});
const rotationsUpdateArgs25 = rotationsUpdateStripeApiKeyInput.extend({
	rotationType: z.enum(['stripe-api-key']),
});
const rotationsUpdateArgs26 = rotationsUpdateGcpServiceAccountKeyInput.extend({
	rotationType: z.enum(['gcp-service-account-key']),
});
const rotationsUpdateArgs27 = rotationsUpdateClickhouseCredentialsInput.extend({
	rotationType: z.enum(['clickhouse-credentials']),
});
const rotationsUpdateArgs28 =
	rotationsUpdateGitlabServiceAccountTokenInput.extend({
		rotationType: z.enum(['gitlab-service-account-token']),
	});
const rotationsUpdateArgs29 = rotationsUpdateGitlabGroupAccessTokenInput.extend(
	{ rotationType: z.enum(['gitlab-group-access-token']) },
);
const rotationsUpdateForm = z.strictObject({
	rotationId: z.uuid(),
	name: z.string().min(1).max(64).optional(),
	description: z.string().max(256).nullable().optional(),
	isAutoRotationEnabled: z.boolean().optional(),
	rotationInterval: z.number().optional(),
	rotateAtUtc: rotationsCreatePostgresCredentialsInputRotateAtUtc.optional(),
	parameters: z.record(z.string(), unspecifiedValue).optional(),
	secretsMapping: z.record(z.string(), unspecifiedValue).optional(),
	rotationType: z.enum([
		'postgres-credentials',
		'mssql-credentials',
		'mysql-credentials',
		'oracledb-credentials',
		'auth0-client-secret',
		'azure-client-secret',
		'aws-iam-user-secret',
		'ldap-password',
		'okta-client-secret',
		'redis-credentials',
		'mongodb-credentials',
		'databricks-service-principal-secret',
		'unix-linux-local-account',
		'dbt-service-token',
		'windows-local-account',
		'open-router-api-key',
		'litellm-api-key',
		'openai-service-account',
		'hp-ilo-local-account',
		'supabase-api-key',
		'salesforce-oauth-credentials',
		'datadog-application-key-secret',
		'datadog-api-key',
		'convex-access-key',
		'fireworks-api-key',
		'snowflake-user-key-pair',
		'cloudflare-api-token',
		'cloudflare-r2-access-key',
		'stripe-api-key',
		'gcp-service-account-key',
		'clickhouse-credentials',
		'gitlab-service-account-token',
		'gitlab-group-access-token',
	]),
});
const secretsCreateManyInputSecretsItemSecretMetadataItem = z.strictObject({
	key: z.string().min(1).max(255),
	value: z.string().max(1020).optional(),
	isEncrypted: z.boolean().optional(),
});
const secretsCreateManyInputSecretsItem = z.strictObject({
	secretKey: z.string().min(1),
	secretValue: z.string(),
	secretComment: z.string().max(10000).optional(),
	skipMultilineEncoding: z.boolean().nullable().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	secretMetadata: z
		.array(secretsCreateManyInputSecretsItemSecretMetadataItem)
		.max(50)
		.optional(),
	tagIds: z.array(z.string()).optional(),
});
const secretsCreateManyInput = z.strictObject({
	projectId: z.string(),
	environment: z.string(),
	secretPath: z.string().optional(),
	secrets: z.array(secretsCreateManyInputSecretsItem).min(1),
});
const secretsCreateManyOutputVariant1 = z.looseObject({
	secrets: z.array(importsGetSecretsOutputSecretsItemSecretsItem),
});
const secretsCreateManyOutputVariant2Approval = z.looseObject({
	id: z.string(),
	policyId: z.string(),
	hasMerged: z.boolean().optional(),
	status: z.string().optional(),
	conflicts: unspecifiedValue.nullable().optional(),
	slug: z.string(),
	folderId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	isReplicated: z.boolean().nullable().optional(),
	committerUserId: z.string().nullable().optional(),
	statusChangedByUserId: z.string().nullable().optional(),
	bypassReason: z.string().nullable().optional(),
	commitMessage: z.string().nullable().optional(),
	committerIdentityId: z.string().nullable().optional(),
});
const secretsCreateManyOutputVariant2 = z.looseObject({
	approval: secretsCreateManyOutputVariant2Approval,
});
const secretsCreateManyOutput = z.union([
	secretsCreateManyOutputVariant1,
	secretsCreateManyOutputVariant2,
]);
const secretsDeleteManyInputSecretsItem = z.strictObject({
	secretKey: z.string(),
	type: z.enum(['shared', 'personal']).optional(),
});
const secretsDeleteManyInput = z.strictObject({
	projectId: z.string(),
	environment: z.string(),
	secretPath: z.string().optional(),
	secrets: z.array(secretsDeleteManyInputSecretsItem).min(1),
});
const secretsDeleteManyOutputVariant1SecretsItem = z.looseObject({
	id: z.string(),
	_id: z.string(),
	workspace: z.string(),
	environment: z.string(),
	version: z.number(),
	type: z.string(),
	secretKey: z.string(),
	secretValue: z.string(),
	secretComment: z.string(),
	secretReminderNote: z.string().nullable().optional(),
	secretReminderRepeatDays: z.number().nullable().optional(),
	skipMultilineEncoding: z.boolean().nullable().optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
	actor: importsGetSecretsOutputSecretsItemSecretsItemActor
		.nullable()
		.optional(),
	isRotatedSecret: z.boolean().optional(),
	rotationId: z.string().nullable().optional(),
	secretValueHidden: z.boolean(),
});
const secretsDeleteManyOutputVariant1 = z.looseObject({
	secrets: z.array(secretsDeleteManyOutputVariant1SecretsItem),
});
const secretsDeleteManyOutput = z.union([
	secretsDeleteManyOutputVariant1,
	secretsCreateManyOutputVariant2,
]);
const secretsDuplicateInputAttributesToCopy = z.strictObject({
	value: z.boolean().optional(),
	comment: z.boolean().optional(),
	tags: z.boolean().optional(),
	metadata: z.boolean().optional(),
	skipMultilineEncoding: z.boolean().optional(),
});
const secretsDuplicateInput = z.strictObject({
	projectId: z.string(),
	sourceEnvironment: z.string(),
	sourceSecretPath: z.string().optional(),
	destinationEnvironment: z.string(),
	destinationSecretPath: z.string().optional(),
	secretIds: z.array(z.uuid()).min(1).max(50),
	shouldOverwrite: z.boolean().optional(),
	attributesToCopy: secretsDuplicateInputAttributesToCopy.optional(),
});
const secretsDuplicateOutputResultsItemVariant1 = z.looseObject({
	sourceSecretId: z.string(),
	sourceSecretKey: z.string(),
	destinationSecretId: z.string(),
});
const secretsDuplicateOutputResultsItemVariant2 = z.looseObject({
	sourceSecretId: z.string(),
	sourceSecretKey: z.string(),
	approval: secretsCreateManyOutputVariant2Approval,
});
const secretsDuplicateOutputResultsItem = z.union([
	secretsDuplicateOutputResultsItemVariant1,
	secretsDuplicateOutputResultsItemVariant2,
]);
const secretsDuplicateOutput = z.looseObject({
	results: z.array(secretsDuplicateOutputResultsItem),
});
const secretsGetReferenceDependenciesInput = z.strictObject({
	projectId: z.string(),
	environment: z.string(),
	secretPath: z.string().optional(),
	secretName: pathSegment,
});
const secretsGetReferenceDependenciesOutputTreeProject = z.looseObject({
	id: z.string(),
	slug: z.string(),
	name: z.string(),
});
const secretsGetReferenceDependenciesOutputTree = z.looseObject({
	key: z.string(),
	value: z.string().optional(),
	environment: z.string(),
	secretPath: z.string(),
	project: secretsGetReferenceDependenciesOutputTreeProject.optional(),
	children: z.array(unspecifiedValue),
});
const secretsGetReferenceDependenciesOutput = z.looseObject({
	tree: secretsGetReferenceDependenciesOutputTree,
});
const secretsGetReferenceTreeOutput = z.looseObject({
	tree: secretsGetReferenceDependenciesOutputTree,
	value: z.string().optional(),
});
const secretsMoveInput = z.strictObject({
	projectId: z.string(),
	sourceEnvironment: z.string(),
	sourceSecretPath: z.string().optional(),
	destinationEnvironment: z.string(),
	destinationSecretPath: z.string().optional(),
	secretIds: z.array(z.string()),
	shouldOverwrite: z.boolean().optional(),
});
const secretsMoveOutput = z.looseObject({
	isSourceUpdated: z.boolean(),
	isDestinationUpdated: z.boolean(),
});
const secretsUpdateManyInputSecretsItem = z.strictObject({
	secretKey: z.string().min(1),
	secretValue: z.string().optional(),
	secretPath: z.string().optional(),
	secretComment: z.string().max(10000).optional(),
	skipMultilineEncoding: z.boolean().optional(),
	newSecretName: z.string().min(1).optional(),
	tagIds: z.array(z.string()).optional(),
	secretReminderNote: z.string().max(1024).nullable().optional(),
	secretMetadata: z
		.array(secretsCreateManyInputSecretsItemSecretMetadataItem)
		.max(50)
		.optional(),
	secretReminderRepeatDays: z.number().nullable().optional(),
});
const secretsUpdateManyInput = z.strictObject({
	projectId: z.string(),
	environment: z.string(),
	secretPath: z.string().optional(),
	mode: z.enum(['ignore', 'upsert', 'failOnNotFound']).optional(),
	secrets: z.array(secretsUpdateManyInputSecretsItem).min(1),
});
const syncsCreateAwsParameterStoreInputSyncOptionsTagsItem = z.strictObject({
	key: z.string().min(1).max(128),
	value: z.string().max(256),
});
const syncsCreateAwsParameterStoreInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	keyId: z.string().min(1).max(256).optional(),
	tags: z
		.array(syncsCreateAwsParameterStoreInputSyncOptionsTagsItem)
		.max(50)
		.optional(),
	syncSecretMetadataAsTags: z.boolean().optional(),
	preserveFolderStructure: z.boolean().optional(),
});
const syncsCreateAwsParameterStoreInputDestinationConfig = z.strictObject({
	region: z.enum([
		'us-east-1',
		'us-east-2',
		'us-west-1',
		'us-west-2',
		'us-gov-east-1',
		'us-gov-west-1',
		'af-south-1',
		'ap-east-1',
		'ap-south-1',
		'ap-south-2',
		'ap-northeast-1',
		'ap-northeast-2',
		'ap-northeast-3',
		'ap-southeast-1',
		'ap-southeast-2',
		'ap-southeast-3',
		'ap-southeast-4',
		'ca-central-1',
		'eu-central-1',
		'eu-central-2',
		'eu-west-1',
		'eu-west-2',
		'eu-west-3',
		'eu-south-1',
		'eu-south-2',
		'eu-north-1',
		'me-south-1',
		'me-central-1',
		'sa-east-1',
	]),
	path: z.string().min(1).max(2048),
});
const syncsCreateAwsParameterStoreInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateAwsParameterStoreInputSyncOptions,
	destinationConfig: syncsCreateAwsParameterStoreInputDestinationConfig,
});
const syncsCreateAwsParameterStoreOutputSecretSyncSyncOptionsTagsItem =
	z.looseObject({
		key: z.string().min(1).max(128),
		value: z.string().max(256),
	});
const syncsCreateAwsParameterStoreOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	keyId: z.string().min(1).max(256).optional(),
	tags: z
		.array(syncsCreateAwsParameterStoreOutputSecretSyncSyncOptionsTagsItem)
		.max(50)
		.optional(),
	syncSecretMetadataAsTags: z.boolean().optional(),
	preserveFolderStructure: z.boolean().optional(),
});
const syncsCreateAwsParameterStoreOutputSecretSyncDestinationConfig =
	z.looseObject({
		region: z.enum([
			'us-east-1',
			'us-east-2',
			'us-west-1',
			'us-west-2',
			'us-gov-east-1',
			'us-gov-west-1',
			'af-south-1',
			'ap-east-1',
			'ap-south-1',
			'ap-south-2',
			'ap-northeast-1',
			'ap-northeast-2',
			'ap-northeast-3',
			'ap-southeast-1',
			'ap-southeast-2',
			'ap-southeast-3',
			'ap-southeast-4',
			'ca-central-1',
			'eu-central-1',
			'eu-central-2',
			'eu-west-1',
			'eu-west-2',
			'eu-west-3',
			'eu-south-1',
			'eu-south-2',
			'eu-north-1',
			'me-south-1',
			'me-central-1',
			'sa-east-1',
		]),
		path: z.string().min(1).max(2048),
	});
const syncsCreateAwsParameterStoreOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateAwsParameterStoreOutputSecretSyncSyncOptions,
	connection: rotationsCreateAwsIamUserSecretOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('aws-parameter-store'),
	destinationConfig:
		syncsCreateAwsParameterStoreOutputSecretSyncDestinationConfig,
});
const syncsCreateAwsParameterStoreOutput = z.looseObject({
	secretSync: syncsCreateAwsParameterStoreOutputSecretSync,
});
const syncsCreateAwsSecretsManagerInputDestinationConfigVariant1 =
	z.strictObject({
		mappingBehavior: z.literal('one-to-one'),
		region: z.enum([
			'us-east-1',
			'us-east-2',
			'us-west-1',
			'us-west-2',
			'us-gov-east-1',
			'us-gov-west-1',
			'af-south-1',
			'ap-east-1',
			'ap-south-1',
			'ap-south-2',
			'ap-northeast-1',
			'ap-northeast-2',
			'ap-northeast-3',
			'ap-southeast-1',
			'ap-southeast-2',
			'ap-southeast-3',
			'ap-southeast-4',
			'ca-central-1',
			'eu-central-1',
			'eu-central-2',
			'eu-west-1',
			'eu-west-2',
			'eu-west-3',
			'eu-south-1',
			'eu-south-2',
			'eu-north-1',
			'me-south-1',
			'me-central-1',
			'sa-east-1',
		]),
	});
const syncsCreateAwsSecretsManagerInputDestinationConfigVariant2 =
	z.strictObject({
		mappingBehavior: z.literal('many-to-one'),
		secretName: z.string().min(1).max(256),
		region: z.enum([
			'us-east-1',
			'us-east-2',
			'us-west-1',
			'us-west-2',
			'us-gov-east-1',
			'us-gov-west-1',
			'af-south-1',
			'ap-east-1',
			'ap-south-1',
			'ap-south-2',
			'ap-northeast-1',
			'ap-northeast-2',
			'ap-northeast-3',
			'ap-southeast-1',
			'ap-southeast-2',
			'ap-southeast-3',
			'ap-southeast-4',
			'ca-central-1',
			'eu-central-1',
			'eu-central-2',
			'eu-west-1',
			'eu-west-2',
			'eu-west-3',
			'eu-south-1',
			'eu-south-2',
			'eu-north-1',
			'me-south-1',
			'me-central-1',
			'sa-east-1',
		]),
	});
const syncsCreateAwsSecretsManagerInputDestinationConfig = z.union([
	syncsCreateAwsSecretsManagerInputDestinationConfigVariant1,
	syncsCreateAwsSecretsManagerInputDestinationConfigVariant2,
]);
const syncsCreateAwsSecretsManagerInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateAwsParameterStoreInputSyncOptions,
	destinationConfig: syncsCreateAwsSecretsManagerInputDestinationConfig,
});
const syncsCreateAwsSecretsManagerOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({
		mappingBehavior: z.literal('one-to-one'),
		region: z.enum([
			'us-east-1',
			'us-east-2',
			'us-west-1',
			'us-west-2',
			'us-gov-east-1',
			'us-gov-west-1',
			'af-south-1',
			'ap-east-1',
			'ap-south-1',
			'ap-south-2',
			'ap-northeast-1',
			'ap-northeast-2',
			'ap-northeast-3',
			'ap-southeast-1',
			'ap-southeast-2',
			'ap-southeast-3',
			'ap-southeast-4',
			'ca-central-1',
			'eu-central-1',
			'eu-central-2',
			'eu-west-1',
			'eu-west-2',
			'eu-west-3',
			'eu-south-1',
			'eu-south-2',
			'eu-north-1',
			'me-south-1',
			'me-central-1',
			'sa-east-1',
		]),
	});
const syncsCreateAwsSecretsManagerOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		mappingBehavior: z.literal('many-to-one'),
		secretName: z.string().min(1).max(256),
		region: z.enum([
			'us-east-1',
			'us-east-2',
			'us-west-1',
			'us-west-2',
			'us-gov-east-1',
			'us-gov-west-1',
			'af-south-1',
			'ap-east-1',
			'ap-south-1',
			'ap-south-2',
			'ap-northeast-1',
			'ap-northeast-2',
			'ap-northeast-3',
			'ap-southeast-1',
			'ap-southeast-2',
			'ap-southeast-3',
			'ap-southeast-4',
			'ca-central-1',
			'eu-central-1',
			'eu-central-2',
			'eu-west-1',
			'eu-west-2',
			'eu-west-3',
			'eu-south-1',
			'eu-south-2',
			'eu-north-1',
			'me-south-1',
			'me-central-1',
			'sa-east-1',
		]),
	});
const syncsCreateAwsSecretsManagerOutputSecretSyncDestinationConfig = z.union([
	syncsCreateAwsSecretsManagerOutputSecretSyncDestinationConfigVariant1,
	syncsCreateAwsSecretsManagerOutputSecretSyncDestinationConfigVariant2,
]);
const syncsCreateAwsSecretsManagerOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateAwsParameterStoreOutputSecretSyncSyncOptions,
	connection: rotationsCreateAwsIamUserSecretOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('aws-secrets-manager'),
	destinationConfig:
		syncsCreateAwsSecretsManagerOutputSecretSyncDestinationConfig,
});
const syncsCreateAwsSecretsManagerOutput = z.looseObject({
	secretSync: syncsCreateAwsSecretsManagerOutputSecretSync,
});
const syncsCreateGithubInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
});
const syncsCreateGithubInputDestinationConfigVariant1 = z.strictObject({
	scope: z.literal('organization'),
	secretType: z.enum(['actions', 'dependabot', 'codespaces']).optional(),
	org: z.string().min(1),
	visibility: z.enum(['all', 'private', 'selected']),
	selectedRepositoryIds: z.array(z.number()).optional(),
});
const syncsCreateGithubInputDestinationConfigVariant2 = z.strictObject({
	scope: z.literal('repository'),
	secretType: z.enum(['actions', 'dependabot', 'codespaces']).optional(),
	owner: z.string().min(1),
	repo: z.string().min(1),
});
const syncsCreateGithubInputDestinationConfigVariant3 = z.strictObject({
	scope: z.literal('repository-environment'),
	secretType: z.enum(['actions', 'dependabot', 'codespaces']).optional(),
	owner: z.string().min(1),
	repo: z.string().min(1),
	env: z.string().min(1),
});
const syncsCreateGithubInputDestinationConfig = z.union([
	syncsCreateGithubInputDestinationConfigVariant1,
	syncsCreateGithubInputDestinationConfigVariant2,
	syncsCreateGithubInputDestinationConfigVariant3,
]);
const syncsCreateGithubInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateGithubInputDestinationConfig,
});
const syncsCreateGithubOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
});
const syncsCreateGithubOutputSecretSyncConnection = z.looseObject({
	app: z.literal('github'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateGithubOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({
		scope: z.literal('organization'),
		secretType: z.enum(['actions', 'dependabot', 'codespaces']).optional(),
		org: z.string().min(1),
		visibility: z.enum(['all', 'private', 'selected']),
		selectedRepositoryIds: z.array(z.number()).optional(),
	});
const syncsCreateGithubOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		scope: z.literal('repository'),
		secretType: z.enum(['actions', 'dependabot', 'codespaces']).optional(),
		owner: z.string().min(1),
		repo: z.string().min(1),
	});
const syncsCreateGithubOutputSecretSyncDestinationConfigVariant3 =
	z.looseObject({
		scope: z.literal('repository-environment'),
		secretType: z.enum(['actions', 'dependabot', 'codespaces']).optional(),
		owner: z.string().min(1),
		repo: z.string().min(1),
		env: z.string().min(1),
	});
const syncsCreateGithubOutputSecretSyncDestinationConfig = z.union([
	syncsCreateGithubOutputSecretSyncDestinationConfigVariant1,
	syncsCreateGithubOutputSecretSyncDestinationConfigVariant2,
	syncsCreateGithubOutputSecretSyncDestinationConfigVariant3,
]);
const syncsCreateGithubOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateGithubOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('github'),
	destinationConfig: syncsCreateGithubOutputSecretSyncDestinationConfig,
});
const syncsCreateGithubOutput = z.looseObject({
	secretSync: syncsCreateGithubOutputSecretSync,
});
const syncsCreateGcpSecretManagerInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
});
const syncsCreateGcpSecretManagerInputDestinationConfigVariant1 =
	z.strictObject({
		scope: z.literal('global'),
		projectId: z.string().min(1),
		locationId: z
			.enum([
				'asia-southeast3',
				'asia-south2',
				'asia-east2',
				'asia-southeast2',
				'australia-southeast2',
				'asia-south1',
				'asia-northeast2',
				'asia-northeast3',
				'asia-southeast1',
				'australia-southeast1',
				'asia-east1',
				'asia-northeast1',
				'europe-west1',
				'europe-west10',
				'europe-north1',
				'europe-north2',
				'europe-west3',
				'europe-west2',
				'europe-southwest1',
				'europe-west8',
				'europe-west4',
				'europe-west12',
				'europe-west9',
				'europe-central2',
				'europe-west6',
				'us-central1',
				'us-west4',
				'us-west2',
				'northamerica-south1',
				'northamerica-northeast1',
				'us-east4',
				'us-central2',
				'us-west1',
				'us-west3',
				'us-east1',
				'northamerica-northeast2',
				'us-east5',
				'us-south1',
				'us-west8',
				'southamerica-east1',
				'southamerica-west1',
				'me-central2',
				'me-central1',
				'me-west1',
				'africa-south1',
			])
			.optional(),
		userReplicaLocationIds: z
			.array(
				z.enum([
					'asia-southeast3',
					'asia-south2',
					'asia-east2',
					'asia-southeast2',
					'australia-southeast2',
					'asia-south1',
					'asia-northeast2',
					'asia-northeast3',
					'asia-southeast1',
					'australia-southeast1',
					'asia-east1',
					'asia-northeast1',
					'europe-west1',
					'europe-west10',
					'europe-north1',
					'europe-north2',
					'europe-west3',
					'europe-west2',
					'europe-southwest1',
					'europe-west8',
					'europe-west4',
					'europe-west12',
					'europe-west9',
					'europe-central2',
					'europe-west6',
					'us-central1',
					'us-west4',
					'us-west2',
					'northamerica-south1',
					'northamerica-northeast1',
					'us-east4',
					'us-central2',
					'us-west1',
					'us-west3',
					'us-east1',
					'northamerica-northeast2',
					'us-east5',
					'us-south1',
					'us-west8',
					'southamerica-east1',
					'southamerica-west1',
					'me-central2',
					'me-central1',
					'me-west1',
					'africa-south1',
				]),
			)
			.optional(),
	});
const syncsCreateGcpSecretManagerInputDestinationConfigVariant2 =
	z.strictObject({
		scope: z.literal('region'),
		projectId: z.string().min(1),
		locationId: z.enum([
			'asia-southeast3',
			'asia-south2',
			'asia-east2',
			'asia-southeast2',
			'australia-southeast2',
			'asia-south1',
			'asia-northeast2',
			'asia-northeast3',
			'asia-southeast1',
			'australia-southeast1',
			'asia-east1',
			'asia-northeast1',
			'europe-west1',
			'europe-west10',
			'europe-north1',
			'europe-north2',
			'europe-west3',
			'europe-west2',
			'europe-southwest1',
			'europe-west8',
			'europe-west4',
			'europe-west12',
			'europe-west9',
			'europe-central2',
			'europe-west6',
			'us-central1',
			'us-west4',
			'us-west2',
			'northamerica-south1',
			'northamerica-northeast1',
			'us-east4',
			'us-central2',
			'us-west1',
			'us-west3',
			'us-east1',
			'northamerica-northeast2',
			'us-east5',
			'us-south1',
			'us-west8',
			'southamerica-east1',
			'southamerica-west1',
			'me-central2',
			'me-central1',
			'me-west1',
			'africa-south1',
		]),
	});
const syncsCreateGcpSecretManagerInputDestinationConfig = z.union([
	syncsCreateGcpSecretManagerInputDestinationConfigVariant1,
	syncsCreateGcpSecretManagerInputDestinationConfigVariant2,
]);
const syncsCreateGcpSecretManagerInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateGcpSecretManagerInputDestinationConfig,
});
const syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
});
const syncsCreateGcpSecretManagerOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({
		scope: z.literal('global'),
		projectId: z.string().min(1),
		locationId: z
			.enum([
				'asia-southeast3',
				'asia-south2',
				'asia-east2',
				'asia-southeast2',
				'australia-southeast2',
				'asia-south1',
				'asia-northeast2',
				'asia-northeast3',
				'asia-southeast1',
				'australia-southeast1',
				'asia-east1',
				'asia-northeast1',
				'europe-west1',
				'europe-west10',
				'europe-north1',
				'europe-north2',
				'europe-west3',
				'europe-west2',
				'europe-southwest1',
				'europe-west8',
				'europe-west4',
				'europe-west12',
				'europe-west9',
				'europe-central2',
				'europe-west6',
				'us-central1',
				'us-west4',
				'us-west2',
				'northamerica-south1',
				'northamerica-northeast1',
				'us-east4',
				'us-central2',
				'us-west1',
				'us-west3',
				'us-east1',
				'northamerica-northeast2',
				'us-east5',
				'us-south1',
				'us-west8',
				'southamerica-east1',
				'southamerica-west1',
				'me-central2',
				'me-central1',
				'me-west1',
				'africa-south1',
			])
			.optional(),
		userReplicaLocationIds: z
			.array(
				z.enum([
					'asia-southeast3',
					'asia-south2',
					'asia-east2',
					'asia-southeast2',
					'australia-southeast2',
					'asia-south1',
					'asia-northeast2',
					'asia-northeast3',
					'asia-southeast1',
					'australia-southeast1',
					'asia-east1',
					'asia-northeast1',
					'europe-west1',
					'europe-west10',
					'europe-north1',
					'europe-north2',
					'europe-west3',
					'europe-west2',
					'europe-southwest1',
					'europe-west8',
					'europe-west4',
					'europe-west12',
					'europe-west9',
					'europe-central2',
					'europe-west6',
					'us-central1',
					'us-west4',
					'us-west2',
					'northamerica-south1',
					'northamerica-northeast1',
					'us-east4',
					'us-central2',
					'us-west1',
					'us-west3',
					'us-east1',
					'northamerica-northeast2',
					'us-east5',
					'us-south1',
					'us-west8',
					'southamerica-east1',
					'southamerica-west1',
					'me-central2',
					'me-central1',
					'me-west1',
					'africa-south1',
				]),
			)
			.optional(),
	});
const syncsCreateGcpSecretManagerOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		scope: z.literal('region'),
		projectId: z.string().min(1),
		locationId: z.enum([
			'asia-southeast3',
			'asia-south2',
			'asia-east2',
			'asia-southeast2',
			'australia-southeast2',
			'asia-south1',
			'asia-northeast2',
			'asia-northeast3',
			'asia-southeast1',
			'australia-southeast1',
			'asia-east1',
			'asia-northeast1',
			'europe-west1',
			'europe-west10',
			'europe-north1',
			'europe-north2',
			'europe-west3',
			'europe-west2',
			'europe-southwest1',
			'europe-west8',
			'europe-west4',
			'europe-west12',
			'europe-west9',
			'europe-central2',
			'europe-west6',
			'us-central1',
			'us-west4',
			'us-west2',
			'northamerica-south1',
			'northamerica-northeast1',
			'us-east4',
			'us-central2',
			'us-west1',
			'us-west3',
			'us-east1',
			'northamerica-northeast2',
			'us-east5',
			'us-south1',
			'us-west8',
			'southamerica-east1',
			'southamerica-west1',
			'me-central2',
			'me-central1',
			'me-west1',
			'africa-south1',
		]),
	});
const syncsCreateGcpSecretManagerOutputSecretSyncDestinationConfig = z.union([
	syncsCreateGcpSecretManagerOutputSecretSyncDestinationConfigVariant1,
	syncsCreateGcpSecretManagerOutputSecretSyncDestinationConfigVariant2,
]);
const syncsCreateGcpSecretManagerOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: rotationsCreateGcpServiceAccountKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('gcp-secret-manager'),
	destinationConfig:
		syncsCreateGcpSecretManagerOutputSecretSyncDestinationConfig,
});
const syncsCreateGcpSecretManagerOutput = z.looseObject({
	secretSync: syncsCreateGcpSecretManagerOutputSecretSync,
});
const syncsCreateAzureKeyVaultInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	disableCertificateImport: z.boolean().optional(),
});
const syncsCreateAzureKeyVaultInputDestinationConfig = z.strictObject({
	vaultBaseUrl: z.url().min(1),
});
const syncsCreateAzureKeyVaultInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateAzureKeyVaultInputSyncOptions,
	destinationConfig: syncsCreateAzureKeyVaultInputDestinationConfig,
});
const syncsCreateAzureKeyVaultOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	disableCertificateImport: z.boolean().optional(),
});
const syncsCreateAzureKeyVaultOutputSecretSyncConnection = z.looseObject({
	app: z.literal('azure-key-vault'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateAzureKeyVaultOutputSecretSyncDestinationConfig = z.looseObject(
	{ vaultBaseUrl: z.string().min(1) },
);
const syncsCreateAzureKeyVaultOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateAzureKeyVaultOutputSecretSyncSyncOptions,
	connection: syncsCreateAzureKeyVaultOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('azure-key-vault'),
	destinationConfig: syncsCreateAzureKeyVaultOutputSecretSyncDestinationConfig,
});
const syncsCreateAzureKeyVaultOutput = z.looseObject({
	secretSync: syncsCreateAzureKeyVaultOutputSecretSync,
});
const syncsCreateAzureAppConfigurationInputDestinationConfig = z.strictObject({
	configurationUrl: z.string().max(255),
	label: z.string().optional(),
});
const syncsCreateAzureAppConfigurationInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateAzureAppConfigurationInputDestinationConfig,
});
const syncsCreateAzureAppConfigurationOutputSecretSyncConnection =
	z.looseObject({
		app: z.literal('azure-app-configuration'),
		name: z.string(),
		id: z.string(),
	});
const syncsCreateAzureAppConfigurationOutputSecretSyncDestinationConfig =
	z.looseObject({
		configurationUrl: z.string().min(1),
		label: z.string().optional(),
	});
const syncsCreateAzureAppConfigurationOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateAzureAppConfigurationOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('azure-app-configuration'),
	destinationConfig:
		syncsCreateAzureAppConfigurationOutputSecretSyncDestinationConfig,
});
const syncsCreateAzureAppConfigurationOutput = z.looseObject({
	secretSync: syncsCreateAzureAppConfigurationOutputSecretSync,
});
const syncsCreateAzureDevopsInputDestinationConfig = z.strictObject({
	devopsProjectId: z.string().min(1),
	devopsProjectName: z.string().optional(),
});
const syncsCreateAzureDevopsInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateAzureDevopsInputDestinationConfig,
});
const syncsCreateAzureDevopsOutputSecretSyncConnection = z.looseObject({
	app: z.literal('azure-devops'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateAzureDevopsOutputSecretSyncDestinationConfig = z.looseObject({
	devopsProjectId: z.string().min(1),
	devopsProjectName: z.string().optional(),
});
const syncsCreateAzureDevopsOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateAzureDevopsOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('azure-devops'),
	destinationConfig: syncsCreateAzureDevopsOutputSecretSyncDestinationConfig,
});
const syncsCreateAzureDevopsOutput = z.looseObject({
	secretSync: syncsCreateAzureDevopsOutputSecretSync,
});
const syncsCreateDatabricksInputDestinationConfig = z.strictObject({
	scope: z.string().min(1),
});
const syncsCreateDatabricksInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateDatabricksInputDestinationConfig,
});
const syncsCreateDatabricksOutputSecretSyncDestinationConfig = z.looseObject({
	scope: z.string().min(1),
});
const syncsCreateDatabricksOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection:
		rotationsCreateDatabricksServicePrincipalSecretOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('databricks'),
	destinationConfig: syncsCreateDatabricksOutputSecretSyncDestinationConfig,
});
const syncsCreateDatabricksOutput = z.looseObject({
	secretSync: syncsCreateDatabricksOutputSecretSync,
});
const syncsCreateHumanitecInputDestinationConfigVariant1 = z.strictObject({
	scope: z.literal('application'),
	org: z.string().min(1),
	app: z.string().min(1),
});
const syncsCreateHumanitecInputDestinationConfigVariant2 = z.strictObject({
	scope: z.literal('environment'),
	org: z.string().min(1),
	app: z.string().min(1),
	env: z.string().min(1),
});
const syncsCreateHumanitecInputDestinationConfig = z.union([
	syncsCreateHumanitecInputDestinationConfigVariant1,
	syncsCreateHumanitecInputDestinationConfigVariant2,
]);
const syncsCreateHumanitecInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateHumanitecInputDestinationConfig,
});
const syncsCreateHumanitecOutputSecretSyncConnection = z.looseObject({
	app: z.literal('humanitec'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateHumanitecOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({
		scope: z.literal('application'),
		org: z.string().min(1),
		app: z.string().min(1),
	});
const syncsCreateHumanitecOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		scope: z.literal('environment'),
		org: z.string().min(1),
		app: z.string().min(1),
		env: z.string().min(1),
	});
const syncsCreateHumanitecOutputSecretSyncDestinationConfig = z.union([
	syncsCreateHumanitecOutputSecretSyncDestinationConfigVariant1,
	syncsCreateHumanitecOutputSecretSyncDestinationConfigVariant2,
]);
const syncsCreateHumanitecOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateHumanitecOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('humanitec'),
	destinationConfig: syncsCreateHumanitecOutputSecretSyncDestinationConfig,
});
const syncsCreateHumanitecOutput = z.looseObject({
	secretSync: syncsCreateHumanitecOutputSecretSync,
});
const syncsCreateTerraformCloudInputDestinationConfigVariant1 = z.strictObject({
	scope: z.literal('variable-set'),
	org: z.string().min(1),
	variableSetName: z.string().min(1),
	variableSetId: z.string().min(1),
	category: z.enum(['env', 'terraform']),
});
const syncsCreateTerraformCloudInputDestinationConfigVariant2 = z.strictObject({
	scope: z.literal('workspace'),
	org: z.string().min(1),
	workspaceName: z.string().min(1),
	workspaceId: z.string().min(1),
	category: z.enum(['env', 'terraform']),
});
const syncsCreateTerraformCloudInputDestinationConfig = z.union([
	syncsCreateTerraformCloudInputDestinationConfigVariant1,
	syncsCreateTerraformCloudInputDestinationConfigVariant2,
]);
const syncsCreateTerraformCloudInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateTerraformCloudInputDestinationConfig,
});
const syncsCreateTerraformCloudOutputSecretSyncConnection = z.looseObject({
	app: z.literal('terraform-cloud'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateTerraformCloudOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({
		scope: z.literal('variable-set'),
		org: z.string().min(1),
		variableSetName: z.string().min(1),
		variableSetId: z.string().min(1),
		category: z.enum(['env', 'terraform']),
	});
const syncsCreateTerraformCloudOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		scope: z.literal('workspace'),
		org: z.string().min(1),
		workspaceName: z.string().min(1),
		workspaceId: z.string().min(1),
		category: z.enum(['env', 'terraform']),
	});
const syncsCreateTerraformCloudOutputSecretSyncDestinationConfig = z.union([
	syncsCreateTerraformCloudOutputSecretSyncDestinationConfigVariant1,
	syncsCreateTerraformCloudOutputSecretSyncDestinationConfigVariant2,
]);
const syncsCreateTerraformCloudOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateTerraformCloudOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('terraform-cloud'),
	destinationConfig: syncsCreateTerraformCloudOutputSecretSyncDestinationConfig,
});
const syncsCreateTerraformCloudOutput = z.looseObject({
	secretSync: syncsCreateTerraformCloudOutputSecretSync,
});
const syncsCreateCamundaInputDestinationConfig = z.strictObject({
	scope: z.string().min(1),
	clusterUUID: z.string().min(1),
});
const syncsCreateCamundaInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateCamundaInputDestinationConfig,
});
const syncsCreateCamundaOutputSecretSyncConnection = z.looseObject({
	app: z.literal('camunda'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateCamundaOutputSecretSyncDestinationConfig = z.looseObject({
	scope: z.string().min(1),
	clusterUUID: z.string().min(1),
});
const syncsCreateCamundaOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateCamundaOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('camunda'),
	destinationConfig: syncsCreateCamundaOutputSecretSyncDestinationConfig,
});
const syncsCreateCamundaOutput = z.looseObject({
	secretSync: syncsCreateCamundaOutputSecretSync,
});
const syncsCreateVercelInputDestinationConfigVariant1Env = z.union([
	z.enum(['development', 'preview', 'production']),
	z.string(),
]);
const syncsCreateVercelInputDestinationConfigVariant1 = z.strictObject({
	scope: z.literal('project'),
	app: z.string().min(1),
	appName: z.string().min(1),
	env: syncsCreateVercelInputDestinationConfigVariant1Env,
	branch: z.string().optional(),
	teamId: z.string(),
	sensitive: z.boolean().optional(),
});
const syncsCreateVercelInputDestinationConfigVariant2 = z.strictObject({
	scope: z.literal('team'),
	teamId: z.string().min(1),
	teamName: z.string().optional(),
	targetEnvironments: z
		.array(z.enum(['development', 'preview', 'production']))
		.optional(),
	applyToAllCustomEnvironments: z.boolean().optional(),
	targetProjects: z.array(z.string()).optional(),
	sensitive: z.boolean().optional(),
});
const syncsCreateVercelInputDestinationConfig = z.union([
	syncsCreateVercelInputDestinationConfigVariant1,
	syncsCreateVercelInputDestinationConfigVariant2,
]);
const syncsCreateVercelInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateVercelInputDestinationConfig,
});
const syncsCreateVercelOutputSecretSyncConnection = z.looseObject({
	app: z.literal('vercel'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateVercelOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({
		scope: z.literal('project'),
		app: z.string().min(1),
		appName: z.string().min(1),
		env: syncsCreateVercelInputDestinationConfigVariant1Env,
		branch: z.string().optional(),
		teamId: z.string(),
		sensitive: z.boolean().optional(),
	});
const syncsCreateVercelOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		scope: z.literal('team'),
		teamId: z.string().min(1),
		teamName: z.string().optional(),
		targetEnvironments: z
			.array(z.enum(['development', 'preview', 'production']))
			.optional(),
		applyToAllCustomEnvironments: z.boolean().optional(),
		targetProjects: z.array(z.string()).optional(),
		sensitive: z.boolean().optional(),
	});
const syncsCreateVercelOutputSecretSyncDestinationConfig = z.union([
	syncsCreateVercelOutputSecretSyncDestinationConfigVariant1,
	syncsCreateVercelOutputSecretSyncDestinationConfigVariant2,
]);
const syncsCreateVercelOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateVercelOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('vercel'),
	destinationConfig: syncsCreateVercelOutputSecretSyncDestinationConfig,
});
const syncsCreateVercelOutput = z.looseObject({
	secretSync: syncsCreateVercelOutputSecretSync,
});
const syncsCreateWindmillInputDestinationConfig = z.strictObject({
	workspace: z.string().min(1),
	path: z.string().min(1),
});
const syncsCreateWindmillInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateWindmillInputDestinationConfig,
});
const syncsCreateWindmillOutputSecretSyncConnection = z.looseObject({
	app: z.literal('windmill'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateWindmillOutputSecretSyncDestinationConfig = z.looseObject({
	workspace: z.string().min(1),
	path: z.string().min(1),
});
const syncsCreateWindmillOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateWindmillOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('windmill'),
	destinationConfig: syncsCreateWindmillOutputSecretSyncDestinationConfig,
});
const syncsCreateWindmillOutput = z.looseObject({
	secretSync: syncsCreateWindmillOutputSecretSync,
});
const syncsCreateHashicorpVaultInputDestinationConfig = z.strictObject({
	mount: z.string().min(1).max(128),
	path: z.string().min(1).max(128),
});
const syncsCreateHashicorpVaultInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateHashicorpVaultInputDestinationConfig,
});
const syncsCreateHashicorpVaultOutputSecretSyncConnection = z.looseObject({
	app: z.literal('hashicorp-vault'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateHashicorpVaultOutputSecretSyncDestinationConfig =
	z.looseObject({
		mount: z.string().min(1).max(128),
		path: z.string().min(1).max(128),
	});
const syncsCreateHashicorpVaultOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateHashicorpVaultOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('hashicorp-vault'),
	destinationConfig: syncsCreateHashicorpVaultOutputSecretSyncDestinationConfig,
});
const syncsCreateHashicorpVaultOutput = z.looseObject({
	secretSync: syncsCreateHashicorpVaultOutputSecretSync,
});
const syncsCreateTeamcityInputDestinationConfig = z.strictObject({
	project: z.string().min(1),
	buildConfig: z.string().optional(),
});
const syncsCreateTeamcityInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateTeamcityInputDestinationConfig,
});
const syncsCreateTeamcityOutputSecretSyncConnection = z.looseObject({
	app: z.literal('teamcity'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateTeamcityOutputSecretSyncDestinationConfig = z.looseObject({
	project: z.string().min(1),
	buildConfig: z.string().optional(),
});
const syncsCreateTeamcityOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateTeamcityOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('teamcity'),
	destinationConfig: syncsCreateTeamcityOutputSecretSyncDestinationConfig,
});
const syncsCreateTeamcityOutput = z.looseObject({
	secretSync: syncsCreateTeamcityOutputSecretSync,
});
const syncsCreateOciVaultInputDestinationConfig = z.strictObject({
	compartmentOcid: z.string().min(1),
	vaultOcid: z.string().min(1),
	keyOcid: z.string().min(1),
});
const syncsCreateOciVaultInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateOciVaultInputDestinationConfig,
});
const syncsCreateOciVaultOutputSecretSyncConnection = z.looseObject({
	app: z.literal('oci'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateOciVaultOutputSecretSyncDestinationConfig = z.looseObject({
	compartmentOcid: z.string().min(1),
	vaultOcid: z.string().min(1),
	keyOcid: z.string().min(1),
});
const syncsCreateOciVaultOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateOciVaultOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('oci-vault'),
	destinationConfig: syncsCreateOciVaultOutputSecretSyncDestinationConfig,
});
const syncsCreateOciVaultOutput = z.looseObject({
	secretSync: syncsCreateOciVaultOutputSecretSync,
});
const syncsCreate1passwordInputDestinationConfig = z.strictObject({
	vaultId: z.string().min(1),
	valueLabel: z.string().optional(),
});
const syncsCreate1passwordInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreate1passwordInputDestinationConfig,
});
const syncsCreate1passwordOutputSecretSyncConnection = z.looseObject({
	app: z.literal('1password'),
	name: z.string(),
	id: z.string(),
});
const syncsCreate1passwordOutputSecretSyncDestinationConfig = z.looseObject({
	vaultId: z.string().min(1),
	valueLabel: z.string().optional(),
});
const syncsCreate1passwordOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreate1passwordOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('1password'),
	destinationConfig: syncsCreate1passwordOutputSecretSyncDestinationConfig,
});
const syncsCreate1passwordOutput = z.looseObject({
	secretSync: syncsCreate1passwordOutputSecretSync,
});
const syncsCreateHerokuInputDestinationConfig = z.strictObject({
	app: z.string().min(1),
	appName: z.string().min(1),
});
const syncsCreateHerokuInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateHerokuInputDestinationConfig,
});
const syncsCreateHerokuOutputSecretSyncConnection = z.looseObject({
	app: z.literal('heroku'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateHerokuOutputSecretSyncDestinationConfig = z.looseObject({
	app: z.string().min(1),
	appName: z.string().min(1),
});
const syncsCreateHerokuOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateHerokuOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('heroku'),
	destinationConfig: syncsCreateHerokuOutputSecretSyncDestinationConfig,
});
const syncsCreateHerokuOutput = z.looseObject({
	secretSync: syncsCreateHerokuOutputSecretSync,
});
const syncsCreateRenderInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	autoRedeployServices: z.boolean().optional(),
});
const syncsCreateRenderInputDestinationConfigVariant1 = z.strictObject({
	scope: z.literal('service'),
	serviceId: z.string().min(1),
	type: z.enum(['env', 'file']),
});
const syncsCreateRenderInputDestinationConfigVariant2 = z.strictObject({
	scope: z.literal('environment-group'),
	environmentGroupId: z.string().min(1),
	type: z.enum(['env', 'file']),
});
const syncsCreateRenderInputDestinationConfig = z.union([
	syncsCreateRenderInputDestinationConfigVariant1,
	syncsCreateRenderInputDestinationConfigVariant2,
]);
const syncsCreateRenderInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateRenderInputSyncOptions,
	destinationConfig: syncsCreateRenderInputDestinationConfig,
});
const syncsCreateRenderOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	autoRedeployServices: z.boolean().optional(),
});
const syncsCreateRenderOutputSecretSyncConnection = z.looseObject({
	app: z.literal('render'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateRenderOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({
		scope: z.literal('service'),
		serviceId: z.string().min(1),
		type: z.enum(['env', 'file']),
	});
const syncsCreateRenderOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		scope: z.literal('environment-group'),
		environmentGroupId: z.string().min(1),
		type: z.enum(['env', 'file']),
	});
const syncsCreateRenderOutputSecretSyncDestinationConfig = z.union([
	syncsCreateRenderOutputSecretSyncDestinationConfigVariant1,
	syncsCreateRenderOutputSecretSyncDestinationConfigVariant2,
]);
const syncsCreateRenderOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateRenderOutputSecretSyncSyncOptions,
	connection: syncsCreateRenderOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('render'),
	destinationConfig: syncsCreateRenderOutputSecretSyncDestinationConfig,
});
const syncsCreateRenderOutput = z.looseObject({
	secretSync: syncsCreateRenderOutputSecretSync,
});
const syncsCreateFlyioInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	autoRedeploy: z.boolean().optional(),
});
const syncsCreateFlyioInputDestinationConfig = z.strictObject({
	appId: z.string().min(1).max(255),
});
const syncsCreateFlyioInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateFlyioInputSyncOptions,
	destinationConfig: syncsCreateFlyioInputDestinationConfig,
});
const syncsCreateFlyioOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	autoRedeploy: z.boolean().optional(),
});
const syncsCreateFlyioOutputSecretSyncConnection = z.looseObject({
	app: z.literal('flyio'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateFlyioOutputSecretSyncDestinationConfig = z.looseObject({
	appId: z.string().min(1).max(255),
});
const syncsCreateFlyioOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateFlyioOutputSecretSyncSyncOptions,
	connection: syncsCreateFlyioOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('flyio'),
	destinationConfig: syncsCreateFlyioOutputSecretSyncDestinationConfig,
});
const syncsCreateFlyioOutput = z.looseObject({
	secretSync: syncsCreateFlyioOutputSecretSync,
});
const syncsCreateTriggerDevInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	markAsSecret: z.boolean().optional(),
});
const syncsCreateTriggerDevInputDestinationConfig = z.strictObject({
	projectRef: z.string().min(1).max(255),
	environment: z.string().min(1),
});
const syncsCreateTriggerDevInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateTriggerDevInputSyncOptions,
	destinationConfig: syncsCreateTriggerDevInputDestinationConfig,
});
const syncsCreateTriggerDevOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	markAsSecret: z.boolean().optional(),
});
const syncsCreateTriggerDevOutputSecretSyncConnection = z.looseObject({
	app: z.literal('trigger-dev'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateTriggerDevOutputSecretSyncDestinationConfig = z.looseObject({
	projectRef: z.string().min(1).max(255),
	environment: z.string().min(1),
});
const syncsCreateTriggerDevOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateTriggerDevOutputSecretSyncSyncOptions,
	connection: syncsCreateTriggerDevOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('trigger-dev'),
	destinationConfig: syncsCreateTriggerDevOutputSecretSyncDestinationConfig,
});
const syncsCreateTriggerDevOutput = z.looseObject({
	secretSync: syncsCreateTriggerDevOutputSecretSync,
});
const syncsCreateGitlabInputDestinationConfigVariant1 = z.strictObject({
	scope: z.literal('project'),
	projectId: z.string().min(1),
	projectName: z.string().min(1),
	targetEnvironment: z.string().optional(),
	shouldProtectSecrets: z.boolean().optional(),
	shouldMaskSecrets: z.boolean().optional(),
	shouldHideSecrets: z.boolean().optional(),
});
const syncsCreateGitlabInputDestinationConfigVariant2 = z.strictObject({
	scope: z.literal('group'),
	groupId: z.string().min(1),
	groupName: z.string().min(1),
	targetEnvironment: z.string().optional(),
	shouldProtectSecrets: z.boolean().optional(),
	shouldMaskSecrets: z.boolean().optional(),
	shouldHideSecrets: z.boolean().optional(),
});
const syncsCreateGitlabInputDestinationConfig = z.union([
	syncsCreateGitlabInputDestinationConfigVariant1,
	syncsCreateGitlabInputDestinationConfigVariant2,
]);
const syncsCreateGitlabInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateGitlabInputDestinationConfig,
});
const syncsCreateGitlabOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({
		scope: z.literal('project'),
		projectId: z.string().min(1),
		projectName: z.string().min(1),
		targetEnvironment: z.string().optional(),
		shouldProtectSecrets: z.boolean().optional(),
		shouldMaskSecrets: z.boolean().optional(),
		shouldHideSecrets: z.boolean().optional(),
	});
const syncsCreateGitlabOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		scope: z.literal('group'),
		groupId: z.string().min(1),
		groupName: z.string().min(1),
		targetEnvironment: z.string().optional(),
		shouldProtectSecrets: z.boolean().optional(),
		shouldMaskSecrets: z.boolean().optional(),
		shouldHideSecrets: z.boolean().optional(),
	});
const syncsCreateGitlabOutputSecretSyncDestinationConfig = z.union([
	syncsCreateGitlabOutputSecretSyncDestinationConfigVariant1,
	syncsCreateGitlabOutputSecretSyncDestinationConfigVariant2,
]);
const syncsCreateGitlabOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection:
		rotationsCreateGitlabServiceAccountTokenOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('gitlab'),
	destinationConfig: syncsCreateGitlabOutputSecretSyncDestinationConfig,
});
const syncsCreateGitlabOutput = z.looseObject({
	secretSync: syncsCreateGitlabOutputSecretSync,
});
const syncsCreateCloudflarePagesInputDestinationConfig = z.strictObject({
	projectName: z.string().min(1),
	environment: z.string().min(1),
	variableType: z.enum(['secret_text', 'plain_text']).optional(),
});
const syncsCreateCloudflarePagesInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateCloudflarePagesInputDestinationConfig,
});
const syncsCreateCloudflarePagesOutputSecretSyncDestinationConfig =
	z.looseObject({
		projectName: z.string().min(1),
		environment: z.string().min(1),
		variableType: z.enum(['secret_text', 'plain_text']).optional(),
	});
const syncsCreateCloudflarePagesOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: rotationsCreateCloudflareApiTokenOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('cloudflare-pages'),
	destinationConfig:
		syncsCreateCloudflarePagesOutputSecretSyncDestinationConfig,
});
const syncsCreateCloudflarePagesOutput = z.looseObject({
	secretSync: syncsCreateCloudflarePagesOutputSecretSync,
});
const syncsCreateCloudflareWorkersInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	syncNonSecretBindings: z.boolean().optional(),
});
const syncsCreateCloudflareWorkersInputDestinationConfig = z.strictObject({
	scriptId: z.string().min(1).max(64),
	variableType: z.enum(['secret_text', 'plain_text', 'json']).optional(),
	previewName: z.string().min(1).max(255).optional(),
});
const syncsCreateCloudflareWorkersInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateCloudflareWorkersInputSyncOptions,
	destinationConfig: syncsCreateCloudflareWorkersInputDestinationConfig,
});
const syncsCreateCloudflareWorkersOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	syncNonSecretBindings: z.boolean().optional(),
});
const syncsCreateCloudflareWorkersOutputSecretSyncDestinationConfig =
	z.looseObject({
		scriptId: z.string().min(1).max(64),
		variableType: z.enum(['secret_text', 'plain_text', 'json']).optional(),
		previewName: z.string().min(1).max(255).optional(),
	});
const syncsCreateCloudflareWorkersOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateCloudflareWorkersOutputSecretSyncSyncOptions,
	connection: rotationsCreateCloudflareApiTokenOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('cloudflare-workers'),
	destinationConfig:
		syncsCreateCloudflareWorkersOutputSecretSyncDestinationConfig,
});
const syncsCreateCloudflareWorkersOutput = z.looseObject({
	secretSync: syncsCreateCloudflareWorkersOutputSecretSync,
});
const syncsCreateCloudflareSecretsStoreInputDestinationConfig = z.strictObject({
	storeId: z.string().min(1).max(32),
	storeName: z.string().max(255).optional(),
	scopes: z.array(z.enum(['workers', 'ai_gateway', 'containers'])).min(1),
});
const syncsCreateCloudflareSecretsStoreInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateCloudflareSecretsStoreInputDestinationConfig,
});
const syncsCreateCloudflareSecretsStoreOutputSecretSyncDestinationConfig =
	z.looseObject({
		storeId: z.string().min(1).max(32),
		storeName: z.string().max(255).optional(),
		scopes: z.array(z.enum(['workers', 'ai_gateway', 'containers'])).min(1),
	});
const syncsCreateCloudflareSecretsStoreOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: rotationsCreateCloudflareApiTokenOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('cloudflare-secrets-store'),
	destinationConfig:
		syncsCreateCloudflareSecretsStoreOutputSecretSyncDestinationConfig,
});
const syncsCreateCloudflareSecretsStoreOutput = z.looseObject({
	secretSync: syncsCreateCloudflareSecretsStoreOutputSecretSync,
});
const syncsCreateConvexInputDestinationConfig = z.strictObject({
	deploymentName: z.string().regex(new RegExp('^[a-z0-9-]+$')).min(1).max(128),
});
const syncsCreateConvexInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateConvexInputDestinationConfig,
});
const syncsCreateConvexOutputSecretSyncDestinationConfig = z.looseObject({
	deploymentName: z.string().min(1).max(128),
});
const syncsCreateConvexOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: rotationsCreateConvexAccessKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('convex'),
	destinationConfig: syncsCreateConvexOutputSecretSyncDestinationConfig,
});
const syncsCreateConvexOutput = z.looseObject({
	secretSync: syncsCreateConvexOutputSecretSync,
});
const syncsCreateSupabaseInputDestinationConfig = z.strictObject({
	projectId: z.string().min(1).max(255),
	projectName: z.string().min(1).max(255),
});
const syncsCreateSupabaseInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateSupabaseInputDestinationConfig,
});
const syncsCreateSupabaseOutputSecretSyncDestinationConfig = z.looseObject({
	projectId: z.string().min(1).max(255),
	projectName: z.string().min(1).max(255),
});
const syncsCreateSupabaseOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: rotationsCreateSupabaseApiKeyOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('supabase'),
	destinationConfig: syncsCreateSupabaseOutputSecretSyncDestinationConfig,
});
const syncsCreateSupabaseOutput = z.looseObject({
	secretSync: syncsCreateSupabaseOutputSecretSync,
});
const syncsCreateRundeckInputDestinationConfig = z.strictObject({
	project: z.string().min(1).max(255),
	path: z.string().regex(new RegExp('^\\/')).min(1).max(255),
});
const syncsCreateRundeckInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateRundeckInputDestinationConfig,
});
const syncsCreateRundeckOutputSecretSyncConnection = z.looseObject({
	app: z.literal('rundeck'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateRundeckOutputSecretSyncDestinationConfig = z.looseObject({
	project: z.string().min(1).max(255),
	path: z.string().min(1).max(255),
});
const syncsCreateRundeckOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateRundeckOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('rundeck'),
	destinationConfig: syncsCreateRundeckOutputSecretSyncDestinationConfig,
});
const syncsCreateRundeckOutput = z.looseObject({
	secretSync: syncsCreateRundeckOutputSecretSync,
});
const syncsCreatePortainerInputDestinationConfig = z.strictObject({
	environmentId: z.number().int().gt(0),
	stackId: z.number().int().gt(0),
});
const syncsCreatePortainerInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreatePortainerInputDestinationConfig,
});
const syncsCreatePortainerOutputSecretSyncConnection = z.looseObject({
	app: z.literal('portainer'),
	name: z.string(),
	id: z.string(),
});
const syncsCreatePortainerOutputSecretSyncDestinationConfig = z.looseObject({
	environmentId: z.number().int().gt(0),
	stackId: z.number().int().gt(0),
});
const syncsCreatePortainerOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreatePortainerOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('portainer'),
	destinationConfig: syncsCreatePortainerOutputSecretSyncDestinationConfig,
});
const syncsCreatePortainerOutput = z.looseObject({
	secretSync: syncsCreatePortainerOutputSecretSync,
});
const syncsCreateZabbixInputDestinationConfigVariant1 = z.strictObject({
	scope: z.literal('host'),
	hostId: z.string().min(1).max(255),
	hostName: z.string().min(1).max(255),
	macroType: z.number().min(0).max(1),
});
const syncsCreateZabbixInputDestinationConfigVariant2 = z.strictObject({
	scope: z.literal('global'),
	macroType: z.number().min(0).max(1),
});
const syncsCreateZabbixInputDestinationConfig = z.union([
	syncsCreateZabbixInputDestinationConfigVariant1,
	syncsCreateZabbixInputDestinationConfigVariant2,
]);
const syncsCreateZabbixInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateZabbixInputDestinationConfig,
});
const syncsCreateZabbixOutputSecretSyncConnection = z.looseObject({
	app: z.literal('zabbix'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateZabbixOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({
		scope: z.literal('host'),
		hostId: z.string().min(1).max(255),
		hostName: z.string().min(1).max(255),
		macroType: z.number().min(0).max(1),
	});
const syncsCreateZabbixOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		scope: z.literal('global'),
		macroType: z.number().min(0).max(1),
	});
const syncsCreateZabbixOutputSecretSyncDestinationConfig = z.union([
	syncsCreateZabbixOutputSecretSyncDestinationConfigVariant1,
	syncsCreateZabbixOutputSecretSyncDestinationConfigVariant2,
]);
const syncsCreateZabbixOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateZabbixOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('zabbix'),
	destinationConfig: syncsCreateZabbixOutputSecretSyncDestinationConfig,
});
const syncsCreateZabbixOutput = z.looseObject({
	secretSync: syncsCreateZabbixOutputSecretSync,
});
const syncsCreateRailwayInputDestinationConfig = z.strictObject({
	projectId: z.string().min(1),
	projectName: z.string(),
	environmentId: z.string().min(1),
	environmentName: z.string(),
	serviceId: z.string().optional(),
	serviceName: z.string().optional(),
});
const syncsCreateRailwayInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateRailwayInputDestinationConfig,
});
const syncsCreateRailwayOutputSecretSyncConnection = z.looseObject({
	app: z.literal('railway'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateRailwayOutputSecretSyncDestinationConfig = z.looseObject({
	projectId: z.string().min(1),
	projectName: z.string(),
	environmentId: z.string().min(1),
	environmentName: z.string(),
	serviceId: z.string().optional(),
	serviceName: z.string().optional(),
});
const syncsCreateRailwayOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateRailwayOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('railway'),
	destinationConfig: syncsCreateRailwayOutputSecretSyncDestinationConfig,
});
const syncsCreateRailwayOutput = z.looseObject({
	secretSync: syncsCreateRailwayOutputSecretSync,
});
const syncsCreateChecklyInputDestinationConfig = z.strictObject({
	accountId: z.string().min(1).max(255),
	accountName: z.string().min(1).max(255).optional(),
	groupId: z.string().min(1).max(255).optional(),
	groupName: z.string().min(1).max(255).optional(),
});
const syncsCreateChecklyInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateChecklyInputDestinationConfig,
});
const syncsCreateChecklyOutputSecretSyncConnection = z.looseObject({
	app: z.literal('checkly'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateChecklyOutputSecretSyncDestinationConfig = z.looseObject({
	accountId: z.string().min(1).max(255),
	accountName: z.string().min(1).max(255).optional(),
	groupId: z.string().min(1).max(255).optional(),
	groupName: z.string().min(1).max(255).optional(),
});
const syncsCreateChecklyOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateChecklyOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('checkly'),
	destinationConfig: syncsCreateChecklyOutputSecretSyncDestinationConfig,
});
const syncsCreateChecklyOutput = z.looseObject({
	secretSync: syncsCreateChecklyOutputSecretSync,
});
const syncsCreateDigitalOceanAppPlatformInputDestinationConfig = z.strictObject(
	{ appId: z.string().min(1).max(255), appName: z.string().min(1).max(255) },
);
const syncsCreateDigitalOceanAppPlatformInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateDigitalOceanAppPlatformInputDestinationConfig,
});
const syncsCreateDigitalOceanAppPlatformOutputSecretSyncConnection =
	z.looseObject({
		app: z.literal('digital-ocean'),
		name: z.string(),
		id: z.string(),
	});
const syncsCreateDigitalOceanAppPlatformOutputSecretSyncDestinationConfig =
	z.looseObject({
		appId: z.string().min(1).max(255),
		appName: z.string().min(1).max(255),
	});
const syncsCreateDigitalOceanAppPlatformOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateDigitalOceanAppPlatformOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('digital-ocean-app-platform'),
	destinationConfig:
		syncsCreateDigitalOceanAppPlatformOutputSecretSyncDestinationConfig,
});
const syncsCreateDigitalOceanAppPlatformOutput = z.looseObject({
	secretSync: syncsCreateDigitalOceanAppPlatformOutputSecretSync,
});
const syncsCreateNetlifyInputDestinationConfig = z.strictObject({
	accountId: z.string().min(1).max(255),
	accountName: z.string().min(1).max(255).optional(),
	siteId: z.string().min(1).max(255).optional(),
	siteName: z.string().min(1).max(255).optional(),
	context: z
		.enum([
			'all',
			'deploy-preview',
			'production',
			'branch-deploy',
			'dev',
			'branch',
		])
		.optional(),
});
const syncsCreateNetlifyInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateNetlifyInputDestinationConfig,
});
const syncsCreateNetlifyOutputSecretSyncConnection = z.looseObject({
	app: z.literal('netlify'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateNetlifyOutputSecretSyncDestinationConfig = z.looseObject({
	accountId: z.string().min(1).max(255),
	accountName: z.string().min(1).max(255).optional(),
	siteId: z.string().min(1).max(255).optional(),
	siteName: z.string().min(1).max(255).optional(),
	context: z
		.enum([
			'all',
			'deploy-preview',
			'production',
			'branch-deploy',
			'dev',
			'branch',
		])
		.optional(),
});
const syncsCreateNetlifyOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateNetlifyOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('netlify'),
	destinationConfig: syncsCreateNetlifyOutputSecretSyncDestinationConfig,
});
const syncsCreateNetlifyOutput = z.looseObject({
	secretSync: syncsCreateNetlifyOutputSecretSync,
});
const syncsCreateNorthflankInputDestinationConfig = z.strictObject({
	projectId: z.string().min(1),
	projectName: z.string().optional(),
	secretGroupId: z.string().min(1),
	secretGroupName: z.string().optional(),
});
const syncsCreateNorthflankInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateNorthflankInputDestinationConfig,
});
const syncsCreateNorthflankOutputSecretSyncConnection = z.looseObject({
	app: z.literal('northflank'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateNorthflankOutputSecretSyncDestinationConfig = z.looseObject({
	projectId: z.string().min(1),
	projectName: z.string().optional(),
	secretGroupId: z.string().min(1),
	secretGroupName: z.string().optional(),
});
const syncsCreateNorthflankOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateNorthflankOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('northflank'),
	destinationConfig: syncsCreateNorthflankOutputSecretSyncDestinationConfig,
});
const syncsCreateNorthflankOutput = z.looseObject({
	secretSync: syncsCreateNorthflankOutputSecretSync,
});
const syncsCreateBitbucketInputDestinationConfig = z.strictObject({
	repositorySlug: z.string(),
	environmentId: z.string().optional(),
	workspaceSlug: z.string(),
});
const syncsCreateBitbucketInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateBitbucketInputDestinationConfig,
});
const syncsCreateBitbucketOutputSecretSyncConnection = z.looseObject({
	app: z.literal('bitbucket'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateBitbucketOutputSecretSyncDestinationConfig = z.looseObject({
	repositorySlug: z.string(),
	environmentId: z.string().optional(),
	workspaceSlug: z.string(),
});
const syncsCreateBitbucketOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateBitbucketOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('bitbucket'),
	destinationConfig: syncsCreateBitbucketOutputSecretSyncDestinationConfig,
});
const syncsCreateBitbucketOutput = z.looseObject({
	secretSync: syncsCreateBitbucketOutputSecretSync,
});
const syncsCreateLaravelForgeInputDestinationConfig = z.strictObject({
	orgSlug: z.string().min(1).max(512),
	orgName: z.string().optional(),
	serverId: z.string().min(1),
	serverName: z.string().optional(),
	siteId: z.string().min(1),
	siteName: z.string().optional(),
});
const syncsCreateLaravelForgeInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateLaravelForgeInputDestinationConfig,
});
const syncsCreateLaravelForgeOutputSecretSyncConnection = z.looseObject({
	app: z.literal('laravel-forge'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateLaravelForgeOutputSecretSyncDestinationConfig = z.looseObject({
	orgSlug: z.string().min(1).max(512),
	orgName: z.string().optional(),
	serverId: z.string().min(1),
	serverName: z.string().optional(),
	siteId: z.string().min(1),
	siteName: z.string().optional(),
});
const syncsCreateLaravelForgeOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateLaravelForgeOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('laravel-forge'),
	destinationConfig: syncsCreateLaravelForgeOutputSecretSyncDestinationConfig,
});
const syncsCreateLaravelForgeOutput = z.looseObject({
	secretSync: syncsCreateLaravelForgeOutputSecretSync,
});
const syncsCreateChefInputDestinationConfig = z.strictObject({
	dataBagName: z.string().min(1).max(256),
	dataBagItemName: z.string().min(1).max(256),
	shouldEncryptSecrets: z.boolean().optional(),
});
const syncsCreateChefInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateChefInputDestinationConfig,
});
const syncsCreateChefOutputSecretSyncConnection = z.looseObject({
	app: z.literal('chef'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateChefOutputSecretSyncDestinationConfig = z.looseObject({
	dataBagName: z.string().min(1).max(256),
	dataBagItemName: z.string().min(1).max(256),
	shouldEncryptSecrets: z.boolean().optional(),
});
const syncsCreateChefOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateChefOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('chef'),
	destinationConfig: syncsCreateChefOutputSecretSyncDestinationConfig,
});
const syncsCreateChefOutput = z.looseObject({
	secretSync: syncsCreateChefOutputSecretSync,
});
const syncsCreateOctopusDeployInputDestinationConfigScope = z.intersection(
	z.literal('project'),
	z.literal('project'),
);
const syncsCreateOctopusDeployInputDestinationConfigScopeValues =
	z.strictObject({
		environments: z.array(z.string()).optional(),
		roles: z.array(z.string()).optional(),
		machines: z.array(z.string()).optional(),
		processes: z.array(z.string()).optional(),
		actions: z.array(z.string()).optional(),
		channels: z.array(z.string()).optional(),
	});
const syncsCreateOctopusDeployInputDestinationConfig = z.strictObject({
	spaceId: z.string().min(1),
	spaceName: z.string().optional(),
	scope: syncsCreateOctopusDeployInputDestinationConfigScope,
	projectId: z.string().min(1),
	projectName: z.string().optional(),
	scopeValues:
		syncsCreateOctopusDeployInputDestinationConfigScopeValues.optional(),
});
const syncsCreateOctopusDeployInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateOctopusDeployInputDestinationConfig,
});
const syncsCreateOctopusDeployOutputSecretSyncConnection = z.looseObject({
	app: z.literal('octopus-deploy'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateOctopusDeployOutputSecretSyncDestinationConfigScopeValues =
	z.looseObject({
		environments: z.array(z.string()).optional(),
		roles: z.array(z.string()).optional(),
		machines: z.array(z.string()).optional(),
		processes: z.array(z.string()).optional(),
		actions: z.array(z.string()).optional(),
		channels: z.array(z.string()).optional(),
	});
const syncsCreateOctopusDeployOutputSecretSyncDestinationConfig = z.looseObject(
	{
		spaceId: z.string().min(1),
		spaceName: z.string().optional(),
		scope: syncsCreateOctopusDeployInputDestinationConfigScope,
		projectId: z.string().min(1),
		projectName: z.string().optional(),
		scopeValues:
			syncsCreateOctopusDeployOutputSecretSyncDestinationConfigScopeValues.optional(),
	},
);
const syncsCreateOctopusDeployOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateOctopusDeployOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('octopus-deploy'),
	destinationConfig: syncsCreateOctopusDeployOutputSecretSyncDestinationConfig,
});
const syncsCreateOctopusDeployOutput = z.looseObject({
	secretSync: syncsCreateOctopusDeployOutputSecretSync,
});
const syncsCreateCircleciInputDestinationConfig = z.strictObject({
	orgName: z.string().min(1),
	projectName: z.string().min(1),
	projectId: z.string().min(1),
});
const syncsCreateCircleciInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateCircleciInputDestinationConfig,
});
const syncsCreateCircleciOutputSecretSyncConnection = z.looseObject({
	app: z.literal('circleci'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateCircleciOutputSecretSyncDestinationConfig = z.looseObject({
	orgName: z.string().min(1),
	projectName: z.string().min(1),
	projectId: z.string().min(1),
});
const syncsCreateCircleciOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateCircleciOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('circleci'),
	destinationConfig: syncsCreateCircleciOutputSecretSyncDestinationConfig,
});
const syncsCreateCircleciOutput = z.looseObject({
	secretSync: syncsCreateCircleciOutputSecretSync,
});
const syncsCreateAzureEntraIdScimInputSyncOptionsDisableSecretDeletion =
	z.union([z.literal(false), z.never()]);
const syncsCreateAzureEntraIdScimInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().optional(),
	disableSecretDeletion:
		syncsCreateAzureEntraIdScimInputSyncOptionsDisableSecretDeletion.optional(),
	secretKey: z.string().min(1),
});
const syncsCreateAzureEntraIdScimInputDestinationConfig = z.strictObject({
	servicePrincipalId: z.uuid().min(1),
	servicePrincipalDisplayName: z.string().optional(),
});
const syncsCreateAzureEntraIdScimInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateAzureEntraIdScimInputSyncOptions,
	destinationConfig: syncsCreateAzureEntraIdScimInputDestinationConfig,
});
const syncsCreateAzureEntraIdScimOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().optional(),
	disableSecretDeletion:
		syncsCreateAzureEntraIdScimInputSyncOptionsDisableSecretDeletion.optional(),
	secretId: z.string().optional(),
});
const syncsCreateAzureEntraIdScimOutputSecretSyncConnection = z.looseObject({
	app: z.literal('azure-entra-id'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateAzureEntraIdScimOutputSecretSyncDestinationConfig =
	z.looseObject({
		servicePrincipalId: z.string().min(1),
		servicePrincipalDisplayName: z.string().optional(),
	});
const syncsCreateAzureEntraIdScimOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateAzureEntraIdScimOutputSecretSyncSyncOptions,
	connection: syncsCreateAzureEntraIdScimOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('azure-entra-id-scim'),
	destinationConfig:
		syncsCreateAzureEntraIdScimOutputSecretSyncDestinationConfig,
});
const syncsCreateAzureEntraIdScimOutput = z.looseObject({
	secretSync: syncsCreateAzureEntraIdScimOutputSecretSync,
});
const syncsCreateExternalInfisicalInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().optional(),
	disableSecretDeletion: z.boolean().optional(),
});
const syncsCreateExternalInfisicalInputDestinationConfig = z.strictObject({
	projectId: z.string().min(1),
	environment: z.string().min(1),
	secretPath: z.string().min(1),
});
const syncsCreateExternalInfisicalInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateExternalInfisicalInputSyncOptions,
	destinationConfig: syncsCreateExternalInfisicalInputDestinationConfig,
});
const syncsCreateExternalInfisicalOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.enum([
		'overwrite-destination',
		'import-prioritize-source',
		'import-prioritize-destination',
	]),
	keySchema: z.string().optional(),
	disableSecretDeletion: z.boolean().optional(),
});
const syncsCreateExternalInfisicalOutputSecretSyncConnection = z.looseObject({
	app: z.literal('external-infisical'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateExternalInfisicalOutputSecretSyncDestinationConfig =
	z.looseObject({
		projectId: z.string().min(1),
		environment: z.string().min(1),
		secretPath: z.string().min(1),
	});
const syncsCreateExternalInfisicalOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateExternalInfisicalOutputSecretSyncSyncOptions,
	connection: syncsCreateExternalInfisicalOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('external-infisical'),
	destinationConfig:
		syncsCreateExternalInfisicalOutputSecretSyncDestinationConfig,
});
const syncsCreateExternalInfisicalOutput = z.looseObject({
	secretSync: syncsCreateExternalInfisicalOutputSecretSync,
});
const syncsCreateOvhInputDestinationConfig = z.strictObject({
	path: z.string().min(1).max(128),
});
const syncsCreateOvhInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateOvhInputDestinationConfig,
});
const syncsCreateOvhOutputSecretSyncConnection = z.looseObject({
	app: z.literal('ovh'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateOvhOutputSecretSyncDestinationConfig = z.looseObject({
	path: z.string().min(1).max(128),
});
const syncsCreateOvhOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateOvhOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('ovh'),
	destinationConfig: syncsCreateOvhOutputSecretSyncDestinationConfig,
});
const syncsCreateOvhOutput = z.looseObject({
	secretSync: syncsCreateOvhOutputSecretSync,
});
const syncsCreateDevinInputDestinationConfig = z.strictObject({
	orgId: z.string().regex(new RegExp('^org\\-')).min(1),
});
const syncsCreateDevinInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateDevinInputDestinationConfig,
});
const syncsCreateDevinOutputSecretSyncConnection = z.looseObject({
	app: z.literal('devin'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateDevinOutputSecretSyncDestinationConfig = z.looseObject({
	orgId: z.string().min(1),
});
const syncsCreateDevinOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateDevinOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('devin'),
	destinationConfig: syncsCreateDevinOutputSecretSyncDestinationConfig,
});
const syncsCreateDevinOutput = z.looseObject({
	secretSync: syncsCreateDevinOutputSecretSync,
});
const syncsCreateOnaInputDestinationConfig = z.strictObject({
	projectId: z.string().min(1),
	projectName: z.string().optional(),
});
const syncsCreateOnaInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateOnaInputDestinationConfig,
});
const syncsCreateOnaOutputSecretSyncConnection = z.looseObject({
	app: z.literal('ona'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateOnaOutputSecretSyncDestinationConfig = z.looseObject({
	projectId: z.string().min(1),
	projectName: z.string().optional(),
});
const syncsCreateOnaOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateOnaOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('ona'),
	destinationConfig: syncsCreateOnaOutputSecretSyncDestinationConfig,
});
const syncsCreateOnaOutput = z.looseObject({
	secretSync: syncsCreateOnaOutputSecretSync,
});
const syncsCreateTravisCiInputDestinationConfig = z.strictObject({
	repositoryId: z.string().min(1),
	repositorySlug: z.string().min(1),
	branch: z.string().min(1).optional(),
});
const syncsCreateTravisCiInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateTravisCiInputDestinationConfig,
});
const syncsCreateTravisCiOutputSecretSyncConnection = z.looseObject({
	app: z.literal('travis-ci'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateTravisCiOutputSecretSyncDestinationConfig = z.looseObject({
	repositoryId: z.string().min(1),
	repositorySlug: z.string().min(1),
	branch: z.string().min(1).optional(),
});
const syncsCreateTravisCiOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateTravisCiOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('travis-ci'),
	destinationConfig: syncsCreateTravisCiOutputSecretSyncDestinationConfig,
});
const syncsCreateTravisCiOutput = z.looseObject({
	secretSync: syncsCreateTravisCiOutputSecretSync,
});
const syncsCreateSnowflakeInputDestinationConfig = z.strictObject({
	database: z.string().min(1),
	schema: z.string().min(1),
});
const syncsCreateSnowflakeInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateSnowflakeInputDestinationConfig,
});
const syncsCreateSnowflakeOutputSecretSyncDestinationConfig = z.looseObject({
	database: z.string().min(1),
	schema: z.string().min(1),
});
const syncsCreateSnowflakeOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: rotationsCreateSnowflakeUserKeyPairOutputSecretRotationConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('snowflake'),
	destinationConfig: syncsCreateSnowflakeOutputSecretSyncDestinationConfig,
});
const syncsCreateSnowflakeOutput = z.looseObject({
	secretSync: syncsCreateSnowflakeOutputSecretSync,
});
const syncsCreateHasuraCloudInputDestinationConfig = z.strictObject({
	projectId: z.string().min(1),
	projectName: z.string(),
});
const syncsCreateHasuraCloudInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateHasuraCloudInputDestinationConfig,
});
const syncsCreateHasuraCloudOutputSecretSyncConnection = z.looseObject({
	app: z.literal('hasura-cloud'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateHasuraCloudOutputSecretSyncDestinationConfig = z.looseObject({
	projectId: z.string().min(1),
	projectName: z.string(),
});
const syncsCreateHasuraCloudOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateHasuraCloudOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('hasura-cloud'),
	destinationConfig: syncsCreateHasuraCloudOutputSecretSyncDestinationConfig,
});
const syncsCreateHasuraCloudOutput = z.looseObject({
	secretSync: syncsCreateHasuraCloudOutputSecretSync,
});
const syncsCreateQoveryInputDestinationConfig = z.strictObject({
	organizationId: z.string().min(1),
	organizationName: z.string().optional(),
	projectId: z.string().min(1),
	projectName: z.string().optional(),
	environmentId: z.string().optional(),
	environmentName: z.string().optional(),
	variableType: z.enum(['secret', 'variable']).optional(),
});
const syncsCreateQoveryInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateQoveryInputDestinationConfig,
});
const syncsCreateQoveryOutputSecretSyncConnection = z.looseObject({
	app: z.literal('qovery'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateQoveryOutputSecretSyncDestinationConfig = z.looseObject({
	organizationId: z.string().min(1),
	organizationName: z.string().optional(),
	projectId: z.string().min(1),
	projectName: z.string().optional(),
	environmentId: z.string().optional(),
	environmentName: z.string().optional(),
	variableType: z.enum(['secret', 'variable']).optional(),
});
const syncsCreateQoveryOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateQoveryOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('qovery'),
	destinationConfig: syncsCreateQoveryOutputSecretSyncDestinationConfig,
});
const syncsCreateQoveryOutput = z.looseObject({
	secretSync: syncsCreateQoveryOutputSecretSync,
});
const syncsCreateCloud66InputDestinationConfig = z.strictObject({
	stackId: z.string().min(1),
	stackName: z.string().min(1),
});
const syncsCreateCloud66Input = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateCloud66InputDestinationConfig,
});
const syncsCreateCloud66OutputSecretSyncConnection = z.looseObject({
	app: z.literal('cloud-66'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateCloud66OutputSecretSyncDestinationConfig = z.looseObject({
	stackId: z.string().min(1),
	stackName: z.string().min(1),
});
const syncsCreateCloud66OutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateCloud66OutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('cloud-66'),
	destinationConfig: syncsCreateCloud66OutputSecretSyncDestinationConfig,
});
const syncsCreateCloud66Output = z.looseObject({
	secretSync: syncsCreateCloud66OutputSecretSync,
});
const syncsCreateSpaceliftInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	writeOnly: z.boolean().optional(),
});
const syncsCreateSpaceliftInputDestinationConfig = z.strictObject({
	contextId: z.string().min(1),
	contextName: z.string().min(1),
	configType: z.enum(['environment-variable', 'file-mount']),
	mountPath: z.string().optional(),
	fileMountFormat: z.enum(['dot-env', 'secret-per-file']).optional(),
});
const syncsCreateSpaceliftInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateSpaceliftInputSyncOptions,
	destinationConfig: syncsCreateSpaceliftInputDestinationConfig,
});
const syncsCreateSpaceliftOutputSecretSyncSyncOptions = z.looseObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().max(255).optional(),
	disableSecretDeletion: z.boolean().optional(),
	writeOnly: z.boolean().optional(),
});
const syncsCreateSpaceliftOutputSecretSyncConnection = z.looseObject({
	app: z.literal('spacelift'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateSpaceliftOutputSecretSyncDestinationConfig = z.looseObject({
	contextId: z.string().min(1),
	contextName: z.string().min(1),
	configType: z.enum(['environment-variable', 'file-mount']),
	mountPath: z.string().optional(),
	fileMountFormat: z.enum(['dot-env', 'secret-per-file']).optional(),
});
const syncsCreateSpaceliftOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateSpaceliftOutputSecretSyncSyncOptions,
	connection: syncsCreateSpaceliftOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('spacelift'),
	destinationConfig: syncsCreateSpaceliftOutputSecretSyncDestinationConfig,
});
const syncsCreateSpaceliftOutput = z.looseObject({
	secretSync: syncsCreateSpaceliftOutputSecretSync,
});
const syncsCreateDaytonaInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: rotationsListOptionsInput,
});
const syncsCreateDaytonaOutputSecretSyncConnection = z.looseObject({
	app: z.literal('daytona'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateDaytonaOutputSecretSyncDestinationConfig = z.looseObject({});
const syncsCreateDaytonaOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateDaytonaOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('daytona'),
	destinationConfig: syncsCreateDaytonaOutputSecretSyncDestinationConfig,
});
const syncsCreateDaytonaOutput = z.looseObject({
	secretSync: syncsCreateDaytonaOutputSecretSync,
});
const syncsCreateKeeperPasswordManagerInputDestinationConfig = z.strictObject({
	folderUid: z
		.string()
		.regex(new RegExp('^[A-Za-z0-9_-]{1,64}$'))
		.min(1)
		.max(64),
	folderName: z.string().max(255).optional(),
});
const syncsCreateKeeperPasswordManagerInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateKeeperPasswordManagerInputDestinationConfig,
});
const syncsCreateKeeperPasswordManagerOutputSecretSyncConnection =
	z.looseObject({ app: z.literal('keeper'), name: z.string(), id: z.string() });
const syncsCreateKeeperPasswordManagerOutputSecretSyncDestinationConfig =
	z.looseObject({
		folderUid: z.string().min(1).max(64),
		folderName: z.string().max(255).optional(),
	});
const syncsCreateKeeperPasswordManagerOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateKeeperPasswordManagerOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('keeper-password-manager'),
	destinationConfig:
		syncsCreateKeeperPasswordManagerOutputSecretSyncDestinationConfig,
});
const syncsCreateKeeperPasswordManagerOutput = z.looseObject({
	secretSync: syncsCreateKeeperPasswordManagerOutputSecretSync,
});
const syncsCreateJenkinsInputDestinationConfigVariant1 = z.strictObject({
	scope: z.literal('global'),
});
const syncsCreateJenkinsInputDestinationConfigVariant2 = z.strictObject({
	scope: z.literal('folder'),
	folderPath: z.string().min(1).max(255),
});
const syncsCreateJenkinsInputDestinationConfig = z.union([
	syncsCreateJenkinsInputDestinationConfigVariant1,
	syncsCreateJenkinsInputDestinationConfigVariant2,
]);
const syncsCreateJenkinsInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateJenkinsInputDestinationConfig,
});
const syncsCreateJenkinsOutputSecretSyncConnection = z.looseObject({
	app: z.literal('jenkins'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateJenkinsOutputSecretSyncDestinationConfigVariant1 =
	z.looseObject({ scope: z.literal('global') });
const syncsCreateJenkinsOutputSecretSyncDestinationConfigVariant2 =
	z.looseObject({
		scope: z.literal('folder'),
		folderPath: z.string().min(1).max(255),
	});
const syncsCreateJenkinsOutputSecretSyncDestinationConfig = z.union([
	syncsCreateJenkinsOutputSecretSyncDestinationConfigVariant1,
	syncsCreateJenkinsOutputSecretSyncDestinationConfigVariant2,
]);
const syncsCreateJenkinsOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateJenkinsOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('jenkins'),
	destinationConfig: syncsCreateJenkinsOutputSecretSyncDestinationConfig,
});
const syncsCreateJenkinsOutput = z.looseObject({
	secretSync: syncsCreateJenkinsOutputSecretSync,
});
const syncsCreateCoolifyInputDestinationConfig = z.strictObject({
	resourceType: z.enum(['application', 'service', 'database']),
	resourceId: z.string().regex(new RegExp('^[A-Za-z0-9_-]+$')).min(1).max(255),
	resourceName: z.string().min(1).max(255),
	scope: z.enum(['production', 'preview']).optional(),
});
const syncsCreateCoolifyInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions,
	destinationConfig: syncsCreateCoolifyInputDestinationConfig,
});
const syncsCreateCoolifyOutputSecretSyncConnection = z.looseObject({
	app: z.literal('coolify'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateCoolifyOutputSecretSyncDestinationConfig = z.looseObject({
	resourceType: z.enum(['application', 'service', 'database']),
	resourceId: z.string().min(1).max(255),
	resourceName: z.string().min(1).max(255),
	scope: z.enum(['production', 'preview']).optional(),
});
const syncsCreateCoolifyOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerOutputSecretSyncSyncOptions,
	connection: syncsCreateCoolifyOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('coolify'),
	destinationConfig: syncsCreateCoolifyOutputSecretSyncDestinationConfig,
});
const syncsCreateCoolifyOutput = z.looseObject({
	secretSync: syncsCreateCoolifyOutputSecretSync,
});
const syncsCreateBuildkiteInputDestinationConfigPipelinesItem = z.strictObject({
	id: z.uuid(),
	name: z.string().min(1).max(255),
});
const syncsCreateBuildkiteInputDestinationConfig = z.strictObject({
	organizationSlug: z
		.string()
		.regex(new RegExp('^[A-Za-z0-9_-]+$'))
		.min(1)
		.max(255),
	clusterId: z.uuid(),
	clusterName: z.string().min(1).max(255),
	pipelines: z
		.array(syncsCreateBuildkiteInputDestinationConfigPipelinesItem)
		.max(100)
		.optional(),
});
const syncsCreateBuildkiteInput = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions,
	destinationConfig: syncsCreateBuildkiteInputDestinationConfig,
});
const syncsCreateBuildkiteOutputSecretSyncConnection = z.looseObject({
	app: z.literal('buildkite'),
	name: z.string(),
	id: z.string(),
});
const syncsCreateBuildkiteOutputSecretSyncDestinationConfigPipelinesItem =
	z.looseObject({ id: z.string(), name: z.string().min(1).max(255) });
const syncsCreateBuildkiteOutputSecretSyncDestinationConfig = z.looseObject({
	organizationSlug: z.string().min(1).max(255),
	clusterId: z.string(),
	clusterName: z.string().min(1).max(255),
	pipelines: z
		.array(syncsCreateBuildkiteOutputSecretSyncDestinationConfigPipelinesItem)
		.optional(),
});
const syncsCreateBuildkiteOutputSecretSync = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	version: z.number().optional(),
	projectId: z.string(),
	folderId: z.string().nullable().optional(),
	connectionId: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	syncStatus: z.string().nullable().optional(),
	lastSyncJobId: z.string().nullable().optional(),
	lastSyncMessage: z.string().nullable().optional(),
	lastSyncedAt: z.string().nullable().optional(),
	importStatus: z.string().nullable().optional(),
	lastImportJobId: z.string().nullable().optional(),
	lastImportMessage: z.string().nullable().optional(),
	lastImportedAt: z.string().nullable().optional(),
	removeStatus: z.string().nullable().optional(),
	lastRemoveJobId: z.string().nullable().optional(),
	lastRemoveMessage: z.string().nullable().optional(),
	lastRemovedAt: z.string().nullable().optional(),
	lastSyncResult: z.string().nullable().optional(),
	includeAllSubFolders: z.boolean().optional(),
	syncOptions: syncsCreateGithubOutputSecretSyncSyncOptions,
	connection: syncsCreateBuildkiteOutputSecretSyncConnection,
	environment:
		rotationsCreatePostgresCredentialsOutputSecretRotationEnvironment.nullable(),
	folder:
		rotationsCreatePostgresCredentialsOutputSecretRotationFolder.nullable(),
	destination: z.literal('buildkite'),
	destinationConfig: syncsCreateBuildkiteOutputSecretSyncDestinationConfig,
});
const syncsCreateBuildkiteOutput = z.looseObject({
	secretSync: syncsCreateBuildkiteOutputSecretSync,
});
const syncsCreateArgs = syncsCreateAwsParameterStoreInput.extend({
	destination: z.enum(['aws-parameter-store']),
});
const syncsCreateArgs2 = syncsCreateAwsSecretsManagerInput.extend({
	destination: z.enum(['aws-secrets-manager']),
});
const syncsCreateArgs3 = syncsCreateGithubInput.extend({
	destination: z.enum(['github']),
});
const syncsCreateArgs4 = syncsCreateGcpSecretManagerInput.extend({
	destination: z.enum(['gcp-secret-manager']),
});
const syncsCreateArgs5 = syncsCreateAzureKeyVaultInput.extend({
	destination: z.enum(['azure-key-vault']),
});
const syncsCreateArgs6 = syncsCreateAzureAppConfigurationInput.extend({
	destination: z.enum(['azure-app-configuration']),
});
const syncsCreateArgs7 = syncsCreateAzureDevopsInput.extend({
	destination: z.enum(['azure-devops']),
});
const syncsCreateArgs8 = syncsCreateDatabricksInput.extend({
	destination: z.enum(['databricks']),
});
const syncsCreateArgs9 = syncsCreateHumanitecInput.extend({
	destination: z.enum(['humanitec']),
});
const syncsCreateArgs10 = syncsCreateTerraformCloudInput.extend({
	destination: z.enum(['terraform-cloud']),
});
const syncsCreateArgs11 = syncsCreateCamundaInput.extend({
	destination: z.enum(['camunda']),
});
const syncsCreateArgs12 = syncsCreateVercelInput.extend({
	destination: z.enum(['vercel']),
});
const syncsCreateArgs13 = syncsCreateWindmillInput.extend({
	destination: z.enum(['windmill']),
});
const syncsCreateArgs14 = syncsCreateHashicorpVaultInput.extend({
	destination: z.enum(['hashicorp-vault']),
});
const syncsCreateArgs15 = syncsCreateTeamcityInput.extend({
	destination: z.enum(['teamcity']),
});
const syncsCreateArgs16 = syncsCreateOciVaultInput.extend({
	destination: z.enum(['oci-vault']),
});
const syncsCreateArgs17 = syncsCreate1passwordInput.extend({
	destination: z.enum(['1password']),
});
const syncsCreateArgs18 = syncsCreateHerokuInput.extend({
	destination: z.enum(['heroku']),
});
const syncsCreateArgs19 = syncsCreateRenderInput.extend({
	destination: z.enum(['render']),
});
const syncsCreateArgs20 = syncsCreateFlyioInput.extend({
	destination: z.enum(['flyio']),
});
const syncsCreateArgs21 = syncsCreateTriggerDevInput.extend({
	destination: z.enum(['trigger-dev']),
});
const syncsCreateArgs22 = syncsCreateGitlabInput.extend({
	destination: z.enum(['gitlab']),
});
const syncsCreateArgs23 = syncsCreateCloudflarePagesInput.extend({
	destination: z.enum(['cloudflare-pages']),
});
const syncsCreateArgs24 = syncsCreateCloudflareWorkersInput.extend({
	destination: z.enum(['cloudflare-workers']),
});
const syncsCreateArgs25 = syncsCreateCloudflareSecretsStoreInput.extend({
	destination: z.enum(['cloudflare-secrets-store']),
});
const syncsCreateArgs26 = syncsCreateConvexInput.extend({
	destination: z.enum(['convex']),
});
const syncsCreateArgs27 = syncsCreateSupabaseInput.extend({
	destination: z.enum(['supabase']),
});
const syncsCreateArgs28 = syncsCreateRundeckInput.extend({
	destination: z.enum(['rundeck']),
});
const syncsCreateArgs29 = syncsCreatePortainerInput.extend({
	destination: z.enum(['portainer']),
});
const syncsCreateArgs30 = syncsCreateZabbixInput.extend({
	destination: z.enum(['zabbix']),
});
const syncsCreateArgs31 = syncsCreateRailwayInput.extend({
	destination: z.enum(['railway']),
});
const syncsCreateArgs32 = syncsCreateChecklyInput.extend({
	destination: z.enum(['checkly']),
});
const syncsCreateArgs33 = syncsCreateDigitalOceanAppPlatformInput.extend({
	destination: z.enum(['digital-ocean-app-platform']),
});
const syncsCreateArgs34 = syncsCreateNetlifyInput.extend({
	destination: z.enum(['netlify']),
});
const syncsCreateArgs35 = syncsCreateNorthflankInput.extend({
	destination: z.enum(['northflank']),
});
const syncsCreateArgs36 = syncsCreateBitbucketInput.extend({
	destination: z.enum(['bitbucket']),
});
const syncsCreateArgs37 = syncsCreateLaravelForgeInput.extend({
	destination: z.enum(['laravel-forge']),
});
const syncsCreateArgs38 = syncsCreateChefInput.extend({
	destination: z.enum(['chef']),
});
const syncsCreateArgs39 = syncsCreateOctopusDeployInput.extend({
	destination: z.enum(['octopus-deploy']),
});
const syncsCreateArgs40 = syncsCreateCircleciInput.extend({
	destination: z.enum(['circleci']),
});
const syncsCreateArgs41 = syncsCreateAzureEntraIdScimInput.extend({
	destination: z.enum(['azure-entra-id-scim']),
});
const syncsCreateArgs42 = syncsCreateExternalInfisicalInput.extend({
	destination: z.enum(['external-infisical']),
});
const syncsCreateArgs43 = syncsCreateOvhInput.extend({
	destination: z.enum(['ovh']),
});
const syncsCreateArgs44 = syncsCreateDevinInput.extend({
	destination: z.enum(['devin']),
});
const syncsCreateArgs45 = syncsCreateOnaInput.extend({
	destination: z.enum(['ona']),
});
const syncsCreateArgs46 = syncsCreateTravisCiInput.extend({
	destination: z.enum(['travis-ci']),
});
const syncsCreateArgs47 = syncsCreateSnowflakeInput.extend({
	destination: z.enum(['snowflake']),
});
const syncsCreateArgs48 = syncsCreateHasuraCloudInput.extend({
	destination: z.enum(['hasura-cloud']),
});
const syncsCreateArgs49 = syncsCreateQoveryInput.extend({
	destination: z.enum(['qovery']),
});
const syncsCreateArgs50 = syncsCreateCloud66Input.extend({
	destination: z.enum(['cloud-66']),
});
const syncsCreateArgs51 = syncsCreateSpaceliftInput.extend({
	destination: z.enum(['spacelift']),
});
const syncsCreateArgs52 = syncsCreateDaytonaInput.extend({
	destination: z.enum(['daytona']),
});
const syncsCreateArgs53 = syncsCreateKeeperPasswordManagerInput.extend({
	destination: z.enum(['keeper-password-manager']),
});
const syncsCreateArgs54 = syncsCreateJenkinsInput.extend({
	destination: z.enum(['jenkins']),
});
const syncsCreateArgs55 = syncsCreateCoolifyInput.extend({
	destination: z.enum(['coolify']),
});
const syncsCreateArgs56 = syncsCreateBuildkiteInput.extend({
	destination: z.enum(['buildkite']),
});
const syncsCreateForm = z.strictObject({
	name: z.string().min(1).max(256),
	projectId: z.string().min(1),
	description: z.string().max(256).nullable().optional(),
	connectionId: z.uuid(),
	environment: z.string().min(1).max(64),
	secretPath: z.string().min(1),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: z.record(z.string(), unspecifiedValue),
	destinationConfig: z.record(z.string(), unspecifiedValue),
	destination: z.enum([
		'aws-parameter-store',
		'aws-secrets-manager',
		'github',
		'gcp-secret-manager',
		'azure-key-vault',
		'azure-app-configuration',
		'azure-devops',
		'databricks',
		'humanitec',
		'terraform-cloud',
		'camunda',
		'vercel',
		'windmill',
		'hashicorp-vault',
		'teamcity',
		'oci-vault',
		'1password',
		'heroku',
		'render',
		'flyio',
		'trigger-dev',
		'gitlab',
		'cloudflare-pages',
		'cloudflare-workers',
		'cloudflare-secrets-store',
		'convex',
		'supabase',
		'rundeck',
		'portainer',
		'zabbix',
		'railway',
		'checkly',
		'digital-ocean-app-platform',
		'netlify',
		'northflank',
		'bitbucket',
		'laravel-forge',
		'chef',
		'octopus-deploy',
		'circleci',
		'azure-entra-id-scim',
		'external-infisical',
		'ovh',
		'devin',
		'ona',
		'travis-ci',
		'snowflake',
		'hasura-cloud',
		'qovery',
		'cloud-66',
		'spacelift',
		'daytona',
		'keeper-password-manager',
		'jenkins',
		'coolify',
		'buildkite',
	]),
});
const syncsDeleteAwsParameterStoreInput = z.strictObject({
	removeSecrets: z.boolean().optional(),
	syncId: z.uuid(),
});
const syncsDeleteArgs = syncsDeleteAwsParameterStoreInput.extend({
	destination: z.enum([
		'aws-parameter-store',
		'aws-secrets-manager',
		'github',
		'gcp-secret-manager',
		'azure-key-vault',
		'azure-app-configuration',
		'azure-devops',
		'databricks',
		'humanitec',
		'terraform-cloud',
		'camunda',
		'vercel',
		'windmill',
		'hashicorp-vault',
		'teamcity',
		'oci-vault',
		'1password',
		'heroku',
		'render',
		'flyio',
		'trigger-dev',
		'gitlab',
		'cloudflare-pages',
		'cloudflare-workers',
		'cloudflare-secrets-store',
		'convex',
		'supabase',
		'rundeck',
		'portainer',
		'zabbix',
		'railway',
		'checkly',
		'digital-ocean-app-platform',
		'netlify',
		'northflank',
		'bitbucket',
		'laravel-forge',
		'chef',
		'octopus-deploy',
		'circleci',
		'azure-entra-id-scim',
		'external-infisical',
		'ovh',
		'devin',
		'ona',
		'travis-ci',
		'snowflake',
		'hasura-cloud',
		'qovery',
		'cloud-66',
		'spacelift',
		'daytona',
		'keeper-password-manager',
		'jenkins',
		'coolify',
		'buildkite',
	]),
});
const syncsGetAwsParameterStoreInput = z.strictObject({ syncId: z.uuid() });
const syncsGetArgs = syncsGetAwsParameterStoreInput.extend({
	destination: z.enum([
		'aws-parameter-store',
		'aws-secrets-manager',
		'github',
		'gcp-secret-manager',
		'azure-key-vault',
		'azure-app-configuration',
		'azure-devops',
		'databricks',
		'humanitec',
		'terraform-cloud',
		'camunda',
		'vercel',
		'windmill',
		'hashicorp-vault',
		'teamcity',
		'oci-vault',
		'1password',
		'heroku',
		'render',
		'flyio',
		'trigger-dev',
		'gitlab',
		'cloudflare-pages',
		'cloudflare-workers',
		'cloudflare-secrets-store',
		'convex',
		'supabase',
		'rundeck',
		'portainer',
		'zabbix',
		'railway',
		'checkly',
		'digital-ocean-app-platform',
		'netlify',
		'northflank',
		'bitbucket',
		'laravel-forge',
		'chef',
		'octopus-deploy',
		'circleci',
		'azure-entra-id-scim',
		'external-infisical',
		'ovh',
		'devin',
		'ona',
		'travis-ci',
		'snowflake',
		'hasura-cloud',
		'qovery',
		'cloud-66',
		'spacelift',
		'daytona',
		'keeper-password-manager',
		'jenkins',
		'coolify',
		'buildkite',
	]),
});
const syncsGetByNameAwsParameterStoreInput = z.strictObject({
	projectId: z.string().min(1),
	syncName: pathSegment.pipe(z.string().min(1)),
});
const syncsGetByNameArgs = syncsGetByNameAwsParameterStoreInput.extend({
	destination: z.enum([
		'aws-parameter-store',
		'aws-secrets-manager',
		'github',
		'gcp-secret-manager',
		'azure-key-vault',
		'azure-app-configuration',
		'azure-devops',
		'databricks',
		'humanitec',
		'terraform-cloud',
		'camunda',
		'vercel',
		'windmill',
		'hashicorp-vault',
		'teamcity',
		'oci-vault',
		'1password',
		'heroku',
		'render',
		'flyio',
		'trigger-dev',
		'gitlab',
		'cloudflare-pages',
		'cloudflare-workers',
		'cloudflare-secrets-store',
		'convex',
		'supabase',
		'rundeck',
		'portainer',
		'zabbix',
		'railway',
		'checkly',
		'digital-ocean-app-platform',
		'netlify',
		'northflank',
		'bitbucket',
		'laravel-forge',
		'chef',
		'octopus-deploy',
		'circleci',
		'azure-entra-id-scim',
		'external-infisical',
		'ovh',
		'devin',
		'ona',
		'travis-ci',
		'snowflake',
		'hasura-cloud',
		'qovery',
		'cloud-66',
		'spacelift',
		'daytona',
		'keeper-password-manager',
		'jenkins',
		'coolify',
		'buildkite',
	]),
});
const syncsImportSecretsAwsParameterStoreInput = z.strictObject({
	importBehavior: z.enum(['prioritize-source', 'prioritize-destination']),
	syncId: z.uuid(),
});
const syncsImportSecretsArgs = syncsImportSecretsAwsParameterStoreInput.extend({
	destination: z.enum([
		'aws-parameter-store',
		'aws-secrets-manager',
		'github',
		'gcp-secret-manager',
		'azure-key-vault',
		'azure-app-configuration',
		'azure-devops',
		'databricks',
		'humanitec',
		'terraform-cloud',
		'camunda',
		'vercel',
		'windmill',
		'hashicorp-vault',
		'teamcity',
		'oci-vault',
		'1password',
		'heroku',
		'render',
		'flyio',
		'trigger-dev',
		'gitlab',
		'cloudflare-pages',
		'cloudflare-workers',
		'cloudflare-secrets-store',
		'convex',
		'supabase',
		'rundeck',
		'portainer',
		'zabbix',
		'railway',
		'checkly',
		'digital-ocean-app-platform',
		'netlify',
		'northflank',
		'bitbucket',
		'laravel-forge',
		'chef',
		'octopus-deploy',
		'circleci',
		'azure-entra-id-scim',
		'external-infisical',
		'ovh',
		'devin',
		'ona',
		'travis-ci',
		'snowflake',
		'hasura-cloud',
		'qovery',
		'cloud-66',
		'spacelift',
		'daytona',
		'keeper-password-manager',
		'jenkins',
		'coolify',
		'buildkite',
	]),
});
const syncsListOutputSecretSyncsItem = z.union([
	syncsCreateAwsParameterStoreOutputSecretSync,
	syncsCreateAwsSecretsManagerOutputSecretSync,
	syncsCreateGithubOutputSecretSync,
	syncsCreateGcpSecretManagerOutputSecretSync,
	syncsCreateAzureKeyVaultOutputSecretSync,
	syncsCreateAzureAppConfigurationOutputSecretSync,
	syncsCreateAzureDevopsOutputSecretSync,
	syncsCreateDatabricksOutputSecretSync,
	syncsCreateHumanitecOutputSecretSync,
	syncsCreateTerraformCloudOutputSecretSync,
	syncsCreateCamundaOutputSecretSync,
	syncsCreateVercelOutputSecretSync,
	syncsCreateWindmillOutputSecretSync,
	syncsCreateHashicorpVaultOutputSecretSync,
	syncsCreateTeamcityOutputSecretSync,
	syncsCreateOciVaultOutputSecretSync,
	syncsCreate1passwordOutputSecretSync,
	syncsCreateHerokuOutputSecretSync,
	syncsCreateRenderOutputSecretSync,
	syncsCreateFlyioOutputSecretSync,
	syncsCreateTriggerDevOutputSecretSync,
	syncsCreateGitlabOutputSecretSync,
	syncsCreateCloudflarePagesOutputSecretSync,
	syncsCreateCloudflareWorkersOutputSecretSync,
	syncsCreateCloudflareSecretsStoreOutputSecretSync,
	syncsCreateConvexOutputSecretSync,
	syncsCreateSupabaseOutputSecretSync,
	syncsCreateRundeckOutputSecretSync,
	syncsCreatePortainerOutputSecretSync,
	syncsCreateJenkinsOutputSecretSync,
	syncsCreateCoolifyOutputSecretSync,
	syncsCreateBuildkiteOutputSecretSync,
	syncsCreateZabbixOutputSecretSync,
	syncsCreateRailwayOutputSecretSync,
	syncsCreateChecklyOutputSecretSync,
	syncsCreateDigitalOceanAppPlatformOutputSecretSync,
	syncsCreateNetlifyOutputSecretSync,
	syncsCreateNorthflankOutputSecretSync,
	syncsCreateBitbucketOutputSecretSync,
	syncsCreateLaravelForgeOutputSecretSync,
	syncsCreateChefOutputSecretSync,
	syncsCreateOctopusDeployOutputSecretSync,
	syncsCreateCircleciOutputSecretSync,
	syncsCreateAzureEntraIdScimOutputSecretSync,
	syncsCreateExternalInfisicalOutputSecretSync,
	syncsCreateOvhOutputSecretSync,
	syncsCreateDevinOutputSecretSync,
	syncsCreateOnaOutputSecretSync,
	syncsCreateTravisCiOutputSecretSync,
	syncsCreateSnowflakeOutputSecretSync,
	syncsCreateHasuraCloudOutputSecretSync,
	syncsCreateQoveryOutputSecretSync,
	syncsCreateCloud66OutputSecretSync,
	syncsCreateSpaceliftOutputSecretSync,
	syncsCreateDaytonaOutputSecretSync,
	syncsCreateKeeperPasswordManagerOutputSecretSync,
]);
const syncsListOutput = z.looseObject({
	secretSyncs: z.array(syncsListOutputSecretSyncsItem),
});
const syncsListByProviderAwsParameterStoreOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateAwsParameterStoreOutputSecretSync),
});
const syncsListByProviderAwsSecretsManagerOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateAwsSecretsManagerOutputSecretSync),
});
const syncsListByProviderGithubOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateGithubOutputSecretSync),
});
const syncsListByProviderGcpSecretManagerOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateGcpSecretManagerOutputSecretSync),
});
const syncsListByProviderAzureKeyVaultOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateAzureKeyVaultOutputSecretSync),
});
const syncsListByProviderAzureAppConfigurationOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateAzureAppConfigurationOutputSecretSync),
});
const syncsListByProviderAzureDevopsOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateAzureDevopsOutputSecretSync),
});
const syncsListByProviderDatabricksOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateDatabricksOutputSecretSync),
});
const syncsListByProviderHumanitecOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateHumanitecOutputSecretSync),
});
const syncsListByProviderTerraformCloudOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateTerraformCloudOutputSecretSync),
});
const syncsListByProviderCamundaOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateCamundaOutputSecretSync),
});
const syncsListByProviderVercelOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateVercelOutputSecretSync),
});
const syncsListByProviderWindmillOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateWindmillOutputSecretSync),
});
const syncsListByProviderHashicorpVaultOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateHashicorpVaultOutputSecretSync),
});
const syncsListByProviderTeamcityOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateTeamcityOutputSecretSync),
});
const syncsListByProviderOciVaultOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateOciVaultOutputSecretSync),
});
const syncsListByProvider1passwordOutput = z.looseObject({
	secretSyncs: z.array(syncsCreate1passwordOutputSecretSync),
});
const syncsListByProviderHerokuOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateHerokuOutputSecretSync),
});
const syncsListByProviderRenderOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateRenderOutputSecretSync),
});
const syncsListByProviderFlyioOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateFlyioOutputSecretSync),
});
const syncsListByProviderTriggerDevOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateTriggerDevOutputSecretSync),
});
const syncsListByProviderGitlabOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateGitlabOutputSecretSync),
});
const syncsListByProviderCloudflarePagesOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateCloudflarePagesOutputSecretSync),
});
const syncsListByProviderCloudflareWorkersOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateCloudflareWorkersOutputSecretSync),
});
const syncsListByProviderCloudflareSecretsStoreOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateCloudflareSecretsStoreOutputSecretSync),
});
const syncsListByProviderConvexOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateConvexOutputSecretSync),
});
const syncsListByProviderSupabaseOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateSupabaseOutputSecretSync),
});
const syncsListByProviderRundeckOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateRundeckOutputSecretSync),
});
const syncsListByProviderPortainerOutput = z.looseObject({
	secretSyncs: z.array(syncsCreatePortainerOutputSecretSync),
});
const syncsListByProviderZabbixOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateZabbixOutputSecretSync),
});
const syncsListByProviderRailwayOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateRailwayOutputSecretSync),
});
const syncsListByProviderChecklyOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateChecklyOutputSecretSync),
});
const syncsListByProviderDigitalOceanAppPlatformOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateDigitalOceanAppPlatformOutputSecretSync),
});
const syncsListByProviderNetlifyOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateNetlifyOutputSecretSync),
});
const syncsListByProviderNorthflankOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateNorthflankOutputSecretSync),
});
const syncsListByProviderBitbucketOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateBitbucketOutputSecretSync),
});
const syncsListByProviderLaravelForgeOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateLaravelForgeOutputSecretSync),
});
const syncsListByProviderChefOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateChefOutputSecretSync),
});
const syncsListByProviderOctopusDeployOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateOctopusDeployOutputSecretSync),
});
const syncsListByProviderCircleciOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateCircleciOutputSecretSync),
});
const syncsListByProviderAzureEntraIdScimOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateAzureEntraIdScimOutputSecretSync),
});
const syncsListByProviderExternalInfisicalOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateExternalInfisicalOutputSecretSync),
});
const syncsListByProviderOvhOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateOvhOutputSecretSync),
});
const syncsListByProviderDevinOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateDevinOutputSecretSync),
});
const syncsListByProviderOnaOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateOnaOutputSecretSync),
});
const syncsListByProviderTravisCiOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateTravisCiOutputSecretSync),
});
const syncsListByProviderSnowflakeOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateSnowflakeOutputSecretSync),
});
const syncsListByProviderHasuraCloudOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateHasuraCloudOutputSecretSync),
});
const syncsListByProviderQoveryOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateQoveryOutputSecretSync),
});
const syncsListByProviderCloud66Output = z.looseObject({
	secretSyncs: z.array(syncsCreateCloud66OutputSecretSync),
});
const syncsListByProviderSpaceliftOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateSpaceliftOutputSecretSync),
});
const syncsListByProviderDaytonaOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateDaytonaOutputSecretSync),
});
const syncsListByProviderKeeperPasswordManagerOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateKeeperPasswordManagerOutputSecretSync),
});
const syncsListByProviderJenkinsOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateJenkinsOutputSecretSync),
});
const syncsListByProviderCoolifyOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateCoolifyOutputSecretSync),
});
const syncsListByProviderBuildkiteOutput = z.looseObject({
	secretSyncs: z.array(syncsCreateBuildkiteOutputSecretSync),
});
const syncsListByProviderArgs = rotationsListInput.extend({
	destination: z.enum([
		'aws-parameter-store',
		'aws-secrets-manager',
		'github',
		'gcp-secret-manager',
		'azure-key-vault',
		'azure-app-configuration',
		'azure-devops',
		'databricks',
		'humanitec',
		'terraform-cloud',
		'camunda',
		'vercel',
		'windmill',
		'hashicorp-vault',
		'teamcity',
		'oci-vault',
		'1password',
		'heroku',
		'render',
		'flyio',
		'trigger-dev',
		'gitlab',
		'cloudflare-pages',
		'cloudflare-workers',
		'cloudflare-secrets-store',
		'convex',
		'supabase',
		'rundeck',
		'portainer',
		'zabbix',
		'railway',
		'checkly',
		'digital-ocean-app-platform',
		'netlify',
		'northflank',
		'bitbucket',
		'laravel-forge',
		'chef',
		'octopus-deploy',
		'circleci',
		'azure-entra-id-scim',
		'external-infisical',
		'ovh',
		'devin',
		'ona',
		'travis-ci',
		'snowflake',
		'hasura-cloud',
		'qovery',
		'cloud-66',
		'spacelift',
		'daytona',
		'keeper-password-manager',
		'jenkins',
		'coolify',
		'buildkite',
	]),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant1 = z.looseObject({
	name: z.literal('AWS Parameter Store'),
	connection: z.literal('aws'),
	destination: z.literal('aws-parameter-store'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
	supportsPreserveFolderStructure: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant2 = z.looseObject({
	name: z.literal('AWS Secrets Manager'),
	connection: z.literal('aws'),
	destination: z.literal('aws-secrets-manager'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
	supportsPreserveFolderStructure: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant3 = z.looseObject({
	name: z.literal('GitHub'),
	connection: z.literal('github'),
	destination: z.literal('github'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant4 = z.looseObject({
	name: z.literal('GCP Secret Manager'),
	connection: z.literal('gcp'),
	destination: z.literal('gcp-secret-manager'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant5 = z.looseObject({
	name: z.literal('Azure Key Vault'),
	connection: z.literal('azure-key-vault'),
	destination: z.literal('azure-key-vault'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant6 = z.looseObject({
	name: z.literal('Azure App Configuration'),
	connection: z.literal('azure-app-configuration'),
	destination: z.literal('azure-app-configuration'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant7 = z.looseObject({
	name: z.literal('Azure DevOps'),
	connection: z.literal('azure-devops'),
	destination: z.literal('azure-devops'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant8 = z.looseObject({
	name: z.literal('Databricks'),
	connection: z.literal('databricks'),
	destination: z.literal('databricks'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant9 = z.looseObject({
	name: z.literal('Humanitec'),
	connection: z.literal('humanitec'),
	destination: z.literal('humanitec'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant10 = z.looseObject({
	name: z.literal('Terraform Cloud'),
	connection: z.literal('terraform-cloud'),
	destination: z.literal('terraform-cloud'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant11 = z.looseObject({
	name: z.literal('Camunda'),
	connection: z.literal('camunda'),
	destination: z.literal('camunda'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant12 = z.looseObject({
	name: z.literal('Vercel'),
	connection: z.literal('vercel'),
	destination: z.literal('vercel'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant13 = z.looseObject({
	name: z.literal('Windmill'),
	connection: z.literal('windmill'),
	destination: z.literal('windmill'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant14 = z.looseObject({
	name: z.literal('Hashicorp Vault'),
	connection: z.literal('hashicorp-vault'),
	destination: z.literal('hashicorp-vault'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant15 = z.looseObject({
	name: z.literal('TeamCity'),
	connection: z.literal('teamcity'),
	destination: z.literal('teamcity'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant16 = z.looseObject({
	name: z.literal('OCI Vault'),
	connection: z.literal('oci'),
	destination: z.literal('oci-vault'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
	enterprise: z.boolean(),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant17 = z.looseObject({
	name: z.literal('1Password'),
	connection: z.literal('1password'),
	destination: z.literal('1password'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant18 = z.looseObject({
	name: z.literal('Heroku'),
	connection: z.literal('heroku'),
	destination: z.literal('heroku'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant19 = z.looseObject({
	name: z.literal('Render'),
	connection: z.literal('render'),
	destination: z.literal('render'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant20 = z.looseObject({
	name: z.literal('Fly.io'),
	connection: z.literal('flyio'),
	destination: z.literal('flyio'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant21 = z.looseObject({
	name: z.literal('Trigger.dev'),
	connection: z.literal('trigger-dev'),
	destination: z.literal('trigger-dev'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant22 = z.looseObject({
	name: z.literal('GitLab'),
	connection: z.literal('gitlab'),
	destination: z.literal('gitlab'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant23 = z.looseObject({
	name: z.literal('Cloudflare Pages'),
	connection: z.literal('cloudflare'),
	destination: z.literal('cloudflare-pages'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant24 = z.looseObject({
	name: z.literal('Cloudflare Workers'),
	connection: z.literal('cloudflare'),
	destination: z.literal('cloudflare-workers'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant25 = z.looseObject({
	name: z.literal('Cloudflare Secrets Store'),
	connection: z.literal('cloudflare'),
	destination: z.literal('cloudflare-secrets-store'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant26 = z.looseObject({
	name: z.literal('Convex'),
	connection: z.literal('convex'),
	destination: z.literal('convex'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant27 = z.looseObject({
	name: z.literal('Digital Ocean App Platform'),
	connection: z.literal('digital-ocean'),
	destination: z.literal('digital-ocean-app-platform'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant28 = z.looseObject({
	name: z.literal('Zabbix'),
	connection: z.literal('zabbix'),
	destination: z.literal('zabbix'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant29 = z.looseObject({
	name: z.literal('Railway'),
	connection: z.literal('railway'),
	destination: z.literal('railway'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant30 = z.looseObject({
	name: z.literal('Checkly'),
	connection: z.literal('checkly'),
	destination: z.literal('checkly'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant31 = z.looseObject({
	name: z.literal('Supabase'),
	connection: z.literal('supabase'),
	destination: z.literal('supabase'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant32 = z.looseObject({
	name: z.literal('Rundeck'),
	connection: z.literal('rundeck'),
	destination: z.literal('rundeck'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant33 = z.looseObject({
	name: z.literal('Portainer'),
	connection: z.literal('portainer'),
	destination: z.literal('portainer'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant34 = z.looseObject({
	name: z.literal('Jenkins'),
	connection: z.literal('jenkins'),
	destination: z.literal('jenkins'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant35 = z.looseObject({
	name: z.literal('Coolify'),
	connection: z.literal('coolify'),
	destination: z.literal('coolify'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant36 = z.looseObject({
	name: z.literal('Buildkite'),
	connection: z.literal('buildkite'),
	destination: z.literal('buildkite'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant37 = z.looseObject({
	name: z.literal('Netlify'),
	connection: z.literal('netlify'),
	destination: z.literal('netlify'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant38 = z.looseObject({
	name: z.literal('Northflank'),
	connection: z.literal('northflank'),
	destination: z.literal('northflank'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant39 = z.looseObject({
	name: z.literal('Bitbucket'),
	connection: z.literal('bitbucket'),
	destination: z.literal('bitbucket'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant40 = z.looseObject({
	name: z.literal('Laravel Forge'),
	connection: z.literal('laravel-forge'),
	destination: z.literal('laravel-forge'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant41 = z.looseObject({
	name: z.literal('Chef'),
	connection: z.literal('chef'),
	destination: z.literal('chef'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
	enterprise: z.boolean(),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant42 = z.looseObject({
	name: z.literal('Octopus Deploy'),
	connection: z.literal('octopus-deploy'),
	destination: z.literal('octopus-deploy'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant43 = z.looseObject({
	name: z.literal('CircleCI'),
	connection: z.literal('circleci'),
	destination: z.literal('circleci'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant44 = z.looseObject({
	name: z.literal('Azure Entra ID SCIM'),
	connection: z.literal('azure-entra-id'),
	destination: z.literal('azure-entra-id-scim'),
	canImportSecrets: z.literal(false),
	supportsKeySchema: z.literal(false),
	supportsDisableSecretDeletion: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(false),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant45 = z.looseObject({
	name: z.literal('Infisical'),
	connection: z.literal('external-infisical'),
	destination: z.literal('external-infisical'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
	supportsKeySchema: z.literal(false),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant46 = z.looseObject({
	name: z.literal('OVHcloud'),
	connection: z.literal('ovh'),
	destination: z.literal('ovh'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant47 = z.looseObject({
	name: z.literal('Devin'),
	connection: z.literal('devin'),
	destination: z.literal('devin'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant48 = z.looseObject({
	name: z.literal('Ona'),
	connection: z.literal('ona'),
	destination: z.literal('ona'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant49 = z.looseObject({
	name: z.literal('Travis CI'),
	connection: z.literal('travis-ci'),
	destination: z.literal('travis-ci'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant50 = z.looseObject({
	name: z.literal('Snowflake'),
	connection: z.literal('snowflake'),
	destination: z.literal('snowflake'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant51 = z.looseObject({
	name: z.literal('Hasura Cloud'),
	connection: z.literal('hasura-cloud'),
	destination: z.literal('hasura-cloud'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant52 = z.looseObject({
	name: z.literal('Qovery'),
	connection: z.literal('qovery'),
	destination: z.literal('qovery'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant53 = z.looseObject({
	name: z.literal('Cloud 66'),
	connection: z.literal('cloud-66'),
	destination: z.literal('cloud-66'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant54 = z.looseObject({
	name: z.literal('Spacelift'),
	connection: z.literal('spacelift'),
	destination: z.literal('spacelift'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant55 = z.looseObject({
	name: z.literal('Daytona'),
	connection: z.literal('daytona'),
	destination: z.literal('daytona'),
	canImportSecrets: z.literal(false),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItemVariant56 = z.looseObject({
	name: z.literal('Keeper Password Manager'),
	connection: z.literal('keeper'),
	destination: z.literal('keeper-password-manager'),
	canImportSecrets: z.literal(true),
	canRemoveSecretsOnDeletion: z.literal(true),
});
const syncsListOptionsOutputSecretSyncOptionsItem = z.union([
	syncsListOptionsOutputSecretSyncOptionsItemVariant1,
	syncsListOptionsOutputSecretSyncOptionsItemVariant2,
	syncsListOptionsOutputSecretSyncOptionsItemVariant3,
	syncsListOptionsOutputSecretSyncOptionsItemVariant4,
	syncsListOptionsOutputSecretSyncOptionsItemVariant5,
	syncsListOptionsOutputSecretSyncOptionsItemVariant6,
	syncsListOptionsOutputSecretSyncOptionsItemVariant7,
	syncsListOptionsOutputSecretSyncOptionsItemVariant8,
	syncsListOptionsOutputSecretSyncOptionsItemVariant9,
	syncsListOptionsOutputSecretSyncOptionsItemVariant10,
	syncsListOptionsOutputSecretSyncOptionsItemVariant11,
	syncsListOptionsOutputSecretSyncOptionsItemVariant12,
	syncsListOptionsOutputSecretSyncOptionsItemVariant13,
	syncsListOptionsOutputSecretSyncOptionsItemVariant14,
	syncsListOptionsOutputSecretSyncOptionsItemVariant15,
	syncsListOptionsOutputSecretSyncOptionsItemVariant16,
	syncsListOptionsOutputSecretSyncOptionsItemVariant17,
	syncsListOptionsOutputSecretSyncOptionsItemVariant18,
	syncsListOptionsOutputSecretSyncOptionsItemVariant19,
	syncsListOptionsOutputSecretSyncOptionsItemVariant20,
	syncsListOptionsOutputSecretSyncOptionsItemVariant21,
	syncsListOptionsOutputSecretSyncOptionsItemVariant22,
	syncsListOptionsOutputSecretSyncOptionsItemVariant23,
	syncsListOptionsOutputSecretSyncOptionsItemVariant24,
	syncsListOptionsOutputSecretSyncOptionsItemVariant25,
	syncsListOptionsOutputSecretSyncOptionsItemVariant26,
	syncsListOptionsOutputSecretSyncOptionsItemVariant27,
	syncsListOptionsOutputSecretSyncOptionsItemVariant28,
	syncsListOptionsOutputSecretSyncOptionsItemVariant29,
	syncsListOptionsOutputSecretSyncOptionsItemVariant30,
	syncsListOptionsOutputSecretSyncOptionsItemVariant31,
	syncsListOptionsOutputSecretSyncOptionsItemVariant32,
	syncsListOptionsOutputSecretSyncOptionsItemVariant33,
	syncsListOptionsOutputSecretSyncOptionsItemVariant34,
	syncsListOptionsOutputSecretSyncOptionsItemVariant35,
	syncsListOptionsOutputSecretSyncOptionsItemVariant36,
	syncsListOptionsOutputSecretSyncOptionsItemVariant37,
	syncsListOptionsOutputSecretSyncOptionsItemVariant38,
	syncsListOptionsOutputSecretSyncOptionsItemVariant39,
	syncsListOptionsOutputSecretSyncOptionsItemVariant40,
	syncsListOptionsOutputSecretSyncOptionsItemVariant41,
	syncsListOptionsOutputSecretSyncOptionsItemVariant42,
	syncsListOptionsOutputSecretSyncOptionsItemVariant43,
	syncsListOptionsOutputSecretSyncOptionsItemVariant44,
	syncsListOptionsOutputSecretSyncOptionsItemVariant45,
	syncsListOptionsOutputSecretSyncOptionsItemVariant46,
	syncsListOptionsOutputSecretSyncOptionsItemVariant47,
	syncsListOptionsOutputSecretSyncOptionsItemVariant48,
	syncsListOptionsOutputSecretSyncOptionsItemVariant49,
	syncsListOptionsOutputSecretSyncOptionsItemVariant50,
	syncsListOptionsOutputSecretSyncOptionsItemVariant51,
	syncsListOptionsOutputSecretSyncOptionsItemVariant52,
	syncsListOptionsOutputSecretSyncOptionsItemVariant53,
	syncsListOptionsOutputSecretSyncOptionsItemVariant54,
	syncsListOptionsOutputSecretSyncOptionsItemVariant55,
	syncsListOptionsOutputSecretSyncOptionsItemVariant56,
]);
const syncsListOptionsOutput = z.looseObject({
	secretSyncOptions: z.array(syncsListOptionsOutputSecretSyncOptionsItem),
});
const syncsUpdateAwsParameterStoreInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateAwsParameterStoreInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateAwsParameterStoreInputDestinationConfig.optional(),
});
const syncsUpdateAwsSecretsManagerInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateAwsParameterStoreInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateAwsSecretsManagerInputDestinationConfig.optional(),
});
const syncsUpdateGithubInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateGithubInputDestinationConfig.optional(),
});
const syncsUpdateGcpSecretManagerInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateGcpSecretManagerInputDestinationConfig.optional(),
});
const syncsUpdateAzureKeyVaultInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateAzureKeyVaultInputSyncOptions.optional(),
	destinationConfig: syncsCreateAzureKeyVaultInputDestinationConfig.optional(),
});
const syncsUpdateAzureAppConfigurationInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateAzureAppConfigurationInputDestinationConfig.optional(),
});
const syncsUpdateAzureDevopsInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateAzureDevopsInputDestinationConfig.optional(),
});
const syncsUpdateDatabricksInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateDatabricksInputDestinationConfig.optional(),
});
const syncsUpdateHumanitecInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateHumanitecInputDestinationConfig.optional(),
});
const syncsUpdateTerraformCloudInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateTerraformCloudInputDestinationConfig.optional(),
});
const syncsUpdateCamundaInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateCamundaInputDestinationConfig.optional(),
});
const syncsUpdateVercelInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateVercelInputDestinationConfig.optional(),
});
const syncsUpdateWindmillInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateWindmillInputDestinationConfig.optional(),
});
const syncsUpdateHashicorpVaultInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateHashicorpVaultInputDestinationConfig.optional(),
});
const syncsUpdateTeamcityInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateTeamcityInputDestinationConfig.optional(),
});
const syncsUpdateOciVaultInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateOciVaultInputDestinationConfig.optional(),
});
const syncsUpdate1passwordInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreate1passwordInputDestinationConfig.optional(),
});
const syncsUpdateHerokuInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateHerokuInputDestinationConfig.optional(),
});
const syncsUpdateRenderInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateRenderInputSyncOptions.optional(),
	destinationConfig: syncsCreateRenderInputDestinationConfig.optional(),
});
const syncsUpdateFlyioInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateFlyioInputSyncOptions.optional(),
	destinationConfig: syncsCreateFlyioInputDestinationConfig.optional(),
});
const syncsUpdateTriggerDevInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateTriggerDevInputSyncOptions.optional(),
	destinationConfig: syncsCreateTriggerDevInputDestinationConfig.optional(),
});
const syncsUpdateGitlabInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateGitlabInputDestinationConfig.optional(),
});
const syncsUpdateCloudflarePagesInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateCloudflarePagesInputDestinationConfig.optional(),
});
const syncsUpdateCloudflareWorkersInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateCloudflareWorkersInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateCloudflareWorkersInputDestinationConfig.optional(),
});
const syncsUpdateCloudflareSecretsStoreInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateCloudflareSecretsStoreInputDestinationConfig.optional(),
});
const syncsUpdateConvexInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateConvexInputDestinationConfig.optional(),
});
const syncsUpdateSupabaseInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateSupabaseInputDestinationConfig.optional(),
});
const syncsUpdateRundeckInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateRundeckInputDestinationConfig.optional(),
});
const syncsUpdatePortainerInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreatePortainerInputDestinationConfig.optional(),
});
const syncsUpdateZabbixInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateZabbixInputDestinationConfig.optional(),
});
const syncsUpdateRailwayInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateRailwayInputDestinationConfig.optional(),
});
const syncsUpdateChecklyInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateChecklyInputDestinationConfig.optional(),
});
const syncsUpdateDigitalOceanAppPlatformInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateDigitalOceanAppPlatformInputDestinationConfig.optional(),
});
const syncsUpdateNetlifyInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateNetlifyInputDestinationConfig.optional(),
});
const syncsUpdateNorthflankInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateNorthflankInputDestinationConfig.optional(),
});
const syncsUpdateBitbucketInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateBitbucketInputDestinationConfig.optional(),
});
const syncsUpdateLaravelForgeInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateLaravelForgeInputDestinationConfig.optional(),
});
const syncsUpdateChefInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateChefInputDestinationConfig.optional(),
});
const syncsUpdateOctopusDeployInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateOctopusDeployInputDestinationConfig.optional(),
});
const syncsUpdateCircleciInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateCircleciInputDestinationConfig.optional(),
});
const syncsUpdateAzureEntraIdScimInputSyncOptions = z.strictObject({
	initialSyncBehavior: z.literal('overwrite-destination'),
	keySchema: z.string().optional(),
	disableSecretDeletion:
		syncsCreateAzureEntraIdScimInputSyncOptionsDisableSecretDeletion.optional(),
	secretKey: z.string().min(1).optional(),
});
const syncsUpdateAzureEntraIdScimInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsUpdateAzureEntraIdScimInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateAzureEntraIdScimInputDestinationConfig.optional(),
});
const syncsUpdateExternalInfisicalInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateExternalInfisicalInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateExternalInfisicalInputDestinationConfig.optional(),
});
const syncsUpdateOvhInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateOvhInputDestinationConfig.optional(),
});
const syncsUpdateDevinInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateDevinInputDestinationConfig.optional(),
});
const syncsUpdateOnaInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateOnaInputDestinationConfig.optional(),
});
const syncsUpdateTravisCiInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateTravisCiInputDestinationConfig.optional(),
});
const syncsUpdateSnowflakeInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateSnowflakeInputDestinationConfig.optional(),
});
const syncsUpdateHasuraCloudInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateHasuraCloudInputDestinationConfig.optional(),
});
const syncsUpdateQoveryInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateQoveryInputDestinationConfig.optional(),
});
const syncsUpdateCloud66Input = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateCloud66InputDestinationConfig.optional(),
});
const syncsUpdateSpaceliftInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateSpaceliftInputSyncOptions.optional(),
	destinationConfig: syncsCreateSpaceliftInputDestinationConfig.optional(),
});
const syncsUpdateDaytonaInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: rotationsListOptionsInput.optional(),
});
const syncsUpdateKeeperPasswordManagerInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig:
		syncsCreateKeeperPasswordManagerInputDestinationConfig.optional(),
});
const syncsUpdateJenkinsInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateJenkinsInputDestinationConfig.optional(),
});
const syncsUpdateCoolifyInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGcpSecretManagerInputSyncOptions.optional(),
	destinationConfig: syncsCreateCoolifyInputDestinationConfig.optional(),
});
const syncsUpdateBuildkiteInput = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: syncsCreateGithubInputSyncOptions.optional(),
	destinationConfig: syncsCreateBuildkiteInputDestinationConfig.optional(),
});
const syncsUpdateArgs = syncsUpdateAwsParameterStoreInput.extend({
	destination: z.enum(['aws-parameter-store']),
});
const syncsUpdateArgs2 = syncsUpdateAwsSecretsManagerInput.extend({
	destination: z.enum(['aws-secrets-manager']),
});
const syncsUpdateArgs3 = syncsUpdateGithubInput.extend({
	destination: z.enum(['github']),
});
const syncsUpdateArgs4 = syncsUpdateGcpSecretManagerInput.extend({
	destination: z.enum(['gcp-secret-manager']),
});
const syncsUpdateArgs5 = syncsUpdateAzureKeyVaultInput.extend({
	destination: z.enum(['azure-key-vault']),
});
const syncsUpdateArgs6 = syncsUpdateAzureAppConfigurationInput.extend({
	destination: z.enum(['azure-app-configuration']),
});
const syncsUpdateArgs7 = syncsUpdateAzureDevopsInput.extend({
	destination: z.enum(['azure-devops']),
});
const syncsUpdateArgs8 = syncsUpdateDatabricksInput.extend({
	destination: z.enum(['databricks']),
});
const syncsUpdateArgs9 = syncsUpdateHumanitecInput.extend({
	destination: z.enum(['humanitec']),
});
const syncsUpdateArgs10 = syncsUpdateTerraformCloudInput.extend({
	destination: z.enum(['terraform-cloud']),
});
const syncsUpdateArgs11 = syncsUpdateCamundaInput.extend({
	destination: z.enum(['camunda']),
});
const syncsUpdateArgs12 = syncsUpdateVercelInput.extend({
	destination: z.enum(['vercel']),
});
const syncsUpdateArgs13 = syncsUpdateWindmillInput.extend({
	destination: z.enum(['windmill']),
});
const syncsUpdateArgs14 = syncsUpdateHashicorpVaultInput.extend({
	destination: z.enum(['hashicorp-vault']),
});
const syncsUpdateArgs15 = syncsUpdateTeamcityInput.extend({
	destination: z.enum(['teamcity']),
});
const syncsUpdateArgs16 = syncsUpdateOciVaultInput.extend({
	destination: z.enum(['oci-vault']),
});
const syncsUpdateArgs17 = syncsUpdate1passwordInput.extend({
	destination: z.enum(['1password']),
});
const syncsUpdateArgs18 = syncsUpdateHerokuInput.extend({
	destination: z.enum(['heroku']),
});
const syncsUpdateArgs19 = syncsUpdateRenderInput.extend({
	destination: z.enum(['render']),
});
const syncsUpdateArgs20 = syncsUpdateFlyioInput.extend({
	destination: z.enum(['flyio']),
});
const syncsUpdateArgs21 = syncsUpdateTriggerDevInput.extend({
	destination: z.enum(['trigger-dev']),
});
const syncsUpdateArgs22 = syncsUpdateGitlabInput.extend({
	destination: z.enum(['gitlab']),
});
const syncsUpdateArgs23 = syncsUpdateCloudflarePagesInput.extend({
	destination: z.enum(['cloudflare-pages']),
});
const syncsUpdateArgs24 = syncsUpdateCloudflareWorkersInput.extend({
	destination: z.enum(['cloudflare-workers']),
});
const syncsUpdateArgs25 = syncsUpdateCloudflareSecretsStoreInput.extend({
	destination: z.enum(['cloudflare-secrets-store']),
});
const syncsUpdateArgs26 = syncsUpdateConvexInput.extend({
	destination: z.enum(['convex']),
});
const syncsUpdateArgs27 = syncsUpdateSupabaseInput.extend({
	destination: z.enum(['supabase']),
});
const syncsUpdateArgs28 = syncsUpdateRundeckInput.extend({
	destination: z.enum(['rundeck']),
});
const syncsUpdateArgs29 = syncsUpdatePortainerInput.extend({
	destination: z.enum(['portainer']),
});
const syncsUpdateArgs30 = syncsUpdateZabbixInput.extend({
	destination: z.enum(['zabbix']),
});
const syncsUpdateArgs31 = syncsUpdateRailwayInput.extend({
	destination: z.enum(['railway']),
});
const syncsUpdateArgs32 = syncsUpdateChecklyInput.extend({
	destination: z.enum(['checkly']),
});
const syncsUpdateArgs33 = syncsUpdateDigitalOceanAppPlatformInput.extend({
	destination: z.enum(['digital-ocean-app-platform']),
});
const syncsUpdateArgs34 = syncsUpdateNetlifyInput.extend({
	destination: z.enum(['netlify']),
});
const syncsUpdateArgs35 = syncsUpdateNorthflankInput.extend({
	destination: z.enum(['northflank']),
});
const syncsUpdateArgs36 = syncsUpdateBitbucketInput.extend({
	destination: z.enum(['bitbucket']),
});
const syncsUpdateArgs37 = syncsUpdateLaravelForgeInput.extend({
	destination: z.enum(['laravel-forge']),
});
const syncsUpdateArgs38 = syncsUpdateChefInput.extend({
	destination: z.enum(['chef']),
});
const syncsUpdateArgs39 = syncsUpdateOctopusDeployInput.extend({
	destination: z.enum(['octopus-deploy']),
});
const syncsUpdateArgs40 = syncsUpdateCircleciInput.extend({
	destination: z.enum(['circleci']),
});
const syncsUpdateArgs41 = syncsUpdateAzureEntraIdScimInput.extend({
	destination: z.enum(['azure-entra-id-scim']),
});
const syncsUpdateArgs42 = syncsUpdateExternalInfisicalInput.extend({
	destination: z.enum(['external-infisical']),
});
const syncsUpdateArgs43 = syncsUpdateOvhInput.extend({
	destination: z.enum(['ovh']),
});
const syncsUpdateArgs44 = syncsUpdateDevinInput.extend({
	destination: z.enum(['devin']),
});
const syncsUpdateArgs45 = syncsUpdateOnaInput.extend({
	destination: z.enum(['ona']),
});
const syncsUpdateArgs46 = syncsUpdateTravisCiInput.extend({
	destination: z.enum(['travis-ci']),
});
const syncsUpdateArgs47 = syncsUpdateSnowflakeInput.extend({
	destination: z.enum(['snowflake']),
});
const syncsUpdateArgs48 = syncsUpdateHasuraCloudInput.extend({
	destination: z.enum(['hasura-cloud']),
});
const syncsUpdateArgs49 = syncsUpdateQoveryInput.extend({
	destination: z.enum(['qovery']),
});
const syncsUpdateArgs50 = syncsUpdateCloud66Input.extend({
	destination: z.enum(['cloud-66']),
});
const syncsUpdateArgs51 = syncsUpdateSpaceliftInput.extend({
	destination: z.enum(['spacelift']),
});
const syncsUpdateArgs52 = syncsUpdateDaytonaInput.extend({
	destination: z.enum(['daytona']),
});
const syncsUpdateArgs53 = syncsUpdateKeeperPasswordManagerInput.extend({
	destination: z.enum(['keeper-password-manager']),
});
const syncsUpdateArgs54 = syncsUpdateJenkinsInput.extend({
	destination: z.enum(['jenkins']),
});
const syncsUpdateArgs55 = syncsUpdateCoolifyInput.extend({
	destination: z.enum(['coolify']),
});
const syncsUpdateArgs56 = syncsUpdateBuildkiteInput.extend({
	destination: z.enum(['buildkite']),
});
const syncsUpdateForm = z.strictObject({
	syncId: z.uuid(),
	name: z.string().min(1).max(256).optional(),
	connectionId: z.uuid().optional(),
	description: z.string().max(256).nullable().optional(),
	environment: z.string().min(1).max(64).optional(),
	secretPath: z.string().min(1).optional(),
	includeAllSubFolders: z.boolean().optional(),
	isAutoSyncEnabled: z.boolean().optional(),
	syncOptions: z.record(z.string(), unspecifiedValue).optional(),
	destinationConfig: z.record(z.string(), unspecifiedValue).optional(),
	destination: z.enum([
		'aws-parameter-store',
		'aws-secrets-manager',
		'github',
		'gcp-secret-manager',
		'azure-key-vault',
		'azure-app-configuration',
		'azure-devops',
		'databricks',
		'humanitec',
		'terraform-cloud',
		'camunda',
		'vercel',
		'windmill',
		'hashicorp-vault',
		'teamcity',
		'oci-vault',
		'1password',
		'heroku',
		'render',
		'flyio',
		'trigger-dev',
		'gitlab',
		'cloudflare-pages',
		'cloudflare-workers',
		'cloudflare-secrets-store',
		'convex',
		'supabase',
		'rundeck',
		'portainer',
		'zabbix',
		'railway',
		'checkly',
		'digital-ocean-app-platform',
		'netlify',
		'northflank',
		'bitbucket',
		'laravel-forge',
		'chef',
		'octopus-deploy',
		'circleci',
		'azure-entra-id-scim',
		'external-infisical',
		'ovh',
		'devin',
		'ona',
		'travis-ci',
		'snowflake',
		'hasura-cloud',
		'qovery',
		'cloud-66',
		'spacelift',
		'daytona',
		'keeper-password-manager',
		'jenkins',
		'coolify',
		'buildkite',
	]),
});
const tagsCreateInput = z.strictObject({
	projectId: pathSegment,
	slug: z.string().min(1).max(64),
	color: z.string(),
});
const tagsCreateOutputTag = z.looseObject({
	id: z.string(),
	slug: z.string(),
	color: z.string().nullable().optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
	createdBy: z.string().nullable().optional(),
	projectId: z.string(),
	createdByActorType: z.string().optional(),
});
const tagsCreateOutput = z.looseObject({ tag: tagsCreateOutputTag });
const tagsDeleteInput = z.strictObject({
	projectId: pathSegment,
	tagId: pathSegment,
});
const tagsGetOutputTag = z.looseObject({
	id: z.string(),
	slug: z.string(),
	color: z.string().nullable().optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
	createdBy: z.string().nullable().optional(),
	projectId: z.string(),
	createdByActorType: z.string().optional(),
	name: z.string(),
});
const tagsGetOutput = z.looseObject({ tag: tagsGetOutputTag });
const tagsGetBySlugInput = z.strictObject({
	projectId: pathSegment,
	tagSlug: pathSegment,
});
const tagsListInput = z.strictObject({ projectId: pathSegment });
const tagsListOutput = z.looseObject({ tags: z.array(tagsCreateOutputTag) });
const tagsUpdateInput = z.strictObject({
	projectId: pathSegment,
	tagId: pathSegment,
	slug: z.string().min(1).max(64),
	color: z.string(),
});
const singleSecretCreateBody = z.strictObject({
	projectId: z.string(),
	environment: z.string(),
	secretPath: z.string().optional(),
	secretValue: z.string(),
	secretComment: z.string().max(10000).optional(),
	secretMetadata: z
		.array(secretsCreateManyInputSecretsItemSecretMetadataItem)
		.max(50)
		.optional(),
	tagIds: z.array(z.string()).optional(),
	skipMultilineEncoding: z.boolean().nullable().optional(),
	type: z.enum(['shared', 'personal']).optional(),
	secretReminderRepeatDays: z.number().nullable().optional(),
	secretReminderNote: z.string().max(1024).nullable().optional(),
});
const singleSecretUpdateBody = z.strictObject({
	projectId: z.string(),
	environment: z.string(),
	secretValue: z.string().optional(),
	secretPath: z.string().optional(),
	skipMultilineEncoding: z.boolean().optional(),
	type: z.enum(['shared', 'personal']).optional(),
	tagIds: z.array(z.string()).optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	secretMetadata: z
		.array(secretsCreateManyInputSecretsItemSecretMetadataItem)
		.max(50)
		.optional(),
	secretReminderNote: z.string().max(1024).nullable().optional(),
	secretReminderRepeatDays: z.number().nullable().optional(),
	secretReminderRecipients: z.array(z.uuid()).optional(),
	newSecretName: z.string().min(1).optional(),
	secretComment: z.string().max(10000).optional(),
});

export const singleSecretWriteBodies = {
	create: singleSecretCreateBody,
	update: singleSecretUpdateBody,
};

export const expandedContracts: {
	[K in keyof ExpandedInputs]: WireContract<
		ExpandedInputs[K],
		ExpandedOutputs[K]
	>;
} = {
	'environments.create': {
		input: environmentsCreateInput,
		output: environmentsCreateOutput,
		method: 'POST',
		url: '/api/v1/projects/{projectId}/environments',
		query: [],
		body: true,
		riskLevel: 'write',
	},
	'environments.delete': {
		input: environmentsDeleteInput,
		output: environmentsCreateOutput,
		method: 'DELETE',
		url: '/api/v1/projects/{projectId}/environments/{id}',
		query: ['hardDelete'],
		body: false,
		riskLevel: 'destructive',
	},
	'environments.get': {
		input: environmentsGetInput,
		output: environmentsGetOutput,
		method: 'GET',
		url: '/api/v1/projects/{projectId}/environments/{envId}',
		query: [],
		body: false,
		riskLevel: 'read',
	},
	'environments.getBySlug': {
		input: environmentsGetBySlugInput,
		output: environmentsGetOutput,
		method: 'GET',
		url: '/api/v1/projects/{projectId}/environments/slug/{envSlug}',
		query: [],
		body: false,
		riskLevel: 'read',
	},
	'environments.restore': {
		input: environmentsRestoreInput,
		output: environmentsCreateOutput,
		method: 'POST',
		url: '/api/v1/projects/{projectId}/environments/{id}/restore',
		query: [],
		body: false,
		riskLevel: 'write',
	},
	'environments.update': {
		input: environmentsUpdateInput,
		output: environmentsCreateOutput,
		method: 'PATCH',
		url: '/api/v1/projects/{projectId}/environments/{id}',
		query: [],
		body: true,
		riskLevel: 'write',
	},
	'folders.move': {
		input: foldersMoveInput,
		output: foldersMoveOutput,
		method: 'POST',
		url: '/api/v2/folders/move',
		query: [],
		body: true,
		riskLevel: 'destructive',
	},
	'folders.updateMany': {
		input: foldersUpdateManyInput,
		output: foldersUpdateManyOutput,
		method: 'PATCH',
		url: '/api/v2/folders/batch',
		query: [],
		body: true,
		riskLevel: 'write',
	},
	'imports.getSecrets': {
		input: importsGetSecretsInput,
		output: importsGetSecretsOutput,
		method: 'GET',
		url: '/api/v2/secret-imports/secrets',
		query: ['environment', 'path', 'projectId'],
		body: false,
		riskLevel: 'read',
	},
	'rotations.checkCredentials': {
		input: rotationsCheckCredentialsArgs,
		output: z.union([z.literal(''), z.undefined()]),
		method: 'POST',
		url: '/api/v2/secret-rotations/{rotationType}/{rotationId}/check-credentials',
		query: [],
		body: false,
		riskLevel: 'read',
	},
	'rotations.create': {
		input: providerForm(
			rotationsCreateForm,
			z.discriminatedUnion('rotationType', [
				rotationsCreateArgs,
				rotationsCreateArgs2,
				rotationsCreateArgs3,
				rotationsCreateArgs4,
				rotationsCreateArgs5,
				rotationsCreateArgs6,
				rotationsCreateArgs7,
				rotationsCreateArgs8,
				rotationsCreateArgs9,
				rotationsCreateArgs10,
				rotationsCreateArgs11,
				rotationsCreateArgs12,
				rotationsCreateArgs13,
				rotationsCreateArgs14,
				rotationsCreateArgs15,
				rotationsCreateArgs16,
				rotationsCreateArgs17,
				rotationsCreateArgs18,
				rotationsCreateArgs19,
				rotationsCreateArgs20,
				rotationsCreateArgs21,
				rotationsCreateArgs22,
				rotationsCreateArgs23,
				rotationsCreateArgs24,
				rotationsCreateArgs25,
				rotationsCreateArgs26,
				rotationsCreateArgs27,
				rotationsCreateArgs28,
				rotationsCreateArgs29,
			]),
		),
		output: z.union([
			rotationsCreatePostgresCredentialsOutput,
			rotationsCreateMssqlCredentialsOutput,
			rotationsCreateMysqlCredentialsOutput,
			rotationsCreateOracledbCredentialsOutput,
			rotationsCreateAuth0ClientSecretOutput,
			rotationsCreateAzureClientSecretOutput,
			rotationsCreateAwsIamUserSecretOutput,
			rotationsCreateLdapPasswordOutput,
			rotationsCreateOktaClientSecretOutput,
			rotationsCreateRedisCredentialsOutput,
			rotationsCreateMongodbCredentialsOutput,
			rotationsCreateDatabricksServicePrincipalSecretOutput,
			rotationsCreateUnixLinuxLocalAccountOutput,
			rotationsCreateDbtServiceTokenOutput,
			rotationsCreateWindowsLocalAccountOutput,
			rotationsCreateOpenRouterApiKeyOutput,
			rotationsCreateLitellmApiKeyOutput,
			rotationsCreateOpenaiServiceAccountOutput,
			rotationsCreateHpIloLocalAccountOutput,
			rotationsCreateSupabaseApiKeyOutput,
			rotationsCreateSalesforceOauthCredentialsOutput,
			rotationsCreateDatadogApplicationKeySecretOutput,
			rotationsCreateDatadogApiKeyOutput,
			rotationsCreateConvexAccessKeyOutput,
			rotationsCreateFireworksApiKeyOutput,
			rotationsCreateSnowflakeUserKeyPairOutput,
			rotationsCreateCloudflareApiTokenOutput,
			rotationsCreateCloudflareR2AccessKeyOutput,
			rotationsCreateStripeApiKeyOutput,
			rotationsCreateGcpServiceAccountKeyOutput,
			rotationsCreateClickhouseCredentialsOutput,
			rotationsCreateGitlabServiceAccountTokenOutput,
			rotationsCreateGitlabGroupAccessTokenOutput,
		]),
		method: 'POST',
		url: '/api/v2/secret-rotations/{rotationType}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'postgres-credentials': rotationsCreatePostgresCredentialsOutput,
				'mssql-credentials': rotationsCreateMssqlCredentialsOutput,
				'mysql-credentials': rotationsCreateMysqlCredentialsOutput,
				'oracledb-credentials': rotationsCreateOracledbCredentialsOutput,
				'auth0-client-secret': rotationsCreateAuth0ClientSecretOutput,
				'azure-client-secret': rotationsCreateAzureClientSecretOutput,
				'aws-iam-user-secret': rotationsCreateAwsIamUserSecretOutput,
				'ldap-password': rotationsCreateLdapPasswordOutput,
				'okta-client-secret': rotationsCreateOktaClientSecretOutput,
				'redis-credentials': rotationsCreateRedisCredentialsOutput,
				'mongodb-credentials': rotationsCreateMongodbCredentialsOutput,
				'databricks-service-principal-secret':
					rotationsCreateDatabricksServicePrincipalSecretOutput,
				'unix-linux-local-account': rotationsCreateUnixLinuxLocalAccountOutput,
				'dbt-service-token': rotationsCreateDbtServiceTokenOutput,
				'windows-local-account': rotationsCreateWindowsLocalAccountOutput,
				'open-router-api-key': rotationsCreateOpenRouterApiKeyOutput,
				'litellm-api-key': rotationsCreateLitellmApiKeyOutput,
				'openai-service-account': rotationsCreateOpenaiServiceAccountOutput,
				'hp-ilo-local-account': rotationsCreateHpIloLocalAccountOutput,
				'supabase-api-key': rotationsCreateSupabaseApiKeyOutput,
				'salesforce-oauth-credentials':
					rotationsCreateSalesforceOauthCredentialsOutput,
				'datadog-application-key-secret':
					rotationsCreateDatadogApplicationKeySecretOutput,
				'datadog-api-key': rotationsCreateDatadogApiKeyOutput,
				'convex-access-key': rotationsCreateConvexAccessKeyOutput,
				'fireworks-api-key': rotationsCreateFireworksApiKeyOutput,
				'snowflake-user-key-pair': rotationsCreateSnowflakeUserKeyPairOutput,
				'cloudflare-api-token': rotationsCreateCloudflareApiTokenOutput,
				'cloudflare-r2-access-key': rotationsCreateCloudflareR2AccessKeyOutput,
				'stripe-api-key': rotationsCreateStripeApiKeyOutput,
				'gcp-service-account-key': rotationsCreateGcpServiceAccountKeyOutput,
				'clickhouse-credentials': rotationsCreateClickhouseCredentialsOutput,
				'gitlab-service-account-token':
					rotationsCreateGitlabServiceAccountTokenOutput,
				'gitlab-group-access-token':
					rotationsCreateGitlabGroupAccessTokenOutput,
			},
		},
	},
	'rotations.delete': {
		input: rotationsDeleteArgs,
		output: z.union([
			rotationsCreatePostgresCredentialsOutput,
			rotationsCreateMssqlCredentialsOutput,
			rotationsCreateMysqlCredentialsOutput,
			rotationsCreateOracledbCredentialsOutput,
			rotationsCreateAuth0ClientSecretOutput,
			rotationsCreateAzureClientSecretOutput,
			rotationsCreateAwsIamUserSecretOutput,
			rotationsCreateLdapPasswordOutput,
			rotationsCreateOktaClientSecretOutput,
			rotationsCreateRedisCredentialsOutput,
			rotationsCreateMongodbCredentialsOutput,
			rotationsCreateDatabricksServicePrincipalSecretOutput,
			rotationsCreateUnixLinuxLocalAccountOutput,
			rotationsCreateDbtServiceTokenOutput,
			rotationsCreateWindowsLocalAccountOutput,
			rotationsCreateOpenRouterApiKeyOutput,
			rotationsCreateLitellmApiKeyOutput,
			rotationsCreateOpenaiServiceAccountOutput,
			rotationsCreateHpIloLocalAccountOutput,
			rotationsCreateSupabaseApiKeyOutput,
			rotationsCreateSalesforceOauthCredentialsOutput,
			rotationsCreateDatadogApplicationKeySecretOutput,
			rotationsCreateDatadogApiKeyOutput,
			rotationsCreateConvexAccessKeyOutput,
			rotationsCreateFireworksApiKeyOutput,
			rotationsCreateSnowflakeUserKeyPairOutput,
			rotationsCreateCloudflareApiTokenOutput,
			rotationsCreateCloudflareR2AccessKeyOutput,
			rotationsCreateStripeApiKeyOutput,
			rotationsCreateGcpServiceAccountKeyOutput,
			rotationsCreateClickhouseCredentialsOutput,
			rotationsCreateGitlabServiceAccountTokenOutput,
			rotationsCreateGitlabGroupAccessTokenOutput,
		]),
		method: 'DELETE',
		url: '/api/v2/secret-rotations/{rotationType}/{rotationId}',
		query: ['deleteSecrets', 'revokeGeneratedCredentials'],
		body: false,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'postgres-credentials': rotationsCreatePostgresCredentialsOutput,
				'mssql-credentials': rotationsCreateMssqlCredentialsOutput,
				'mysql-credentials': rotationsCreateMysqlCredentialsOutput,
				'oracledb-credentials': rotationsCreateOracledbCredentialsOutput,
				'auth0-client-secret': rotationsCreateAuth0ClientSecretOutput,
				'azure-client-secret': rotationsCreateAzureClientSecretOutput,
				'aws-iam-user-secret': rotationsCreateAwsIamUserSecretOutput,
				'ldap-password': rotationsCreateLdapPasswordOutput,
				'okta-client-secret': rotationsCreateOktaClientSecretOutput,
				'redis-credentials': rotationsCreateRedisCredentialsOutput,
				'mongodb-credentials': rotationsCreateMongodbCredentialsOutput,
				'databricks-service-principal-secret':
					rotationsCreateDatabricksServicePrincipalSecretOutput,
				'unix-linux-local-account': rotationsCreateUnixLinuxLocalAccountOutput,
				'dbt-service-token': rotationsCreateDbtServiceTokenOutput,
				'windows-local-account': rotationsCreateWindowsLocalAccountOutput,
				'open-router-api-key': rotationsCreateOpenRouterApiKeyOutput,
				'litellm-api-key': rotationsCreateLitellmApiKeyOutput,
				'openai-service-account': rotationsCreateOpenaiServiceAccountOutput,
				'hp-ilo-local-account': rotationsCreateHpIloLocalAccountOutput,
				'supabase-api-key': rotationsCreateSupabaseApiKeyOutput,
				'salesforce-oauth-credentials':
					rotationsCreateSalesforceOauthCredentialsOutput,
				'datadog-application-key-secret':
					rotationsCreateDatadogApplicationKeySecretOutput,
				'datadog-api-key': rotationsCreateDatadogApiKeyOutput,
				'convex-access-key': rotationsCreateConvexAccessKeyOutput,
				'fireworks-api-key': rotationsCreateFireworksApiKeyOutput,
				'snowflake-user-key-pair': rotationsCreateSnowflakeUserKeyPairOutput,
				'cloudflare-api-token': rotationsCreateCloudflareApiTokenOutput,
				'cloudflare-r2-access-key': rotationsCreateCloudflareR2AccessKeyOutput,
				'stripe-api-key': rotationsCreateStripeApiKeyOutput,
				'gcp-service-account-key': rotationsCreateGcpServiceAccountKeyOutput,
				'clickhouse-credentials': rotationsCreateClickhouseCredentialsOutput,
				'gitlab-service-account-token':
					rotationsCreateGitlabServiceAccountTokenOutput,
				'gitlab-group-access-token':
					rotationsCreateGitlabGroupAccessTokenOutput,
			},
		},
	},
	'rotations.get': {
		input: rotationsCheckCredentialsArgs,
		output: z.union([
			rotationsCreatePostgresCredentialsOutput,
			rotationsCreateMssqlCredentialsOutput,
			rotationsCreateMysqlCredentialsOutput,
			rotationsCreateOracledbCredentialsOutput,
			rotationsCreateAuth0ClientSecretOutput,
			rotationsCreateAzureClientSecretOutput,
			rotationsCreateAwsIamUserSecretOutput,
			rotationsCreateLdapPasswordOutput,
			rotationsCreateOktaClientSecretOutput,
			rotationsCreateRedisCredentialsOutput,
			rotationsCreateMongodbCredentialsOutput,
			rotationsCreateDatabricksServicePrincipalSecretOutput,
			rotationsCreateUnixLinuxLocalAccountOutput,
			rotationsCreateDbtServiceTokenOutput,
			rotationsCreateWindowsLocalAccountOutput,
			rotationsCreateOpenRouterApiKeyOutput,
			rotationsCreateLitellmApiKeyOutput,
			rotationsCreateOpenaiServiceAccountOutput,
			rotationsCreateHpIloLocalAccountOutput,
			rotationsCreateSupabaseApiKeyOutput,
			rotationsCreateSalesforceOauthCredentialsOutput,
			rotationsCreateDatadogApplicationKeySecretOutput,
			rotationsCreateDatadogApiKeyOutput,
			rotationsCreateConvexAccessKeyOutput,
			rotationsCreateFireworksApiKeyOutput,
			rotationsCreateSnowflakeUserKeyPairOutput,
			rotationsCreateCloudflareApiTokenOutput,
			rotationsCreateCloudflareR2AccessKeyOutput,
			rotationsCreateStripeApiKeyOutput,
			rotationsCreateGcpServiceAccountKeyOutput,
			rotationsCreateClickhouseCredentialsOutput,
			rotationsCreateGitlabServiceAccountTokenOutput,
			rotationsCreateGitlabGroupAccessTokenOutput,
		]),
		method: 'GET',
		url: '/api/v2/secret-rotations/{rotationType}/{rotationId}',
		query: [],
		body: false,
		riskLevel: 'read',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'postgres-credentials': rotationsCreatePostgresCredentialsOutput,
				'mssql-credentials': rotationsCreateMssqlCredentialsOutput,
				'mysql-credentials': rotationsCreateMysqlCredentialsOutput,
				'oracledb-credentials': rotationsCreateOracledbCredentialsOutput,
				'auth0-client-secret': rotationsCreateAuth0ClientSecretOutput,
				'azure-client-secret': rotationsCreateAzureClientSecretOutput,
				'aws-iam-user-secret': rotationsCreateAwsIamUserSecretOutput,
				'ldap-password': rotationsCreateLdapPasswordOutput,
				'okta-client-secret': rotationsCreateOktaClientSecretOutput,
				'redis-credentials': rotationsCreateRedisCredentialsOutput,
				'mongodb-credentials': rotationsCreateMongodbCredentialsOutput,
				'databricks-service-principal-secret':
					rotationsCreateDatabricksServicePrincipalSecretOutput,
				'unix-linux-local-account': rotationsCreateUnixLinuxLocalAccountOutput,
				'dbt-service-token': rotationsCreateDbtServiceTokenOutput,
				'windows-local-account': rotationsCreateWindowsLocalAccountOutput,
				'open-router-api-key': rotationsCreateOpenRouterApiKeyOutput,
				'litellm-api-key': rotationsCreateLitellmApiKeyOutput,
				'openai-service-account': rotationsCreateOpenaiServiceAccountOutput,
				'hp-ilo-local-account': rotationsCreateHpIloLocalAccountOutput,
				'supabase-api-key': rotationsCreateSupabaseApiKeyOutput,
				'salesforce-oauth-credentials':
					rotationsCreateSalesforceOauthCredentialsOutput,
				'datadog-application-key-secret':
					rotationsCreateDatadogApplicationKeySecretOutput,
				'datadog-api-key': rotationsCreateDatadogApiKeyOutput,
				'convex-access-key': rotationsCreateConvexAccessKeyOutput,
				'fireworks-api-key': rotationsCreateFireworksApiKeyOutput,
				'snowflake-user-key-pair': rotationsCreateSnowflakeUserKeyPairOutput,
				'cloudflare-api-token': rotationsCreateCloudflareApiTokenOutput,
				'cloudflare-r2-access-key': rotationsCreateCloudflareR2AccessKeyOutput,
				'stripe-api-key': rotationsCreateStripeApiKeyOutput,
				'gcp-service-account-key': rotationsCreateGcpServiceAccountKeyOutput,
				'clickhouse-credentials': rotationsCreateClickhouseCredentialsOutput,
				'gitlab-service-account-token':
					rotationsCreateGitlabServiceAccountTokenOutput,
				'gitlab-group-access-token':
					rotationsCreateGitlabGroupAccessTokenOutput,
			},
		},
	},
	'rotations.getByName': {
		input: rotationsGetByNameArgs,
		output: z.union([
			rotationsCreatePostgresCredentialsOutput,
			rotationsCreateMssqlCredentialsOutput,
			rotationsCreateMysqlCredentialsOutput,
			rotationsCreateOracledbCredentialsOutput,
			rotationsCreateAuth0ClientSecretOutput,
			rotationsCreateAzureClientSecretOutput,
			rotationsCreateAwsIamUserSecretOutput,
			rotationsCreateLdapPasswordOutput,
			rotationsCreateOktaClientSecretOutput,
			rotationsCreateRedisCredentialsOutput,
			rotationsCreateMongodbCredentialsOutput,
			rotationsCreateDatabricksServicePrincipalSecretOutput,
			rotationsCreateUnixLinuxLocalAccountOutput,
			rotationsCreateDbtServiceTokenOutput,
			rotationsCreateWindowsLocalAccountOutput,
			rotationsCreateOpenRouterApiKeyOutput,
			rotationsCreateLitellmApiKeyOutput,
			rotationsCreateOpenaiServiceAccountOutput,
			rotationsCreateHpIloLocalAccountOutput,
			rotationsCreateSupabaseApiKeyOutput,
			rotationsCreateSalesforceOauthCredentialsOutput,
			rotationsCreateDatadogApplicationKeySecretOutput,
			rotationsCreateDatadogApiKeyOutput,
			rotationsCreateConvexAccessKeyOutput,
			rotationsCreateFireworksApiKeyOutput,
			rotationsCreateSnowflakeUserKeyPairOutput,
			rotationsCreateCloudflareApiTokenOutput,
			rotationsCreateCloudflareR2AccessKeyOutput,
			rotationsCreateStripeApiKeyOutput,
			rotationsCreateGcpServiceAccountKeyOutput,
			rotationsCreateClickhouseCredentialsOutput,
			rotationsCreateGitlabServiceAccountTokenOutput,
			rotationsCreateGitlabGroupAccessTokenOutput,
		]),
		method: 'GET',
		url: '/api/v2/secret-rotations/{rotationType}/rotation-name/{rotationName}',
		query: ['environment', 'projectId', 'secretPath'],
		body: false,
		riskLevel: 'read',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'postgres-credentials': rotationsCreatePostgresCredentialsOutput,
				'mssql-credentials': rotationsCreateMssqlCredentialsOutput,
				'mysql-credentials': rotationsCreateMysqlCredentialsOutput,
				'oracledb-credentials': rotationsCreateOracledbCredentialsOutput,
				'auth0-client-secret': rotationsCreateAuth0ClientSecretOutput,
				'azure-client-secret': rotationsCreateAzureClientSecretOutput,
				'aws-iam-user-secret': rotationsCreateAwsIamUserSecretOutput,
				'ldap-password': rotationsCreateLdapPasswordOutput,
				'okta-client-secret': rotationsCreateOktaClientSecretOutput,
				'redis-credentials': rotationsCreateRedisCredentialsOutput,
				'mongodb-credentials': rotationsCreateMongodbCredentialsOutput,
				'databricks-service-principal-secret':
					rotationsCreateDatabricksServicePrincipalSecretOutput,
				'unix-linux-local-account': rotationsCreateUnixLinuxLocalAccountOutput,
				'dbt-service-token': rotationsCreateDbtServiceTokenOutput,
				'windows-local-account': rotationsCreateWindowsLocalAccountOutput,
				'open-router-api-key': rotationsCreateOpenRouterApiKeyOutput,
				'litellm-api-key': rotationsCreateLitellmApiKeyOutput,
				'openai-service-account': rotationsCreateOpenaiServiceAccountOutput,
				'hp-ilo-local-account': rotationsCreateHpIloLocalAccountOutput,
				'supabase-api-key': rotationsCreateSupabaseApiKeyOutput,
				'salesforce-oauth-credentials':
					rotationsCreateSalesforceOauthCredentialsOutput,
				'datadog-application-key-secret':
					rotationsCreateDatadogApplicationKeySecretOutput,
				'datadog-api-key': rotationsCreateDatadogApiKeyOutput,
				'convex-access-key': rotationsCreateConvexAccessKeyOutput,
				'fireworks-api-key': rotationsCreateFireworksApiKeyOutput,
				'snowflake-user-key-pair': rotationsCreateSnowflakeUserKeyPairOutput,
				'cloudflare-api-token': rotationsCreateCloudflareApiTokenOutput,
				'cloudflare-r2-access-key': rotationsCreateCloudflareR2AccessKeyOutput,
				'stripe-api-key': rotationsCreateStripeApiKeyOutput,
				'gcp-service-account-key': rotationsCreateGcpServiceAccountKeyOutput,
				'clickhouse-credentials': rotationsCreateClickhouseCredentialsOutput,
				'gitlab-service-account-token':
					rotationsCreateGitlabServiceAccountTokenOutput,
				'gitlab-group-access-token':
					rotationsCreateGitlabGroupAccessTokenOutput,
			},
		},
	},
	'rotations.getGeneratedCredentials': {
		input: rotationsCheckCredentialsArgs,
		output: z.union([
			rotationsGetGeneratedCredentialsPostgresCredentialsOutput,
			rotationsGetGeneratedCredentialsMssqlCredentialsOutput,
			rotationsGetGeneratedCredentialsMysqlCredentialsOutput,
			rotationsGetGeneratedCredentialsOracledbCredentialsOutput,
			rotationsGetGeneratedCredentialsAuth0ClientSecretOutput,
			rotationsGetGeneratedCredentialsAzureClientSecretOutput,
			rotationsGetGeneratedCredentialsAwsIamUserSecretOutput,
			rotationsGetGeneratedCredentialsLdapPasswordOutput,
			rotationsGetGeneratedCredentialsOktaClientSecretOutput,
			rotationsGetGeneratedCredentialsRedisCredentialsOutput,
			rotationsGetGeneratedCredentialsMongodbCredentialsOutput,
			rotationsGetGeneratedCredentialsDatabricksServicePrincipalSecretOutput,
			rotationsGetGeneratedCredentialsUnixLinuxLocalAccountOutput,
			rotationsGetGeneratedCredentialsDbtServiceTokenOutput,
			rotationsGetGeneratedCredentialsWindowsLocalAccountOutput,
			rotationsGetGeneratedCredentialsOpenRouterApiKeyOutput,
			rotationsGetGeneratedCredentialsLitellmApiKeyOutput,
			rotationsGetGeneratedCredentialsOpenaiServiceAccountOutput,
			rotationsGetGeneratedCredentialsHpIloLocalAccountOutput,
			rotationsGetGeneratedCredentialsSupabaseApiKeyOutput,
			rotationsGetGeneratedCredentialsSalesforceOauthCredentialsOutput,
			rotationsGetGeneratedCredentialsDatadogApplicationKeySecretOutput,
			rotationsGetGeneratedCredentialsDatadogApiKeyOutput,
			rotationsGetGeneratedCredentialsConvexAccessKeyOutput,
			rotationsGetGeneratedCredentialsFireworksApiKeyOutput,
			rotationsGetGeneratedCredentialsSnowflakeUserKeyPairOutput,
			rotationsGetGeneratedCredentialsCloudflareApiTokenOutput,
			rotationsGetGeneratedCredentialsCloudflareR2AccessKeyOutput,
			rotationsGetGeneratedCredentialsStripeApiKeyOutput,
			rotationsGetGeneratedCredentialsGcpServiceAccountKeyOutput,
			rotationsGetGeneratedCredentialsClickhouseCredentialsOutput,
			rotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutput,
			rotationsGetGeneratedCredentialsGitlabGroupAccessTokenOutput,
		]),
		method: 'GET',
		url: '/api/v2/secret-rotations/{rotationType}/{rotationId}/generated-credentials',
		query: [],
		body: false,
		riskLevel: 'read',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'postgres-credentials':
					rotationsGetGeneratedCredentialsPostgresCredentialsOutput,
				'mssql-credentials':
					rotationsGetGeneratedCredentialsMssqlCredentialsOutput,
				'mysql-credentials':
					rotationsGetGeneratedCredentialsMysqlCredentialsOutput,
				'oracledb-credentials':
					rotationsGetGeneratedCredentialsOracledbCredentialsOutput,
				'auth0-client-secret':
					rotationsGetGeneratedCredentialsAuth0ClientSecretOutput,
				'azure-client-secret':
					rotationsGetGeneratedCredentialsAzureClientSecretOutput,
				'aws-iam-user-secret':
					rotationsGetGeneratedCredentialsAwsIamUserSecretOutput,
				'ldap-password': rotationsGetGeneratedCredentialsLdapPasswordOutput,
				'okta-client-secret':
					rotationsGetGeneratedCredentialsOktaClientSecretOutput,
				'redis-credentials':
					rotationsGetGeneratedCredentialsRedisCredentialsOutput,
				'mongodb-credentials':
					rotationsGetGeneratedCredentialsMongodbCredentialsOutput,
				'databricks-service-principal-secret':
					rotationsGetGeneratedCredentialsDatabricksServicePrincipalSecretOutput,
				'unix-linux-local-account':
					rotationsGetGeneratedCredentialsUnixLinuxLocalAccountOutput,
				'dbt-service-token':
					rotationsGetGeneratedCredentialsDbtServiceTokenOutput,
				'windows-local-account':
					rotationsGetGeneratedCredentialsWindowsLocalAccountOutput,
				'open-router-api-key':
					rotationsGetGeneratedCredentialsOpenRouterApiKeyOutput,
				'litellm-api-key': rotationsGetGeneratedCredentialsLitellmApiKeyOutput,
				'openai-service-account':
					rotationsGetGeneratedCredentialsOpenaiServiceAccountOutput,
				'hp-ilo-local-account':
					rotationsGetGeneratedCredentialsHpIloLocalAccountOutput,
				'supabase-api-key':
					rotationsGetGeneratedCredentialsSupabaseApiKeyOutput,
				'salesforce-oauth-credentials':
					rotationsGetGeneratedCredentialsSalesforceOauthCredentialsOutput,
				'datadog-application-key-secret':
					rotationsGetGeneratedCredentialsDatadogApplicationKeySecretOutput,
				'datadog-api-key': rotationsGetGeneratedCredentialsDatadogApiKeyOutput,
				'convex-access-key':
					rotationsGetGeneratedCredentialsConvexAccessKeyOutput,
				'fireworks-api-key':
					rotationsGetGeneratedCredentialsFireworksApiKeyOutput,
				'snowflake-user-key-pair':
					rotationsGetGeneratedCredentialsSnowflakeUserKeyPairOutput,
				'cloudflare-api-token':
					rotationsGetGeneratedCredentialsCloudflareApiTokenOutput,
				'cloudflare-r2-access-key':
					rotationsGetGeneratedCredentialsCloudflareR2AccessKeyOutput,
				'stripe-api-key': rotationsGetGeneratedCredentialsStripeApiKeyOutput,
				'gcp-service-account-key':
					rotationsGetGeneratedCredentialsGcpServiceAccountKeyOutput,
				'clickhouse-credentials':
					rotationsGetGeneratedCredentialsClickhouseCredentialsOutput,
				'gitlab-service-account-token':
					rotationsGetGeneratedCredentialsGitlabServiceAccountTokenOutput,
				'gitlab-group-access-token':
					rotationsGetGeneratedCredentialsGitlabGroupAccessTokenOutput,
			},
		},
	},
	'rotations.list': {
		input: rotationsListInput,
		output: rotationsListOutput,
		method: 'GET',
		url: '/api/v2/secret-rotations',
		query: ['projectId'],
		body: false,
		riskLevel: 'read',
	},
	'rotations.listByProvider': {
		input: rotationsListByProviderArgs,
		output: z.union([
			rotationsListByProviderPostgresCredentialsOutput,
			rotationsListByProviderMssqlCredentialsOutput,
			rotationsListByProviderMysqlCredentialsOutput,
			rotationsListByProviderOracledbCredentialsOutput,
			rotationsListByProviderAuth0ClientSecretOutput,
			rotationsListByProviderAzureClientSecretOutput,
			rotationsListByProviderAwsIamUserSecretOutput,
			rotationsListByProviderLdapPasswordOutput,
			rotationsListByProviderOktaClientSecretOutput,
			rotationsListByProviderRedisCredentialsOutput,
			rotationsListByProviderMongodbCredentialsOutput,
			rotationsListByProviderDatabricksServicePrincipalSecretOutput,
			rotationsListByProviderUnixLinuxLocalAccountOutput,
			rotationsListByProviderDbtServiceTokenOutput,
			rotationsListByProviderWindowsLocalAccountOutput,
			rotationsListByProviderOpenRouterApiKeyOutput,
			rotationsListByProviderLitellmApiKeyOutput,
			rotationsListByProviderOpenaiServiceAccountOutput,
			rotationsListByProviderHpIloLocalAccountOutput,
			rotationsListByProviderSupabaseApiKeyOutput,
			rotationsListByProviderSalesforceOauthCredentialsOutput,
			rotationsListByProviderDatadogApplicationKeySecretOutput,
			rotationsListByProviderDatadogApiKeyOutput,
			rotationsListByProviderConvexAccessKeyOutput,
			rotationsListByProviderFireworksApiKeyOutput,
			rotationsListByProviderSnowflakeUserKeyPairOutput,
			rotationsListByProviderCloudflareApiTokenOutput,
			rotationsListByProviderCloudflareR2AccessKeyOutput,
			rotationsListByProviderStripeApiKeyOutput,
			rotationsListByProviderGcpServiceAccountKeyOutput,
			rotationsListByProviderClickhouseCredentialsOutput,
			rotationsListByProviderGitlabServiceAccountTokenOutput,
			rotationsListByProviderGitlabGroupAccessTokenOutput,
		]),
		method: 'GET',
		url: '/api/v2/secret-rotations/{rotationType}',
		query: ['projectId'],
		body: false,
		riskLevel: 'read',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'postgres-credentials':
					rotationsListByProviderPostgresCredentialsOutput,
				'mssql-credentials': rotationsListByProviderMssqlCredentialsOutput,
				'mysql-credentials': rotationsListByProviderMysqlCredentialsOutput,
				'oracledb-credentials':
					rotationsListByProviderOracledbCredentialsOutput,
				'auth0-client-secret': rotationsListByProviderAuth0ClientSecretOutput,
				'azure-client-secret': rotationsListByProviderAzureClientSecretOutput,
				'aws-iam-user-secret': rotationsListByProviderAwsIamUserSecretOutput,
				'ldap-password': rotationsListByProviderLdapPasswordOutput,
				'okta-client-secret': rotationsListByProviderOktaClientSecretOutput,
				'redis-credentials': rotationsListByProviderRedisCredentialsOutput,
				'mongodb-credentials': rotationsListByProviderMongodbCredentialsOutput,
				'databricks-service-principal-secret':
					rotationsListByProviderDatabricksServicePrincipalSecretOutput,
				'unix-linux-local-account':
					rotationsListByProviderUnixLinuxLocalAccountOutput,
				'dbt-service-token': rotationsListByProviderDbtServiceTokenOutput,
				'windows-local-account':
					rotationsListByProviderWindowsLocalAccountOutput,
				'open-router-api-key': rotationsListByProviderOpenRouterApiKeyOutput,
				'litellm-api-key': rotationsListByProviderLitellmApiKeyOutput,
				'openai-service-account':
					rotationsListByProviderOpenaiServiceAccountOutput,
				'hp-ilo-local-account': rotationsListByProviderHpIloLocalAccountOutput,
				'supabase-api-key': rotationsListByProviderSupabaseApiKeyOutput,
				'salesforce-oauth-credentials':
					rotationsListByProviderSalesforceOauthCredentialsOutput,
				'datadog-application-key-secret':
					rotationsListByProviderDatadogApplicationKeySecretOutput,
				'datadog-api-key': rotationsListByProviderDatadogApiKeyOutput,
				'convex-access-key': rotationsListByProviderConvexAccessKeyOutput,
				'fireworks-api-key': rotationsListByProviderFireworksApiKeyOutput,
				'snowflake-user-key-pair':
					rotationsListByProviderSnowflakeUserKeyPairOutput,
				'cloudflare-api-token': rotationsListByProviderCloudflareApiTokenOutput,
				'cloudflare-r2-access-key':
					rotationsListByProviderCloudflareR2AccessKeyOutput,
				'stripe-api-key': rotationsListByProviderStripeApiKeyOutput,
				'gcp-service-account-key':
					rotationsListByProviderGcpServiceAccountKeyOutput,
				'clickhouse-credentials':
					rotationsListByProviderClickhouseCredentialsOutput,
				'gitlab-service-account-token':
					rotationsListByProviderGitlabServiceAccountTokenOutput,
				'gitlab-group-access-token':
					rotationsListByProviderGitlabGroupAccessTokenOutput,
			},
		},
	},
	'rotations.listOptions': {
		input: rotationsListOptionsInput,
		output: rotationsListOptionsOutput,
		method: 'GET',
		url: '/api/v2/secret-rotations/options',
		query: [],
		body: false,
		riskLevel: 'read',
	},
	'rotations.move': {
		input: rotationsMoveArgs,
		output: z.union([
			rotationsCreatePostgresCredentialsOutput,
			rotationsCreateMssqlCredentialsOutput,
			rotationsCreateMysqlCredentialsOutput,
			rotationsCreateOracledbCredentialsOutput,
			rotationsCreateAuth0ClientSecretOutput,
			rotationsCreateAzureClientSecretOutput,
			rotationsCreateAwsIamUserSecretOutput,
			rotationsCreateLdapPasswordOutput,
			rotationsCreateOktaClientSecretOutput,
			rotationsCreateRedisCredentialsOutput,
			rotationsCreateMongodbCredentialsOutput,
			rotationsCreateDatabricksServicePrincipalSecretOutput,
			rotationsCreateUnixLinuxLocalAccountOutput,
			rotationsCreateDbtServiceTokenOutput,
			rotationsCreateWindowsLocalAccountOutput,
			rotationsCreateOpenRouterApiKeyOutput,
			rotationsCreateLitellmApiKeyOutput,
			rotationsCreateOpenaiServiceAccountOutput,
			rotationsCreateHpIloLocalAccountOutput,
			rotationsCreateSupabaseApiKeyOutput,
			rotationsCreateSalesforceOauthCredentialsOutput,
			rotationsCreateDatadogApplicationKeySecretOutput,
			rotationsCreateDatadogApiKeyOutput,
			rotationsCreateConvexAccessKeyOutput,
			rotationsCreateFireworksApiKeyOutput,
			rotationsCreateSnowflakeUserKeyPairOutput,
			rotationsCreateCloudflareApiTokenOutput,
			rotationsCreateCloudflareR2AccessKeyOutput,
			rotationsCreateStripeApiKeyOutput,
			rotationsCreateGcpServiceAccountKeyOutput,
			rotationsCreateClickhouseCredentialsOutput,
			rotationsCreateGitlabServiceAccountTokenOutput,
			rotationsCreateGitlabGroupAccessTokenOutput,
		]),
		method: 'POST',
		url: '/api/v2/secret-rotations/{rotationType}/{rotationId}/move',
		query: [],
		body: true,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'postgres-credentials': rotationsCreatePostgresCredentialsOutput,
				'mssql-credentials': rotationsCreateMssqlCredentialsOutput,
				'mysql-credentials': rotationsCreateMysqlCredentialsOutput,
				'oracledb-credentials': rotationsCreateOracledbCredentialsOutput,
				'auth0-client-secret': rotationsCreateAuth0ClientSecretOutput,
				'azure-client-secret': rotationsCreateAzureClientSecretOutput,
				'aws-iam-user-secret': rotationsCreateAwsIamUserSecretOutput,
				'ldap-password': rotationsCreateLdapPasswordOutput,
				'okta-client-secret': rotationsCreateOktaClientSecretOutput,
				'redis-credentials': rotationsCreateRedisCredentialsOutput,
				'mongodb-credentials': rotationsCreateMongodbCredentialsOutput,
				'databricks-service-principal-secret':
					rotationsCreateDatabricksServicePrincipalSecretOutput,
				'unix-linux-local-account': rotationsCreateUnixLinuxLocalAccountOutput,
				'dbt-service-token': rotationsCreateDbtServiceTokenOutput,
				'windows-local-account': rotationsCreateWindowsLocalAccountOutput,
				'open-router-api-key': rotationsCreateOpenRouterApiKeyOutput,
				'litellm-api-key': rotationsCreateLitellmApiKeyOutput,
				'openai-service-account': rotationsCreateOpenaiServiceAccountOutput,
				'hp-ilo-local-account': rotationsCreateHpIloLocalAccountOutput,
				'supabase-api-key': rotationsCreateSupabaseApiKeyOutput,
				'salesforce-oauth-credentials':
					rotationsCreateSalesforceOauthCredentialsOutput,
				'datadog-application-key-secret':
					rotationsCreateDatadogApplicationKeySecretOutput,
				'datadog-api-key': rotationsCreateDatadogApiKeyOutput,
				'convex-access-key': rotationsCreateConvexAccessKeyOutput,
				'fireworks-api-key': rotationsCreateFireworksApiKeyOutput,
				'snowflake-user-key-pair': rotationsCreateSnowflakeUserKeyPairOutput,
				'cloudflare-api-token': rotationsCreateCloudflareApiTokenOutput,
				'cloudflare-r2-access-key': rotationsCreateCloudflareR2AccessKeyOutput,
				'stripe-api-key': rotationsCreateStripeApiKeyOutput,
				'gcp-service-account-key': rotationsCreateGcpServiceAccountKeyOutput,
				'clickhouse-credentials': rotationsCreateClickhouseCredentialsOutput,
				'gitlab-service-account-token':
					rotationsCreateGitlabServiceAccountTokenOutput,
				'gitlab-group-access-token':
					rotationsCreateGitlabGroupAccessTokenOutput,
			},
		},
	},
	'rotations.reconcile': {
		input: rotationsReconcileArgs,
		output: z.union([
			rotationsReconcileUnixLinuxLocalAccountOutput,
			rotationsReconcileWindowsLocalAccountOutput,
			rotationsReconcileHpIloLocalAccountOutput,
		]),
		method: 'POST',
		url: '/api/v2/secret-rotations/{rotationType}/{rotationId}/reconcile',
		query: [],
		body: false,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'unix-linux-local-account':
					rotationsReconcileUnixLinuxLocalAccountOutput,
				'windows-local-account': rotationsReconcileWindowsLocalAccountOutput,
				'hp-ilo-local-account': rotationsReconcileHpIloLocalAccountOutput,
			},
		},
	},
	'rotations.rotate': {
		input: rotationsCheckCredentialsArgs,
		output: z.union([
			rotationsCreatePostgresCredentialsOutput,
			rotationsCreateMssqlCredentialsOutput,
			rotationsCreateMysqlCredentialsOutput,
			rotationsCreateOracledbCredentialsOutput,
			rotationsCreateAuth0ClientSecretOutput,
			rotationsCreateAzureClientSecretOutput,
			rotationsCreateAwsIamUserSecretOutput,
			rotationsCreateLdapPasswordOutput,
			rotationsCreateOktaClientSecretOutput,
			rotationsCreateRedisCredentialsOutput,
			rotationsCreateMongodbCredentialsOutput,
			rotationsCreateDatabricksServicePrincipalSecretOutput,
			rotationsCreateUnixLinuxLocalAccountOutput,
			rotationsCreateDbtServiceTokenOutput,
			rotationsCreateWindowsLocalAccountOutput,
			rotationsCreateOpenRouterApiKeyOutput,
			rotationsCreateLitellmApiKeyOutput,
			rotationsCreateOpenaiServiceAccountOutput,
			rotationsCreateHpIloLocalAccountOutput,
			rotationsCreateSupabaseApiKeyOutput,
			rotationsCreateSalesforceOauthCredentialsOutput,
			rotationsCreateDatadogApplicationKeySecretOutput,
			rotationsCreateDatadogApiKeyOutput,
			rotationsCreateConvexAccessKeyOutput,
			rotationsCreateFireworksApiKeyOutput,
			rotationsCreateSnowflakeUserKeyPairOutput,
			rotationsCreateCloudflareApiTokenOutput,
			rotationsCreateCloudflareR2AccessKeyOutput,
			rotationsCreateStripeApiKeyOutput,
			rotationsCreateGcpServiceAccountKeyOutput,
			rotationsCreateClickhouseCredentialsOutput,
			rotationsCreateGitlabServiceAccountTokenOutput,
			rotationsCreateGitlabGroupAccessTokenOutput,
		]),
		method: 'POST',
		url: '/api/v2/secret-rotations/{rotationType}/{rotationId}/rotate-secrets',
		query: [],
		body: false,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'postgres-credentials': rotationsCreatePostgresCredentialsOutput,
				'mssql-credentials': rotationsCreateMssqlCredentialsOutput,
				'mysql-credentials': rotationsCreateMysqlCredentialsOutput,
				'oracledb-credentials': rotationsCreateOracledbCredentialsOutput,
				'auth0-client-secret': rotationsCreateAuth0ClientSecretOutput,
				'azure-client-secret': rotationsCreateAzureClientSecretOutput,
				'aws-iam-user-secret': rotationsCreateAwsIamUserSecretOutput,
				'ldap-password': rotationsCreateLdapPasswordOutput,
				'okta-client-secret': rotationsCreateOktaClientSecretOutput,
				'redis-credentials': rotationsCreateRedisCredentialsOutput,
				'mongodb-credentials': rotationsCreateMongodbCredentialsOutput,
				'databricks-service-principal-secret':
					rotationsCreateDatabricksServicePrincipalSecretOutput,
				'unix-linux-local-account': rotationsCreateUnixLinuxLocalAccountOutput,
				'dbt-service-token': rotationsCreateDbtServiceTokenOutput,
				'windows-local-account': rotationsCreateWindowsLocalAccountOutput,
				'open-router-api-key': rotationsCreateOpenRouterApiKeyOutput,
				'litellm-api-key': rotationsCreateLitellmApiKeyOutput,
				'openai-service-account': rotationsCreateOpenaiServiceAccountOutput,
				'hp-ilo-local-account': rotationsCreateHpIloLocalAccountOutput,
				'supabase-api-key': rotationsCreateSupabaseApiKeyOutput,
				'salesforce-oauth-credentials':
					rotationsCreateSalesforceOauthCredentialsOutput,
				'datadog-application-key-secret':
					rotationsCreateDatadogApplicationKeySecretOutput,
				'datadog-api-key': rotationsCreateDatadogApiKeyOutput,
				'convex-access-key': rotationsCreateConvexAccessKeyOutput,
				'fireworks-api-key': rotationsCreateFireworksApiKeyOutput,
				'snowflake-user-key-pair': rotationsCreateSnowflakeUserKeyPairOutput,
				'cloudflare-api-token': rotationsCreateCloudflareApiTokenOutput,
				'cloudflare-r2-access-key': rotationsCreateCloudflareR2AccessKeyOutput,
				'stripe-api-key': rotationsCreateStripeApiKeyOutput,
				'gcp-service-account-key': rotationsCreateGcpServiceAccountKeyOutput,
				'clickhouse-credentials': rotationsCreateClickhouseCredentialsOutput,
				'gitlab-service-account-token':
					rotationsCreateGitlabServiceAccountTokenOutput,
				'gitlab-group-access-token':
					rotationsCreateGitlabGroupAccessTokenOutput,
			},
		},
	},
	'rotations.update': {
		input: providerForm(
			rotationsUpdateForm,
			z.discriminatedUnion('rotationType', [
				rotationsUpdateArgs,
				rotationsUpdateArgs2,
				rotationsUpdateArgs3,
				rotationsUpdateArgs4,
				rotationsUpdateArgs5,
				rotationsUpdateArgs6,
				rotationsUpdateArgs7,
				rotationsUpdateArgs8,
				rotationsUpdateArgs9,
				rotationsUpdateArgs10,
				rotationsUpdateArgs11,
				rotationsUpdateArgs12,
				rotationsUpdateArgs13,
				rotationsUpdateArgs14,
				rotationsUpdateArgs15,
				rotationsUpdateArgs16,
				rotationsUpdateArgs17,
				rotationsUpdateArgs18,
				rotationsUpdateArgs19,
				rotationsUpdateArgs20,
				rotationsUpdateArgs21,
				rotationsUpdateArgs22,
				rotationsUpdateArgs23,
				rotationsUpdateArgs24,
				rotationsUpdateArgs25,
				rotationsUpdateArgs26,
				rotationsUpdateArgs27,
				rotationsUpdateArgs28,
				rotationsUpdateArgs29,
			]),
		),
		output: z.union([
			rotationsCreatePostgresCredentialsOutput,
			rotationsCreateMssqlCredentialsOutput,
			rotationsCreateMysqlCredentialsOutput,
			rotationsCreateOracledbCredentialsOutput,
			rotationsCreateAuth0ClientSecretOutput,
			rotationsCreateAzureClientSecretOutput,
			rotationsCreateAwsIamUserSecretOutput,
			rotationsCreateLdapPasswordOutput,
			rotationsCreateOktaClientSecretOutput,
			rotationsCreateRedisCredentialsOutput,
			rotationsCreateMongodbCredentialsOutput,
			rotationsCreateDatabricksServicePrincipalSecretOutput,
			rotationsCreateUnixLinuxLocalAccountOutput,
			rotationsCreateDbtServiceTokenOutput,
			rotationsCreateWindowsLocalAccountOutput,
			rotationsCreateOpenRouterApiKeyOutput,
			rotationsCreateLitellmApiKeyOutput,
			rotationsCreateOpenaiServiceAccountOutput,
			rotationsCreateHpIloLocalAccountOutput,
			rotationsCreateSupabaseApiKeyOutput,
			rotationsCreateSalesforceOauthCredentialsOutput,
			rotationsCreateDatadogApplicationKeySecretOutput,
			rotationsCreateDatadogApiKeyOutput,
			rotationsCreateConvexAccessKeyOutput,
			rotationsCreateFireworksApiKeyOutput,
			rotationsCreateSnowflakeUserKeyPairOutput,
			rotationsCreateCloudflareApiTokenOutput,
			rotationsCreateCloudflareR2AccessKeyOutput,
			rotationsCreateStripeApiKeyOutput,
			rotationsCreateGcpServiceAccountKeyOutput,
			rotationsCreateClickhouseCredentialsOutput,
			rotationsCreateGitlabServiceAccountTokenOutput,
			rotationsCreateGitlabGroupAccessTokenOutput,
		]),
		method: 'PATCH',
		url: '/api/v2/secret-rotations/{rotationType}/{rotationId}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'rotationType',
			schemas: {
				'postgres-credentials': rotationsCreatePostgresCredentialsOutput,
				'mssql-credentials': rotationsCreateMssqlCredentialsOutput,
				'mysql-credentials': rotationsCreateMysqlCredentialsOutput,
				'oracledb-credentials': rotationsCreateOracledbCredentialsOutput,
				'auth0-client-secret': rotationsCreateAuth0ClientSecretOutput,
				'azure-client-secret': rotationsCreateAzureClientSecretOutput,
				'aws-iam-user-secret': rotationsCreateAwsIamUserSecretOutput,
				'ldap-password': rotationsCreateLdapPasswordOutput,
				'okta-client-secret': rotationsCreateOktaClientSecretOutput,
				'redis-credentials': rotationsCreateRedisCredentialsOutput,
				'mongodb-credentials': rotationsCreateMongodbCredentialsOutput,
				'databricks-service-principal-secret':
					rotationsCreateDatabricksServicePrincipalSecretOutput,
				'unix-linux-local-account': rotationsCreateUnixLinuxLocalAccountOutput,
				'dbt-service-token': rotationsCreateDbtServiceTokenOutput,
				'windows-local-account': rotationsCreateWindowsLocalAccountOutput,
				'open-router-api-key': rotationsCreateOpenRouterApiKeyOutput,
				'litellm-api-key': rotationsCreateLitellmApiKeyOutput,
				'openai-service-account': rotationsCreateOpenaiServiceAccountOutput,
				'hp-ilo-local-account': rotationsCreateHpIloLocalAccountOutput,
				'supabase-api-key': rotationsCreateSupabaseApiKeyOutput,
				'salesforce-oauth-credentials':
					rotationsCreateSalesforceOauthCredentialsOutput,
				'datadog-application-key-secret':
					rotationsCreateDatadogApplicationKeySecretOutput,
				'datadog-api-key': rotationsCreateDatadogApiKeyOutput,
				'convex-access-key': rotationsCreateConvexAccessKeyOutput,
				'fireworks-api-key': rotationsCreateFireworksApiKeyOutput,
				'snowflake-user-key-pair': rotationsCreateSnowflakeUserKeyPairOutput,
				'cloudflare-api-token': rotationsCreateCloudflareApiTokenOutput,
				'cloudflare-r2-access-key': rotationsCreateCloudflareR2AccessKeyOutput,
				'stripe-api-key': rotationsCreateStripeApiKeyOutput,
				'gcp-service-account-key': rotationsCreateGcpServiceAccountKeyOutput,
				'clickhouse-credentials': rotationsCreateClickhouseCredentialsOutput,
				'gitlab-service-account-token':
					rotationsCreateGitlabServiceAccountTokenOutput,
				'gitlab-group-access-token':
					rotationsCreateGitlabGroupAccessTokenOutput,
			},
		},
	},
	'secrets.createMany': {
		input: secretsCreateManyInput,
		output: secretsCreateManyOutput,
		method: 'POST',
		url: '/api/v4/secrets/batch',
		query: [],
		body: true,
		riskLevel: 'write',
	},
	'secrets.deleteMany': {
		input: secretsDeleteManyInput,
		output: secretsDeleteManyOutput,
		method: 'DELETE',
		url: '/api/v4/secrets/batch',
		query: [],
		body: true,
		riskLevel: 'destructive',
	},
	'secrets.duplicate': {
		input: secretsDuplicateInput,
		output: secretsDuplicateOutput,
		method: 'POST',
		url: '/api/v4/secrets/duplicate',
		query: [],
		body: true,
		riskLevel: 'destructive',
	},
	'secrets.getReferenceDependencies': {
		input: secretsGetReferenceDependenciesInput,
		output: secretsGetReferenceDependenciesOutput,
		method: 'GET',
		url: '/api/v4/secrets/{secretName}/reference-dependency-tree',
		query: ['environment', 'projectId', 'secretPath'],
		body: false,
		riskLevel: 'read',
	},
	'secrets.getReferenceTree': {
		input: secretsGetReferenceDependenciesInput,
		output: secretsGetReferenceTreeOutput,
		method: 'GET',
		url: '/api/v4/secrets/{secretName}/secret-reference-tree',
		query: ['environment', 'projectId', 'secretPath'],
		body: false,
		riskLevel: 'read',
	},
	'secrets.move': {
		input: secretsMoveInput,
		output: secretsMoveOutput,
		method: 'POST',
		url: '/api/v4/secrets/move',
		query: [],
		body: true,
		riskLevel: 'destructive',
	},
	'secrets.updateMany': {
		input: secretsUpdateManyInput,
		output: secretsDeleteManyOutput,
		method: 'PATCH',
		url: '/api/v4/secrets/batch',
		query: [],
		body: true,
		riskLevel: 'write',
	},
	'syncs.create': {
		input: providerForm(
			syncsCreateForm,
			z.discriminatedUnion('destination', [
				syncsCreateArgs,
				syncsCreateArgs2,
				syncsCreateArgs3,
				syncsCreateArgs4,
				syncsCreateArgs5,
				syncsCreateArgs6,
				syncsCreateArgs7,
				syncsCreateArgs8,
				syncsCreateArgs9,
				syncsCreateArgs10,
				syncsCreateArgs11,
				syncsCreateArgs12,
				syncsCreateArgs13,
				syncsCreateArgs14,
				syncsCreateArgs15,
				syncsCreateArgs16,
				syncsCreateArgs17,
				syncsCreateArgs18,
				syncsCreateArgs19,
				syncsCreateArgs20,
				syncsCreateArgs21,
				syncsCreateArgs22,
				syncsCreateArgs23,
				syncsCreateArgs24,
				syncsCreateArgs25,
				syncsCreateArgs26,
				syncsCreateArgs27,
				syncsCreateArgs28,
				syncsCreateArgs29,
				syncsCreateArgs30,
				syncsCreateArgs31,
				syncsCreateArgs32,
				syncsCreateArgs33,
				syncsCreateArgs34,
				syncsCreateArgs35,
				syncsCreateArgs36,
				syncsCreateArgs37,
				syncsCreateArgs38,
				syncsCreateArgs39,
				syncsCreateArgs40,
				syncsCreateArgs41,
				syncsCreateArgs42,
				syncsCreateArgs43,
				syncsCreateArgs44,
				syncsCreateArgs45,
				syncsCreateArgs46,
				syncsCreateArgs47,
				syncsCreateArgs48,
				syncsCreateArgs49,
				syncsCreateArgs50,
				syncsCreateArgs51,
				syncsCreateArgs52,
				syncsCreateArgs53,
				syncsCreateArgs54,
				syncsCreateArgs55,
				syncsCreateArgs56,
			]),
		),
		output: z.union([
			syncsCreateAwsParameterStoreOutput,
			syncsCreateAwsSecretsManagerOutput,
			syncsCreateGithubOutput,
			syncsCreateGcpSecretManagerOutput,
			syncsCreateAzureKeyVaultOutput,
			syncsCreateAzureAppConfigurationOutput,
			syncsCreateAzureDevopsOutput,
			syncsCreateDatabricksOutput,
			syncsCreateHumanitecOutput,
			syncsCreateTerraformCloudOutput,
			syncsCreateCamundaOutput,
			syncsCreateVercelOutput,
			syncsCreateWindmillOutput,
			syncsCreateHashicorpVaultOutput,
			syncsCreateTeamcityOutput,
			syncsCreateOciVaultOutput,
			syncsCreate1passwordOutput,
			syncsCreateHerokuOutput,
			syncsCreateRenderOutput,
			syncsCreateFlyioOutput,
			syncsCreateTriggerDevOutput,
			syncsCreateGitlabOutput,
			syncsCreateCloudflarePagesOutput,
			syncsCreateCloudflareWorkersOutput,
			syncsCreateCloudflareSecretsStoreOutput,
			syncsCreateConvexOutput,
			syncsCreateSupabaseOutput,
			syncsCreateRundeckOutput,
			syncsCreatePortainerOutput,
			syncsCreateZabbixOutput,
			syncsCreateRailwayOutput,
			syncsCreateChecklyOutput,
			syncsCreateDigitalOceanAppPlatformOutput,
			syncsCreateNetlifyOutput,
			syncsCreateNorthflankOutput,
			syncsCreateBitbucketOutput,
			syncsCreateLaravelForgeOutput,
			syncsCreateChefOutput,
			syncsCreateOctopusDeployOutput,
			syncsCreateCircleciOutput,
			syncsCreateAzureEntraIdScimOutput,
			syncsCreateExternalInfisicalOutput,
			syncsCreateOvhOutput,
			syncsCreateDevinOutput,
			syncsCreateOnaOutput,
			syncsCreateTravisCiOutput,
			syncsCreateSnowflakeOutput,
			syncsCreateHasuraCloudOutput,
			syncsCreateQoveryOutput,
			syncsCreateCloud66Output,
			syncsCreateSpaceliftOutput,
			syncsCreateDaytonaOutput,
			syncsCreateKeeperPasswordManagerOutput,
			syncsCreateJenkinsOutput,
			syncsCreateCoolifyOutput,
			syncsCreateBuildkiteOutput,
		]),
		method: 'POST',
		url: '/api/v1/secret-syncs/{destination}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'destination',
			schemas: {
				'aws-parameter-store': syncsCreateAwsParameterStoreOutput,
				'aws-secrets-manager': syncsCreateAwsSecretsManagerOutput,
				github: syncsCreateGithubOutput,
				'gcp-secret-manager': syncsCreateGcpSecretManagerOutput,
				'azure-key-vault': syncsCreateAzureKeyVaultOutput,
				'azure-app-configuration': syncsCreateAzureAppConfigurationOutput,
				'azure-devops': syncsCreateAzureDevopsOutput,
				databricks: syncsCreateDatabricksOutput,
				humanitec: syncsCreateHumanitecOutput,
				'terraform-cloud': syncsCreateTerraformCloudOutput,
				camunda: syncsCreateCamundaOutput,
				vercel: syncsCreateVercelOutput,
				windmill: syncsCreateWindmillOutput,
				'hashicorp-vault': syncsCreateHashicorpVaultOutput,
				teamcity: syncsCreateTeamcityOutput,
				'oci-vault': syncsCreateOciVaultOutput,
				'1password': syncsCreate1passwordOutput,
				heroku: syncsCreateHerokuOutput,
				render: syncsCreateRenderOutput,
				flyio: syncsCreateFlyioOutput,
				'trigger-dev': syncsCreateTriggerDevOutput,
				gitlab: syncsCreateGitlabOutput,
				'cloudflare-pages': syncsCreateCloudflarePagesOutput,
				'cloudflare-workers': syncsCreateCloudflareWorkersOutput,
				'cloudflare-secrets-store': syncsCreateCloudflareSecretsStoreOutput,
				convex: syncsCreateConvexOutput,
				supabase: syncsCreateSupabaseOutput,
				rundeck: syncsCreateRundeckOutput,
				portainer: syncsCreatePortainerOutput,
				zabbix: syncsCreateZabbixOutput,
				railway: syncsCreateRailwayOutput,
				checkly: syncsCreateChecklyOutput,
				'digital-ocean-app-platform': syncsCreateDigitalOceanAppPlatformOutput,
				netlify: syncsCreateNetlifyOutput,
				northflank: syncsCreateNorthflankOutput,
				bitbucket: syncsCreateBitbucketOutput,
				'laravel-forge': syncsCreateLaravelForgeOutput,
				chef: syncsCreateChefOutput,
				'octopus-deploy': syncsCreateOctopusDeployOutput,
				circleci: syncsCreateCircleciOutput,
				'azure-entra-id-scim': syncsCreateAzureEntraIdScimOutput,
				'external-infisical': syncsCreateExternalInfisicalOutput,
				ovh: syncsCreateOvhOutput,
				devin: syncsCreateDevinOutput,
				ona: syncsCreateOnaOutput,
				'travis-ci': syncsCreateTravisCiOutput,
				snowflake: syncsCreateSnowflakeOutput,
				'hasura-cloud': syncsCreateHasuraCloudOutput,
				qovery: syncsCreateQoveryOutput,
				'cloud-66': syncsCreateCloud66Output,
				spacelift: syncsCreateSpaceliftOutput,
				daytona: syncsCreateDaytonaOutput,
				'keeper-password-manager': syncsCreateKeeperPasswordManagerOutput,
				jenkins: syncsCreateJenkinsOutput,
				coolify: syncsCreateCoolifyOutput,
				buildkite: syncsCreateBuildkiteOutput,
			},
		},
	},
	'syncs.delete': {
		input: syncsDeleteArgs,
		output: z.union([
			syncsCreateAwsParameterStoreOutput,
			syncsCreateAwsSecretsManagerOutput,
			syncsCreateGithubOutput,
			syncsCreateGcpSecretManagerOutput,
			syncsCreateAzureKeyVaultOutput,
			syncsCreateAzureAppConfigurationOutput,
			syncsCreateAzureDevopsOutput,
			syncsCreateDatabricksOutput,
			syncsCreateHumanitecOutput,
			syncsCreateTerraformCloudOutput,
			syncsCreateCamundaOutput,
			syncsCreateVercelOutput,
			syncsCreateWindmillOutput,
			syncsCreateHashicorpVaultOutput,
			syncsCreateTeamcityOutput,
			syncsCreateOciVaultOutput,
			syncsCreate1passwordOutput,
			syncsCreateHerokuOutput,
			syncsCreateRenderOutput,
			syncsCreateFlyioOutput,
			syncsCreateTriggerDevOutput,
			syncsCreateGitlabOutput,
			syncsCreateCloudflarePagesOutput,
			syncsCreateCloudflareWorkersOutput,
			syncsCreateCloudflareSecretsStoreOutput,
			syncsCreateConvexOutput,
			syncsCreateSupabaseOutput,
			syncsCreateRundeckOutput,
			syncsCreatePortainerOutput,
			syncsCreateZabbixOutput,
			syncsCreateRailwayOutput,
			syncsCreateChecklyOutput,
			syncsCreateDigitalOceanAppPlatformOutput,
			syncsCreateNetlifyOutput,
			syncsCreateNorthflankOutput,
			syncsCreateBitbucketOutput,
			syncsCreateLaravelForgeOutput,
			syncsCreateChefOutput,
			syncsCreateOctopusDeployOutput,
			syncsCreateCircleciOutput,
			syncsCreateAzureEntraIdScimOutput,
			syncsCreateExternalInfisicalOutput,
			syncsCreateOvhOutput,
			syncsCreateDevinOutput,
			syncsCreateOnaOutput,
			syncsCreateTravisCiOutput,
			syncsCreateSnowflakeOutput,
			syncsCreateHasuraCloudOutput,
			syncsCreateQoveryOutput,
			syncsCreateCloud66Output,
			syncsCreateSpaceliftOutput,
			syncsCreateDaytonaOutput,
			syncsCreateKeeperPasswordManagerOutput,
			syncsCreateJenkinsOutput,
			syncsCreateCoolifyOutput,
			syncsCreateBuildkiteOutput,
		]),
		method: 'DELETE',
		url: '/api/v1/secret-syncs/{destination}/{syncId}',
		query: ['removeSecrets'],
		body: false,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'destination',
			schemas: {
				'aws-parameter-store': syncsCreateAwsParameterStoreOutput,
				'aws-secrets-manager': syncsCreateAwsSecretsManagerOutput,
				github: syncsCreateGithubOutput,
				'gcp-secret-manager': syncsCreateGcpSecretManagerOutput,
				'azure-key-vault': syncsCreateAzureKeyVaultOutput,
				'azure-app-configuration': syncsCreateAzureAppConfigurationOutput,
				'azure-devops': syncsCreateAzureDevopsOutput,
				databricks: syncsCreateDatabricksOutput,
				humanitec: syncsCreateHumanitecOutput,
				'terraform-cloud': syncsCreateTerraformCloudOutput,
				camunda: syncsCreateCamundaOutput,
				vercel: syncsCreateVercelOutput,
				windmill: syncsCreateWindmillOutput,
				'hashicorp-vault': syncsCreateHashicorpVaultOutput,
				teamcity: syncsCreateTeamcityOutput,
				'oci-vault': syncsCreateOciVaultOutput,
				'1password': syncsCreate1passwordOutput,
				heroku: syncsCreateHerokuOutput,
				render: syncsCreateRenderOutput,
				flyio: syncsCreateFlyioOutput,
				'trigger-dev': syncsCreateTriggerDevOutput,
				gitlab: syncsCreateGitlabOutput,
				'cloudflare-pages': syncsCreateCloudflarePagesOutput,
				'cloudflare-workers': syncsCreateCloudflareWorkersOutput,
				'cloudflare-secrets-store': syncsCreateCloudflareSecretsStoreOutput,
				convex: syncsCreateConvexOutput,
				supabase: syncsCreateSupabaseOutput,
				rundeck: syncsCreateRundeckOutput,
				portainer: syncsCreatePortainerOutput,
				zabbix: syncsCreateZabbixOutput,
				railway: syncsCreateRailwayOutput,
				checkly: syncsCreateChecklyOutput,
				'digital-ocean-app-platform': syncsCreateDigitalOceanAppPlatformOutput,
				netlify: syncsCreateNetlifyOutput,
				northflank: syncsCreateNorthflankOutput,
				bitbucket: syncsCreateBitbucketOutput,
				'laravel-forge': syncsCreateLaravelForgeOutput,
				chef: syncsCreateChefOutput,
				'octopus-deploy': syncsCreateOctopusDeployOutput,
				circleci: syncsCreateCircleciOutput,
				'azure-entra-id-scim': syncsCreateAzureEntraIdScimOutput,
				'external-infisical': syncsCreateExternalInfisicalOutput,
				ovh: syncsCreateOvhOutput,
				devin: syncsCreateDevinOutput,
				ona: syncsCreateOnaOutput,
				'travis-ci': syncsCreateTravisCiOutput,
				snowflake: syncsCreateSnowflakeOutput,
				'hasura-cloud': syncsCreateHasuraCloudOutput,
				qovery: syncsCreateQoveryOutput,
				'cloud-66': syncsCreateCloud66Output,
				spacelift: syncsCreateSpaceliftOutput,
				daytona: syncsCreateDaytonaOutput,
				'keeper-password-manager': syncsCreateKeeperPasswordManagerOutput,
				jenkins: syncsCreateJenkinsOutput,
				coolify: syncsCreateCoolifyOutput,
				buildkite: syncsCreateBuildkiteOutput,
			},
		},
	},
	'syncs.get': {
		input: syncsGetArgs,
		output: z.union([
			syncsCreateAwsParameterStoreOutput,
			syncsCreateAwsSecretsManagerOutput,
			syncsCreateGithubOutput,
			syncsCreateGcpSecretManagerOutput,
			syncsCreateAzureKeyVaultOutput,
			syncsCreateAzureAppConfigurationOutput,
			syncsCreateAzureDevopsOutput,
			syncsCreateDatabricksOutput,
			syncsCreateHumanitecOutput,
			syncsCreateTerraformCloudOutput,
			syncsCreateCamundaOutput,
			syncsCreateVercelOutput,
			syncsCreateWindmillOutput,
			syncsCreateHashicorpVaultOutput,
			syncsCreateTeamcityOutput,
			syncsCreateOciVaultOutput,
			syncsCreate1passwordOutput,
			syncsCreateHerokuOutput,
			syncsCreateRenderOutput,
			syncsCreateFlyioOutput,
			syncsCreateTriggerDevOutput,
			syncsCreateGitlabOutput,
			syncsCreateCloudflarePagesOutput,
			syncsCreateCloudflareWorkersOutput,
			syncsCreateCloudflareSecretsStoreOutput,
			syncsCreateConvexOutput,
			syncsCreateSupabaseOutput,
			syncsCreateRundeckOutput,
			syncsCreatePortainerOutput,
			syncsCreateZabbixOutput,
			syncsCreateRailwayOutput,
			syncsCreateChecklyOutput,
			syncsCreateDigitalOceanAppPlatformOutput,
			syncsCreateNetlifyOutput,
			syncsCreateNorthflankOutput,
			syncsCreateBitbucketOutput,
			syncsCreateLaravelForgeOutput,
			syncsCreateChefOutput,
			syncsCreateOctopusDeployOutput,
			syncsCreateCircleciOutput,
			syncsCreateAzureEntraIdScimOutput,
			syncsCreateExternalInfisicalOutput,
			syncsCreateOvhOutput,
			syncsCreateDevinOutput,
			syncsCreateOnaOutput,
			syncsCreateTravisCiOutput,
			syncsCreateSnowflakeOutput,
			syncsCreateHasuraCloudOutput,
			syncsCreateQoveryOutput,
			syncsCreateCloud66Output,
			syncsCreateSpaceliftOutput,
			syncsCreateDaytonaOutput,
			syncsCreateKeeperPasswordManagerOutput,
			syncsCreateJenkinsOutput,
			syncsCreateCoolifyOutput,
			syncsCreateBuildkiteOutput,
		]),
		method: 'GET',
		url: '/api/v1/secret-syncs/{destination}/{syncId}',
		query: [],
		body: false,
		riskLevel: 'read',
		outputByProvider: {
			selector: 'destination',
			schemas: {
				'aws-parameter-store': syncsCreateAwsParameterStoreOutput,
				'aws-secrets-manager': syncsCreateAwsSecretsManagerOutput,
				github: syncsCreateGithubOutput,
				'gcp-secret-manager': syncsCreateGcpSecretManagerOutput,
				'azure-key-vault': syncsCreateAzureKeyVaultOutput,
				'azure-app-configuration': syncsCreateAzureAppConfigurationOutput,
				'azure-devops': syncsCreateAzureDevopsOutput,
				databricks: syncsCreateDatabricksOutput,
				humanitec: syncsCreateHumanitecOutput,
				'terraform-cloud': syncsCreateTerraformCloudOutput,
				camunda: syncsCreateCamundaOutput,
				vercel: syncsCreateVercelOutput,
				windmill: syncsCreateWindmillOutput,
				'hashicorp-vault': syncsCreateHashicorpVaultOutput,
				teamcity: syncsCreateTeamcityOutput,
				'oci-vault': syncsCreateOciVaultOutput,
				'1password': syncsCreate1passwordOutput,
				heroku: syncsCreateHerokuOutput,
				render: syncsCreateRenderOutput,
				flyio: syncsCreateFlyioOutput,
				'trigger-dev': syncsCreateTriggerDevOutput,
				gitlab: syncsCreateGitlabOutput,
				'cloudflare-pages': syncsCreateCloudflarePagesOutput,
				'cloudflare-workers': syncsCreateCloudflareWorkersOutput,
				'cloudflare-secrets-store': syncsCreateCloudflareSecretsStoreOutput,
				convex: syncsCreateConvexOutput,
				supabase: syncsCreateSupabaseOutput,
				rundeck: syncsCreateRundeckOutput,
				portainer: syncsCreatePortainerOutput,
				zabbix: syncsCreateZabbixOutput,
				railway: syncsCreateRailwayOutput,
				checkly: syncsCreateChecklyOutput,
				'digital-ocean-app-platform': syncsCreateDigitalOceanAppPlatformOutput,
				netlify: syncsCreateNetlifyOutput,
				northflank: syncsCreateNorthflankOutput,
				bitbucket: syncsCreateBitbucketOutput,
				'laravel-forge': syncsCreateLaravelForgeOutput,
				chef: syncsCreateChefOutput,
				'octopus-deploy': syncsCreateOctopusDeployOutput,
				circleci: syncsCreateCircleciOutput,
				'azure-entra-id-scim': syncsCreateAzureEntraIdScimOutput,
				'external-infisical': syncsCreateExternalInfisicalOutput,
				ovh: syncsCreateOvhOutput,
				devin: syncsCreateDevinOutput,
				ona: syncsCreateOnaOutput,
				'travis-ci': syncsCreateTravisCiOutput,
				snowflake: syncsCreateSnowflakeOutput,
				'hasura-cloud': syncsCreateHasuraCloudOutput,
				qovery: syncsCreateQoveryOutput,
				'cloud-66': syncsCreateCloud66Output,
				spacelift: syncsCreateSpaceliftOutput,
				daytona: syncsCreateDaytonaOutput,
				'keeper-password-manager': syncsCreateKeeperPasswordManagerOutput,
				jenkins: syncsCreateJenkinsOutput,
				coolify: syncsCreateCoolifyOutput,
				buildkite: syncsCreateBuildkiteOutput,
			},
		},
	},
	'syncs.getByName': {
		input: syncsGetByNameArgs,
		output: z.union([
			syncsCreateAwsParameterStoreOutput,
			syncsCreateAwsSecretsManagerOutput,
			syncsCreateGithubOutput,
			syncsCreateGcpSecretManagerOutput,
			syncsCreateAzureKeyVaultOutput,
			syncsCreateAzureAppConfigurationOutput,
			syncsCreateAzureDevopsOutput,
			syncsCreateDatabricksOutput,
			syncsCreateHumanitecOutput,
			syncsCreateTerraformCloudOutput,
			syncsCreateCamundaOutput,
			syncsCreateVercelOutput,
			syncsCreateWindmillOutput,
			syncsCreateHashicorpVaultOutput,
			syncsCreateTeamcityOutput,
			syncsCreateOciVaultOutput,
			syncsCreate1passwordOutput,
			syncsCreateHerokuOutput,
			syncsCreateRenderOutput,
			syncsCreateFlyioOutput,
			syncsCreateTriggerDevOutput,
			syncsCreateGitlabOutput,
			syncsCreateCloudflarePagesOutput,
			syncsCreateCloudflareWorkersOutput,
			syncsCreateCloudflareSecretsStoreOutput,
			syncsCreateConvexOutput,
			syncsCreateSupabaseOutput,
			syncsCreateRundeckOutput,
			syncsCreatePortainerOutput,
			syncsCreateZabbixOutput,
			syncsCreateRailwayOutput,
			syncsCreateChecklyOutput,
			syncsCreateDigitalOceanAppPlatformOutput,
			syncsCreateNetlifyOutput,
			syncsCreateNorthflankOutput,
			syncsCreateBitbucketOutput,
			syncsCreateLaravelForgeOutput,
			syncsCreateChefOutput,
			syncsCreateOctopusDeployOutput,
			syncsCreateCircleciOutput,
			syncsCreateAzureEntraIdScimOutput,
			syncsCreateExternalInfisicalOutput,
			syncsCreateOvhOutput,
			syncsCreateDevinOutput,
			syncsCreateOnaOutput,
			syncsCreateTravisCiOutput,
			syncsCreateSnowflakeOutput,
			syncsCreateHasuraCloudOutput,
			syncsCreateQoveryOutput,
			syncsCreateCloud66Output,
			syncsCreateSpaceliftOutput,
			syncsCreateDaytonaOutput,
			syncsCreateKeeperPasswordManagerOutput,
			syncsCreateJenkinsOutput,
			syncsCreateCoolifyOutput,
			syncsCreateBuildkiteOutput,
		]),
		method: 'GET',
		url: '/api/v1/secret-syncs/{destination}/sync-name/{syncName}',
		query: ['projectId'],
		body: false,
		riskLevel: 'read',
		outputByProvider: {
			selector: 'destination',
			schemas: {
				'aws-parameter-store': syncsCreateAwsParameterStoreOutput,
				'aws-secrets-manager': syncsCreateAwsSecretsManagerOutput,
				github: syncsCreateGithubOutput,
				'gcp-secret-manager': syncsCreateGcpSecretManagerOutput,
				'azure-key-vault': syncsCreateAzureKeyVaultOutput,
				'azure-app-configuration': syncsCreateAzureAppConfigurationOutput,
				'azure-devops': syncsCreateAzureDevopsOutput,
				databricks: syncsCreateDatabricksOutput,
				humanitec: syncsCreateHumanitecOutput,
				'terraform-cloud': syncsCreateTerraformCloudOutput,
				camunda: syncsCreateCamundaOutput,
				vercel: syncsCreateVercelOutput,
				windmill: syncsCreateWindmillOutput,
				'hashicorp-vault': syncsCreateHashicorpVaultOutput,
				teamcity: syncsCreateTeamcityOutput,
				'oci-vault': syncsCreateOciVaultOutput,
				'1password': syncsCreate1passwordOutput,
				heroku: syncsCreateHerokuOutput,
				render: syncsCreateRenderOutput,
				flyio: syncsCreateFlyioOutput,
				'trigger-dev': syncsCreateTriggerDevOutput,
				gitlab: syncsCreateGitlabOutput,
				'cloudflare-pages': syncsCreateCloudflarePagesOutput,
				'cloudflare-workers': syncsCreateCloudflareWorkersOutput,
				'cloudflare-secrets-store': syncsCreateCloudflareSecretsStoreOutput,
				convex: syncsCreateConvexOutput,
				supabase: syncsCreateSupabaseOutput,
				rundeck: syncsCreateRundeckOutput,
				portainer: syncsCreatePortainerOutput,
				zabbix: syncsCreateZabbixOutput,
				railway: syncsCreateRailwayOutput,
				checkly: syncsCreateChecklyOutput,
				'digital-ocean-app-platform': syncsCreateDigitalOceanAppPlatformOutput,
				netlify: syncsCreateNetlifyOutput,
				northflank: syncsCreateNorthflankOutput,
				bitbucket: syncsCreateBitbucketOutput,
				'laravel-forge': syncsCreateLaravelForgeOutput,
				chef: syncsCreateChefOutput,
				'octopus-deploy': syncsCreateOctopusDeployOutput,
				circleci: syncsCreateCircleciOutput,
				'azure-entra-id-scim': syncsCreateAzureEntraIdScimOutput,
				'external-infisical': syncsCreateExternalInfisicalOutput,
				ovh: syncsCreateOvhOutput,
				devin: syncsCreateDevinOutput,
				ona: syncsCreateOnaOutput,
				'travis-ci': syncsCreateTravisCiOutput,
				snowflake: syncsCreateSnowflakeOutput,
				'hasura-cloud': syncsCreateHasuraCloudOutput,
				qovery: syncsCreateQoveryOutput,
				'cloud-66': syncsCreateCloud66Output,
				spacelift: syncsCreateSpaceliftOutput,
				daytona: syncsCreateDaytonaOutput,
				'keeper-password-manager': syncsCreateKeeperPasswordManagerOutput,
				jenkins: syncsCreateJenkinsOutput,
				coolify: syncsCreateCoolifyOutput,
				buildkite: syncsCreateBuildkiteOutput,
			},
		},
	},
	'syncs.importSecrets': {
		input: syncsImportSecretsArgs,
		output: z.union([
			syncsCreateAwsParameterStoreOutput,
			syncsCreateAwsSecretsManagerOutput,
			syncsCreateGithubOutput,
			syncsCreateGcpSecretManagerOutput,
			syncsCreateAzureKeyVaultOutput,
			syncsCreateAzureAppConfigurationOutput,
			syncsCreateAzureDevopsOutput,
			syncsCreateDatabricksOutput,
			syncsCreateHumanitecOutput,
			syncsCreateTerraformCloudOutput,
			syncsCreateCamundaOutput,
			syncsCreateVercelOutput,
			syncsCreateWindmillOutput,
			syncsCreateHashicorpVaultOutput,
			syncsCreateTeamcityOutput,
			syncsCreateOciVaultOutput,
			syncsCreate1passwordOutput,
			syncsCreateHerokuOutput,
			syncsCreateRenderOutput,
			syncsCreateFlyioOutput,
			syncsCreateTriggerDevOutput,
			syncsCreateGitlabOutput,
			syncsCreateCloudflarePagesOutput,
			syncsCreateCloudflareWorkersOutput,
			syncsCreateCloudflareSecretsStoreOutput,
			syncsCreateConvexOutput,
			syncsCreateSupabaseOutput,
			syncsCreateRundeckOutput,
			syncsCreatePortainerOutput,
			syncsCreateZabbixOutput,
			syncsCreateRailwayOutput,
			syncsCreateChecklyOutput,
			syncsCreateDigitalOceanAppPlatformOutput,
			syncsCreateNetlifyOutput,
			syncsCreateNorthflankOutput,
			syncsCreateBitbucketOutput,
			syncsCreateLaravelForgeOutput,
			syncsCreateChefOutput,
			syncsCreateOctopusDeployOutput,
			syncsCreateCircleciOutput,
			syncsCreateAzureEntraIdScimOutput,
			syncsCreateExternalInfisicalOutput,
			syncsCreateOvhOutput,
			syncsCreateDevinOutput,
			syncsCreateOnaOutput,
			syncsCreateTravisCiOutput,
			syncsCreateSnowflakeOutput,
			syncsCreateHasuraCloudOutput,
			syncsCreateQoveryOutput,
			syncsCreateCloud66Output,
			syncsCreateSpaceliftOutput,
			syncsCreateDaytonaOutput,
			syncsCreateKeeperPasswordManagerOutput,
			syncsCreateJenkinsOutput,
			syncsCreateCoolifyOutput,
			syncsCreateBuildkiteOutput,
		]),
		method: 'POST',
		url: '/api/v1/secret-syncs/{destination}/{syncId}/import-secrets',
		query: ['importBehavior'],
		body: false,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'destination',
			schemas: {
				'aws-parameter-store': syncsCreateAwsParameterStoreOutput,
				'aws-secrets-manager': syncsCreateAwsSecretsManagerOutput,
				github: syncsCreateGithubOutput,
				'gcp-secret-manager': syncsCreateGcpSecretManagerOutput,
				'azure-key-vault': syncsCreateAzureKeyVaultOutput,
				'azure-app-configuration': syncsCreateAzureAppConfigurationOutput,
				'azure-devops': syncsCreateAzureDevopsOutput,
				databricks: syncsCreateDatabricksOutput,
				humanitec: syncsCreateHumanitecOutput,
				'terraform-cloud': syncsCreateTerraformCloudOutput,
				camunda: syncsCreateCamundaOutput,
				vercel: syncsCreateVercelOutput,
				windmill: syncsCreateWindmillOutput,
				'hashicorp-vault': syncsCreateHashicorpVaultOutput,
				teamcity: syncsCreateTeamcityOutput,
				'oci-vault': syncsCreateOciVaultOutput,
				'1password': syncsCreate1passwordOutput,
				heroku: syncsCreateHerokuOutput,
				render: syncsCreateRenderOutput,
				flyio: syncsCreateFlyioOutput,
				'trigger-dev': syncsCreateTriggerDevOutput,
				gitlab: syncsCreateGitlabOutput,
				'cloudflare-pages': syncsCreateCloudflarePagesOutput,
				'cloudflare-workers': syncsCreateCloudflareWorkersOutput,
				'cloudflare-secrets-store': syncsCreateCloudflareSecretsStoreOutput,
				convex: syncsCreateConvexOutput,
				supabase: syncsCreateSupabaseOutput,
				rundeck: syncsCreateRundeckOutput,
				portainer: syncsCreatePortainerOutput,
				zabbix: syncsCreateZabbixOutput,
				railway: syncsCreateRailwayOutput,
				checkly: syncsCreateChecklyOutput,
				'digital-ocean-app-platform': syncsCreateDigitalOceanAppPlatformOutput,
				netlify: syncsCreateNetlifyOutput,
				northflank: syncsCreateNorthflankOutput,
				bitbucket: syncsCreateBitbucketOutput,
				'laravel-forge': syncsCreateLaravelForgeOutput,
				chef: syncsCreateChefOutput,
				'octopus-deploy': syncsCreateOctopusDeployOutput,
				circleci: syncsCreateCircleciOutput,
				'azure-entra-id-scim': syncsCreateAzureEntraIdScimOutput,
				'external-infisical': syncsCreateExternalInfisicalOutput,
				ovh: syncsCreateOvhOutput,
				devin: syncsCreateDevinOutput,
				ona: syncsCreateOnaOutput,
				'travis-ci': syncsCreateTravisCiOutput,
				snowflake: syncsCreateSnowflakeOutput,
				'hasura-cloud': syncsCreateHasuraCloudOutput,
				qovery: syncsCreateQoveryOutput,
				'cloud-66': syncsCreateCloud66Output,
				spacelift: syncsCreateSpaceliftOutput,
				daytona: syncsCreateDaytonaOutput,
				'keeper-password-manager': syncsCreateKeeperPasswordManagerOutput,
				jenkins: syncsCreateJenkinsOutput,
				coolify: syncsCreateCoolifyOutput,
				buildkite: syncsCreateBuildkiteOutput,
			},
		},
	},
	'syncs.list': {
		input: rotationsListInput,
		output: syncsListOutput,
		method: 'GET',
		url: '/api/v1/secret-syncs',
		query: ['projectId'],
		body: false,
		riskLevel: 'read',
	},
	'syncs.listByProvider': {
		input: syncsListByProviderArgs,
		output: z.union([
			syncsListByProviderAwsParameterStoreOutput,
			syncsListByProviderAwsSecretsManagerOutput,
			syncsListByProviderGithubOutput,
			syncsListByProviderGcpSecretManagerOutput,
			syncsListByProviderAzureKeyVaultOutput,
			syncsListByProviderAzureAppConfigurationOutput,
			syncsListByProviderAzureDevopsOutput,
			syncsListByProviderDatabricksOutput,
			syncsListByProviderHumanitecOutput,
			syncsListByProviderTerraformCloudOutput,
			syncsListByProviderCamundaOutput,
			syncsListByProviderVercelOutput,
			syncsListByProviderWindmillOutput,
			syncsListByProviderHashicorpVaultOutput,
			syncsListByProviderTeamcityOutput,
			syncsListByProviderOciVaultOutput,
			syncsListByProvider1passwordOutput,
			syncsListByProviderHerokuOutput,
			syncsListByProviderRenderOutput,
			syncsListByProviderFlyioOutput,
			syncsListByProviderTriggerDevOutput,
			syncsListByProviderGitlabOutput,
			syncsListByProviderCloudflarePagesOutput,
			syncsListByProviderCloudflareWorkersOutput,
			syncsListByProviderCloudflareSecretsStoreOutput,
			syncsListByProviderConvexOutput,
			syncsListByProviderSupabaseOutput,
			syncsListByProviderRundeckOutput,
			syncsListByProviderPortainerOutput,
			syncsListByProviderZabbixOutput,
			syncsListByProviderRailwayOutput,
			syncsListByProviderChecklyOutput,
			syncsListByProviderDigitalOceanAppPlatformOutput,
			syncsListByProviderNetlifyOutput,
			syncsListByProviderNorthflankOutput,
			syncsListByProviderBitbucketOutput,
			syncsListByProviderLaravelForgeOutput,
			syncsListByProviderChefOutput,
			syncsListByProviderOctopusDeployOutput,
			syncsListByProviderCircleciOutput,
			syncsListByProviderAzureEntraIdScimOutput,
			syncsListByProviderExternalInfisicalOutput,
			syncsListByProviderOvhOutput,
			syncsListByProviderDevinOutput,
			syncsListByProviderOnaOutput,
			syncsListByProviderTravisCiOutput,
			syncsListByProviderSnowflakeOutput,
			syncsListByProviderHasuraCloudOutput,
			syncsListByProviderQoveryOutput,
			syncsListByProviderCloud66Output,
			syncsListByProviderSpaceliftOutput,
			syncsListByProviderDaytonaOutput,
			syncsListByProviderKeeperPasswordManagerOutput,
			syncsListByProviderJenkinsOutput,
			syncsListByProviderCoolifyOutput,
			syncsListByProviderBuildkiteOutput,
		]),
		method: 'GET',
		url: '/api/v1/secret-syncs/{destination}',
		query: ['projectId'],
		body: false,
		riskLevel: 'read',
		outputByProvider: {
			selector: 'destination',
			schemas: {
				'aws-parameter-store': syncsListByProviderAwsParameterStoreOutput,
				'aws-secrets-manager': syncsListByProviderAwsSecretsManagerOutput,
				github: syncsListByProviderGithubOutput,
				'gcp-secret-manager': syncsListByProviderGcpSecretManagerOutput,
				'azure-key-vault': syncsListByProviderAzureKeyVaultOutput,
				'azure-app-configuration':
					syncsListByProviderAzureAppConfigurationOutput,
				'azure-devops': syncsListByProviderAzureDevopsOutput,
				databricks: syncsListByProviderDatabricksOutput,
				humanitec: syncsListByProviderHumanitecOutput,
				'terraform-cloud': syncsListByProviderTerraformCloudOutput,
				camunda: syncsListByProviderCamundaOutput,
				vercel: syncsListByProviderVercelOutput,
				windmill: syncsListByProviderWindmillOutput,
				'hashicorp-vault': syncsListByProviderHashicorpVaultOutput,
				teamcity: syncsListByProviderTeamcityOutput,
				'oci-vault': syncsListByProviderOciVaultOutput,
				'1password': syncsListByProvider1passwordOutput,
				heroku: syncsListByProviderHerokuOutput,
				render: syncsListByProviderRenderOutput,
				flyio: syncsListByProviderFlyioOutput,
				'trigger-dev': syncsListByProviderTriggerDevOutput,
				gitlab: syncsListByProviderGitlabOutput,
				'cloudflare-pages': syncsListByProviderCloudflarePagesOutput,
				'cloudflare-workers': syncsListByProviderCloudflareWorkersOutput,
				'cloudflare-secrets-store':
					syncsListByProviderCloudflareSecretsStoreOutput,
				convex: syncsListByProviderConvexOutput,
				supabase: syncsListByProviderSupabaseOutput,
				rundeck: syncsListByProviderRundeckOutput,
				portainer: syncsListByProviderPortainerOutput,
				zabbix: syncsListByProviderZabbixOutput,
				railway: syncsListByProviderRailwayOutput,
				checkly: syncsListByProviderChecklyOutput,
				'digital-ocean-app-platform':
					syncsListByProviderDigitalOceanAppPlatformOutput,
				netlify: syncsListByProviderNetlifyOutput,
				northflank: syncsListByProviderNorthflankOutput,
				bitbucket: syncsListByProviderBitbucketOutput,
				'laravel-forge': syncsListByProviderLaravelForgeOutput,
				chef: syncsListByProviderChefOutput,
				'octopus-deploy': syncsListByProviderOctopusDeployOutput,
				circleci: syncsListByProviderCircleciOutput,
				'azure-entra-id-scim': syncsListByProviderAzureEntraIdScimOutput,
				'external-infisical': syncsListByProviderExternalInfisicalOutput,
				ovh: syncsListByProviderOvhOutput,
				devin: syncsListByProviderDevinOutput,
				ona: syncsListByProviderOnaOutput,
				'travis-ci': syncsListByProviderTravisCiOutput,
				snowflake: syncsListByProviderSnowflakeOutput,
				'hasura-cloud': syncsListByProviderHasuraCloudOutput,
				qovery: syncsListByProviderQoveryOutput,
				'cloud-66': syncsListByProviderCloud66Output,
				spacelift: syncsListByProviderSpaceliftOutput,
				daytona: syncsListByProviderDaytonaOutput,
				'keeper-password-manager':
					syncsListByProviderKeeperPasswordManagerOutput,
				jenkins: syncsListByProviderJenkinsOutput,
				coolify: syncsListByProviderCoolifyOutput,
				buildkite: syncsListByProviderBuildkiteOutput,
			},
		},
	},
	'syncs.listOptions': {
		input: rotationsListOptionsInput,
		output: syncsListOptionsOutput,
		method: 'GET',
		url: '/api/v1/secret-syncs/options',
		query: [],
		body: false,
		riskLevel: 'read',
	},
	'syncs.removeSecrets': {
		input: syncsGetArgs,
		output: z.union([
			syncsCreateAwsParameterStoreOutput,
			syncsCreateAwsSecretsManagerOutput,
			syncsCreateGithubOutput,
			syncsCreateGcpSecretManagerOutput,
			syncsCreateAzureKeyVaultOutput,
			syncsCreateAzureAppConfigurationOutput,
			syncsCreateAzureDevopsOutput,
			syncsCreateDatabricksOutput,
			syncsCreateHumanitecOutput,
			syncsCreateTerraformCloudOutput,
			syncsCreateCamundaOutput,
			syncsCreateVercelOutput,
			syncsCreateWindmillOutput,
			syncsCreateHashicorpVaultOutput,
			syncsCreateTeamcityOutput,
			syncsCreateOciVaultOutput,
			syncsCreate1passwordOutput,
			syncsCreateHerokuOutput,
			syncsCreateRenderOutput,
			syncsCreateFlyioOutput,
			syncsCreateTriggerDevOutput,
			syncsCreateGitlabOutput,
			syncsCreateCloudflarePagesOutput,
			syncsCreateCloudflareWorkersOutput,
			syncsCreateCloudflareSecretsStoreOutput,
			syncsCreateConvexOutput,
			syncsCreateSupabaseOutput,
			syncsCreateRundeckOutput,
			syncsCreatePortainerOutput,
			syncsCreateZabbixOutput,
			syncsCreateRailwayOutput,
			syncsCreateChecklyOutput,
			syncsCreateDigitalOceanAppPlatformOutput,
			syncsCreateNetlifyOutput,
			syncsCreateNorthflankOutput,
			syncsCreateBitbucketOutput,
			syncsCreateLaravelForgeOutput,
			syncsCreateChefOutput,
			syncsCreateOctopusDeployOutput,
			syncsCreateCircleciOutput,
			syncsCreateAzureEntraIdScimOutput,
			syncsCreateExternalInfisicalOutput,
			syncsCreateOvhOutput,
			syncsCreateDevinOutput,
			syncsCreateOnaOutput,
			syncsCreateTravisCiOutput,
			syncsCreateSnowflakeOutput,
			syncsCreateHasuraCloudOutput,
			syncsCreateQoveryOutput,
			syncsCreateCloud66Output,
			syncsCreateSpaceliftOutput,
			syncsCreateDaytonaOutput,
			syncsCreateKeeperPasswordManagerOutput,
			syncsCreateJenkinsOutput,
			syncsCreateCoolifyOutput,
			syncsCreateBuildkiteOutput,
		]),
		method: 'POST',
		url: '/api/v1/secret-syncs/{destination}/{syncId}/remove-secrets',
		query: [],
		body: false,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'destination',
			schemas: {
				'aws-parameter-store': syncsCreateAwsParameterStoreOutput,
				'aws-secrets-manager': syncsCreateAwsSecretsManagerOutput,
				github: syncsCreateGithubOutput,
				'gcp-secret-manager': syncsCreateGcpSecretManagerOutput,
				'azure-key-vault': syncsCreateAzureKeyVaultOutput,
				'azure-app-configuration': syncsCreateAzureAppConfigurationOutput,
				'azure-devops': syncsCreateAzureDevopsOutput,
				databricks: syncsCreateDatabricksOutput,
				humanitec: syncsCreateHumanitecOutput,
				'terraform-cloud': syncsCreateTerraformCloudOutput,
				camunda: syncsCreateCamundaOutput,
				vercel: syncsCreateVercelOutput,
				windmill: syncsCreateWindmillOutput,
				'hashicorp-vault': syncsCreateHashicorpVaultOutput,
				teamcity: syncsCreateTeamcityOutput,
				'oci-vault': syncsCreateOciVaultOutput,
				'1password': syncsCreate1passwordOutput,
				heroku: syncsCreateHerokuOutput,
				render: syncsCreateRenderOutput,
				flyio: syncsCreateFlyioOutput,
				'trigger-dev': syncsCreateTriggerDevOutput,
				gitlab: syncsCreateGitlabOutput,
				'cloudflare-pages': syncsCreateCloudflarePagesOutput,
				'cloudflare-workers': syncsCreateCloudflareWorkersOutput,
				'cloudflare-secrets-store': syncsCreateCloudflareSecretsStoreOutput,
				convex: syncsCreateConvexOutput,
				supabase: syncsCreateSupabaseOutput,
				rundeck: syncsCreateRundeckOutput,
				portainer: syncsCreatePortainerOutput,
				zabbix: syncsCreateZabbixOutput,
				railway: syncsCreateRailwayOutput,
				checkly: syncsCreateChecklyOutput,
				'digital-ocean-app-platform': syncsCreateDigitalOceanAppPlatformOutput,
				netlify: syncsCreateNetlifyOutput,
				northflank: syncsCreateNorthflankOutput,
				bitbucket: syncsCreateBitbucketOutput,
				'laravel-forge': syncsCreateLaravelForgeOutput,
				chef: syncsCreateChefOutput,
				'octopus-deploy': syncsCreateOctopusDeployOutput,
				circleci: syncsCreateCircleciOutput,
				'azure-entra-id-scim': syncsCreateAzureEntraIdScimOutput,
				'external-infisical': syncsCreateExternalInfisicalOutput,
				ovh: syncsCreateOvhOutput,
				devin: syncsCreateDevinOutput,
				ona: syncsCreateOnaOutput,
				'travis-ci': syncsCreateTravisCiOutput,
				snowflake: syncsCreateSnowflakeOutput,
				'hasura-cloud': syncsCreateHasuraCloudOutput,
				qovery: syncsCreateQoveryOutput,
				'cloud-66': syncsCreateCloud66Output,
				spacelift: syncsCreateSpaceliftOutput,
				daytona: syncsCreateDaytonaOutput,
				'keeper-password-manager': syncsCreateKeeperPasswordManagerOutput,
				jenkins: syncsCreateJenkinsOutput,
				coolify: syncsCreateCoolifyOutput,
				buildkite: syncsCreateBuildkiteOutput,
			},
		},
	},
	'syncs.sync': {
		input: syncsGetArgs,
		output: z.union([
			syncsCreateAwsParameterStoreOutput,
			syncsCreateAwsSecretsManagerOutput,
			syncsCreateGithubOutput,
			syncsCreateGcpSecretManagerOutput,
			syncsCreateAzureKeyVaultOutput,
			syncsCreateAzureAppConfigurationOutput,
			syncsCreateAzureDevopsOutput,
			syncsCreateDatabricksOutput,
			syncsCreateHumanitecOutput,
			syncsCreateTerraformCloudOutput,
			syncsCreateCamundaOutput,
			syncsCreateVercelOutput,
			syncsCreateWindmillOutput,
			syncsCreateHashicorpVaultOutput,
			syncsCreateTeamcityOutput,
			syncsCreateOciVaultOutput,
			syncsCreate1passwordOutput,
			syncsCreateHerokuOutput,
			syncsCreateRenderOutput,
			syncsCreateFlyioOutput,
			syncsCreateTriggerDevOutput,
			syncsCreateGitlabOutput,
			syncsCreateCloudflarePagesOutput,
			syncsCreateCloudflareWorkersOutput,
			syncsCreateCloudflareSecretsStoreOutput,
			syncsCreateConvexOutput,
			syncsCreateSupabaseOutput,
			syncsCreateRundeckOutput,
			syncsCreatePortainerOutput,
			syncsCreateZabbixOutput,
			syncsCreateRailwayOutput,
			syncsCreateChecklyOutput,
			syncsCreateDigitalOceanAppPlatformOutput,
			syncsCreateNetlifyOutput,
			syncsCreateNorthflankOutput,
			syncsCreateBitbucketOutput,
			syncsCreateLaravelForgeOutput,
			syncsCreateChefOutput,
			syncsCreateOctopusDeployOutput,
			syncsCreateCircleciOutput,
			syncsCreateAzureEntraIdScimOutput,
			syncsCreateExternalInfisicalOutput,
			syncsCreateOvhOutput,
			syncsCreateDevinOutput,
			syncsCreateOnaOutput,
			syncsCreateTravisCiOutput,
			syncsCreateSnowflakeOutput,
			syncsCreateHasuraCloudOutput,
			syncsCreateQoveryOutput,
			syncsCreateCloud66Output,
			syncsCreateSpaceliftOutput,
			syncsCreateDaytonaOutput,
			syncsCreateKeeperPasswordManagerOutput,
			syncsCreateJenkinsOutput,
			syncsCreateCoolifyOutput,
			syncsCreateBuildkiteOutput,
		]),
		method: 'POST',
		url: '/api/v1/secret-syncs/{destination}/{syncId}/sync-secrets',
		query: [],
		body: false,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'destination',
			schemas: {
				'aws-parameter-store': syncsCreateAwsParameterStoreOutput,
				'aws-secrets-manager': syncsCreateAwsSecretsManagerOutput,
				github: syncsCreateGithubOutput,
				'gcp-secret-manager': syncsCreateGcpSecretManagerOutput,
				'azure-key-vault': syncsCreateAzureKeyVaultOutput,
				'azure-app-configuration': syncsCreateAzureAppConfigurationOutput,
				'azure-devops': syncsCreateAzureDevopsOutput,
				databricks: syncsCreateDatabricksOutput,
				humanitec: syncsCreateHumanitecOutput,
				'terraform-cloud': syncsCreateTerraformCloudOutput,
				camunda: syncsCreateCamundaOutput,
				vercel: syncsCreateVercelOutput,
				windmill: syncsCreateWindmillOutput,
				'hashicorp-vault': syncsCreateHashicorpVaultOutput,
				teamcity: syncsCreateTeamcityOutput,
				'oci-vault': syncsCreateOciVaultOutput,
				'1password': syncsCreate1passwordOutput,
				heroku: syncsCreateHerokuOutput,
				render: syncsCreateRenderOutput,
				flyio: syncsCreateFlyioOutput,
				'trigger-dev': syncsCreateTriggerDevOutput,
				gitlab: syncsCreateGitlabOutput,
				'cloudflare-pages': syncsCreateCloudflarePagesOutput,
				'cloudflare-workers': syncsCreateCloudflareWorkersOutput,
				'cloudflare-secrets-store': syncsCreateCloudflareSecretsStoreOutput,
				convex: syncsCreateConvexOutput,
				supabase: syncsCreateSupabaseOutput,
				rundeck: syncsCreateRundeckOutput,
				portainer: syncsCreatePortainerOutput,
				zabbix: syncsCreateZabbixOutput,
				railway: syncsCreateRailwayOutput,
				checkly: syncsCreateChecklyOutput,
				'digital-ocean-app-platform': syncsCreateDigitalOceanAppPlatformOutput,
				netlify: syncsCreateNetlifyOutput,
				northflank: syncsCreateNorthflankOutput,
				bitbucket: syncsCreateBitbucketOutput,
				'laravel-forge': syncsCreateLaravelForgeOutput,
				chef: syncsCreateChefOutput,
				'octopus-deploy': syncsCreateOctopusDeployOutput,
				circleci: syncsCreateCircleciOutput,
				'azure-entra-id-scim': syncsCreateAzureEntraIdScimOutput,
				'external-infisical': syncsCreateExternalInfisicalOutput,
				ovh: syncsCreateOvhOutput,
				devin: syncsCreateDevinOutput,
				ona: syncsCreateOnaOutput,
				'travis-ci': syncsCreateTravisCiOutput,
				snowflake: syncsCreateSnowflakeOutput,
				'hasura-cloud': syncsCreateHasuraCloudOutput,
				qovery: syncsCreateQoveryOutput,
				'cloud-66': syncsCreateCloud66Output,
				spacelift: syncsCreateSpaceliftOutput,
				daytona: syncsCreateDaytonaOutput,
				'keeper-password-manager': syncsCreateKeeperPasswordManagerOutput,
				jenkins: syncsCreateJenkinsOutput,
				coolify: syncsCreateCoolifyOutput,
				buildkite: syncsCreateBuildkiteOutput,
			},
		},
	},
	'syncs.update': {
		input: providerForm(
			syncsUpdateForm,
			z.discriminatedUnion('destination', [
				syncsUpdateArgs,
				syncsUpdateArgs2,
				syncsUpdateArgs3,
				syncsUpdateArgs4,
				syncsUpdateArgs5,
				syncsUpdateArgs6,
				syncsUpdateArgs7,
				syncsUpdateArgs8,
				syncsUpdateArgs9,
				syncsUpdateArgs10,
				syncsUpdateArgs11,
				syncsUpdateArgs12,
				syncsUpdateArgs13,
				syncsUpdateArgs14,
				syncsUpdateArgs15,
				syncsUpdateArgs16,
				syncsUpdateArgs17,
				syncsUpdateArgs18,
				syncsUpdateArgs19,
				syncsUpdateArgs20,
				syncsUpdateArgs21,
				syncsUpdateArgs22,
				syncsUpdateArgs23,
				syncsUpdateArgs24,
				syncsUpdateArgs25,
				syncsUpdateArgs26,
				syncsUpdateArgs27,
				syncsUpdateArgs28,
				syncsUpdateArgs29,
				syncsUpdateArgs30,
				syncsUpdateArgs31,
				syncsUpdateArgs32,
				syncsUpdateArgs33,
				syncsUpdateArgs34,
				syncsUpdateArgs35,
				syncsUpdateArgs36,
				syncsUpdateArgs37,
				syncsUpdateArgs38,
				syncsUpdateArgs39,
				syncsUpdateArgs40,
				syncsUpdateArgs41,
				syncsUpdateArgs42,
				syncsUpdateArgs43,
				syncsUpdateArgs44,
				syncsUpdateArgs45,
				syncsUpdateArgs46,
				syncsUpdateArgs47,
				syncsUpdateArgs48,
				syncsUpdateArgs49,
				syncsUpdateArgs50,
				syncsUpdateArgs51,
				syncsUpdateArgs52,
				syncsUpdateArgs53,
				syncsUpdateArgs54,
				syncsUpdateArgs55,
				syncsUpdateArgs56,
			]),
		),
		output: z.union([
			syncsCreateAwsParameterStoreOutput,
			syncsCreateAwsSecretsManagerOutput,
			syncsCreateGithubOutput,
			syncsCreateGcpSecretManagerOutput,
			syncsCreateAzureKeyVaultOutput,
			syncsCreateAzureAppConfigurationOutput,
			syncsCreateAzureDevopsOutput,
			syncsCreateDatabricksOutput,
			syncsCreateHumanitecOutput,
			syncsCreateTerraformCloudOutput,
			syncsCreateCamundaOutput,
			syncsCreateVercelOutput,
			syncsCreateWindmillOutput,
			syncsCreateHashicorpVaultOutput,
			syncsCreateTeamcityOutput,
			syncsCreateOciVaultOutput,
			syncsCreate1passwordOutput,
			syncsCreateHerokuOutput,
			syncsCreateRenderOutput,
			syncsCreateFlyioOutput,
			syncsCreateTriggerDevOutput,
			syncsCreateGitlabOutput,
			syncsCreateCloudflarePagesOutput,
			syncsCreateCloudflareWorkersOutput,
			syncsCreateCloudflareSecretsStoreOutput,
			syncsCreateConvexOutput,
			syncsCreateSupabaseOutput,
			syncsCreateRundeckOutput,
			syncsCreatePortainerOutput,
			syncsCreateZabbixOutput,
			syncsCreateRailwayOutput,
			syncsCreateChecklyOutput,
			syncsCreateDigitalOceanAppPlatformOutput,
			syncsCreateNetlifyOutput,
			syncsCreateNorthflankOutput,
			syncsCreateBitbucketOutput,
			syncsCreateLaravelForgeOutput,
			syncsCreateChefOutput,
			syncsCreateOctopusDeployOutput,
			syncsCreateCircleciOutput,
			syncsCreateAzureEntraIdScimOutput,
			syncsCreateExternalInfisicalOutput,
			syncsCreateOvhOutput,
			syncsCreateDevinOutput,
			syncsCreateOnaOutput,
			syncsCreateTravisCiOutput,
			syncsCreateSnowflakeOutput,
			syncsCreateHasuraCloudOutput,
			syncsCreateQoveryOutput,
			syncsCreateCloud66Output,
			syncsCreateSpaceliftOutput,
			syncsCreateDaytonaOutput,
			syncsCreateKeeperPasswordManagerOutput,
			syncsCreateJenkinsOutput,
			syncsCreateCoolifyOutput,
			syncsCreateBuildkiteOutput,
		]),
		method: 'PATCH',
		url: '/api/v1/secret-syncs/{destination}/{syncId}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		outputByProvider: {
			selector: 'destination',
			schemas: {
				'aws-parameter-store': syncsCreateAwsParameterStoreOutput,
				'aws-secrets-manager': syncsCreateAwsSecretsManagerOutput,
				github: syncsCreateGithubOutput,
				'gcp-secret-manager': syncsCreateGcpSecretManagerOutput,
				'azure-key-vault': syncsCreateAzureKeyVaultOutput,
				'azure-app-configuration': syncsCreateAzureAppConfigurationOutput,
				'azure-devops': syncsCreateAzureDevopsOutput,
				databricks: syncsCreateDatabricksOutput,
				humanitec: syncsCreateHumanitecOutput,
				'terraform-cloud': syncsCreateTerraformCloudOutput,
				camunda: syncsCreateCamundaOutput,
				vercel: syncsCreateVercelOutput,
				windmill: syncsCreateWindmillOutput,
				'hashicorp-vault': syncsCreateHashicorpVaultOutput,
				teamcity: syncsCreateTeamcityOutput,
				'oci-vault': syncsCreateOciVaultOutput,
				'1password': syncsCreate1passwordOutput,
				heroku: syncsCreateHerokuOutput,
				render: syncsCreateRenderOutput,
				flyio: syncsCreateFlyioOutput,
				'trigger-dev': syncsCreateTriggerDevOutput,
				gitlab: syncsCreateGitlabOutput,
				'cloudflare-pages': syncsCreateCloudflarePagesOutput,
				'cloudflare-workers': syncsCreateCloudflareWorkersOutput,
				'cloudflare-secrets-store': syncsCreateCloudflareSecretsStoreOutput,
				convex: syncsCreateConvexOutput,
				supabase: syncsCreateSupabaseOutput,
				rundeck: syncsCreateRundeckOutput,
				portainer: syncsCreatePortainerOutput,
				zabbix: syncsCreateZabbixOutput,
				railway: syncsCreateRailwayOutput,
				checkly: syncsCreateChecklyOutput,
				'digital-ocean-app-platform': syncsCreateDigitalOceanAppPlatformOutput,
				netlify: syncsCreateNetlifyOutput,
				northflank: syncsCreateNorthflankOutput,
				bitbucket: syncsCreateBitbucketOutput,
				'laravel-forge': syncsCreateLaravelForgeOutput,
				chef: syncsCreateChefOutput,
				'octopus-deploy': syncsCreateOctopusDeployOutput,
				circleci: syncsCreateCircleciOutput,
				'azure-entra-id-scim': syncsCreateAzureEntraIdScimOutput,
				'external-infisical': syncsCreateExternalInfisicalOutput,
				ovh: syncsCreateOvhOutput,
				devin: syncsCreateDevinOutput,
				ona: syncsCreateOnaOutput,
				'travis-ci': syncsCreateTravisCiOutput,
				snowflake: syncsCreateSnowflakeOutput,
				'hasura-cloud': syncsCreateHasuraCloudOutput,
				qovery: syncsCreateQoveryOutput,
				'cloud-66': syncsCreateCloud66Output,
				spacelift: syncsCreateSpaceliftOutput,
				daytona: syncsCreateDaytonaOutput,
				'keeper-password-manager': syncsCreateKeeperPasswordManagerOutput,
				jenkins: syncsCreateJenkinsOutput,
				coolify: syncsCreateCoolifyOutput,
				buildkite: syncsCreateBuildkiteOutput,
			},
		},
	},
	'tags.create': {
		input: tagsCreateInput,
		output: tagsCreateOutput,
		method: 'POST',
		url: '/api/v1/projects/{projectId}/tags',
		query: [],
		body: true,
		riskLevel: 'write',
	},
	'tags.delete': {
		input: tagsDeleteInput,
		output: tagsCreateOutput,
		method: 'DELETE',
		url: '/api/v1/projects/{projectId}/tags/{tagId}',
		query: [],
		body: false,
		riskLevel: 'destructive',
	},
	'tags.get': {
		input: tagsDeleteInput,
		output: tagsGetOutput,
		method: 'GET',
		url: '/api/v1/projects/{projectId}/tags/{tagId}',
		query: [],
		body: false,
		riskLevel: 'read',
	},
	'tags.getBySlug': {
		input: tagsGetBySlugInput,
		output: tagsGetOutput,
		method: 'GET',
		url: '/api/v1/projects/{projectId}/tags/slug/{tagSlug}',
		query: [],
		body: false,
		riskLevel: 'read',
	},
	'tags.list': {
		input: tagsListInput,
		output: tagsListOutput,
		method: 'GET',
		url: '/api/v1/projects/{projectId}/tags',
		query: [],
		body: false,
		riskLevel: 'read',
	},
	'tags.update': {
		input: tagsUpdateInput,
		output: tagsCreateOutput,
		method: 'PATCH',
		url: '/api/v1/projects/{projectId}/tags/{tagId}',
		query: [],
		body: true,
		riskLevel: 'write',
	},
} as const;
