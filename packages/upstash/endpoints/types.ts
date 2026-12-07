import { z } from 'zod';
import { resourceId } from '../client';
import {
	AuditLogSchema,
	BackupAnalysisSchema,
	BackupSchema,
	DatabaseInsightsSchema,
	DatabaseSchema,
	DatabaseStatsSchema,
	DatabaseTrafficSchema,
	GlobalStatsSchema,
	QStashNextTokenSchema,
	QStashStatsSchema,
	QStashUserSchema,
	SearchIndexSchema,
	TeamMemberSchema,
	TeamSchema,
	VectorIndexSchema,
	VectorStatsSchema,
} from './models';
export const upstashEndpointSchemas = {
	'redis.list': { input: z.strictObject({}), output: z.array(DatabaseSchema) },
	'redis.get': {
		input: z.strictObject({
			id: resourceId,
			credentials: z.literal('hide').default('hide'),
		}),
		output: DatabaseSchema,
	},
	'redis.delete': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'redis.create': {
		input: z.strictObject({
			database_name: z.string().min(1),
			platform: z.enum(['aws', 'gcp']),
			primary_region: z.enum([
				'us-east-1',
				'us-east-2',
				'us-west-1',
				'us-west-2',
				'ca-central-1',
				'eu-central-1',
				'eu-west-1',
				'eu-west-2',
				'sa-east-1',
				'ap-south-1',
				'ap-northeast-1',
				'ap-southeast-1',
				'ap-southeast-2',
				'af-south-1',
				'us-central1',
				'us-east4',
				'europe-west1',
				'asia-northeast1',
			]),
			read_regions: z
				.array(
					z.enum([
						'us-east-1',
						'us-east-2',
						'us-west-1',
						'us-west-2',
						'ca-central-1',
						'eu-central-1',
						'eu-west-1',
						'eu-west-2',
						'sa-east-1',
						'ap-south-1',
						'ap-northeast-1',
						'ap-southeast-1',
						'ap-southeast-2',
					]),
				)
				.optional(),
			plan: z
				.enum([
					'free',
					'payg',
					'fixed_250mb',
					'fixed_1gb',
					'fixed_5gb',
					'fixed_10gb',
					'fixed_50gb',
					'fixed_100gb',
					'fixed_500gb',
				])
				.optional(),
			budget: z.number().int().optional(),
			eviction: z.boolean().optional(),
			tls: z.boolean().optional(),
		}),
		output: DatabaseSchema,
	},
	'redis.rename': {
		input: z.strictObject({ id: resourceId, name: z.string().min(1) }),
		output: DatabaseSchema,
	},
	'redis.resetPassword': {
		input: z.strictObject({ id: resourceId }),
		output: DatabaseSchema.extend({
			rest_token: z.string().optional(),
			read_only_rest_token: z.string().optional(),
			password: z.string().optional(),
		}),
	},
	'redis.enableTls': {
		input: z.strictObject({ id: resourceId }),
		output: DatabaseSchema,
	},
	'redis.enableEviction': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'redis.disableEviction': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'redis.enableAutoUpgrade': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'redis.disableAutoUpgrade': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'redis.changePlan': {
		input: z.strictObject({
			id: resourceId,
			database_id: z.string().min(1).optional(),
			plan_name: z.enum([
				'free',
				'payg',
				'fixed_250mb',
				'fixed_1gb',
				'fixed_5gb',
				'fixed_10gb',
				'fixed_50gb',
				'fixed_100gb',
				'fixed_500gb',
			]),
			auto_upgrade: z.boolean().optional(),
			prod_pack_enabled: z.boolean().optional(),
		}),
		output: z.string(),
	},
	'redis.updateBudget': {
		input: z.strictObject({ id: resourceId, budget: z.number().int() }),
		output: z.string(),
	},
	'redis.updateRegions': {
		input: z.strictObject({
			id: resourceId,
			read_regions: z.array(
				z.enum([
					'us-east-1',
					'us-east-2',
					'us-west-1',
					'us-west-2',
					'ca-central-1',
					'eu-central-1',
					'eu-west-1',
					'eu-west-2',
					'sa-east-1',
					'ap-south-1',
					'ap-northeast-1',
					'ap-southeast-1',
					'ap-southeast-2',
				]),
			),
		}),
		output: z.string(),
	},
	'redis.moveToTeam': {
		input: z.strictObject({
			team_id: z.string().min(1),
			database_id: z.string().min(1),
		}),
		output: z.string(),
	},
	'redis.stats': {
		input: z.strictObject({
			id: resourceId,
			period: z.string().min(1).optional(),
		}),
		output: DatabaseStatsSchema,
	},
	'redis.traffic': {
		input: z.strictObject({
			id: resourceId,
			period: z.string().min(1).optional(),
		}),
		output: DatabaseTrafficSchema,
	},
	'redis.insights': {
		input: z.strictObject({
			id: resourceId,
			period: z.string().min(1).optional(),
			replica: z.string().min(1).optional(),
			by: z.enum(['region']).optional(),
		}),
		output: DatabaseInsightsSchema,
	},
	'backups.getAnalysis': {
		input: z.strictObject({ id: resourceId, backupid: resourceId }),
		output: BackupAnalysisSchema,
	},
	'backups.analyze': {
		input: z.strictObject({ id: resourceId, backupid: resourceId }),
		output: z.object({ analysis_state: z.string().nullish() }),
	},
	'backups.list': {
		input: z.strictObject({ id: resourceId }),
		output: z.array(BackupSchema),
	},
	'backups.create': {
		input: z.strictObject({ id: resourceId, name: z.string().min(1) }),
		output: z.string(),
	},
	'backups.delete': {
		input: z.strictObject({ id: resourceId, backup_id: resourceId }),
		output: z.string(),
	},
	'backups.restore': {
		input: z.strictObject({ id: resourceId, backup_id: z.string().min(1) }),
		output: z.string(),
	},
	'backups.enableDaily': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'backups.disableDaily': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'teams.list': { input: z.strictObject({}), output: z.array(TeamSchema) },
	'auditLogs.list': {
		input: z.strictObject({}),
		output: z.array(AuditLogSchema),
	},
	'teams.create': {
		input: z.strictObject({
			team_name: z.string().min(1),
			copy_cc: z.boolean(),
		}),
		output: TeamSchema,
	},
	'teams.delete': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'teams.members': {
		input: z.strictObject({ team_id: resourceId }),
		output: z.array(TeamMemberSchema),
	},
	'teams.addMember': {
		input: z.strictObject({
			team_id: z.string().min(1),
			member_email: z.email(),
			member_role: z.enum(['admin', 'dev', 'finance']),
		}),
		output: TeamMemberSchema,
	},
	'teams.removeMember': {
		input: z.strictObject({
			team_id: z.string().min(1),
			member_email: z.email(),
		}),
		output: z.string(),
	},
	'vector.list': {
		input: z.strictObject({}),
		output: z.array(VectorIndexSchema),
	},
	'vector.create': {
		input: z.strictObject({
			name: z.string().min(1),
			region: z.enum(['eu-west-1', 'us-east-1', 'us-central1']),
			similarity_function: z.enum(['COSINE', 'EUCLIDEAN', 'DOT_PRODUCT']),
			dimension_count: z.number(),
			type: z.enum(['payg', 'fixed', 'paid']).optional(),
			embedding_model: z
				.enum([
					'BGE_SMALL_EN_V1_5',
					'BGE_BASE_EN_V1_5',
					'BGE_LARGE_EN_V1_5',
					'BGE_M3',
				])
				.optional(),
			index_type: z.enum(['DENSE', 'SPARSE', 'HYBRID']).optional(),
			sparse_embedding_model: z.enum(['BM25', 'BGE_M3']).optional(),
		}),
		output: VectorIndexSchema,
	},
	'vector.get': {
		input: z.strictObject({ id: resourceId }),
		output: VectorIndexSchema,
	},
	'vector.delete': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'vector.rename': {
		input: z.strictObject({ id: resourceId, name: z.string().min(1) }),
		output: z.string(),
	},
	'vector.resetPasswords': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'vector.setPlan': {
		input: z.strictObject({
			id: resourceId,
			target_plan: z.enum(['free', 'payg', 'fixed']),
		}),
		output: z.string(),
	},
	'vector.transfer': {
		input: z.strictObject({
			id: resourceId,
			target_account: z.string().min(1),
		}),
		output: z.string(),
	},
	'vector.globalStats': {
		input: z.strictObject({}),
		output: GlobalStatsSchema,
	},
	'vector.stats': {
		input: z.strictObject({
			id: resourceId,
			period: z.enum(['1h', '3h', '12h', '1d', '3d', '7d', '30d']).optional(),
		}),
		output: VectorStatsSchema,
	},
	'search.list': {
		input: z.strictObject({}),
		output: z.array(SearchIndexSchema),
	},
	'search.create': {
		input: z.strictObject({
			name: z.string().min(1),
			region: z.enum(['eu-west-1', 'us-central1']),
			type: z.enum(['free', 'payg', 'fixed']),
		}),
		output: SearchIndexSchema,
	},
	'search.get': {
		input: z.strictObject({ id: resourceId }),
		output: SearchIndexSchema,
	},
	'search.delete': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'search.globalStats': {
		input: z.strictObject({}),
		output: GlobalStatsSchema,
	},
	'search.stats': {
		input: z.strictObject({
			id: resourceId,
			period: z.enum(['1h', '3h', '12h', '1d', '3d', '7d', '30d']).optional(),
		}),
		output: VectorStatsSchema,
	},
	'search.resetPassword': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'search.transfer': {
		input: z.strictObject({
			id: resourceId,
			target_account: z.string().min(1),
		}),
		output: z.string(),
	},
	'search.rename': {
		input: z.strictObject({ id: resourceId, name: z.string().min(1) }),
		output: z.string(),
	},
	'qstash.list': {
		input: z.strictObject({}),
		output: z.array(QStashUserSchema),
	},
	'qstash.get': {
		input: z.strictObject({ id: resourceId }),
		output: QStashUserSchema,
	},
	'qstash.resetToken': {
		input: z.strictObject({ id: resourceId }),
		output: QStashUserSchema.extend({
			token: z.string().optional(),
			read_only_token: z.string().optional(),
		}),
	},
	'qstash.nextToken': {
		input: z.strictObject({ id: resourceId }),
		output: QStashNextTokenSchema,
	},
	'qstash.rollToken': {
		input: z.strictObject({
			id: resourceId,
			next_token_hash: z
				.string()
				.regex(/^[a-f0-9]{64}$/i)
				.describe(
					'Hex-encoded SHA-256 digest of the next token or next read-only token deployed to your application.',
				),
		}),
		output: QStashUserSchema.extend({
			token: z.string().optional(),
			read_only_token: z.string().optional(),
		}),
	},
	'qstash.setPlan': {
		input: z.strictObject({
			id: resourceId,
			plan_name: z.enum([
				'paid',
				'qstash_fixed_1m',
				'qstash_fixed_10m',
				'qstash_fixed_100m',
			]),
		}),
		output: z.string(),
	},
	'qstash.stats': {
		input: z.strictObject({
			id: resourceId,
			period: z.enum(['1h', '3h', '12h', '1d', '3d', '7d', '30d']).optional(),
		}),
		output: QStashStatsSchema,
	},
	'qstash.ipv4': { input: z.strictObject({}), output: z.array(z.string()) },
	'qstash.moveToTeam': {
		input: z.strictObject({
			qstash_id: z.string().min(1),
			target_team_id: z.string().min(1),
		}),
		output: z.string(),
	},
	'qstash.updateBudget': {
		input: z.strictObject({
			id: resourceId,
			budget: z
				.union([z.literal(0), z.number().int().min(20).max(10000)])
				.describe(
					'Monthly limit in whole US dollars, from 20 through 10,000. Set to 0 to remove the spending limit.',
				),
		}),
		output: z.string(),
	},
	'qstash.enableProdPack': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
	'qstash.disableProdPack': {
		input: z.strictObject({ id: resourceId }),
		output: z.string(),
	},
} as const;

type Schemas = typeof upstashEndpointSchemas;
export type UpstashEndpointInputs = {
	[K in keyof Schemas]: z.input<Schemas[K]['input']>;
};
export type UpstashEndpointOutputs = {
	[K in keyof Schemas]: z.output<Schemas[K]['output']>;
};
function selectSchemas<Field extends 'input' | 'output'>(field: Field) {
	// Object.entries erases the key-to-value relation preserved by this projection.
	return Object.fromEntries(
		Object.entries(upstashEndpointSchemas).map(([name, schemas]) => [
			name,
			schemas[field],
		]),
	) as {
		[K in keyof Schemas]: Schemas[K][Field];
	};
}
export const UpstashEndpointInputSchemas = selectSchemas('input');
export const UpstashEndpointOutputSchemas = selectSchemas('output');
