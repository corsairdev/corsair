// https://devcenter.heroku.com/articles/platform-api-reference
import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

const pathId = z.union([segment, z.number().int()]);
// A successful response may have different fields depending on the operation.
function hasResult(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}
export const herokuEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'accountDelinquency.get': z.strictObject({}),
	'accountFeature.get': z.strictObject({ account_feature_id_or_name: pathId }),
	'accountFeature.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOn.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOn.get': z.strictObject({ add_on_id_or_name: pathId }),
	'addOn.create': z.strictObject({
		app_id_or_name: pathId,
		body: z.strictObject({
			plan: z.string().min(1),
			config: z.record(z.string(), z.string()).optional(),
			name: z.string().optional(),
			attachment: z.strictObject({ name: z.string() }).optional(),
			confirm: z.string().optional(),
		}),
	}),
	'addOn.remove': z.strictObject({
		app_id_or_name: pathId,
		add_on_id_or_name: pathId,
	}),
	'addOn.getByApp': z.strictObject({
		app_id_or_name: pathId,
		add_on_id_or_name: pathId,
	}),
	'addOn.listByApp': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOn.update': z.strictObject({
		app_id_or_name: pathId,
		add_on_id_or_name: pathId,
		body: z.strictObject({
			plan: z.string().min(1),
			name: z.string().min(1).optional(),
		}),
	}),
	'addOn.listByUser': z.strictObject({
		account_email_or_id_or_self: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOn.listByTeam': z.strictObject({
		team_name_or_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOnAttachment.get': z.strictObject({ add_on_attachment_id: pathId }),
	'addOnAttachment.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOnAttachment.listByAddOn': z.strictObject({
		add_on_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOnAttachment.listByApp': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOnAttachment.getByApp': z.strictObject({
		app_id_or_name: pathId,
		add_on_attachment_id_or_name: pathId,
	}),
	'addOnRegionCapability.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOnRegionCapability.listByAddOnService': z.strictObject({
		add_on_service_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOnRegionCapability.listByRegion': z.strictObject({
		region_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'addOnService.get': z.strictObject({ add_on_service_id_or_name: pathId }),
	'addOnService.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'app.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			region: z.string().min(1).optional(),
			stack: z.string().min(1).optional(),
		}),
	}),
	'app.remove': z.strictObject({ app_id_or_name: pathId }),
	'app.get': z.strictObject({ app_id_or_name: pathId }),
	'app.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'app.listOwnedAndCollaborated': z.strictObject({
		account_email_or_id_or_self: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'app.update': z.strictObject({
		app_id_or_name: pathId,
		body: z.strictObject({
			build_stack: z.string().optional(),
			maintenance: z.boolean().optional(),
			name: z.string().min(1).optional(),
		}),
	}),
	'app.enableAcm': z.strictObject({ app_id_or_name: pathId }),
	'app.disableAcm': z.strictObject({ app_id_or_name: pathId }),
	'app.refreshAcm': z.strictObject({ app_id_or_name: pathId }),
	'appFeature.get': z.strictObject({
		app_id_or_name: pathId,
		app_feature_id_or_name: pathId,
	}),
	'appFeature.list': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'appFeature.update': z.strictObject({
		app_id_or_name: pathId,
		app_feature_id_or_name: pathId,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'appWebhook.remove': z.strictObject({
		app_id_or_name: pathId,
		app_webhook_id: pathId,
	}),
	'appWebhook.get': z.strictObject({
		app_id_or_name: pathId,
		app_webhook_id: pathId,
	}),
	'appWebhook.list': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'build.get': z.strictObject({ app_id_or_name: pathId, build_id: pathId }),
	'build.list': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'build.removeCache': z.strictObject({ app_id_or_name: pathId }),
	'build.cancel': z.strictObject({ app_id_or_name: pathId, build_id: pathId }),
	'collaborator.create': z.strictObject({
		app_id_or_name: pathId,
		body: z.strictObject({ user: z.string().min(1) }),
	}),
	'collaborator.remove': z.strictObject({
		app_id_or_name: pathId,
		collaborator_email_or_id: pathId,
	}),
	'collaborator.get': z.strictObject({
		app_id_or_name: pathId,
		collaborator_email_or_id: pathId,
	}),
	'collaborator.list': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'domain.create': z.strictObject({
		app_id_or_name: pathId,
		body: z.strictObject({
			hostname: z.string().min(1),
			sni_endpoint: z.string().min(1).nullable(),
		}),
	}),
	'domain.remove': z.strictObject({
		app_id_or_name: pathId,
		domain_id_or_hostname: pathId,
	}),
	'domain.get': z.strictObject({
		app_id_or_name: pathId,
		domain_id_or_hostname: pathId,
	}),
	'domain.list': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'dyno.restart': z.strictObject({
		app_id_or_name: pathId,
		dyno_id_or_name: pathId,
	}),
	'dyno.restartFormation': z.strictObject({
		app_id_or_name: pathId,
		dyno_formation_type: pathId,
	}),
	'dyno.restartAll': z.strictObject({ app_id_or_name: pathId }),
	'dyno.stop': z.strictObject({
		app_id_or_name: pathId,
		dyno_id_or_name: pathId,
	}),
	'dyno.stopFormation': z.strictObject({
		app_id_or_name: pathId,
		dyno_formation_type: pathId,
	}),
	'dyno.get': z.strictObject({
		app_id_or_name: pathId,
		dyno_id_or_name: pathId,
	}),
	'dyno.list': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'dynoSize.get': z.strictObject({ dyno_size_id_or_name: pathId }),
	'dynoSize.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'dynoSize.listForApp': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'formation.get': z.strictObject({
		app_id_or_name: pathId,
		formation_id_or_type: pathId,
	}),
	'formation.list': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'formation.update': z.strictObject({
		app_id_or_name: pathId,
		formation_id_or_type: pathId,
		body: z.strictObject({
			quantity: z.number().int().nonnegative().optional(),
			dyno_size: z
				.union([
					z.strictObject({ name: z.string().min(1) }),
					z.strictObject({
						id: z.union([z.string().min(1), z.number().int()]),
					}),
				])
				.optional(),
		}),
	}),
	'generation.get': z.strictObject({ stack_name_or_id: pathId }),
	'generation.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'generation.listByTeam': z.strictObject({
		team_name_or_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipeline.create': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'pipeline.get': z.strictObject({ pipeline_id_or_name: pathId }),
	'pipeline.remove': z.strictObject({ pipeline_id: pathId }),
	'pipeline.update': z.strictObject({
		pipeline_id: pathId,
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'pipeline.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipelineBuild.list': z.strictObject({
		pipeline_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipelineCoupling.listByPipeline': z.strictObject({
		pipeline_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipelineCoupling.listByCurrentUser': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipelineCoupling.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipelineCoupling.listByTeam': z.strictObject({
		team_name_or_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipelineCoupling.create': z.strictObject({
		body: z.strictObject({
			app: z.string().min(1),
			pipeline: z.string().min(1),
			stage: z.string().min(1),
		}),
	}),
	'pipelineCoupling.get': z.strictObject({ pipeline_coupling_id: pathId }),
	'pipelineCoupling.remove': z.strictObject({ pipeline_coupling_id: pathId }),
	'pipelineCoupling.update': z.strictObject({
		pipeline_coupling_id: pathId,
		body: z.strictObject({ stage: z.string().min(1) }),
	}),
	'pipelineCoupling.getByApp': z.strictObject({ app_id_or_name: pathId }),
	'pipelineDeployment.list': z.strictObject({
		pipeline_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipelinePromotion.get': z.strictObject({ pipeline_promotion_id: pathId }),
	'pipelinePromotionTarget.list': z.strictObject({
		pipeline_promotion_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipelineRelease.list': z.strictObject({
		pipeline_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'pipelineStack.getDefault': z.strictObject({ pipeline_id: pathId }),
	'plan.get': z.strictObject({ plan_id_or_name: pathId }),
	'plan.getByAddOn': z.strictObject({
		add_on_service_id_or_name: pathId,
		plan_id_or_name: pathId,
	}),
	'plan.listByAddOn': z.strictObject({
		add_on_service_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'rateLimit.get': z.strictObject({}),
	'region.get': z.strictObject({ region_id_or_name: pathId }),
	'region.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'release.get': z.strictObject({
		app_id_or_name: pathId,
		release_id_or_version: pathId,
	}),
	'release.list': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'release.create': z.strictObject({
		app_id_or_name: pathId,
		body: z.strictObject({ slug: z.string().min(1) }),
	}),
	'release.rollback': z.strictObject({
		app_id_or_name: pathId,
		body: z.strictObject({ release: z.string().min(1) }),
	}),
	'reviewApp.get': z.strictObject({ review_app_id: pathId }),
	'reviewApp.remove': z.strictObject({ review_app_id: pathId }),
	'reviewApp.getByApp': z.strictObject({ app_id_or_name: pathId }),
	'reviewApp.list': z.strictObject({
		pipeline_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'reviewApp.getConfiguration': z.strictObject({ pipeline_id: pathId }),
	'sniEndpoint.get': z.strictObject({
		app_id_or_name: pathId,
		sni_endpoint_id_or_name: pathId,
	}),
	'sniEndpoint.list': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'space.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'space.get': z.strictObject({ space_id_or_name: pathId }),
	'space.getNetworkAddressTranslation': z.strictObject({
		space_id_or_name: pathId,
	}),
	'spaceTopology.get': z.strictObject({ space_id_or_name: pathId }),
	'stack.get': z.strictObject({ stack_name_or_id: pathId }),
	'stack.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'stack.listByApp': z.strictObject({
		app_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'team.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'team.get': z.strictObject({ team_name_or_id: pathId }),
	'team.listByEnterpriseAccount': z.strictObject({
		enterprise_account_id_or_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'teamApp.get': z.strictObject({ team_app_name: pathId }),
	'teamApp.listByTeam': z.strictObject({
		team_name_or_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'teamAppCollaborator.get': z.strictObject({
		team_app_name: pathId,
		team_app_collaborator_email: pathId,
	}),
	'teamAppCollaborator.list': z.strictObject({
		team_app_name: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'teamAppPermission.list': z.strictObject({
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'teamDelinquency.get': z.strictObject({ team_name_or_id: pathId }),
	'teamFeature.get': z.strictObject({
		team_name_or_id: pathId,
		team_feature_id_or_name: pathId,
	}),
	'teamFeature.list': z.strictObject({
		team_name_or_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'teamMember.list': z.strictObject({
		team_name_or_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'teamMember.listByMember': z.strictObject({
		team_name_or_id: pathId,
		team_member_email_or_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'teamSpace.list': z.strictObject({
		team_name_or_id: pathId,
		range: z
			.string()
			.regex(/^[ -~]+$/)
			.optional(),
	}),
	'build.create': z.strictObject({
		app_id_or_name: pathId,
		body: z.strictObject({
			source_blob: z.strictObject({
				url: z.string().url(),
				checksum: z.string().nullish(),
				version: z.string().nullish(),
				version_description: z.string().nullish(),
			}),
			buildpacks: z
				.array(
					z.strictObject({
						url: z.string().optional(),
						name: z.string().optional(),
					}),
				)
				.nullish(),
		}),
	}),
	'pipelinePromotion.create': z.strictObject({
		body: z.strictObject({
			pipeline: z.strictObject({ id: pathId }),
			source: z.strictObject({
				app: z.strictObject({ id: pathId }),
				release: z.strictObject({ id: pathId }).optional(),
			}),
			targets: z
				.array(z.strictObject({ app: z.strictObject({ id: pathId }) }))
				.min(1),
		}),
	}),
	'source.create': z.strictObject({}),
	'reviewApp.create': z.strictObject({
		body: z.strictObject({
			branch: z.string(),
			pipeline: pathId,
			source_blob: z.strictObject({
				url: z.string().url(),
				version: z.string().nullish(),
			}),
			pr_number: z.number().int().optional(),
			environment: z.record(z.string(), z.string().nullable()).nullish(),
			fork_repo_id: z.union([z.number().int(), z.string()]).optional(),
		}),
	}),
	'appWebhook.create': z.strictObject({
		app_id_or_name: pathId,
		body: z.strictObject({
			url: z.string().url(),
			include: z.array(z.string().min(1)).min(1),
			level: z.enum(['notify', 'sync']),
			secret: z.string().min(1),
			authorization: z.string().nullish(),
		}),
	}),
	'appWebhook.update': z.strictObject({
		app_id_or_name: pathId,
		app_webhook_id: pathId,
		body: z.strictObject({
			url: z.string().url().optional(),
			include: z.array(z.string().min(1)).min(1).optional(),
			level: z.enum(['notify', 'sync']).optional(),
			secret: z.string().min(1).optional(),
			authorization: z.string().nullish(),
		}),
	}),
	'configVar.listNames': z.strictObject({ app_id_or_name: pathId }),
	'configVar.update': z.strictObject({
		app_id_or_name: pathId,
		body: z
			.record(z.string().min(1), z.string().nullable())
			.refine((x) => Object.keys(x).length > 0),
	}),
	'build.getLog': z.strictObject({ app_id_or_name: pathId, build_id: pathId }),
	'release.getOutput': z.strictObject({
		app_id_or_name: pathId,
		release_id_or_version: pathId,
	}),
	'app.getLogs': z.strictObject({
		app_id_or_name: pathId,
		body: z.strictObject({
			lines: z.number().int().min(1).max(1500),
			tail: z.literal(false).default(false),
			source: z.string().optional(),
			dyno_name: z.string().optional(),
			type: z.string().optional(),
		}),
	}),
};
export const herokuEndpointOutputSchemas = {
	'account.get': z.looseObject({
		allow_tracking: z.boolean().nullish(),
		beta: z.boolean().nullish(),
		created_at: z.string().nullish(),
		email: z.string().nullish(),
		federated: z.boolean().nullish(),
		id: z.union([z.string(), z.number()]),
		identity_provider: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				team: z.json().nullish(),
				organization: z.json().nullish(),
				owner: z.json().nullish(),
			})
			.nullish(),
		last_login: z.string().nullish(),
		name: z.string().nullish(),
		sms_number: z.string().nullish(),
		suspended_at: z.string().nullish(),
		delinquent_at: z.string().nullish(),
		two_factor_authentication: z.boolean().nullish(),
		updated_at: z.string().nullish(),
		verified: z.boolean().nullish(),
		country_of_residence: z.string().nullish(),
		default_organization: z.json().nullish(),
		default_team: z.json().nullish(),
	}),
	'accountDelinquency.get': z
		.looseObject({
			scheduled_suspension_time: z.string().nullish(),
			scheduled_deletion_time: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'accountFeature.get': z.looseObject({
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		doc_url: z.string().nullish(),
		enabled: z.boolean().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		display_name: z.string().nullish(),
		feedback_email: z.string().nullish(),
	}),
	'accountFeature.list': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				doc_url: z.string().nullish(),
				enabled: z.boolean().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				display_name: z.string().nullish(),
				feedback_email: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOn.list': z.object({
		items: z.array(
			z.looseObject({
				actions: z.json().nullish(),
				addon_service: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				billing_entity: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				billed_price: z
					.looseObject({
						cents: numeric.nullish(),
						contract: z.boolean().nullish(),
						unit: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				plan: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				provider_id: z.union([z.string(), z.number()]).nullish(),
				provision_message: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOn.get': z.looseObject({
		actions: z.json().nullish(),
		addon_service: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billing_entity: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billed_price: z
			.looseObject({
				cents: numeric.nullish(),
				contract: z.boolean().nullish(),
				unit: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		plan: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		provider_id: z.union([z.string(), z.number()]).nullish(),
		provision_message: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'addOn.create': z.looseObject({
		actions: z.json().nullish(),
		addon_service: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billing_entity: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billed_price: z
			.looseObject({
				cents: numeric.nullish(),
				contract: z.boolean().nullish(),
				unit: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		plan: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		provider_id: z.union([z.string(), z.number()]).nullish(),
		provision_message: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'addOn.remove': z.looseObject({
		actions: z.json().nullish(),
		addon_service: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billing_entity: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billed_price: z
			.looseObject({
				cents: numeric.nullish(),
				contract: z.boolean().nullish(),
				unit: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		plan: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		provider_id: z.union([z.string(), z.number()]).nullish(),
		provision_message: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'addOn.getByApp': z.looseObject({
		actions: z.json().nullish(),
		addon_service: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billing_entity: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billed_price: z
			.looseObject({
				cents: numeric.nullish(),
				contract: z.boolean().nullish(),
				unit: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		plan: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		provider_id: z.union([z.string(), z.number()]).nullish(),
		provision_message: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'addOn.listByApp': z.object({
		items: z.array(
			z.looseObject({
				actions: z.json().nullish(),
				addon_service: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				billing_entity: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				billed_price: z
					.looseObject({
						cents: numeric.nullish(),
						contract: z.boolean().nullish(),
						unit: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				plan: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				provider_id: z.union([z.string(), z.number()]).nullish(),
				provision_message: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOn.update': z.looseObject({
		actions: z.json().nullish(),
		addon_service: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billing_entity: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		billed_price: z
			.looseObject({
				cents: numeric.nullish(),
				contract: z.boolean().nullish(),
				unit: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		plan: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		provider_id: z.union([z.string(), z.number()]).nullish(),
		provision_message: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'addOn.listByUser': z.object({
		items: z.array(
			z.looseObject({
				actions: z.json().nullish(),
				addon_service: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				billing_entity: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				billed_price: z
					.looseObject({
						cents: numeric.nullish(),
						contract: z.boolean().nullish(),
						unit: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				plan: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				provider_id: z.union([z.string(), z.number()]).nullish(),
				provision_message: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOn.listByTeam': z.object({
		items: z.array(
			z.looseObject({
				actions: z.json().nullish(),
				addon_service: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				billing_entity: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				billed_price: z
					.looseObject({
						cents: numeric.nullish(),
						contract: z.boolean().nullish(),
						unit: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				plan: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				provider_id: z.union([z.string(), z.number()]).nullish(),
				provision_message: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOnAttachment.get': z.looseObject({
		addon: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		namespace: z.string().nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'addOnAttachment.list': z.object({
		items: z.array(
			z.looseObject({
				addon: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						app: z.looseObject({}).nullish(),
					})
					.nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				namespace: z.string().nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOnAttachment.listByAddOn': z.object({
		items: z.array(
			z.looseObject({
				addon: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						app: z.looseObject({}).nullish(),
					})
					.nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				namespace: z.string().nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOnAttachment.listByApp': z.object({
		items: z.array(
			z.looseObject({
				addon: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						app: z.looseObject({}).nullish(),
					})
					.nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				namespace: z.string().nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOnAttachment.getByApp': z.looseObject({
		addon: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		namespace: z.string().nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'addOnRegionCapability.list': z.object({
		items: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]),
				supports_private_networking: z.boolean().nullish(),
				addon_service: z
					.looseObject({
						cli_plugin_name: z.string().nullish(),
						created_at: z.string().nullish(),
						human_name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						state: z.string().nullish(),
						supports_multiple_installations: z.boolean().nullish(),
						supports_sharing: z.boolean().nullish(),
						updated_at: z.string().nullish(),
						supported_generations: z.array(z.looseObject({})).nullish(),
					})
					.nullish(),
				region: z
					.looseObject({
						country: z.string().nullish(),
						created_at: z.string().nullish(),
						description: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
						locale: z.string().nullish(),
						name: z.string().nullish(),
						private_capable: z.boolean().nullish(),
						provider: z.looseObject({}).nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOnRegionCapability.listByAddOnService': z.object({
		items: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]),
				supports_private_networking: z.boolean().nullish(),
				addon_service: z
					.looseObject({
						cli_plugin_name: z.string().nullish(),
						created_at: z.string().nullish(),
						human_name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						state: z.string().nullish(),
						supports_multiple_installations: z.boolean().nullish(),
						supports_sharing: z.boolean().nullish(),
						updated_at: z.string().nullish(),
						supported_generations: z.array(z.looseObject({})).nullish(),
					})
					.nullish(),
				region: z
					.looseObject({
						country: z.string().nullish(),
						created_at: z.string().nullish(),
						description: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
						locale: z.string().nullish(),
						name: z.string().nullish(),
						private_capable: z.boolean().nullish(),
						provider: z.looseObject({}).nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOnRegionCapability.listByRegion': z.object({
		items: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]),
				supports_private_networking: z.boolean().nullish(),
				addon_service: z
					.looseObject({
						cli_plugin_name: z.string().nullish(),
						created_at: z.string().nullish(),
						human_name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						state: z.string().nullish(),
						supports_multiple_installations: z.boolean().nullish(),
						supports_sharing: z.boolean().nullish(),
						updated_at: z.string().nullish(),
						supported_generations: z.array(z.looseObject({})).nullish(),
					})
					.nullish(),
				region: z
					.looseObject({
						country: z.string().nullish(),
						created_at: z.string().nullish(),
						description: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
						locale: z.string().nullish(),
						name: z.string().nullish(),
						private_capable: z.boolean().nullish(),
						provider: z.looseObject({}).nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'addOnService.get': z.looseObject({
		cli_plugin_name: z.string().nullish(),
		created_at: z.string().nullish(),
		human_name: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		supports_multiple_installations: z.boolean().nullish(),
		supports_sharing: z.boolean().nullish(),
		updated_at: z.string().nullish(),
		supported_generations: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'addOnService.list': z.object({
		items: z.array(
			z.looseObject({
				cli_plugin_name: z.string().nullish(),
				created_at: z.string().nullish(),
				human_name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				state: z.string().nullish(),
				supports_multiple_installations: z.boolean().nullish(),
				supports_sharing: z.boolean().nullish(),
				updated_at: z.string().nullish(),
				supported_generations: z.array(z.looseObject({})).nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'app.create': z.looseObject({
		acm: z.boolean().nullish(),
		archived_at: z.string().nullish(),
		buildpack_provided_description: z.string().nullish(),
		build_stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		git_url: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		internal_routing: z.boolean().nullish(),
		maintenance: z.boolean().nullish(),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		organization: z.json().nullish(),
		team: z.json().nullish(),
		region: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		released_at: z.string().nullish(),
		repo_size: numeric.nullish(),
		slug_size: numeric.nullish(),
		space: z.json().nullish(),
		stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'app.remove': z.looseObject({
		acm: z.boolean().nullish(),
		archived_at: z.string().nullish(),
		buildpack_provided_description: z.string().nullish(),
		build_stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		git_url: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		internal_routing: z.boolean().nullish(),
		maintenance: z.boolean().nullish(),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		organization: z.json().nullish(),
		team: z.json().nullish(),
		region: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		released_at: z.string().nullish(),
		repo_size: numeric.nullish(),
		slug_size: numeric.nullish(),
		space: z.json().nullish(),
		stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'app.get': z.looseObject({
		acm: z.boolean().nullish(),
		archived_at: z.string().nullish(),
		buildpack_provided_description: z.string().nullish(),
		build_stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		git_url: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		internal_routing: z.boolean().nullish(),
		maintenance: z.boolean().nullish(),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		organization: z.json().nullish(),
		team: z.json().nullish(),
		region: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		released_at: z.string().nullish(),
		repo_size: numeric.nullish(),
		slug_size: numeric.nullish(),
		space: z.json().nullish(),
		stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'app.list': z.object({
		items: z.array(
			z.looseObject({
				acm: z.boolean().nullish(),
				archived_at: z.string().nullish(),
				buildpack_provided_description: z.string().nullish(),
				build_stack: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				generation: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				git_url: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				internal_routing: z.boolean().nullish(),
				maintenance: z.boolean().nullish(),
				name: z.string().nullish(),
				owner: z.json().nullish(),
				organization: z.json().nullish(),
				team: z.json().nullish(),
				region: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				released_at: z.string().nullish(),
				repo_size: numeric.nullish(),
				slug_size: numeric.nullish(),
				space: z.json().nullish(),
				stack: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'app.listOwnedAndCollaborated': z.object({
		items: z.array(
			z.looseObject({
				acm: z.boolean().nullish(),
				archived_at: z.string().nullish(),
				buildpack_provided_description: z.string().nullish(),
				build_stack: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				generation: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				git_url: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				internal_routing: z.boolean().nullish(),
				maintenance: z.boolean().nullish(),
				name: z.string().nullish(),
				owner: z.json().nullish(),
				organization: z.json().nullish(),
				team: z.json().nullish(),
				region: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				released_at: z.string().nullish(),
				repo_size: numeric.nullish(),
				slug_size: numeric.nullish(),
				space: z.json().nullish(),
				stack: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'app.update': z.looseObject({
		acm: z.boolean().nullish(),
		archived_at: z.string().nullish(),
		buildpack_provided_description: z.string().nullish(),
		build_stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		git_url: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		internal_routing: z.boolean().nullish(),
		maintenance: z.boolean().nullish(),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		organization: z.json().nullish(),
		team: z.json().nullish(),
		region: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		released_at: z.string().nullish(),
		repo_size: numeric.nullish(),
		slug_size: numeric.nullish(),
		space: z.json().nullish(),
		stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'app.enableAcm': z.looseObject({
		acm: z.boolean().nullish(),
		archived_at: z.string().nullish(),
		buildpack_provided_description: z.string().nullish(),
		build_stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		git_url: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		internal_routing: z.boolean().nullish(),
		maintenance: z.boolean().nullish(),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		organization: z.json().nullish(),
		team: z.json().nullish(),
		region: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		released_at: z.string().nullish(),
		repo_size: numeric.nullish(),
		slug_size: numeric.nullish(),
		space: z.json().nullish(),
		stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'app.disableAcm': z.looseObject({
		acm: z.boolean().nullish(),
		archived_at: z.string().nullish(),
		buildpack_provided_description: z.string().nullish(),
		build_stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		git_url: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		internal_routing: z.boolean().nullish(),
		maintenance: z.boolean().nullish(),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		organization: z.json().nullish(),
		team: z.json().nullish(),
		region: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		released_at: z.string().nullish(),
		repo_size: numeric.nullish(),
		slug_size: numeric.nullish(),
		space: z.json().nullish(),
		stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'app.refreshAcm': z.looseObject({
		acm: z.boolean().nullish(),
		archived_at: z.string().nullish(),
		buildpack_provided_description: z.string().nullish(),
		build_stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		git_url: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		internal_routing: z.boolean().nullish(),
		maintenance: z.boolean().nullish(),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		organization: z.json().nullish(),
		team: z.json().nullish(),
		region: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		released_at: z.string().nullish(),
		repo_size: numeric.nullish(),
		slug_size: numeric.nullish(),
		space: z.json().nullish(),
		stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'appFeature.get': z.looseObject({
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		doc_url: z.string().nullish(),
		enabled: z.boolean().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		display_name: z.string().nullish(),
		feedback_email: z.string().nullish(),
	}),
	'appFeature.list': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				doc_url: z.string().nullish(),
				enabled: z.boolean().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				display_name: z.string().nullish(),
				feedback_email: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'appFeature.update': z.looseObject({
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		doc_url: z.string().nullish(),
		enabled: z.boolean().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		display_name: z.string().nullish(),
		feedback_email: z.string().nullish(),
	}),
	'appWebhook.remove': z.looseObject({
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		include: z.array(z.string()).nullish(),
		level: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'appWebhook.get': z.looseObject({
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		include: z.array(z.string()).nullish(),
		level: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'appWebhook.list': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				include: z.array(z.string()).nullish(),
				level: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'build.get': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		buildpacks: z
			.array(z.looseObject({ name: z.string().nullish() }))
			.nullish(),
		created_at: z.string().nullish(),
		generation: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		release: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		slug: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		stack: z.string().nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		user: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				email: z.string().nullish(),
			})
			.nullish(),
	}),
	'build.list': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				buildpacks: z.array(z.looseObject({})).nullish(),
				created_at: z.string().nullish(),
				generation: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				release: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				slug: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				stack: z.string().nullish(),
				status: z.string().nullish(),
				updated_at: z.string().nullish(),
				user: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'build.removeCache': z.null(),
	'build.cancel': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		buildpacks: z
			.array(z.looseObject({ name: z.string().nullish() }))
			.nullish(),
		created_at: z.string().nullish(),
		generation: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		release: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		slug: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		stack: z.string().nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		user: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				email: z.string().nullish(),
			})
			.nullish(),
	}),
	'collaborator.create': z.looseObject({
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		permissions: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		role: z.string().nullish(),
		updated_at: z.string().nullish(),
		user: z
			.looseObject({
				email: z.string().nullish(),
				federated: z.boolean().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
	}),
	'collaborator.remove': z.looseObject({
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		permissions: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		role: z.string().nullish(),
		updated_at: z.string().nullish(),
		user: z
			.looseObject({
				email: z.string().nullish(),
				federated: z.boolean().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
	}),
	'collaborator.get': z.looseObject({
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		permissions: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		role: z.string().nullish(),
		updated_at: z.string().nullish(),
		user: z
			.looseObject({
				email: z.string().nullish(),
				federated: z.boolean().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
	}),
	'collaborator.list': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				permissions: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
				role: z.string().nullish(),
				updated_at: z.string().nullish(),
				user: z
					.looseObject({
						email: z.string().nullish(),
						federated: z.boolean().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'domain.create': z.looseObject({
		acm_status: z.string().nullish(),
		acm_status_reason: z.string().nullish(),
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		cname: z.string().nullish(),
		created_at: z.string().nullish(),
		hostname: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		kind: z.string().nullish(),
		updated_at: z.string().nullish(),
		status: z.string().nullish(),
		sni_endpoint: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
	}),
	'domain.remove': z.looseObject({
		acm_status: z.string().nullish(),
		acm_status_reason: z.string().nullish(),
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		cname: z.string().nullish(),
		created_at: z.string().nullish(),
		hostname: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		kind: z.string().nullish(),
		updated_at: z.string().nullish(),
		status: z.string().nullish(),
		sni_endpoint: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
	}),
	'domain.get': z.looseObject({
		acm_status: z.string().nullish(),
		acm_status_reason: z.string().nullish(),
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		cname: z.string().nullish(),
		created_at: z.string().nullish(),
		hostname: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		kind: z.string().nullish(),
		updated_at: z.string().nullish(),
		status: z.string().nullish(),
		sni_endpoint: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
	}),
	'domain.list': z.object({
		items: z.array(
			z.looseObject({
				acm_status: z.string().nullish(),
				acm_status_reason: z.string().nullish(),
				app: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				cname: z.string().nullish(),
				created_at: z.string().nullish(),
				hostname: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				kind: z.string().nullish(),
				updated_at: z.string().nullish(),
				status: z.string().nullish(),
				sni_endpoint: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'dyno.restart': z.null(),
	'dyno.restartFormation': z.null(),
	'dyno.restartAll': z.null(),
	'dyno.stop': z.null(),
	'dyno.stopFormation': z.null(),
	'dyno.get': z.looseObject({
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		release: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				version: numeric.nullish(),
			})
			.nullish(),
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		size: z.string().nullish(),
		state: z.string().nullish(),
		type: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'dyno.list': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				release: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						version: numeric.nullish(),
					})
					.nullish(),
				app: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				size: z.string().nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'dynoSize.get': z.looseObject({
		architecture: z.string().nullish(),
		compute: numeric.nullish(),
		dedicated: z.boolean().nullish(),
		precise_dyno_units: numeric.nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		id: z.union([z.string(), z.number()]),
		memory: numeric.nullish(),
		name: z.string().nullish(),
		private_space_only: z.boolean().nullish(),
	}),
	'dynoSize.list': z.object({
		items: z.array(
			z.looseObject({
				architecture: z.string().nullish(),
				compute: numeric.nullish(),
				dedicated: z.boolean().nullish(),
				precise_dyno_units: numeric.nullish(),
				generation: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				id: z.union([z.string(), z.number()]),
				memory: numeric.nullish(),
				name: z.string().nullish(),
				private_space_only: z.boolean().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'dynoSize.listForApp': z.object({
		items: z.array(
			z.looseObject({
				architecture: z.string().nullish(),
				compute: numeric.nullish(),
				dedicated: z.boolean().nullish(),
				precise_dyno_units: numeric.nullish(),
				generation: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				id: z.union([z.string(), z.number()]),
				memory: numeric.nullish(),
				name: z.string().nullish(),
				private_space_only: z.boolean().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'formation.get': z.looseObject({
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		created_at: z.string().nullish(),
		dyno_size: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		id: z.union([z.string(), z.number()]),
		quantity: numeric.nullish(),
		size: z.string().nullish(),
		type: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'formation.list': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				dyno_size: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				id: z.union([z.string(), z.number()]),
				quantity: numeric.nullish(),
				size: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'formation.update': z.looseObject({
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		created_at: z.string().nullish(),
		dyno_size: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		id: z.union([z.string(), z.number()]),
		quantity: numeric.nullish(),
		size: z.string().nullish(),
		type: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'generation.get': z.looseObject({
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'generation.list': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'generation.listByTeam': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipeline.create': z.looseObject({
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		updated_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
	}),
	'pipeline.get': z.looseObject({
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		updated_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
	}),
	'pipeline.remove': z.looseObject({
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		updated_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
	}),
	'pipeline.update': z.looseObject({
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		owner: z.json().nullish(),
		updated_at: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
	}),
	'pipeline.list': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				owner: z.json().nullish(),
				updated_at: z.string().nullish(),
				generation: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipelineBuild.list': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				buildpacks: z.array(z.looseObject({})).nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				release: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				slug: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				stack: z.string().nullish(),
				status: z.string().nullish(),
				updated_at: z.string().nullish(),
				user: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipelineCoupling.listByPipeline': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				pipeline: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				stage: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipelineCoupling.listByCurrentUser': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				pipeline: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				stage: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipelineCoupling.list': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				pipeline: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				stage: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipelineCoupling.listByTeam': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				pipeline: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				stage: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipelineCoupling.create': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		pipeline: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		stage: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'pipelineCoupling.get': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		pipeline: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		stage: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'pipelineCoupling.remove': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		pipeline: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		stage: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'pipelineCoupling.update': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		pipeline: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		stage: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'pipelineCoupling.getByApp': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		pipeline: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		stage: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'pipelineDeployment.list': z.object({
		items: z.array(
			z.looseObject({
				addon_plan_names: z.array(z.string()).nullish(),
				artifacts: z.array(z.looseObject({})).nullish(),
				app: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				updated_at: z.string().nullish(),
				slug: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				status: z.string().nullish(),
				user: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				version: numeric.nullish(),
				current: z.boolean().nullish(),
				eligible_for_rollback: z.boolean().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipelinePromotion.get': z.looseObject({
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		pipeline: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		source: z
			.looseObject({
				app: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				release: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'pipelinePromotionTarget.list': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				error_message: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				pipeline_promotion: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				release: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				status: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipelineRelease.list': z.object({
		items: z.array(
			z.looseObject({
				addon_plan_names: z.array(z.string()).nullish(),
				artifacts: z.array(z.looseObject({})).nullish(),
				app: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				updated_at: z.string().nullish(),
				slug: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				status: z.string().nullish(),
				user: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				version: numeric.nullish(),
				current: z.boolean().nullish(),
				eligible_for_rollback: z.boolean().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'pipelineStack.getDefault': z
		.looseObject({
			stack: z
				.looseObject({
					id: z.union([z.string(), z.number()]),
					name: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'plan.get': z.looseObject({
		addon_service: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		compliance: z.array(z.string()).nullish(),
		default: z.boolean().nullish(),
		description: z.string().nullish(),
		human_name: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		installable_inside_private_network: z.boolean().nullish(),
		installable_outside_private_network: z.boolean().nullish(),
		name: z.string().nullish(),
		price: z
			.looseObject({
				cents: numeric.nullish(),
				contract: z.boolean().nullish(),
				unit: z.string().nullish(),
			})
			.nullish(),
		space_default: z.boolean().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		visible: z.boolean().nullish(),
	}),
	'plan.getByAddOn': z.looseObject({
		addon_service: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		compliance: z.array(z.string()).nullish(),
		default: z.boolean().nullish(),
		description: z.string().nullish(),
		human_name: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		installable_inside_private_network: z.boolean().nullish(),
		installable_outside_private_network: z.boolean().nullish(),
		name: z.string().nullish(),
		price: z
			.looseObject({
				cents: numeric.nullish(),
				contract: z.boolean().nullish(),
				unit: z.string().nullish(),
			})
			.nullish(),
		space_default: z.boolean().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		visible: z.boolean().nullish(),
	}),
	'plan.listByAddOn': z.object({
		items: z.array(
			z.looseObject({
				addon_service: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				compliance: z.array(z.string()).nullish(),
				default: z.boolean().nullish(),
				description: z.string().nullish(),
				human_name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				installable_inside_private_network: z.boolean().nullish(),
				installable_outside_private_network: z.boolean().nullish(),
				name: z.string().nullish(),
				price: z
					.looseObject({
						cents: numeric.nullish(),
						contract: z.boolean().nullish(),
						unit: z.string().nullish(),
					})
					.nullish(),
				space_default: z.boolean().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				visible: z.boolean().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'rateLimit.get': z.looseObject({ remaining: numeric }),
	'region.get': z.looseObject({
		country: z.string().nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		locale: z.string().nullish(),
		name: z.string().nullish(),
		private_capable: z.boolean().nullish(),
		provider: z
			.looseObject({ name: z.string(), region: z.string().nullish() })
			.nullish(),
		updated_at: z.string().nullish(),
	}),
	'region.list': z.object({
		items: z.array(
			z.looseObject({
				country: z.string().nullish(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				locale: z.string().nullish(),
				name: z.string().nullish(),
				private_capable: z.boolean().nullish(),
				provider: z
					.looseObject({
						name: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'release.get': z.looseObject({
		addon_plan_names: z.array(z.string()).nullish(),
		artifacts: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
				}),
			)
			.nullish(),
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		updated_at: z.string().nullish(),
		slug: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		status: z.string().nullish(),
		user: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				email: z.string().nullish(),
			})
			.nullish(),
		version: numeric.nullish(),
		current: z.boolean().nullish(),
		eligible_for_rollback: z.boolean().nullish(),
	}),
	'release.list': z.object({
		items: z.array(
			z.looseObject({
				addon_plan_names: z.array(z.string()).nullish(),
				artifacts: z.array(z.looseObject({})).nullish(),
				app: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				updated_at: z.string().nullish(),
				slug: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				status: z.string().nullish(),
				user: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				version: numeric.nullish(),
				current: z.boolean().nullish(),
				eligible_for_rollback: z.boolean().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'release.create': z.looseObject({
		addon_plan_names: z.array(z.string()).nullish(),
		artifacts: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
				}),
			)
			.nullish(),
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		updated_at: z.string().nullish(),
		slug: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		status: z.string().nullish(),
		user: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				email: z.string().nullish(),
			})
			.nullish(),
		version: numeric.nullish(),
		current: z.boolean().nullish(),
		eligible_for_rollback: z.boolean().nullish(),
	}),
	'release.rollback': z.looseObject({
		addon_plan_names: z.array(z.string()).nullish(),
		artifacts: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
				}),
			)
			.nullish(),
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		updated_at: z.string().nullish(),
		slug: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		status: z.string().nullish(),
		user: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				email: z.string().nullish(),
			})
			.nullish(),
		version: numeric.nullish(),
		current: z.boolean().nullish(),
		eligible_for_rollback: z.boolean().nullish(),
	}),
	'reviewApp.get': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		app_setup: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		branch: z.string().nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		pipeline: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		wait_for_ci: z.boolean().nullish(),
		error_status: z.string().nullish(),
		message: z.string().nullish(),
		fork_repo: z
			.looseObject({ id: z.union([z.string(), z.number().int()]) })
			.nullish(),
		pr_number: numeric.nullish(),
	}),
	'reviewApp.remove': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		app_setup: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		branch: z.string().nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		pipeline: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		wait_for_ci: z.boolean().nullish(),
		error_status: z.string().nullish(),
		message: z.string().nullish(),
		fork_repo: z
			.looseObject({ id: z.union([z.string(), z.number().int()]) })
			.nullish(),
		pr_number: numeric.nullish(),
	}),
	'reviewApp.getByApp': z.looseObject({
		app: z.looseObject({ id: z.union([z.string(), z.number()]) }).nullish(),
		app_setup: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		branch: z.string().nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		pipeline: z
			.looseObject({ id: z.union([z.string(), z.number()]) })
			.nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		wait_for_ci: z.boolean().nullish(),
		error_status: z.string().nullish(),
		message: z.string().nullish(),
		fork_repo: z
			.looseObject({ id: z.union([z.string(), z.number().int()]) })
			.nullish(),
		pr_number: numeric.nullish(),
	}),
	'reviewApp.list': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				app_setup: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				branch: z.string().nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				pipeline: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
				status: z.string().nullish(),
				updated_at: z.string().nullish(),
				wait_for_ci: z.boolean().nullish(),
				error_status: z.string().nullish(),
				message: z.string().nullish(),
				fork_repo: z
					.looseObject({
						id: z.union([z.string(), z.number().int()]).nullish(),
					})
					.nullish(),
				pr_number: numeric.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'reviewApp.getConfiguration': z
		.looseObject({
			repo: z
				.looseObject({ id: z.union([z.string(), z.number().int()]) })
				.nullish(),
			automatic_review_apps: z.boolean().nullish(),
			deploy_target: z
				.looseObject({
					id: z.union([z.string(), z.number()]),
					type: z.string().nullish(),
				})
				.nullish(),
			destroy_stale_apps: z.boolean().nullish(),
			stale_days: z.union([z.string(), z.number().int()]).nullish(),
			pipeline_id: z.union([z.string(), z.number()]).nullish(),
			wait_for_ci: z.boolean().nullish(),
			base_name: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'sniEndpoint.get': z.looseObject({
		certificate_chain: z.string().nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
		display_name: z.string().nullish(),
		domains: z.array(z.string()).nullish(),
		app: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		ssl_cert: z
			.looseObject({
				'ca_signed?': z.boolean().nullish(),
				expires_at: z.string().nullish(),
				issuer: z.string().nullish(),
				'self_signed?': z.boolean().nullish(),
				starts_at: z.string().nullish(),
				subject: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
	}),
	'sniEndpoint.list': z.object({
		items: z.array(
			z.looseObject({
				certificate_chain: z.string().nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				updated_at: z.string().nullish(),
				display_name: z.string().nullish(),
				domains: z.array(z.string()).nullish(),
				app: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				ssl_cert: z
					.looseObject({
						'ca_signed?': z.boolean().nullish(),
						expires_at: z.string().nullish(),
						issuer: z.string().nullish(),
						'self_signed?': z.boolean().nullish(),
						starts_at: z.string().nullish(),
						subject: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'space.list': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				organization: z.json().nullish(),
				team: z.json().nullish(),
				region: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				shield: z.boolean().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				cidr: z.string().nullish(),
				data_cidr: z.string().nullish(),
				generation: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				supported_architectures: z
					.union([z.string(), z.array(z.string())])
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'space.get': z.looseObject({
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		organization: z.json().nullish(),
		team: z.json().nullish(),
		region: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		shield: z.boolean().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		cidr: z.string().nullish(),
		data_cidr: z.string().nullish(),
		generation: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		supported_architectures: z
			.union([z.string(), z.array(z.string())])
			.nullish(),
	}),
	'space.getNetworkAddressTranslation': z.looseObject({
		created_at: z.string(),
		sources: z.array(z.string()).nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'spaceTopology.get': z
		.looseObject({
			version: numeric.nullish(),
			apps: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						domains: z.array(z.string()).nullish(),
						formation: z.array(z.looseObject({})).nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'stack.get': z.looseObject({
		default: z.boolean().nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'stack.list': z.object({
		items: z.array(
			z.looseObject({
				default: z.boolean().nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'stack.listByApp': z.object({
		items: z.array(
			z.looseObject({
				default: z.boolean().nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'team.list': z.object({
		items: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]),
				created_at: z.string().nullish(),
				credit_card_collections: z.boolean().nullish(),
				default: z.boolean().nullish(),
				enterprise_account: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				identity_provider: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						owner: z.json().nullish(),
					})
					.nullish(),
				membership_limit: numeric.nullish(),
				name: z.string().nullish(),
				provisioned_licenses: z.boolean().nullish(),
				role: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'team.get': z.looseObject({
		id: z.union([z.string(), z.number()]),
		created_at: z.string().nullish(),
		credit_card_collections: z.boolean().nullish(),
		default: z.boolean().nullish(),
		enterprise_account: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		identity_provider: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				owner: z.json().nullish(),
			})
			.nullish(),
		membership_limit: numeric.nullish(),
		name: z.string().nullish(),
		provisioned_licenses: z.boolean().nullish(),
		role: z.string().nullish(),
		type: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'team.listByEnterpriseAccount': z.object({
		items: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]),
				created_at: z.string().nullish(),
				credit_card_collections: z.boolean().nullish(),
				default: z.boolean().nullish(),
				enterprise_account: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				identity_provider: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						owner: z.json().nullish(),
					})
					.nullish(),
				membership_limit: numeric.nullish(),
				name: z.string().nullish(),
				provisioned_licenses: z.boolean().nullish(),
				role: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'teamApp.get': z.looseObject({
		archived_at: z.string().nullish(),
		buildpack_provided_description: z.string().nullish(),
		build_stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		git_url: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		internal_routing: z.boolean().nullish(),
		joined: z.boolean().nullish(),
		locked: z.boolean().nullish(),
		maintenance: z.boolean().nullish(),
		name: z.string().nullish(),
		team: z.json().nullish(),
		owner: z.json().nullish(),
		region: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		released_at: z.string().nullish(),
		repo_size: numeric.nullish(),
		slug_size: numeric.nullish(),
		space: z.json().nullish(),
		stack: z
			.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
			})
			.nullish(),
		updated_at: z.string().nullish(),
		web_url: z.string().nullish(),
	}),
	'teamApp.listByTeam': z.object({
		items: z.array(
			z.looseObject({
				archived_at: z.string().nullish(),
				buildpack_provided_description: z.string().nullish(),
				build_stack: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				git_url: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				internal_routing: z.boolean().nullish(),
				joined: z.boolean().nullish(),
				locked: z.boolean().nullish(),
				maintenance: z.boolean().nullish(),
				name: z.string().nullish(),
				team: z.json().nullish(),
				owner: z.json().nullish(),
				region: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				released_at: z.string().nullish(),
				repo_size: numeric.nullish(),
				slug_size: numeric.nullish(),
				space: z.json().nullish(),
				stack: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'teamAppCollaborator.get': z.looseObject({
		app: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
		created_at: z.string().nullish(),
		id: z.union([z.string(), z.number()]),
		permissions: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		role: z.string().nullish(),
		updated_at: z.string().nullish(),
		user: z
			.looseObject({
				email: z.string().nullish(),
				federated: z.boolean().nullish(),
				id: z.union([z.string(), z.number()]),
			})
			.nullish(),
	}),
	'teamAppCollaborator.list': z.object({
		items: z.array(
			z.looseObject({
				app: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				permissions: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
				role: z.string().nullish(),
				updated_at: z.string().nullish(),
				user: z
					.looseObject({
						email: z.string().nullish(),
						federated: z.boolean().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'teamAppPermission.list': z.object({
		items: z.array(
			z.looseObject({ name: z.string(), description: z.string().nullish() }),
		),
		nextRange: z.string().optional(),
	}),
	'teamDelinquency.get': z
		.looseObject({
			scheduled_suspension_time: z.string().nullish(),
			scheduled_deletion_time: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'teamFeature.get': z.looseObject({
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		doc_url: z.string().nullish(),
		enabled: z.boolean().nullish(),
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		display_name: z.string().nullish(),
		feedback_email: z.string().nullish(),
	}),
	'teamFeature.list': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				doc_url: z.string().nullish(),
				enabled: z.boolean().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				display_name: z.string().nullish(),
				feedback_email: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'teamMember.list': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				email: z.string().nullish(),
				federated: z.boolean().nullish(),
				id: z.union([z.string(), z.number()]).nullish(),
				identity_provider: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						redacted: z.boolean().nullish(),
						owner: z.json().nullish(),
					})
					.nullish(),
				role: z.string().nullish(),
				two_factor_authentication: z.boolean().nullish(),
				updated_at: z.string().nullish(),
				user: z
					.looseObject({
						email: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'teamMember.listByMember': z.object({
		items: z.array(
			z.looseObject({
				archived_at: z.string().nullish(),
				buildpack_provided_description: z.string().nullish(),
				build_stack: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				git_url: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				internal_routing: z.boolean().nullish(),
				joined: z.boolean().nullish(),
				locked: z.boolean().nullish(),
				maintenance: z.boolean().nullish(),
				name: z.string().nullish(),
				team: z.json().nullish(),
				owner: z.json().nullish(),
				region: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				released_at: z.string().nullish(),
				repo_size: numeric.nullish(),
				slug_size: numeric.nullish(),
				space: z.json().nullish(),
				stack: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				updated_at: z.string().nullish(),
				web_url: z.string().nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'teamSpace.list': z.object({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				organization: z.json().nullish(),
				team: z.json().nullish(),
				region: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				shield: z.boolean().nullish(),
				state: z.string().nullish(),
				updated_at: z.string().nullish(),
				cidr: z.string().nullish(),
				data_cidr: z.string().nullish(),
				generation: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				supported_architectures: z
					.union([z.string(), z.array(z.string())])
					.nullish(),
			}),
		),
		nextRange: z.string().optional(),
	}),
	'build.create': z.looseObject({
		id: pathId,
		status: z.string().nullish(),
		source_blob: z.looseObject({ url: z.string().nullish() }).nullish(),
		release: z.looseObject({ id: pathId }).nullish(),
	}),
	'pipelinePromotion.create': z.looseObject({
		id: pathId,
		status: z.string().nullish(),
	}),
	'source.create': z.object({
		source_blob: z.object({
			get_url: z.string().url(),
			put_url: z.string().url(),
		}),
	}),
	'reviewApp.create': z.looseObject({
		id: pathId,
		status: z.string().nullish(),
	}),
	'appWebhook.create': z.looseObject({
		id: pathId,
		url: z.string().optional(),
		include: z.array(z.string()).optional(),
	}),
	'appWebhook.update': z.looseObject({
		id: pathId,
		url: z.string().optional(),
		include: z.array(z.string()).optional(),
	}),
	'configVar.listNames': z.object({ names: z.array(z.string()) }),
	'configVar.update': z.object({ names: z.array(z.string()) }),
	'build.getLog': z.object({ output: z.string(), incomplete: z.boolean() }),
	'release.getOutput': z.object({
		output: z.string(),
		incomplete: z.boolean(),
	}),
	'app.getLogs': z.string(),
};
