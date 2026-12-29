// Contracts from https://xata.io/docs/api-reference
import { z } from 'zod';

const pathId = z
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

// Xata returns extra fields per resource and accepts user-defined Postgres settings.
const named = z.looseObject({ id: z.string(), name: z.string() });
const branch = z.looseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	region: z.string().nullish(),
	publicAccess: z.boolean().nullish(),
	parentID: z.string().nullish(),
	backupsEnabled: z.boolean().nullish(),
	configuration: z.record(z.string(), z.unknown()).nullish(),
});
const keyInfo = named.extend({
	preview: z.string().nullish(),
	scopes: z.array(z.string()).nullish(),
	projects: z.array(z.string()).nullish(),
	branches: z.array(z.string()).nullish(),
	expiry: z.string().nullish(),
});

export const xataEndpointInputSchemas = {
	'organizations.list': z.strictObject({}),
	'organizations.create': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'organizations.get': z.strictObject({ organization_id: pathId }),
	'organizations.update': z.strictObject({
		organization_id: pathId,
		name: z.string().trim().min(1),
	}),
	'organizations.keys': z.strictObject({ organization_id: pathId }),
	'organizations.createKey': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({
			name: z.string().min(1),
			expiry: z.string().min(1).optional().nullable(),
			scopes: z.array(z.string().min(1)).optional(),
			projects: z.array(z.string().min(1)).optional(),
			branches: z.array(z.string().min(1)).optional(),
		}),
	}),
	'organizations.deleteKeys': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({ ids: z.array(z.string().min(1)).min(1).max(50) }),
	}),
	'members.list': z.strictObject({ organization_id: pathId }),
	'members.remove': z.strictObject({
		organization_id: pathId,
		user_id: pathId,
	}),
	'members.listRoles': z.strictObject({ organization_id: pathId }),
	'members.setRole': z.strictObject({
		organization_id: pathId,
		user_id: pathId,
		body: z.strictObject({ role: z.enum(['admin', 'editor']) }),
	}),
	'invitations.list': z.strictObject({
		organization_id: pathId,
		status: z.enum(['pending', 'expired']).optional(),
		email: z.string().min(1).optional(),
		first_name: z.string().min(1).optional(),
		last_name: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
		first: z.number().int().min(0).optional(),
		max: z.number().int().min(1).max(100).optional(),
	}),
	'invitations.create': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({
			email: z.string().min(1),
			role: z.enum(['admin', 'editor']).optional(),
		}),
	}),
	'invitations.get': z.strictObject({
		organization_id: pathId,
		invitation_id: pathId,
	}),
	'invitations.delete': z.strictObject({
		organization_id: pathId,
		invitation_id: pathId,
	}),
	'invitations.resend': z.strictObject({
		organization_id: pathId,
		invitation_id: pathId,
	}),
	'organizations.requestDeletion': z.strictObject({ organization_id: pathId }),
	'organizations.membershipLimits': z.strictObject({ organization_id: pathId }),
	'sso.get': z.strictObject({ organization_id: pathId }),
	'sso.claimDomain': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({ domain: z.string().min(1) }),
	}),
	'sso.removeDomain': z.strictObject({
		organization_id: pathId,
		domain: pathId,
	}),
	'sso.verifyDomain': z.strictObject({
		organization_id: pathId,
		domain: pathId,
	}),
	'sso.createProvider': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({
			type: z.enum(['google', 'microsoft', 'oidc']),
			domain: z.string().min(1),
			issuer: z.string().min(1).optional(),
			client_id: z.string().min(1),
			client_secret: z.string().min(1),
		}),
	}),
	'sso.updateProvider': z.strictObject({
		organization_id: pathId,
		provider_alias: pathId,
		body: z.strictObject({
			issuer: z.string().min(1).optional(),
			client_id: z.string().min(1),
			client_secret: z.string().min(1),
		}),
	}),
	'sso.removeProvider': z.strictObject({
		organization_id: pathId,
		provider_alias: pathId,
	}),
	'sso.setEnforcement': z.strictObject({
		organization_id: pathId,
		provider_alias: pathId,
		body: z.strictObject({ enforced: z.boolean() }),
	}),
	'billing.createCheckoutSession': z.strictObject({ organization_id: pathId }),
	'billing.createPaymentMethodSession': z.strictObject({
		organization_id: pathId,
	}),
	'billing.getCustomer': z.strictObject({ organization_id: pathId }),
	'billing.updateCustomer': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({ billing_email: z.string().min(1) }),
	}),
	'billing.listInvoices': z.strictObject({
		organization_id: pathId,
		cursor: z.string().min(1).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'billing.upcomingInvoice': z.strictObject({ organization_id: pathId }),
	'keys.list': z.strictObject({}),
	'keys.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			expiry: z.string().min(1).optional().nullable(),
			scopes: z.array(z.string().min(1)).optional(),
			projects: z.array(z.string().min(1)).optional(),
			branches: z.array(z.string().min(1)).optional(),
		}),
	}),
	'keys.delete': z.strictObject({
		body: z.strictObject({ ids: z.array(z.string().min(1)).min(1).max(50) }),
	}),
	'catalog.regions': z.strictObject({ organization_id: pathId }),
	'catalog.instanceTypes': z.strictObject({
		organization_id: pathId,
		region: z.string().min(1),
	}),
	'catalog.images': z.strictObject({
		organization_id: pathId,
		region: z.string().min(1).optional(),
	}),
	'catalog.extensions': z.strictObject({
		organization_id: pathId,
		image: z.string().min(1),
		region: z.string().min(1).optional(),
	}),
	'organizations.getLimits': z.strictObject({ organization_id: pathId }),
	'projects.list': z.strictObject({ organization_id: pathId }),
	'projects.create': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({
			name: z.string().min(1),
			configuration: z
				.strictObject({
					scaleToZero: z.strictObject({
						baseBranches: z.strictObject({
							enabled: z.boolean(),
							inactivityPeriodMinutes: z.number().int(),
						}),
						childBranches: z.strictObject({
							enabled: z.boolean(),
							inactivityPeriodMinutes: z.number().int(),
						}),
					}),
					ipFiltering: z
						.strictObject({
							enabled: z.boolean(),
							cidr: z.array(
								z.strictObject({
									cidr: z.string().min(1),
									description: z.string().optional(),
								}),
							),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'projects.get': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
	}),
	'projects.update': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				configuration: z
					.strictObject({
						scaleToZero: z
							.strictObject({
								baseBranches: z.strictObject({
									enabled: z.boolean(),
									inactivityPeriodMinutes: z.number().int(),
								}),
								childBranches: z.strictObject({
									enabled: z.boolean(),
									inactivityPeriodMinutes: z.number().int(),
								}),
							})
							.optional(),
						ipFiltering: z
							.strictObject({
								enabled: z.boolean(),
								cidr: z.array(
									z.strictObject({
										cidr: z.string().min(1),
										description: z.string().optional(),
									}),
								),
							})
							.optional(),
					})
					.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Supply a change'),
	}),
	'projects.delete': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
	}),
	'organizations.limits': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
	}),
	'backups.list': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
	}),
	'backups.get': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		backup_id: pathId,
	}),
	'branches.list': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
	}),
	'branches.create': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		body: z.union([
			z.strictObject({
				name: z.string().min(1),
				description: z.string().optional(),
				scaleToZero: z
					.strictObject({
						enabled: z.boolean(),
						inactivityPeriodMinutes: z.number().int(),
					})
					.optional(),
				backupConfiguration: z
					.strictObject({
						retentionPeriod: z.number().int().min(2).max(35).optional(),
						backupTime: z.string().min(1).optional(),
					})
					.optional(),
				mode: z.enum(['inherit']),
				parentID: z.string().min(1),
			}),
			z.strictObject({
				name: z.string().min(1),
				description: z.string().optional(),
				scaleToZero: z
					.strictObject({
						enabled: z.boolean(),
						inactivityPeriodMinutes: z.number().int(),
					})
					.optional(),
				backupConfiguration: z
					.strictObject({
						retentionPeriod: z.number().int().min(2).max(35).optional(),
						backupTime: z.string().min(1).optional(),
					})
					.optional(),
				mode: z.enum(['custom']),
				configuration: z.strictObject({
					region: z.string().min(1),
					storage: z.number().int().max(250).optional(),
					instanceType: z.string().min(1),
					image: z.string().min(1),
					replicas: z.number().int().min(0).max(4),
					postgresConfigurationParameters: z
						.record(z.string(), z.unknown())
						.optional(),
					preloadLibraries: z.array(z.string().min(1)).optional(),
				}),
			}),
		]),
	}),
	'branches.get': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
	}),
	'branches.update': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				description: z.string().optional(),
				replicas: z.number().int().min(0).max(4).optional(),
				storage: z.number().int().min(1).optional(),
				instanceType: z.string().min(1).optional(),
				backupConfiguration: z
					.strictObject({
						retentionPeriod: z.number().int().min(2).max(35).optional(),
						backupTime: z.string().min(1).optional(),
					})
					.optional(),
				hibernate: z.boolean().optional(),
				scaleToZero: z
					.strictObject({
						enabled: z.boolean(),
						inactivityPeriodMinutes: z.number().int(),
					})
					.optional(),
				postgresConfigurationParameters: z
					.record(z.string(), z.unknown())
					.optional(),
				preloadLibraries: z.array(z.string().min(1)).optional(),
				image: z.string().min(1).optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Supply a change'),
	}),
	'branches.delete': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
	}),
	'branches.rotateCredentials': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
		body: z.strictObject({ username: z.string().min(1) }),
	}),
	'branches.metrics': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
		body: z.strictObject({
			start: z.string().min(1),
			end: z.string().min(1),
			metrics: z
				.array(
					z.enum([
						'cpu',
						'memory',
						'disk',
						'connections_active',
						'connections_idle',
						'network_ingress',
						'network_egress',
						'iops_read',
						'iops_write',
						'latency_read',
						'latency_write',
						'throughput_read',
						'throughput_write',
						'wal_sync_time',
						'replication_lag_time',
					]),
				)
				.min(1),
			instances: z.array(z.string().min(1)).optional(),
			aggregations: z.array(z.enum(['avg', 'max', 'min'])).min(1),
		}),
	}),
	'backups.restore': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().optional(),
			scaleToZero: z
				.strictObject({
					enabled: z.boolean(),
					inactivityPeriodMinutes: z.number().int(),
				})
				.optional(),
			backupConfiguration: z
				.strictObject({
					retentionPeriod: z.number().int().min(2).max(35).optional(),
					backupTime: z.string().min(1).optional(),
				})
				.optional(),
			configuration: z
				.strictObject({
					region: z.string().min(1),
					storage: z.number().int().max(250).optional(),
					instanceType: z.string().min(1),
					image: z.string().min(1),
					replicas: z.number().int().min(0).max(4),
					postgresConfigurationParameters: z
						.record(z.string(), z.unknown())
						.optional(),
					preloadLibraries: z.array(z.string().min(1)).optional(),
				})
				.optional(),
			targetTime: z.string().min(1).optional(),
		}),
	}),
	'branches.logs': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
		body: z.strictObject({
			start: z.string().min(1),
			end: z.string().min(1),
			filters: z
				.array(
					z.strictObject({
						field: z.enum(['instance', 'level', 'process', 'body']),
						op: z.enum(['in', 'contains', 'icontains', 'regex', 'iregex']),
						values: z.array(z.string().min(1)).optional(),
						value: z.string().min(1).optional(),
					}),
				)
				.optional(),
			limit: z.number().int().min(1).max(200).optional(),
			cursor: z.string().min(1).optional(),
		}),
	}),
	'branches.postgresConfig': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
	}),
	'github.listInstallations': z.strictObject({ organization_id: pathId }),
	'github.addInstallation': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({ installationId: z.number().int() }),
	}),
	'github.updateInstallation': z.strictObject({
		organization_id: pathId,
		github_installation_id: pathId,
		body: z.strictObject({ installationId: z.number().int() }),
	}),
	'github.getRepository': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
	}),
	'github.linkRepository': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
		body: z.strictObject({ githubRepositoryID: z.number().int() }),
	}),
	'github.updateRepository': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
		body: z.strictObject({ githubRepositoryID: z.number().int() }),
	}),
	'github.unlinkRepository': z.strictObject({
		organization_id: pathId,
		project_id: pathId,
		branch_id: pathId,
	}),
};
export const xataEndpointOutputSchemas = {
	'organizations.list': z.looseObject({ organizations: z.array(named) }),
	'organizations.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
	}),
	'organizations.get': named,
	'organizations.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
	}),
	'organizations.keys': z.looseObject({ keys: z.array(keyInfo) }),
	'organizations.createKey': z.looseObject({
		key: keyInfo.extend({ token: z.string().optional() }),
	}),
	'organizations.deleteKeys': z.null(),
	'members.list': z.looseObject({
		members: z.array(
			z
				.looseObject({ email: z.string(), name: z.string() })
				.and(z.looseObject({ id: z.string() }))
				.and(z.looseObject({ role: z.string() })),
		),
	}),
	'members.remove': z.null(),
	'members.listRoles': z.looseObject({
		roles: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				description: z.string(),
			}),
		),
	}),
	'members.setRole': z.null(),
	'invitations.list': z.looseObject({
		invitations: z.array(
			z.looseObject({
				id: z.string(),
				organization_id: z.string(),
				email: z.string(),
				created_at: z.string(),
				expires_at: z.string(),
				status: z.string(),
				role: z.string(),
			}),
		),
	}),
	'invitations.create': z.null(),
	'invitations.get': z.looseObject({
		id: z.string(),
		organization_id: z.string(),
		email: z.string(),
		first_name: z.string().optional().nullable(),
		last_name: z.string().optional().nullable(),
		created_at: z.string(),
		expires_at: z.string(),
		status: z.string(),
		role: z.string(),
	}),
	'invitations.delete': z.null(),
	'invitations.resend': z.null(),
	'organizations.requestDeletion': z.union([
		z.null(),
		z.record(z.string(), z.unknown()),
	]),
	'organizations.membershipLimits': z.looseObject({
		maxMembers: numeric,
		maxInvites: numeric,
	}),
	'sso.get': z.looseObject({
		providers: z.array(
			z.looseObject({
				alias: z.string(),
				type: z.string(),
				display_name: z.string(),
				domain: z.string(),
				enforced: z.boolean(),
				client_id: z.string(),
			}),
		),
		domains: z.array(
			z.looseObject({
				domain: z.string(),
				provider_alias: z.string(),
				verified: z.boolean(),
			}),
		),
	}),
	'sso.claimDomain': z.looseObject({
		domain: z.string(),
		provider_alias: z.string(),
		verified: z.boolean(),
		verification: z
			.looseObject({
				record_name: z.string(),
				record_type: z.string(),
				record_value: z.string(),
			})
			.optional()
			.nullable(),
		missing_since: z.string().optional().nullable(),
		revokes_at: z.string().optional().nullable(),
	}),
	'sso.removeDomain': z.null(),
	'sso.verifyDomain': z.looseObject({
		domain: z.string(),
		provider_alias: z.string(),
		verified: z.boolean(),
		verification: z
			.looseObject({
				record_name: z.string(),
				record_type: z.string(),
				record_value: z.string(),
			})
			.optional()
			.nullable(),
		missing_since: z.string().optional().nullable(),
		revokes_at: z.string().optional().nullable(),
	}),
	'sso.createProvider': z.looseObject({ alias: z.string() }),
	'sso.updateProvider': z.looseObject({ alias: z.string() }),
	'sso.removeProvider': z.null(),
	'sso.setEnforcement': z.looseObject({
		alias: z.string(),
		type: z.string(),
		display_name: z.string(),
		domain: z.string(),
		enforced: z.boolean(),
		issuer: z.string().optional().nullable(),
		client_id: z.string(),
	}),
	'billing.createCheckoutSession': z.looseObject({ url: z.string() }),
	'billing.createPaymentMethodSession': z.looseObject({ url: z.string() }),
	'billing.getCustomer': z.looseObject({
		billing_email: z.string(),
		marketplace: z.string().nullable(),
		collection_method: z.string(),
		can_collect_payment: z.boolean(),
		has_payment_method: z.boolean(),
		default_payment_method: z
			.looseObject({
				card: z.looseObject({
					brand: z.string(),
					last4: z.string(),
					expiry_month: numeric,
					expiry_year: numeric,
				}),
			})
			.nullable(),
		credits: z.array(
			z.looseObject({
				id: z.string(),
				balance: numeric,
				effective_date: z.string(),
				expiry_date: z.string().nullable(),
				maximum_initial_balance: numeric,
				status: z.string(),
			}),
		),
		credit_details: z.looseObject({
			total_lifetime_credits: numeric,
			last_expiry: z.string().nullable(),
			last_expiry_with_balance: z.string().nullable(),
			active_credits: z.array(
				z.looseObject({
					id: z.string(),
					balance: numeric,
					effective_date: z.string(),
					expiry_date: z.string().nullable(),
					maximum_initial_balance: numeric,
					status: z.string(),
				}),
			),
			last_active_credit_expiry: z.string().nullable(),
			total_active_credits: numeric,
			days_until_last_active_credit_expiry: numeric.nullable(),
			days_until_last_expiry_with_balance: numeric.nullable(),
		}),
	}),
	'billing.updateCustomer': z.looseObject({
		billing_email: z.string(),
		marketplace: z.string().nullable(),
		collection_method: z.string(),
		can_collect_payment: z.boolean(),
		has_payment_method: z.boolean(),
		default_payment_method: z
			.looseObject({
				card: z.looseObject({
					brand: z.string(),
					last4: z.string(),
					expiry_month: numeric,
					expiry_year: numeric,
				}),
			})
			.nullable(),
		credits: z.array(
			z.looseObject({
				id: z.string(),
				balance: numeric,
				effective_date: z.string(),
				expiry_date: z.string().nullable(),
				maximum_initial_balance: numeric,
				status: z.string(),
			}),
		),
		credit_details: z.looseObject({
			total_lifetime_credits: numeric,
			last_expiry: z.string().nullable(),
			last_expiry_with_balance: z.string().nullable(),
			active_credits: z.array(
				z.looseObject({
					id: z.string(),
					balance: numeric,
					effective_date: z.string(),
					expiry_date: z.string().nullable(),
					maximum_initial_balance: numeric,
					status: z.string(),
				}),
			),
			last_active_credit_expiry: z.string().nullable(),
			total_active_credits: numeric,
			days_until_last_active_credit_expiry: numeric.nullable(),
			days_until_last_expiry_with_balance: numeric.nullable(),
		}),
	}),
	'billing.listInvoices': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				invoice_number: z.string(),
				amount_due: numeric,
				currency: z.string(),
				invoice_date: z.string(),
				status: z.string(),
				invoice_pdf: z.string().nullable(),
			}),
		),
		pagination_metadata: z.looseObject({
			has_more: z.boolean(),
			next_cursor: z.string().nullable(),
		}),
	}),
	'billing.upcomingInvoice': z.looseObject({
		created_at: z.string(),
		amount_due: numeric,
		currency: z.string(),
		target_date: z.string(),
		subtotal: numeric,
		total: numeric,
		hosted_invoice_url: z.string().nullable(),
	}),
	'keys.list': z.looseObject({ keys: z.array(keyInfo) }),
	'keys.create': z.looseObject({
		key: keyInfo.extend({ token: z.string().optional() }),
	}),
	'keys.delete': z.null(),
	'catalog.regions': z.looseObject({
		regions: z.array(
			z.looseObject({
				id: z.string(),
				publicAccess: z.boolean().nullish(),
				backupsEnabled: z.boolean().nullish(),
				provider: z.string().nullish(),
				organizationId: z.string().nullish(),
			}),
		),
	}),
	'catalog.instanceTypes': z.looseObject({
		instanceTypes: z.array(
			z.looseObject({
				name: z.string(),
				vcpus: numeric,
				ram: numeric.nullish(),
				hourlyRate: numeric.nullish(),
				storageMonthlyRate: numeric.nullish(),
				region: z.string().nullish(),
			}),
		),
	}),
	'catalog.images': z.looseObject({
		images: z.array(
			z.looseObject({
				name: z.string(),
				majorVersion: z.string().nullish(),
				fullVersion: z.string().nullish(),
				region: z.array(z.string()).nullish(),
			}),
		),
	}),
	'catalog.extensions': z.looseObject({
		extensions: z.array(
			z.looseObject({
				name: z.string(),
				version: z.string().nullish(),
				description: z.string().nullish(),
				docs: z.string().nullish(),
				preloadRequired: z.boolean().nullish(),
				type: z.string().nullish(),
			}),
		),
	}),
	'organizations.getLimits': z
		.looseObject({
			maxDescriptionLength: numeric,
			maxBranchesPerProject: numeric,
			maxInstancesPerBranch: numeric,
			minInstancesPerBranch: numeric,
			maxAllowedInstanceType: numeric,
			maxBranchesPerHour: numeric,
			maxStorageGBPerBranch: numeric,
		})
		.and(
			z.looseObject({
				maxProjects: numeric,
				maxProjectsPerHour: numeric,
				maxBranchesPerOrg: numeric,
			}),
		),
	'projects.list': z.looseObject({ projects: z.array(named) }),
	'projects.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
	}),
	'projects.get': named,
	'projects.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
	}),
	'projects.delete': z.null(),
	'organizations.limits': z.looseObject({
		maxBranchesPerProject: numeric,
		maxInstancesPerBranch: numeric,
		max_branches: numeric,
		max_instances: numeric,
	}),
	'backups.list': z.looseObject({
		backups: z.array(
			z.looseObject({
				id: z.string(),
				branchID: z.string(),
				description: z.string(),
			}),
		),
	}),
	'backups.get': z.looseObject({
		id: z.string(),
		branchID: z.string(),
		earliestRestore: z.string().optional().nullable(),
		latestRestore: z.string().optional().nullable(),
		description: z.string(),
	}),
	'branches.list': z.looseObject({ branches: z.array(branch) }),
	'branches.create': branch,
	'branches.get': branch,
	'branches.update': branch,
	'branches.delete': z.null(),
	'branches.rotateCredentials': z.null(),
	'branches.metrics': z.looseObject({
		start: z.string(),
		end: z.string(),
		results: z.array(
			z.looseObject({
				metric: z.string(),
				unit: z.string(),
				series: z.array(
					z.looseObject({
						instanceID: z.string(),
						aggregation: z.string(),
						values: z.array(
							z.looseObject({
								timestamp: z.iso.datetime({ offset: true }),
								value: z.number(),
							}),
						),
					}),
				),
			}),
		),
	}),
	'backups.restore': branch,
	'branches.logs': z.looseObject({
		start: z.string(),
		end: z.string(),
		logs: z.array(
			z.looseObject({
				timestamp: z.string(),
				instanceID: z.string(),
				message: z.string(),
			}),
		),
		nextCursor: z.string().nullable(),
	}),
	'branches.postgresConfig': z.looseObject({
		parameters: z.array(
			z.looseObject({
				name: z.string(),
				type: z.string(),
				description: z.string(),
				section: z.string(),
				defaultValue: z.string(),
				defaultValueSource: z.string(),
				currentValue: z.string(),
				documentationLink: z.string(),
				recommendation: z.string(),
			}),
		),
	}),
	'github.listInstallations': z.looseObject({
		installations: z.array(
			z.looseObject({
				id: z.string(),
				installationId: numeric,
				organization: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
			}),
		),
	}),
	'github.addInstallation': z.looseObject({
		id: z.string(),
		installationId: numeric,
		organization: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'github.updateInstallation': z.looseObject({
		id: z.string(),
		installationId: numeric,
		organization: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'github.getRepository': z.looseObject({
		mapping: z
			.looseObject({
				id: z.string(),
				githubRepositoryID: numeric,
				project: z.string(),
				rootBranchId: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
			})
			.nullable(),
	}),
	'github.linkRepository': z.looseObject({
		id: z.string(),
		githubRepositoryID: numeric,
		project: z.string(),
		rootBranchId: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'github.updateRepository': z.looseObject({
		id: z.string(),
		githubRepositoryID: numeric,
		project: z.string(),
		rootBranchId: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'github.unlinkRepository': z.null(),
};

export {
	xataEndpointInputSchemas as EndpointInputSchemas,
	xataEndpointOutputSchemas as EndpointOutputSchemas,
};
