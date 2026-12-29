// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData6: Record<string, () => unknown> = {
	'apps.listSubscriptionsForAuthenticatedUser': () => ({
		id: 'apps.listSubscriptionsForAuthenticatedUser',
		method: 'GET',
		path: '/user/marketplace_purchases',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'user-marketplace-purchase' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listSubscriptionsForAuthenticatedUserStubbed': () => ({
		id: 'apps.listSubscriptionsForAuthenticatedUserStubbed',
		method: 'GET',
		path: '/user/marketplace_purchases/stubbed',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'user-marketplace-purchase' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.listWebhookDeliveries': () => ({
		id: 'apps.listWebhookDeliveries',
		method: 'GET',
		path: '/app/hook/deliveries',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				cursor: {
					type: 'string',
					description:
						'Used for pagination: the starting delivery from which the page of deliveries is fetched. Refer to the `link` header for the next and previous page cursors.',
				},
				status: {
					type: 'string',
					enum: ['success', 'failure'],
					description:
						'Returns webhook deliveries filtered by delivery outcome classification based on `status_code` range. A `status` of `success` returns deliveries with a `status_code` in the 200-399 range (inclusive). A `status` of `failure` returns deliveries with a `status_code` in the 400-599 range (inclusive).',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'hook-delivery-item' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.redeliverWebhookDelivery': () => ({
		id: 'apps.redeliverWebhookDelivery',
		method: 'POST',
		path: '/app/hook/deliveries/{delivery_id}/attempts',
		request: 'none',
		response: 'json',
		fields: [['delivery_id', 'path', 'delivery_id']],
		input: {
			type: 'object',
			properties: {
				delivery_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['delivery_id'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.removeRepoFromInstallationForAuthenticatedUser': () => ({
		id: 'apps.removeRepoFromInstallationForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/installations/{installation_id}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['installation_id', 'path', 'installation_id'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				installation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the installation.',
				},
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the repository.',
				},
			},
			required: ['installation_id', 'repository_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'apps.resetToken': () => ({
		id: 'apps.resetToken',
		method: 'PATCH',
		path: '/applications/{client_id}/token',
		request: 'json',
		response: 'json',
		fields: [
			['client_id', 'path', 'client_id'],
			['access_token', 'body', 'access_token'],
		],
		input: {
			type: 'object',
			properties: {
				client_id: {
					type: 'string',
					description: 'The client ID of the GitHub app.',
				},
				access_token: {
					type: 'string',
					description: 'The access_token of the OAuth or GitHub application.',
				},
			},
			required: ['access_token', 'client_id'],
		},
		output: { $ref: 'authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.revokeInstallationAccessToken': () => ({
		id: 'apps.revokeInstallationAccessToken',
		method: 'DELETE',
		path: '/installation/token',
		request: 'none',
		response: 'empty',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		empty: true,
		bodyAlternatives: [],
	}),
	'apps.scopeToken': () => ({
		id: 'apps.scopeToken',
		method: 'POST',
		path: '/applications/{client_id}/token/scoped',
		request: 'json',
		response: 'json',
		fields: [
			['client_id', 'path', 'client_id'],
			['access_token', 'body', 'access_token'],
			['target', 'body', 'target'],
			['target_id', 'body', 'target_id'],
			['repositories', 'body', 'repositories'],
			['repository_ids', 'body', 'repository_ids'],
			['permissions', 'body', 'permissions'],
		],
		input: {
			type: 'object',
			properties: {
				client_id: {
					type: 'string',
					description: 'The client ID of the GitHub app.',
				},
				access_token: {
					type: 'string',
					description:
						'The access token used to authenticate to the GitHub API.',
				},
				target: {
					type: 'string',
					description:
						'The name of the user or organization to scope the user access token to. **Required** unless `target_id` is specified.',
				},
				target_id: {
					type: 'integer',
					description:
						'The ID of the user or organization to scope the user access token to. **Required** unless `target` is specified.',
				},
				repositories: {
					type: 'array',
					description:
						'The list of repository names to scope the user access token to. `repositories` may not be specified if `repository_ids` is specified.',
					items: { type: 'string' },
				},
				repository_ids: {
					type: 'array',
					description:
						'The list of repository IDs to scope the user access token to. `repository_ids` may not be specified if `repositories` is specified.',
					items: { type: 'integer' },
				},
				permissions: { $ref: 'app-permissions' },
			},
			required: ['access_token', 'client_id'],
		},
		output: { $ref: 'authorization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'apps.suspendInstallation': () => ({
		id: 'apps.suspendInstallation',
		method: 'PUT',
		path: '/app/installations/{installation_id}/suspended',
		request: 'none',
		response: 'empty',
		fields: [['installation_id', 'path', 'installation_id']],
		input: {
			type: 'object',
			properties: {
				installation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the installation.',
				},
			},
			required: ['installation_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'apps.unsuspendInstallation': () => ({
		id: 'apps.unsuspendInstallation',
		method: 'DELETE',
		path: '/app/installations/{installation_id}/suspended',
		request: 'none',
		response: 'empty',
		fields: [['installation_id', 'path', 'installation_id']],
		input: {
			type: 'object',
			properties: {
				installation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the installation.',
				},
			},
			required: ['installation_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'apps.updateWebhookConfigForApp': () => ({
		id: 'apps.updateWebhookConfigForApp',
		method: 'PATCH',
		path: '/app/hook/config',
		request: 'json',
		response: 'json',
		fields: [
			['url', 'body', 'url'],
			['content_type', 'body', 'content_type'],
			['secret', 'body', 'secret'],
			['insecure_ssl', 'body', 'insecure_ssl'],
		],
		input: {
			type: 'object',
			properties: {
				url: { $ref: 'webhook-config-url' },
				content_type: { $ref: 'webhook-config-content-type' },
				secret: { $ref: 'webhook-config-secret' },
				insecure_ssl: { $ref: 'webhook-config-insecure-ssl' },
			},
			required: [],
		},
		output: { $ref: 'webhook-config' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.createOrganizationBudget': () => ({
		id: 'billing.createOrganizationBudget',
		method: 'POST',
		path: '/organizations/{org}/settings/billing/budgets',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['budget_amount', 'body', 'budget_amount'],
			['prevent_further_usage', 'body', 'prevent_further_usage'],
			['budget_alerting', 'body', 'budget_alerting'],
			['budget_scope', 'body', 'budget_scope'],
			['budget_entity_name', 'body', 'budget_entity_name'],
			['budget_type', 'body', 'budget_type'],
			['budget_product_sku', 'body', 'budget_product_sku'],
			['user', 'body', 'user'],
			['expires_at', 'body', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				budget_amount: {
					type: 'integer',
					description:
						'The budget amount in whole dollars. For license-based products, this represents the number of licenses.',
				},
				prevent_further_usage: {
					type: 'boolean',
					description:
						'Whether to prevent additional spending once the budget is exceeded. Set to `false` for an alerting-only budget, including user-level scopes.',
				},
				budget_alerting: {
					type: 'object',
					properties: {
						will_alert: {
							type: 'boolean',
							description:
								'Whether alerts are enabled for this budget. Rejected for user-scope as alerting is always disabled for them.',
						},
						alert_recipients: {
							type: 'array',
							description:
								'Array of user login names who will receive alerts. Rejected for user-scope as alerting is always disabled for them.',
							items: { type: 'string' },
						},
					},
				},
				budget_scope: {
					type: 'string',
					description:
						'The scope of the budget for this organization. - `organization`: Apply the budget to the organization. - `repository`: Apply the budget to a specific repository in the organization. - `multi_user_customer`: Apply a universal budget to all users in the organization. - `user`: Apply the budget to a single user in the organization. `user` and `multi_user_customer` scopes are only supported when `budget_product_sku` is `ai_credits` or `premium_requests`.',
					enum: ['organization', 'repository', 'multi_user_customer', 'user'],
				},
				budget_entity_name: {
					type: 'string',
					description:
						'The entity to apply the budget to. The expected value depends on `budget_scope`. - `repository`: The repository name, or `owner/repo`. - `organization`, `multi_user_customer`, and `user`: Not used. For `user`, set the `user` field instead.',
				},
				budget_type: {
					description:
						'The type of pricing model used by the budget. Determines how `budget_product_sku` is interpreted. - `BundlePricing`: Covers all AI credit SKUs. Set `budget_product_sku` to `ai_credits`. - `ProductPricing`: Covers all SKUs that belong to a product. Set `budget_product_sku` to a product such as `actions` or `packages`. - `SkuPricing`: Covers a single, specific SKU. Set `budget_product_sku` to a SKU such as `actions_linux`.',
					oneOf: [
						{ type: 'string', enum: ['BundlePricing'] },
						{ type: 'string', enum: ['ProductPricing'] },
						{ type: 'string', enum: ['SkuPricing'] },
					],
				},
				budget_product_sku: {
					type: 'string',
					description:
						'A single product or SKU that will be covered in the budget',
				},
				user: {
					type: 'string',
					description:
						'The username of the user for `user` scope budgets. This field is required when `budget_scope` is `user`.',
				},
				expires_at: {
					type: 'string',
					format: 'date',
					description:
						'The date the budget will expire in `YYYY-MM-DD` format. Only dates in the future are accepted. If not provided, the budget will not expire. Only supported for budgets with `budget_scope` of `user`',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'create-budget' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.deleteBudgetOrg': () => ({
		id: 'billing.deleteBudgetOrg',
		method: 'DELETE',
		path: '/organizations/{org}/settings/billing/budgets/{budget_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['budget_id', 'path', 'budget_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				budget_id: {
					type: 'string',
					description: 'The ID corresponding to the budget.',
				},
			},
			required: ['budget_id', 'org'],
		},
		output: { $ref: 'delete-budget' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getAllBudgetsOrg': () => ({
		id: 'billing.getAllBudgetsOrg',
		method: 'GET',
		path: '/organizations/{org}/settings/billing/budgets',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['scope', 'query', 'scope'],
			['user', 'query', 'user'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				page: {
					type: 'integer',
					description: 'The page number of the results to fetch.',
				},
				per_page: {
					type: 'integer',
					description: 'The number of results per page (max 100).',
				},
				scope: {
					type: 'string',
					enum: [
						'enterprise',
						'organization',
						'repository',
						'cost_center',
						'multi_user_customer',
						'user',
					],
					description:
						'Filter budgets by scope type. - `organization`: Budgets scoped to the organization. - `repository`: Budgets scoped to a repository. - `multi_user_customer`: Universal budgets that apply to all users in the organization. - `user`: Budgets scoped to an individual user.',
				},
				user: {
					type: 'string',
					description:
						'Filter consumed amount details for budgets by the specified user login.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'get_all_budgets' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getBudgetOrg': () => ({
		id: 'billing.getBudgetOrg',
		method: 'GET',
		path: '/organizations/{org}/settings/billing/budgets/{budget_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['budget_id', 'path', 'budget_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				budget_id: {
					type: 'string',
					description: 'The ID corresponding to the budget.',
				},
			},
			required: ['budget_id', 'org'],
		},
		output: { $ref: 'get-budget' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getGithubBillingAiCreditUsageReportOrg': () => ({
		id: 'billing.getGithubBillingAiCreditUsageReportOrg',
		method: 'GET',
		path: '/organizations/{org}/settings/billing/ai_credit/usage',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['day', 'query', 'day'],
			['user', 'query', 'user'],
			['model', 'query', 'model'],
			['product', 'query', 'product'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				year: {
					type: 'integer',
					description:
						'If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year.',
				},
				month: {
					type: 'integer',
					description:
						'If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used.',
				},
				day: {
					type: 'integer',
					description:
						'If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used.',
				},
				user: {
					type: 'string',
					description:
						'The user name to query usage for. The name is not case sensitive.',
				},
				model: {
					type: 'string',
					description:
						'The model name to query usage for. The name is not case sensitive.',
				},
				product: {
					type: 'string',
					description:
						'The product name to query usage for. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'billing-ai-credit-usage-report-org' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getGithubBillingAiCreditUsageReportUser': () => ({
		id: 'billing.getGithubBillingAiCreditUsageReportUser',
		method: 'GET',
		path: '/users/{username}/settings/billing/ai_credit/usage',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['day', 'query', 'day'],
			['model', 'query', 'model'],
			['product', 'query', 'product'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				year: {
					type: 'integer',
					description:
						'If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year.',
				},
				month: {
					type: 'integer',
					description:
						'If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used.',
				},
				day: {
					type: 'integer',
					description:
						'If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used.',
				},
				model: {
					type: 'string',
					description:
						'The model name to query usage for. The name is not case sensitive.',
				},
				product: {
					type: 'string',
					description:
						'The product name to query usage for. The name is not case sensitive.',
				},
			},
			required: ['username'],
		},
		output: { $ref: 'billing-ai-credit-usage-report-user' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getGithubBillingPremiumRequestUsageReportOrg': () => ({
		id: 'billing.getGithubBillingPremiumRequestUsageReportOrg',
		method: 'GET',
		path: '/organizations/{org}/settings/billing/premium_request/usage',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['day', 'query', 'day'],
			['user', 'query', 'user'],
			['model', 'query', 'model'],
			['product', 'query', 'product'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				year: {
					type: 'integer',
					description:
						'If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year.',
				},
				month: {
					type: 'integer',
					description:
						'If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used.',
				},
				day: {
					type: 'integer',
					description:
						'If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used.',
				},
				user: {
					type: 'string',
					description:
						'The user name to query usage for. The name is not case sensitive.',
				},
				model: {
					type: 'string',
					description:
						'The model name to query usage for. The name is not case sensitive.',
				},
				product: {
					type: 'string',
					description:
						'The product name to query usage for. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'billing-premium-request-usage-report-org' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getGithubBillingPremiumRequestUsageReportUser': () => ({
		id: 'billing.getGithubBillingPremiumRequestUsageReportUser',
		method: 'GET',
		path: '/users/{username}/settings/billing/premium_request/usage',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['day', 'query', 'day'],
			['model', 'query', 'model'],
			['product', 'query', 'product'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				year: {
					type: 'integer',
					description:
						'If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year.',
				},
				month: {
					type: 'integer',
					description:
						'If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used.',
				},
				day: {
					type: 'integer',
					description:
						'If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used.',
				},
				model: {
					type: 'string',
					description:
						'The model name to query usage for. The name is not case sensitive.',
				},
				product: {
					type: 'string',
					description:
						'The product name to query usage for. The name is not case sensitive.',
				},
			},
			required: ['username'],
		},
		output: { $ref: 'billing-premium-request-usage-report-user' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getGithubBillingUsageReportOrg': () => ({
		id: 'billing.getGithubBillingUsageReportOrg',
		method: 'GET',
		path: '/organizations/{org}/settings/billing/usage',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				year: {
					type: 'integer',
					description:
						'If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year.',
				},
				month: {
					type: 'integer',
					description:
						'If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. If no year is specified the default `year` is used.',
				},
				day: {
					type: 'integer',
					description:
						'If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'billing-usage-report' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getGithubBillingUsageReportUser': () => ({
		id: 'billing.getGithubBillingUsageReportUser',
		method: 'GET',
		path: '/users/{username}/settings/billing/usage',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				year: {
					type: 'integer',
					description:
						'If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year.',
				},
				month: {
					type: 'integer',
					description:
						'If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. If no year is specified the default `year` is used.',
				},
				day: {
					type: 'integer',
					description:
						'If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used.',
				},
			},
			required: ['username'],
		},
		output: { $ref: 'billing-usage-report-user' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getGithubBillingUsageSummaryReportOrg': () => ({
		id: 'billing.getGithubBillingUsageSummaryReportOrg',
		method: 'GET',
		path: '/organizations/{org}/settings/billing/usage/summary',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['day', 'query', 'day'],
			['repository', 'query', 'repository'],
			['product', 'query', 'product'],
			['sku', 'query', 'sku'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				year: {
					type: 'integer',
					description:
						'If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year.',
				},
				month: {
					type: 'integer',
					description:
						'If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used.',
				},
				day: {
					type: 'integer',
					description:
						'If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used.',
				},
				repository: {
					type: 'string',
					description:
						'The repository name to query for usage in the format owner/repository.',
				},
				product: {
					type: 'string',
					description:
						'The product name to query usage for. The name is not case sensitive.',
				},
				sku: { type: 'string', description: 'The SKU to query for usage.' },
			},
			required: ['org'],
		},
		output: { $ref: 'billing-usage-summary-report-org' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.getGithubBillingUsageSummaryReportUser': () => ({
		id: 'billing.getGithubBillingUsageSummaryReportUser',
		method: 'GET',
		path: '/users/{username}/settings/billing/usage/summary',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['year', 'query', 'year'],
			['month', 'query', 'month'],
			['day', 'query', 'day'],
			['repository', 'query', 'repository'],
			['product', 'query', 'product'],
			['sku', 'query', 'sku'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				year: {
					type: 'integer',
					description:
						'If specified, only return results for a single year. The value of `year` is an integer with four digits representing a year. For example, `2025`. Default value is the current year.',
				},
				month: {
					type: 'integer',
					description:
						'If specified, only return results for a single month. The value of `month` is an integer between `1` and `12`. Default value is the current month. If no year is specified the default `year` is used.',
				},
				day: {
					type: 'integer',
					description:
						'If specified, only return results for a single day. The value of `day` is an integer between `1` and `31`. If no `year` or `month` is specified, the default `year` and `month` are used.',
				},
				repository: {
					type: 'string',
					description:
						'The repository name to query for usage in the format owner/repository.',
				},
				product: {
					type: 'string',
					description:
						'The product name to query usage for. The name is not case sensitive.',
				},
				sku: { type: 'string', description: 'The SKU to query for usage.' },
			},
			required: ['username'],
		},
		output: { $ref: 'billing-usage-summary-report-user' },
		empty: false,
		bodyAlternatives: [],
	}),
	'billing.updateBudgetOrg': () => ({
		id: 'billing.updateBudgetOrg',
		method: 'PATCH',
		path: '/organizations/{org}/settings/billing/budgets/{budget_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['budget_id', 'path', 'budget_id'],
			['budget_amount', 'body', 'budget_amount'],
			['prevent_further_usage', 'body', 'prevent_further_usage'],
			['budget_alerting', 'body', 'budget_alerting'],
			['expires_at', 'body', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				budget_id: {
					type: 'string',
					description: 'The ID corresponding to the budget.',
				},
				budget_amount: {
					type: 'integer',
					description:
						'The budget amount in whole dollars. For license-based products, this represents the number of licenses.',
				},
				prevent_further_usage: {
					type: 'boolean',
					description:
						'Whether to prevent additional spending once the budget is exceeded. Set to `false` for an alerting-only budget, including user-level scopes.',
				},
				budget_alerting: {
					type: 'object',
					properties: {
						will_alert: {
							type: 'boolean',
							description:
								'Whether alerts are enabled for this budget. Ignored for user-scopes as alerting is always disabled for them.',
						},
						alert_recipients: {
							type: 'array',
							description:
								'Array of user login names who will receive alerts. Ignored for user-scopes as alerting is always disabled for them.',
							items: { type: 'string' },
						},
					},
				},
				expires_at: {
					description:
						'The date the budget will expire in `YYYY-MM-DD` format. Only dates in the future are accepted. If not set, the budget will not expire. Setting to `null` or `0` will remove the expiration date from a budget if set. Only supported for existing user-scoped budgets.',
					oneOf: [
						{ type: 'string', format: 'date', nullable: true },
						{ type: 'integer', enum: [0] },
					],
				},
			},
			required: ['budget_id', 'org'],
		},
		output: { $ref: 'update-budget' },
		empty: false,
		bodyAlternatives: [],
	}),
	'campaigns.createCampaign': () => ({
		id: 'campaigns.createCampaign',
		method: 'POST',
		path: '/orgs/{org}/campaigns',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['managers', 'body', 'managers'],
			['team_managers', 'body', 'team_managers'],
			['ends_at', 'body', 'ends_at'],
			['contact_link', 'body', 'contact_link'],
			['code_scanning_alerts', 'body', 'code_scanning_alerts'],
			['generate_issues', 'body', 'generate_issues'],
			['secret_scanning_alerts', 'body', 'secret_scanning_alerts'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: {
					type: 'string',
					description: 'The name of the campaign',
					minLength: 1,
					maxLength: 50,
				},
				description: {
					type: 'string',
					description: 'A description for the campaign',
					minLength: 1,
					maxLength: 255,
				},
				managers: {
					type: 'array',
					description:
						'The logins of the users to set as the campaign managers. At this time, only a single manager can be supplied.',
					maxItems: 10,
					items: { type: 'string', description: 'The login of each manager' },
				},
				team_managers: {
					type: 'array',
					description:
						'The slugs of the teams to set as the campaign managers.',
					maxItems: 10,
					items: { type: 'string', description: 'The slug of each team' },
				},
				ends_at: {
					type: 'string',
					format: 'date-time',
					description:
						'The end date and time of the campaign. The date must be in the future.',
				},
				contact_link: {
					type: 'string',
					format: 'uri',
					nullable: true,
					description: 'The contact link of the campaign. Must be a URI.',
				},
				code_scanning_alerts: {
					type: 'array',
					nullable: true,
					description: 'The code scanning alerts to include in this campaign',
					minItems: 1,
					items: {
						type: 'object',
						required: ['repository_id', 'alert_numbers'],
						additionalProperties: false,
						properties: {
							repository_id: {
								type: 'integer',
								description: 'The repository id',
							},
							alert_numbers: {
								type: 'array',
								description: 'The alert numbers',
								minItems: 1,
								items: { type: 'integer' },
							},
						},
					},
				},
				generate_issues: {
					type: 'boolean',
					description:
						'If true, will automatically generate issues for the campaign. The default is false.',
				},
				secret_scanning_alerts: {
					description:
						'Not described in the REST description; GitHub checks its value.',
				},
			},
			required: ['description', 'ends_at', 'name', 'org'],
		},
		output: { $ref: 'campaign-summary' },
		empty: false,
		bodyAlternatives: [['code_scanning_alerts'], ['secret_scanning_alerts']],
	}),
	'campaigns.deleteCampaign': () => ({
		id: 'campaigns.deleteCampaign',
		method: 'DELETE',
		path: '/orgs/{org}/campaigns/{campaign_number}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['campaign_number', 'path', 'campaign_number'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				campaign_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The campaign number.',
				},
			},
			required: ['campaign_number', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'campaigns.getCampaignSummary': () => ({
		id: 'campaigns.getCampaignSummary',
		method: 'GET',
		path: '/orgs/{org}/campaigns/{campaign_number}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['campaign_number', 'path', 'campaign_number'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				campaign_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The campaign number.',
				},
			},
			required: ['campaign_number', 'org'],
		},
		output: { $ref: 'campaign-summary' },
		empty: false,
		bodyAlternatives: [],
	}),
	'campaigns.listOrgCampaigns': () => ({
		id: 'campaigns.listOrgCampaigns',
		method: 'GET',
		path: '/orgs/{org}/campaigns',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['direction', 'query', 'direction'],
			['state', 'query', 'state'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				state: {
					$ref: 'campaign-state',
					description:
						'If specified, only campaigns with this state will be returned.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'ends_at', 'published'],
					description: 'The property by which to sort the results.',
				},
			},
			required: ['org'],
		},
		output: { type: 'array', items: { $ref: 'campaign-summary' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'campaigns.updateCampaign': () => ({
		id: 'campaigns.updateCampaign',
		method: 'PATCH',
		path: '/orgs/{org}/campaigns/{campaign_number}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['campaign_number', 'path', 'campaign_number'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['managers', 'body', 'managers'],
			['team_managers', 'body', 'team_managers'],
			['ends_at', 'body', 'ends_at'],
			['contact_link', 'body', 'contact_link'],
			['state', 'body', 'state'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				campaign_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The campaign number.',
				},
				name: {
					type: 'string',
					description: 'The name of the campaign',
					minLength: 1,
					maxLength: 50,
				},
				description: {
					type: 'string',
					description: 'A description for the campaign',
					minLength: 1,
					maxLength: 255,
				},
				managers: {
					type: 'array',
					description:
						'The logins of the users to set as the campaign managers. At this time, only a single manager can be supplied.',
					maxItems: 10,
					items: { type: 'string' },
				},
				team_managers: {
					type: 'array',
					description:
						'The slugs of the teams to set as the campaign managers.',
					maxItems: 10,
					items: { type: 'string', description: 'The slug of each team' },
				},
				ends_at: {
					type: 'string',
					format: 'date-time',
					description:
						"The end date and time of the campaign, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
				},
				contact_link: {
					type: 'string',
					format: 'uri',
					nullable: true,
					description: 'The contact link of the campaign. Must be a URI.',
				},
				state: { $ref: 'campaign-state' },
			},
			required: ['campaign_number', 'org'],
		},
		output: { $ref: 'campaign-summary' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.create': () => ({
		id: 'checks.create',
		method: 'POST',
		path: '/repos/{owner}/{repo}/check-runs',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'body', 'name'],
			['head_sha', 'body', 'head_sha'],
			['details_url', 'body', 'details_url'],
			['external_id', 'body', 'external_id'],
			['status', 'body', 'status'],
			['started_at', 'body', 'started_at'],
			['conclusion', 'body', 'conclusion'],
			['completed_at', 'body', 'completed_at'],
			['output', 'body', 'output'],
			['actions', 'body', 'actions'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				name: {
					type: 'string',
					description: 'The name of the check. For example, "code-coverage".',
				},
				head_sha: { type: 'string', description: 'The SHA of the commit.' },
				details_url: {
					type: 'string',
					description:
						"The URL of the integrator's site that has the full details of the check. If the integrator does not provide this, then the homepage of the GitHub app is used.",
				},
				external_id: {
					type: 'string',
					description: "A reference for the run on the integrator's system.",
				},
				status: {
					anyOf: [
						{
							type: 'string',
							description:
								'The current status of the check run. Only GitHub Actions can set a status of `waiting`, `pending`, or `requested`.',
							enum: [
								'queued',
								'in_progress',
								'completed',
								'waiting',
								'requested',
								'pending',
							],
						},
						{ enum: ['completed'] },
						{ enum: ['queued', 'in_progress'] },
					],
				},
				started_at: {
					type: 'string',
					format: 'date-time',
					description:
						'The time that the check run began. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				conclusion: {
					type: 'string',
					description:
						'**Required if you provide `completed_at` or a `status` of `completed`**. The final conclusion of the check. **Note:** Providing `conclusion` will automatically set the `status` parameter to `completed`. You cannot change a check run conclusion to `stale`, only GitHub can set this.',
					enum: [
						'action_required',
						'cancelled',
						'failure',
						'neutral',
						'success',
						'skipped',
						'stale',
						'timed_out',
					],
				},
				completed_at: {
					type: 'string',
					format: 'date-time',
					description:
						'The time the check completed. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				output: {
					type: 'object',
					description:
						'Check runs can accept a variety of data in the `output` object, including a `title` and `summary` and can optionally provide descriptive details about the run.',
					required: ['title', 'summary'],
					properties: {
						title: {
							type: 'string',
							description: 'The title of the check run.',
						},
						summary: {
							type: 'string',
							description:
								'The summary of the check run. This parameter supports Markdown. **Maximum length**: 65535 characters.',
							maxLength: 65535,
						},
						text: {
							type: 'string',
							description:
								'The details of the check run. This parameter supports Markdown. **Maximum length**: 65535 characters.',
							maxLength: 65535,
						},
						annotations: {
							type: 'array',
							description:
								'Adds information from your analysis to specific lines of code. Annotations are visible on GitHub in the **Checks** and **Files changed** tab of the pull request. The Checks API limits the number of annotations to a maximum of 50 per API request. To create more than 50 annotations, you have to make multiple requests to the [Update a check run](https://docs.github.com/rest/checks/runs#update-a-check-run) endpoint. Each time you update the check run, annotations are appended to the list of annotations that already exist for the check run. GitHub Actions are limited to 10 warning annotations...',
							maxItems: 50,
							items: {
								type: 'object',
								required: [
									'path',
									'start_line',
									'end_line',
									'annotation_level',
									'message',
								],
								properties: {
									path: {
										type: 'string',
										description:
											'The path of the file to add an annotation to. For example, `assets/css/main.css`.',
									},
									start_line: {
										type: 'integer',
										description:
											'The start line of the annotation. Line numbers start at 1.',
									},
									end_line: {
										type: 'integer',
										description: 'The end line of the annotation.',
									},
									start_column: {
										type: 'integer',
										description:
											'The start column of the annotation. Annotations only support `start_column` and `end_column` on the same line. Omit this parameter if `start_line` and `end_line` have different values. Column numbers start at 1.',
									},
									end_column: {
										type: 'integer',
										description:
											'The end column of the annotation. Annotations only support `start_column` and `end_column` on the same line. Omit this parameter if `start_line` and `end_line` have different values.',
									},
									annotation_level: {
										type: 'string',
										description: 'The level of the annotation.',
										enum: ['notice', 'warning', 'failure'],
									},
									message: {
										type: 'string',
										description:
											'A short description of the feedback for these lines of code. The maximum size is 64 KB.',
									},
									title: {
										type: 'string',
										description:
											'The title that represents the annotation. The maximum size is 255 characters.',
									},
									raw_details: {
										type: 'string',
										description:
											'Details about this annotation. The maximum size is 64 KB.',
									},
								},
							},
						},
						images: {
							type: 'array',
							description:
								'Adds images to the output displayed in the GitHub pull request UI.',
							items: {
								type: 'object',
								required: ['alt', 'image_url'],
								properties: {
									alt: {
										type: 'string',
										description: 'The alternative text for the image.',
									},
									image_url: {
										type: 'string',
										description: 'The full URL of the image.',
									},
									caption: {
										type: 'string',
										description: 'A short image description.',
									},
								},
							},
						},
					},
				},
				actions: {
					type: 'array',
					description:
						'Displays a button on GitHub that can be clicked to alert your app to do additional tasks. For example, a code linting app can display a button that automatically fixes detected errors. The button created in this object is displayed after the check run completes. When a user clicks the button, GitHub sends the [`check_run.requested_action` webhook](https://docs.github.com/webhooks/event-payloads/#check_run) to your app. Each action includes a `label`, `identifier` and `description`. A maximum of three actions are accepted. To learn more about check runs and requested actions, see "[Check...',
					maxItems: 3,
					items: {
						type: 'object',
						required: ['label', 'description', 'identifier'],
						properties: {
							label: {
								type: 'string',
								description:
									'The text to be displayed on a button in the web UI. The maximum size is 20 characters.',
								maxLength: 20,
							},
							description: {
								type: 'string',
								description:
									'A short explanation of what this action would do. The maximum size is 40 characters.',
								maxLength: 40,
							},
							identifier: {
								type: 'string',
								description:
									"A reference for the action on the integrator's system. The maximum size is 20 characters.",
								maxLength: 20,
							},
						},
					},
				},
			},
			required: ['head_sha', 'name', 'owner', 'repo'],
		},
		output: { $ref: 'check-run' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.createSuite': () => ({
		id: 'checks.createSuite',
		method: 'POST',
		path: '/repos/{owner}/{repo}/check-suites',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['head_sha', 'body', 'head_sha'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				head_sha: {
					type: 'string',
					description: 'The sha of the head commit.',
				},
			},
			required: ['head_sha', 'owner', 'repo'],
		},
		output: { $ref: 'check-suite' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.get': () => ({
		id: 'checks.get',
		method: 'GET',
		path: '/repos/{owner}/{repo}/check-runs/{check_run_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['check_run_id', 'path', 'check_run_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				check_run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the check run.',
				},
			},
			required: ['check_run_id', 'owner', 'repo'],
		},
		output: { $ref: 'check-run' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.getSuite': () => ({
		id: 'checks.getSuite',
		method: 'GET',
		path: '/repos/{owner}/{repo}/check-suites/{check_suite_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['check_suite_id', 'path', 'check_suite_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				check_suite_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the check suite.',
				},
			},
			required: ['check_suite_id', 'owner', 'repo'],
		},
		output: { $ref: 'check-suite' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.listAnnotations': () => ({
		id: 'checks.listAnnotations',
		method: 'GET',
		path: '/repos/{owner}/{repo}/check-runs/{check_run_id}/annotations',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['check_run_id', 'path', 'check_run_id'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				check_run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the check run.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['check_run_id', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'check-annotation' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.listForRef': () => ({
		id: 'checks.listForRef',
		method: 'GET',
		path: '/repos/{owner}/{repo}/commits/{ref}/check-runs',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'path', 'ref'],
			['check_name', 'query', 'check_name'],
			['status', 'query', 'status'],
			['filter', 'query', 'filter'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['app_id', 'query', 'app_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				ref: {
					type: 'string',
					description:
						'The commit reference. Can be a commit SHA, branch name (`heads/BRANCH_NAME`), or tag name (`tags/TAG_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
				},
				check_name: {
					type: 'string',
					description: 'Returns check runs with the specified `name`.',
				},
				status: {
					type: 'string',
					enum: ['queued', 'in_progress', 'completed'],
					description: 'Returns check runs with the specified `status`.',
				},
				filter: {
					type: 'string',
					enum: ['latest', 'all'],
					description:
						'Filters check runs by their `completed_at` timestamp. `latest` returns the most recent check runs.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				app_id: { type: 'integer' },
			},
			required: ['owner', 'ref', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'check_runs'],
			properties: {
				total_count: { type: 'integer' },
				check_runs: { type: 'array', items: { $ref: 'check-run' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.listForSuite': () => ({
		id: 'checks.listForSuite',
		method: 'GET',
		path: '/repos/{owner}/{repo}/check-suites/{check_suite_id}/check-runs',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['check_suite_id', 'path', 'check_suite_id'],
			['check_name', 'query', 'check_name'],
			['status', 'query', 'status'],
			['filter', 'query', 'filter'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				check_suite_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the check suite.',
				},
				check_name: {
					type: 'string',
					description: 'Returns check runs with the specified `name`.',
				},
				status: {
					type: 'string',
					enum: ['queued', 'in_progress', 'completed'],
					description: 'Returns check runs with the specified `status`.',
				},
				filter: {
					type: 'string',
					enum: ['latest', 'all'],
					description:
						'Filters check runs by their `completed_at` timestamp. `latest` returns the most recent check runs.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['check_suite_id', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'check_runs'],
			properties: {
				total_count: { type: 'integer' },
				check_runs: { type: 'array', items: { $ref: 'check-run' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.listSuitesForRef': () => ({
		id: 'checks.listSuitesForRef',
		method: 'GET',
		path: '/repos/{owner}/{repo}/commits/{ref}/check-suites',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'path', 'ref'],
			['app_id', 'query', 'app_id'],
			['check_name', 'query', 'check_name'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				ref: {
					type: 'string',
					description:
						'The commit reference. Can be a commit SHA, branch name (`heads/BRANCH_NAME`), or tag name (`tags/TAG_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
				},
				app_id: {
					type: 'integer',
					description: 'Filters check suites by GitHub App `id`.',
				},
				check_name: {
					type: 'string',
					description: 'Returns check runs with the specified `name`.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'ref', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'check_suites'],
			properties: {
				total_count: { type: 'integer' },
				check_suites: { type: 'array', items: { $ref: 'check-suite' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.rerequestRun': () => ({
		id: 'checks.rerequestRun',
		method: 'POST',
		path: '/repos/{owner}/{repo}/check-runs/{check_run_id}/rerequest',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['check_run_id', 'path', 'check_run_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				check_run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the check run.',
				},
			},
			required: ['check_run_id', 'owner', 'repo'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.rerequestSuite': () => ({
		id: 'checks.rerequestSuite',
		method: 'POST',
		path: '/repos/{owner}/{repo}/check-suites/{check_suite_id}/rerequest',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['check_suite_id', 'path', 'check_suite_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				check_suite_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the check suite.',
				},
			},
			required: ['check_suite_id', 'owner', 'repo'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.setSuitesPreferences': () => ({
		id: 'checks.setSuitesPreferences',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/check-suites/preferences',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['auto_trigger_checks', 'body', 'auto_trigger_checks'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				auto_trigger_checks: {
					type: 'array',
					description:
						'Enables or disables automatic creation of CheckSuite events upon pushes to the repository. Enabled by default.',
					items: {
						type: 'object',
						required: ['app_id', 'setting'],
						properties: {
							app_id: {
								type: 'integer',
								description: 'The `id` of the GitHub App.',
							},
							setting: {
								type: 'boolean',
								description:
									'Set to `true` to enable automatic creation of CheckSuite events upon pushes to the repository, or `false` to disable them.',
							},
						},
					},
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'check-suite-preference' },
		empty: false,
		bodyAlternatives: [],
	}),
	'checks.update': () => ({
		id: 'checks.update',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/check-runs/{check_run_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['check_run_id', 'path', 'check_run_id'],
			['name', 'body', 'name'],
			['details_url', 'body', 'details_url'],
			['external_id', 'body', 'external_id'],
			['started_at', 'body', 'started_at'],
			['status', 'body', 'status'],
			['conclusion', 'body', 'conclusion'],
			['completed_at', 'body', 'completed_at'],
			['output', 'body', 'output'],
			['actions', 'body', 'actions'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				check_run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the check run.',
				},
				name: {
					type: 'string',
					description: 'The name of the check. For example, "code-coverage".',
				},
				details_url: {
					type: 'string',
					description:
						"The URL of the integrator's site that has the full details of the check.",
				},
				external_id: {
					type: 'string',
					description: "A reference for the run on the integrator's system.",
				},
				started_at: {
					type: 'string',
					format: 'date-time',
					description:
						'This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				status: {
					anyOf: [
						{
							type: 'string',
							description:
								'The current status of the check run. Only GitHub Actions can set a status of `waiting`, `pending`, or `requested`.',
							enum: [
								'queued',
								'in_progress',
								'completed',
								'waiting',
								'requested',
								'pending',
							],
						},
						{ enum: ['completed'] },
						{ enum: ['queued', 'in_progress'] },
					],
				},
				conclusion: {
					type: 'string',
					description:
						'**Required if you provide `completed_at` or a `status` of `completed`**. The final conclusion of the check. **Note:** Providing `conclusion` will automatically set the `status` parameter to `completed`. You cannot change a check run conclusion to `stale`, only GitHub can set this.',
					enum: [
						'action_required',
						'cancelled',
						'failure',
						'neutral',
						'success',
						'skipped',
						'stale',
						'timed_out',
					],
				},
				completed_at: {
					type: 'string',
					format: 'date-time',
					description:
						'The time the check completed. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				output: {
					type: 'object',
					description:
						'Check runs can accept a variety of data in the `output` object, including a `title` and `summary` and can optionally provide descriptive details about the run.',
					required: ['summary'],
					properties: {
						title: { type: 'string', description: '**Required**.' },
						summary: {
							type: 'string',
							description: 'Can contain Markdown.',
							maxLength: 65535,
						},
						text: {
							type: 'string',
							description: 'Can contain Markdown.',
							maxLength: 65535,
						},
						annotations: {
							type: 'array',
							description:
								"Adds information from your analysis to specific lines of code. Annotations are visible in GitHub's pull request UI. Annotations are visible in GitHub's pull request UI. The Checks API limits the number of annotations to a maximum of 50 per API request. To create more than 50 annotations, you have to make multiple requests to the [Update a check run](https://docs.github.com/rest/checks/runs#update-a-check-run) endpoint. Each time you update the check run, annotations are appended to the list of annotations that already exist for the check run. GitHub Actions are limited to 10 warning...",
							maxItems: 50,
							items: {
								type: 'object',
								required: [
									'path',
									'start_line',
									'end_line',
									'annotation_level',
									'message',
								],
								properties: {
									path: {
										type: 'string',
										description:
											'The path of the file to add an annotation to. For example, `assets/css/main.css`.',
									},
									start_line: {
										type: 'integer',
										description:
											'The start line of the annotation. Line numbers start at 1.',
									},
									end_line: {
										type: 'integer',
										description: 'The end line of the annotation.',
									},
									start_column: {
										type: 'integer',
										description:
											'The start column of the annotation. Annotations only support `start_column` and `end_column` on the same line. Omit this parameter if `start_line` and `end_line` have different values. Column numbers start at 1.',
									},
									end_column: {
										type: 'integer',
										description:
											'The end column of the annotation. Annotations only support `start_column` and `end_column` on the same line. Omit this parameter if `start_line` and `end_line` have different values.',
									},
									annotation_level: {
										type: 'string',
										description: 'The level of the annotation.',
										enum: ['notice', 'warning', 'failure'],
									},
									message: {
										type: 'string',
										description:
											'A short description of the feedback for these lines of code. The maximum size is 64 KB.',
									},
									title: {
										type: 'string',
										description:
											'The title that represents the annotation. The maximum size is 255 characters.',
									},
									raw_details: {
										type: 'string',
										description:
											'Details about this annotation. The maximum size is 64 KB.',
									},
								},
							},
						},
						images: {
							type: 'array',
							description:
								'Adds images to the output displayed in the GitHub pull request UI.',
							items: {
								type: 'object',
								required: ['alt', 'image_url'],
								properties: {
									alt: {
										type: 'string',
										description: 'The alternative text for the image.',
									},
									image_url: {
										type: 'string',
										description: 'The full URL of the image.',
									},
									caption: {
										type: 'string',
										description: 'A short image description.',
									},
								},
							},
						},
					},
				},
				actions: {
					type: 'array',
					description:
						'Possible further actions the integrator can perform, which a user may trigger. Each action includes a `label`, `identifier` and `description`. A maximum of three actions are accepted. To learn more about check runs and requested actions, see "[Check runs and requested actions](https://docs.github.com/rest/guides/using-the-rest-api-to-interact-with-checks#check-runs-and-requested-actions)."',
					maxItems: 3,
					items: {
						type: 'object',
						required: ['label', 'description', 'identifier'],
						properties: {
							label: {
								type: 'string',
								description:
									'The text to be displayed on a button in the web UI. The maximum size is 20 characters.',
								maxLength: 20,
							},
							description: {
								type: 'string',
								description:
									'A short explanation of what this action would do. The maximum size is 40 characters.',
								maxLength: 40,
							},
							identifier: {
								type: 'string',
								description:
									"A reference for the action on the integrator's system. The maximum size is 20 characters.",
								maxLength: 20,
							},
						},
					},
				},
			},
			required: ['check_run_id', 'owner', 'repo'],
		},
		output: { $ref: 'check-run' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeQuality.getFinding': () => ({
		id: 'codeQuality.getFinding',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-quality/findings/{finding_number}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['finding_number', 'path', 'finding_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				finding_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies a finding.',
				},
			},
			required: ['finding_number', 'owner', 'repo'],
		},
		output: { $ref: 'code-quality-finding' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeQuality.getSetup': () => ({
		id: 'codeQuality.getSetup',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-quality/setup',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'code-quality-setup' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeQuality.listFindingsForRepo': () => ({
		id: 'codeQuality.listFindingsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-quality/findings',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['direction', 'query', 'direction'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['state', 'query', 'state'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				state: {
					type: 'string',
					enum: ['open', 'dismissed'],
					description:
						'If specified, only code quality findings with this state will be returned.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'code-quality-finding' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeQuality.updateSetup': () => ({
		id: 'codeQuality.updateSetup',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/code-quality/setup',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['state', 'body', 'state'],
			['runner_type', 'body', 'runner_type'],
			['runner_label', 'body', 'runner_label'],
			['languages', 'body', 'languages'],
			['ai_findings_option', 'body', 'ai_findings_option'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				state: {
					type: 'string',
					description: 'The desired state of code quality setup.',
					enum: ['configured', 'not-configured'],
				},
				runner_type: {
					type: 'string',
					description: 'Runner type to be used.',
					enum: ['standard', 'labeled'],
				},
				runner_label: {
					type: 'string',
					nullable: true,
					description: 'Runner label to be used if the runner type is labeled.',
				},
				languages: {
					type: 'array',
					description: 'Languages to be analyzed.',
					items: {
						type: 'string',
						enum: [
							'csharp',
							'go',
							'java-kotlin',
							'javascript-typescript',
							'python',
							'ruby',
						],
					},
				},
				ai_findings_option: {
					type: 'string',
					description:
						'Whether AI findings run for Code Quality on this repository.',
					enum: ['disabled', 'on_push'],
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			anyOf: [
				{ $ref: 'empty-object' },
				{ $ref: 'code-quality-setup-update-response' },
			],
		},
		empty: false,
		bodyAlternatives: [
			['state'],
			['runner_type'],
			['runner_label'],
			['languages'],
			['ai_findings_option'],
		],
	}),
	'codeScanning.commitAutofix': () => ({
		id: 'codeScanning.commitAutofix',
		method: 'POST',
		path: '/repos/{owner}/{repo}/code-scanning/alerts/{alert_number}/autofix/commits',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
			['target_ref', 'body', 'target_ref'],
			['message', 'body', 'message'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				alert_number: {
					$ref: 'alert-number',
					description:
						'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
				},
				target_ref: {
					type: 'string',
					description:
						'The Git reference of target branch for the commit. Branch needs to already exist. For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
				},
				message: { type: 'string', description: 'Commit message to be used.' },
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: { $ref: 'code-scanning-autofix-commits-response' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.createAutofix': () => ({
		id: 'codeScanning.createAutofix',
		method: 'POST',
		path: '/repos/{owner}/{repo}/code-scanning/alerts/{alert_number}/autofix',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				alert_number: {
					$ref: 'alert-number',
					description:
						'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
				},
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: { $ref: 'code-scanning-autofix' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.createVariantAnalysis': () => ({
		id: 'codeScanning.createVariantAnalysis',
		method: 'POST',
		path: '/repos/{owner}/{repo}/code-scanning/codeql/variant-analyses',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['language', 'body', 'language'],
			['query_pack', 'body', 'query_pack'],
			['repositories', 'body', 'repositories'],
			['repository_lists', 'body', 'repository_lists'],
			['repository_owners', 'body', 'repository_owners'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				language: { $ref: 'code-scanning-variant-analysis-language' },
				query_pack: {
					type: 'string',
					description:
						'A Base64-encoded tarball containing a CodeQL query and all its dependencies',
				},
				repositories: {
					type: 'array',
					description:
						'List of repository names (in the form `owner/repo-name`) to run the query against. Precisely one property from `repositories`, `repository_lists` and `repository_owners` is required.',
					items: { type: 'string' },
				},
				repository_lists: {
					type: 'array',
					description:
						'List of repository lists to run the query against. Precisely one property from `repositories`, `repository_lists` and `repository_owners` is required.',
					maxItems: 1,
					items: { type: 'string' },
				},
				repository_owners: {
					type: 'array',
					description:
						'List of organization or user names whose repositories the query should be run against. Precisely one property from `repositories`, `repository_lists` and `repository_owners` is required.',
					maxItems: 1,
					items: { type: 'string' },
				},
			},
			required: ['language', 'owner', 'query_pack', 'repo'],
		},
		output: { $ref: 'code-scanning-variant-analysis' },
		empty: false,
		bodyAlternatives: [
			['repositories'],
			['repository_lists'],
			['repository_owners'],
		],
	}),
	'codeScanning.deleteAnalysis': () => ({
		id: 'codeScanning.deleteAnalysis',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/code-scanning/analyses/{analysis_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['analysis_id', 'path', 'analysis_id'],
			['confirm_delete', 'query', 'confirm_delete'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				analysis_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The ID of the analysis, as returned from the `GET /repos/{owner}/{repo}/code-scanning/analyses` operation.',
				},
				confirm_delete: {
					type: 'string',
					nullable: true,
					description:
						"Allow deletion if the specified analysis is the last in a set. If you attempt to delete the final analysis in a set without setting this parameter to `true`, you'll get a 400 response with the message: `Analysis is last of its type and deletion may result in the loss of historical alert data. Please specify confirm_delete.`",
				},
			},
			required: ['analysis_id', 'owner', 'repo'],
		},
		output: { $ref: 'code-scanning-analysis-deletion' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.deleteCodeqlDatabase': () => ({
		id: 'codeScanning.deleteCodeqlDatabase',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/code-scanning/codeql/databases/{language}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['language', 'path', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				language: {
					type: 'string',
					description: 'The language of the CodeQL database.',
				},
			},
			required: ['language', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codeScanning.getAiScanEnablement': () => ({
		id: 'codeScanning.getAiScanEnablement',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/ai-scan',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'code-scanning-ai-scan-enablement' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.getAiScanEnablementForOrg': () => ({
		id: 'codeScanning.getAiScanEnablementForOrg',
		method: 'GET',
		path: '/orgs/{org}/code-scanning/ai-scan',
		request: 'none',
		response: 'json',
		fields: [['org', 'path', 'org']],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'code-scanning-ai-scan-org-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.getAlert': () => ({
		id: 'codeScanning.getAlert',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/alerts/{alert_number}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				alert_number: {
					$ref: 'alert-number',
					description:
						'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
				},
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: { $ref: 'code-scanning-alert' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.getAnalysis': () => ({
		id: 'codeScanning.getAnalysis',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/analyses/{analysis_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['analysis_id', 'path', 'analysis_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				analysis_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The ID of the analysis, as returned from the `GET /repos/{owner}/{repo}/code-scanning/analyses` operation.',
				},
			},
			required: ['analysis_id', 'owner', 'repo'],
		},
		output: { $ref: 'code-scanning-analysis' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.getAutofix': () => ({
		id: 'codeScanning.getAutofix',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/alerts/{alert_number}/autofix',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				alert_number: {
					$ref: 'alert-number',
					description:
						'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
				},
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: { $ref: 'code-scanning-autofix' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.getCodeqlDatabase': () => ({
		id: 'codeScanning.getCodeqlDatabase',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/codeql/databases/{language}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['language', 'path', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				language: {
					type: 'string',
					description: 'The language of the CodeQL database.',
				},
			},
			required: ['language', 'owner', 'repo'],
		},
		output: { $ref: 'code-scanning-codeql-database' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.getDefaultSetup': () => ({
		id: 'codeScanning.getDefaultSetup',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/default-setup',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'code-scanning-default-setup' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.getSarif': () => ({
		id: 'codeScanning.getSarif',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/sarifs/{sarif_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['sarif_id', 'path', 'sarif_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				sarif_id: {
					type: 'string',
					description: 'The SARIF ID obtained after uploading.',
				},
			},
			required: ['owner', 'repo', 'sarif_id'],
		},
		output: { $ref: 'code-scanning-sarifs-status' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.getVariantAnalysis': () => ({
		id: 'codeScanning.getVariantAnalysis',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/codeql/variant-analyses/{codeql_variant_analysis_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['codeql_variant_analysis_id', 'path', 'codeql_variant_analysis_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				codeql_variant_analysis_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the variant analysis.',
				},
			},
			required: ['codeql_variant_analysis_id', 'owner', 'repo'],
		},
		output: { $ref: 'code-scanning-variant-analysis' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.getVariantAnalysisRepoTask': () => ({
		id: 'codeScanning.getVariantAnalysisRepoTask',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/codeql/variant-analyses/{codeql_variant_analysis_id}/repos/{repo_owner}/{repo_name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['codeql_variant_analysis_id', 'path', 'codeql_variant_analysis_id'],
			['repo_owner', 'path', 'repo_owner'],
			['repo_name', 'path', 'repo_name'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description: 'The name of the controller repository.',
				},
				codeql_variant_analysis_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the variant analysis.',
				},
				repo_owner: {
					type: 'string',
					description:
						'The account owner of the variant analysis repository. The name is not case sensitive.',
				},
				repo_name: {
					type: 'string',
					description: 'The name of the variant analysis repository.',
				},
			},
			required: [
				'codeql_variant_analysis_id',
				'owner',
				'repo',
				'repo_name',
				'repo_owner',
			],
		},
		output: { $ref: 'code-scanning-variant-analysis-repo-task' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.listAlertInstances': () => ({
		id: 'codeScanning.listAlertInstances',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/alerts/{alert_number}/instances',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['ref', 'query', 'ref'],
			['pr', 'query', 'pr'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				alert_number: {
					$ref: 'alert-number',
					description:
						'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				ref: {
					$ref: 'code-scanning-ref',
					description:
						'The Git reference for the results you want to list. The `ref` for a branch can be formatted either as `refs/heads/` or simply ``. To reference a pull request use `refs/pull//merge`.',
				},
				pr: {
					type: 'integer',
					description:
						'The number of the pull request for the results you want to list.',
				},
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: {
			type: 'array',
			items: { $ref: 'code-scanning-alert-instance-list' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.listAlertsForOrg': () => ({
		id: 'codeScanning.listAlertsForOrg',
		method: 'GET',
		path: '/orgs/{org}/code-scanning/alerts',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['tool_name', 'query', 'tool_name'],
			['tool_guid', 'query', 'tool_guid'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['direction', 'query', 'direction'],
			['state', 'query', 'state'],
			['sort', 'query', 'sort'],
			['severity', 'query', 'severity'],
			['assignees', 'query', 'assignees'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				tool_name: {
					$ref: 'code-scanning-analysis-tool-name',
					description:
						'The name of a code scanning tool. Only results by this tool will be listed. You can specify the tool by using either `tool_name` or `tool_guid`, but not both.',
				},
				tool_guid: {
					$ref: 'code-scanning-analysis-tool-guid',
					description:
						'The GUID of a code scanning tool. Only results by this tool will be listed. Note that some code scanning tools may not include a GUID in their analysis data. You can specify the tool by using either `tool_guid` or `tool_name`, but not both.',
				},
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				state: {
					$ref: 'code-scanning-alert-state-query',
					description:
						'If specified, only code scanning alerts with this state will be returned.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated'],
					description: 'The property by which to sort the results.',
				},
				severity: {
					$ref: 'code-scanning-alert-severity',
					description:
						'If specified, only code scanning alerts with this severity will be returned.',
				},
				assignees: {
					type: 'string',
					description:
						'Filter alerts by assignees. Provide a comma-separated list of user handles (e.g., `octocat` or `octocat,hubot`). Use `*` to list alerts with at least one assignee or `none` to list alerts with no assignees.',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'array',
			items: { $ref: 'code-scanning-organization-alert-items' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.listAlertsForRepo': () => ({
		id: 'codeScanning.listAlertsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/alerts',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tool_name', 'query', 'tool_name'],
			['tool_guid', 'query', 'tool_guid'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['ref', 'query', 'ref'],
			['pr', 'query', 'pr'],
			['direction', 'query', 'direction'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['sort', 'query', 'sort'],
			['state', 'query', 'state'],
			['severity', 'query', 'severity'],
			['assignees', 'query', 'assignees'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				tool_name: {
					$ref: 'code-scanning-analysis-tool-name',
					description:
						'The name of a code scanning tool. Only results by this tool will be listed. You can specify the tool by using either `tool_name` or `tool_guid`, but not both.',
				},
				tool_guid: {
					$ref: 'code-scanning-analysis-tool-guid',
					description:
						'The GUID of a code scanning tool. Only results by this tool will be listed. Note that some code scanning tools may not include a GUID in their analysis data. You can specify the tool by using either `tool_guid` or `tool_name`, but not both.',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				ref: {
					$ref: 'code-scanning-ref',
					description:
						'The Git reference for the results you want to list. The `ref` for a branch can be formatted either as `refs/heads/` or simply ``. To reference a pull request use `refs/pull//merge`.',
				},
				pr: {
					type: 'integer',
					description:
						'The number of the pull request for the results you want to list.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated'],
					description: 'The property by which to sort the results.',
				},
				state: {
					$ref: 'code-scanning-alert-state-query',
					description:
						'If specified, only code scanning alerts with this state will be returned.',
				},
				severity: {
					$ref: 'code-scanning-alert-severity',
					description:
						'If specified, only code scanning alerts with this severity will be returned.',
				},
				assignees: {
					type: 'string',
					description:
						'Filter alerts by assignees. Provide a comma-separated list of user handles (e.g., `octocat` or `octocat,hubot`). Use `*` to list alerts with at least one assignee or `none` to list alerts with no assignees.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'code-scanning-alert-items' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.listCodeqlDatabases': () => ({
		id: 'codeScanning.listCodeqlDatabases',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/codeql/databases',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'code-scanning-codeql-database' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.listRecentAnalyses': () => ({
		id: 'codeScanning.listRecentAnalyses',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-scanning/analyses',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tool_name', 'query', 'tool_name'],
			['tool_guid', 'query', 'tool_guid'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['pr', 'query', 'pr'],
			['ref', 'query', 'ref'],
			['sarif_id', 'query', 'sarif_id'],
			['direction', 'query', 'direction'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				tool_name: {
					$ref: 'code-scanning-analysis-tool-name',
					description:
						'The name of a code scanning tool. Only results by this tool will be listed. You can specify the tool by using either `tool_name` or `tool_guid`, but not both.',
				},
				tool_guid: {
					$ref: 'code-scanning-analysis-tool-guid',
					description:
						'The GUID of a code scanning tool. Only results by this tool will be listed. Note that some code scanning tools may not include a GUID in their analysis data. You can specify the tool by using either `tool_guid` or `tool_name`, but not both.',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				pr: {
					type: 'integer',
					description:
						'The number of the pull request for the results you want to list.',
				},
				ref: {
					$ref: 'code-scanning-ref',
					description:
						'The Git reference for the analyses you want to list. The `ref` for a branch can be formatted either as `refs/heads/` or simply ``. To reference a pull request use `refs/pull//merge`.',
				},
				sarif_id: {
					$ref: 'code-scanning-analysis-sarif-id',
					description: 'Filter analyses belonging to the same SARIF upload.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				sort: {
					type: 'string',
					enum: ['created'],
					description: 'The property by which to sort the results.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'code-scanning-analysis' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.updateAiScanEnablement': () => ({
		id: 'codeScanning.updateAiScanEnablement',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/code-scanning/ai-scan',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pr_scan', 'body', 'pr_scan'],
			['repository_scan', 'body', 'repository_scan'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				pr_scan: {
					type: 'string',
					description:
						'Whether to enable or disable AI Scan on pull requests for the repository.',
					enum: ['enabled', 'disabled'],
				},
				repository_scan: {
					type: 'string',
					description:
						'Whether to enable or disable the full repository AI Scan for the repository.',
					enum: ['enabled', 'disabled'],
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'code-scanning-ai-scan-enablement' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.updateAiScanEnablementForOrg': () => ({
		id: 'codeScanning.updateAiScanEnablementForOrg',
		method: 'PATCH',
		path: '/orgs/{org}/code-scanning/ai-scan',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['pr_scan', 'body', 'pr_scan'],
			['repository_scan', 'body', 'repository_scan'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				pr_scan: {
					type: 'string',
					description:
						'Whether AI Scan on pull requests is enabled for the organization. Organization respects enterprise policy. Disabled organizations prevent repositories from enabling AI Scan. Enabled organizations enable AI Scan for their repositories, but individual repositories can opt out.',
					enum: ['enabled', 'disabled'],
				},
				repository_scan: {
					type: 'string',
					description:
						'Whether the full repository AI Scan is enabled for the organization. Organization respects enterprise policy. Disabled organizations prevent repositories from enabling the full repository AI Scan. Enabled organizations enable it for their repositories, but individual repositories can opt out.',
					enum: ['enabled', 'disabled'],
				},
			},
			required: ['org'],
		},
		output: { $ref: 'code-scanning-ai-scan-org-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.updateAlert': () => ({
		id: 'codeScanning.updateAlert',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/code-scanning/alerts/{alert_number}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
			['state', 'body', 'state'],
			['dismissed_reason', 'body', 'dismissed_reason'],
			['dismissed_comment', 'body', 'dismissed_comment'],
			['create_request', 'body', 'create_request'],
			['assignees', 'body', 'assignees'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				alert_number: {
					$ref: 'alert-number',
					description:
						'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
				},
				state: { $ref: 'code-scanning-alert-set-state' },
				dismissed_reason: { $ref: 'code-scanning-alert-dismissed-reason' },
				dismissed_comment: { $ref: 'code-scanning-alert-dismissed-comment' },
				create_request: { $ref: 'code-scanning-alert-create-request' },
				assignees: { $ref: 'code-scanning-alert-assignees' },
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: { $ref: 'code-scanning-alert' },
		empty: false,
		bodyAlternatives: [['state'], ['assignees']],
	}),
	'codeScanning.updateDefaultSetup': () => ({
		id: 'codeScanning.updateDefaultSetup',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/code-scanning/default-setup',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['state', 'body', 'state'],
			['runner_type', 'body', 'runner_type'],
			['runner_label', 'body', 'runner_label'],
			['query_suite', 'body', 'query_suite'],
			['threat_model', 'body', 'threat_model'],
			['languages', 'body', 'languages'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				state: {
					type: 'string',
					description: 'The desired state of code scanning default setup.',
					enum: ['configured', 'not-configured'],
				},
				runner_type: {
					type: 'string',
					description: 'Runner type to be used.',
					enum: ['standard', 'labeled'],
				},
				runner_label: {
					type: 'string',
					nullable: true,
					description: 'Runner label to be used if the runner type is labeled.',
				},
				query_suite: {
					type: 'string',
					description: 'CodeQL query suite to be used.',
					enum: ['default', 'extended'],
				},
				threat_model: {
					type: 'string',
					description:
						'Threat model to be used for code scanning analysis. Use `remote` to analyze only network sources and `remote_and_local` to include local sources like filesystem access, command-line arguments, database reads, environment variable and standard input.',
					enum: ['remote', 'remote_and_local'],
				},
				languages: {
					type: 'array',
					description: 'CodeQL languages to be analyzed.',
					items: {
						type: 'string',
						enum: [
							'actions',
							'c-cpp',
							'csharp',
							'go',
							'java-kotlin',
							'javascript-typescript',
							'python',
							'ruby',
							'swift',
						],
					},
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			anyOf: [
				{ $ref: 'empty-object' },
				{ $ref: 'code-scanning-default-setup-update-response' },
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codeScanning.uploadSarif': () => ({
		id: 'codeScanning.uploadSarif',
		method: 'POST',
		path: '/repos/{owner}/{repo}/code-scanning/sarifs',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['commit_sha', 'body', 'commit_sha'],
			['ref', 'body', 'ref'],
			['sarif', 'body', 'sarif'],
			['checkout_uri', 'body', 'checkout_uri'],
			['started_at', 'body', 'started_at'],
			['tool_name', 'body', 'tool_name'],
			['validate', 'body', 'validate'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				commit_sha: { $ref: 'code-scanning-analysis-commit-sha' },
				ref: { $ref: 'code-scanning-ref-full' },
				sarif: { $ref: 'code-scanning-analysis-sarif-file' },
				checkout_uri: {
					type: 'string',
					format: 'uri',
					description:
						'The base directory used in the analysis, as it appears in the SARIF file. This property is used to convert file paths from absolute to relative, so that alerts can be mapped to their correct location in the repository.',
				},
				started_at: {
					type: 'string',
					format: 'date-time',
					description:
						'The time that the analysis run began. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				tool_name: {
					type: 'string',
					description:
						'The name of the tool used to generate the code scanning analysis. If this parameter is not used, the tool name defaults to "API". If the uploaded SARIF contains a tool GUID, this will be available for filtering using the `tool_guid` parameter of operations such as `GET /repos/{owner}/{repo}/code-scanning/alerts`.',
				},
				validate: {
					type: 'boolean',
					description:
						'Whether the SARIF file will be validated according to the code scanning specifications. This parameter is intended to help integrators ensure that the uploaded SARIF files are correctly rendered by code scanning.',
				},
			},
			required: ['commit_sha', 'owner', 'ref', 'repo', 'sarif'],
		},
		output: { $ref: 'code-scanning-sarifs-receipt' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.attachConfiguration': () => ({
		id: 'codeSecurity.attachConfiguration',
		method: 'POST',
		path: '/orgs/{org}/code-security/configurations/{configuration_id}/attach',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['configuration_id', 'path', 'configuration_id'],
			['scope', 'body', 'scope'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
				scope: {
					type: 'string',
					description:
						'The type of repositories to attach the configuration to. `selected` means the configuration will be attached to only the repositories specified by `selected_repository_ids`',
					enum: [
						'all',
						'all_without_configurations',
						'public',
						'private_or_internal',
						'selected',
					],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository IDs to attach the configuration to. You can only provide a list of repository ids when the `scope` is set to `selected`.',
					items: {
						type: 'integer',
						description: 'Unique identifier of the repository.',
					},
				},
			},
			required: ['configuration_id', 'org', 'scope'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.attachEnterpriseConfiguration': () => ({
		id: 'codeSecurity.attachEnterpriseConfiguration',
		method: 'POST',
		path: '/enterprises/{enterprise}/code-security/configurations/{configuration_id}/attach',
		request: 'json',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['configuration_id', 'path', 'configuration_id'],
			['scope', 'body', 'scope'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
				scope: {
					type: 'string',
					description:
						'The type of repositories to attach the configuration to.',
					enum: ['all', 'all_without_configurations'],
				},
			},
			required: ['configuration_id', 'enterprise', 'scope'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.createConfiguration': () => ({
		id: 'codeSecurity.createConfiguration',
		method: 'POST',
		path: '/orgs/{org}/code-security/configurations',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['advanced_security', 'body', 'advanced_security'],
			['code_security', 'body', 'code_security'],
			['dependency_graph', 'body', 'dependency_graph'],
			[
				'dependency_graph_autosubmit_action',
				'body',
				'dependency_graph_autosubmit_action',
			],
			[
				'dependency_graph_autosubmit_action_options',
				'body',
				'dependency_graph_autosubmit_action_options',
			],
			['dependabot_alerts', 'body', 'dependabot_alerts'],
			['dependabot_reachability', 'body', 'dependabot_reachability'],
			['dependabot_security_updates', 'body', 'dependabot_security_updates'],
			[
				'dependabot_delegated_alert_dismissal',
				'body',
				'dependabot_delegated_alert_dismissal',
			],
			['code_scanning_options', 'body', 'code_scanning_options'],
			['code_scanning_default_setup', 'body', 'code_scanning_default_setup'],
			[
				'code_scanning_default_setup_options',
				'body',
				'code_scanning_default_setup_options',
			],
			[
				'code_scanning_delegated_alert_dismissal',
				'body',
				'code_scanning_delegated_alert_dismissal',
			],
			['secret_protection', 'body', 'secret_protection'],
			['secret_scanning', 'body', 'secret_scanning'],
			[
				'secret_scanning_push_protection',
				'body',
				'secret_scanning_push_protection',
			],
			[
				'secret_scanning_delegated_bypass',
				'body',
				'secret_scanning_delegated_bypass',
			],
			[
				'secret_scanning_delegated_bypass_options',
				'body',
				'secret_scanning_delegated_bypass_options',
			],
			[
				'secret_scanning_validity_checks',
				'body',
				'secret_scanning_validity_checks',
			],
			[
				'secret_scanning_non_provider_patterns',
				'body',
				'secret_scanning_non_provider_patterns',
			],
			[
				'secret_scanning_generic_secrets',
				'body',
				'secret_scanning_generic_secrets',
			],
			[
				'secret_scanning_generic_secrets_push_protection',
				'body',
				'secret_scanning_generic_secrets_push_protection',
			],
			[
				'secret_scanning_delegated_alert_dismissal',
				'body',
				'secret_scanning_delegated_alert_dismissal',
			],
			[
				'secret_scanning_extended_metadata',
				'body',
				'secret_scanning_extended_metadata',
			],
			[
				'private_vulnerability_reporting',
				'body',
				'private_vulnerability_reporting',
			],
			['enforcement', 'body', 'enforcement'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: {
					type: 'string',
					description:
						'The name of the code security configuration. Must be unique within the organization.',
				},
				description: {
					type: 'string',
					description: 'A description of the code security configuration',
					maxLength: 255,
				},
				advanced_security: {
					type: 'string',
					description:
						'The enablement status of GitHub Advanced Security features. `enabled` will enable both Code Security and Secret Protection features. > [!WARNING] > `code_security` and `secret_protection` are deprecated values for this field. Prefer the individual `code_security` and `secret_protection` fields to set the status of these features.',
					enum: ['enabled', 'disabled', 'code_security', 'secret_protection'],
				},
				code_security: {
					type: 'string',
					description:
						'The enablement status of GitHub Code Security features.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph: {
					type: 'string',
					description: 'The enablement status of Dependency Graph',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph_autosubmit_action: {
					type: 'string',
					description:
						'The enablement status of Automatic dependency submission',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph_autosubmit_action_options: {
					type: 'object',
					description: 'Feature options for Automatic dependency submission',
					properties: {
						labeled_runners: {
							type: 'boolean',
							description:
								"Whether to use runners labeled with 'dependency-submission' or standard GitHub runners.",
						},
					},
				},
				dependabot_alerts: {
					type: 'string',
					description: 'The enablement status of Dependabot alerts',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependabot_reachability: {
					type: 'string',
					description:
						'The enablement status of reachability analysis for Dependabot. Only available for organizations with access to reachability analysis. Requires Dependabot alerts to be enabled when set to `enabled`. Must be `disabled` when Dependabot alerts is `disabled`. `not_set` leaves existing repository settings unchanged.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependabot_security_updates: {
					type: 'string',
					description: 'The enablement status of Dependabot security updates',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependabot_delegated_alert_dismissal: {
					type: 'string',
					description:
						'The enablement status of Dependabot delegated alert dismissal. Requires Dependabot alerts to be enabled.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				code_scanning_options: { $ref: 'code-scanning-options' },
				code_scanning_default_setup: {
					type: 'string',
					description: 'The enablement status of code scanning default setup',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				code_scanning_default_setup_options: {
					$ref: 'code-scanning-default-setup-options',
				},
				code_scanning_delegated_alert_dismissal: {
					type: 'string',
					description:
						'The enablement status of code scanning delegated alert dismissal',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_protection: {
					type: 'string',
					description:
						'The enablement status of GitHub Secret Protection features.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning: {
					type: 'string',
					description: 'The enablement status of secret scanning',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_push_protection: {
					type: 'string',
					description:
						'The enablement status of secret scanning push protection',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_delegated_bypass: {
					type: 'string',
					description:
						'The enablement status of secret scanning delegated bypass',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_delegated_bypass_options: {
					type: 'object',
					description: 'Feature options for secret scanning delegated bypass',
					properties: {
						reviewers: {
							type: 'array',
							description:
								'The bypass reviewers for secret scanning delegated bypass',
							items: {
								type: 'object',
								required: ['reviewer_id', 'reviewer_type'],
								properties: {
									reviewer_id: {
										type: 'integer',
										description:
											'The ID of the team or role selected as a bypass reviewer',
									},
									reviewer_type: {
										type: 'string',
										description: 'The type of the bypass reviewer',
										enum: ['TEAM', 'ROLE'],
									},
									mode: {
										type: 'string',
										description: 'The bypass mode for the reviewer',
										enum: ['ALWAYS', 'EXEMPT'],
									},
								},
							},
						},
					},
				},
				secret_scanning_validity_checks: {
					type: 'string',
					description:
						'The enablement status of secret scanning validity checks',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_non_provider_patterns: {
					type: 'string',
					description:
						'The enablement status of secret scanning non provider patterns',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_generic_secrets: {
					type: 'string',
					description: 'The enablement status of Copilot secret scanning',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_generic_secrets_push_protection: {
					type: 'string',
					description:
						'The enablement status of generic secrets push protection',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_delegated_alert_dismissal: {
					type: 'string',
					description:
						'The enablement status of secret scanning delegated alert dismissal',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_extended_metadata: {
					type: 'string',
					description:
						'The enablement status of secret scanning extended metadata',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				private_vulnerability_reporting: {
					type: 'string',
					description:
						'The enablement status of private vulnerability reporting',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				enforcement: {
					type: 'string',
					description: 'The enforcement status for a security configuration',
					enum: ['enforced', 'unenforced'],
				},
			},
			required: ['name', 'org'],
		},
		output: { $ref: 'code-security-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.createConfigurationForEnterprise': () => ({
		id: 'codeSecurity.createConfigurationForEnterprise',
		method: 'POST',
		path: '/enterprises/{enterprise}/code-security/configurations',
		request: 'json',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['advanced_security', 'body', 'advanced_security'],
			['code_security', 'body', 'code_security'],
			['dependency_graph', 'body', 'dependency_graph'],
			[
				'dependency_graph_autosubmit_action',
				'body',
				'dependency_graph_autosubmit_action',
			],
			[
				'dependency_graph_autosubmit_action_options',
				'body',
				'dependency_graph_autosubmit_action_options',
			],
			['dependabot_alerts', 'body', 'dependabot_alerts'],
			['dependabot_reachability', 'body', 'dependabot_reachability'],
			['dependabot_security_updates', 'body', 'dependabot_security_updates'],
			['code_scanning_options', 'body', 'code_scanning_options'],
			['code_scanning_default_setup', 'body', 'code_scanning_default_setup'],
			[
				'code_scanning_default_setup_options',
				'body',
				'code_scanning_default_setup_options',
			],
			[
				'code_scanning_delegated_alert_dismissal',
				'body',
				'code_scanning_delegated_alert_dismissal',
			],
			['secret_protection', 'body', 'secret_protection'],
			['secret_scanning', 'body', 'secret_scanning'],
			[
				'secret_scanning_push_protection',
				'body',
				'secret_scanning_push_protection',
			],
			[
				'secret_scanning_validity_checks',
				'body',
				'secret_scanning_validity_checks',
			],
			[
				'secret_scanning_non_provider_patterns',
				'body',
				'secret_scanning_non_provider_patterns',
			],
			[
				'secret_scanning_generic_secrets',
				'body',
				'secret_scanning_generic_secrets',
			],
			[
				'secret_scanning_generic_secrets_push_protection',
				'body',
				'secret_scanning_generic_secrets_push_protection',
			],
			[
				'secret_scanning_delegated_alert_dismissal',
				'body',
				'secret_scanning_delegated_alert_dismissal',
			],
			[
				'secret_scanning_extended_metadata',
				'body',
				'secret_scanning_extended_metadata',
			],
			[
				'private_vulnerability_reporting',
				'body',
				'private_vulnerability_reporting',
			],
			['enforcement', 'body', 'enforcement'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				name: {
					type: 'string',
					description:
						'The name of the code security configuration. Must be unique within the enterprise.',
				},
				description: {
					type: 'string',
					description: 'A description of the code security configuration',
					maxLength: 255,
				},
				advanced_security: {
					type: 'string',
					description:
						'The enablement status of GitHub Advanced Security features. `enabled` will enable both Code Security and Secret Protection features. > [!WARNING] > `code_security` and `secret_protection` are deprecated values for this field. Prefer the individual `code_security` and `secret_protection` fields to set the status of these features.',
					enum: ['enabled', 'disabled', 'code_security', 'secret_protection'],
				},
				code_security: {
					type: 'string',
					description:
						'The enablement status of GitHub Code Security features.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph: {
					type: 'string',
					description: 'The enablement status of Dependency Graph',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph_autosubmit_action: {
					type: 'string',
					description:
						'The enablement status of Automatic dependency submission',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph_autosubmit_action_options: {
					type: 'object',
					description: 'Feature options for Automatic dependency submission',
					properties: {
						labeled_runners: {
							type: 'boolean',
							description:
								"Whether to use runners labeled with 'dependency-submission' or standard GitHub runners.",
						},
					},
				},
				dependabot_alerts: {
					type: 'string',
					description: 'The enablement status of Dependabot alerts',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependabot_reachability: {
					type: 'string',
					description:
						'The enablement status of reachability analysis for Dependabot. Only available for enterprises with access to reachability analysis. Requires Dependabot alerts to be enabled when set to `enabled`. Must be `disabled` when Dependabot alerts is `disabled`. `not_set` leaves existing repository settings unchanged.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependabot_security_updates: {
					type: 'string',
					description: 'The enablement status of Dependabot security updates',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				code_scanning_options: { $ref: 'code-scanning-options' },
				code_scanning_default_setup: {
					type: 'string',
					description: 'The enablement status of code scanning default setup',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				code_scanning_default_setup_options: {
					$ref: 'code-scanning-default-setup-options',
				},
				code_scanning_delegated_alert_dismissal: {
					type: 'string',
					description:
						'The enablement status of code scanning delegated alert dismissal',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_protection: {
					type: 'string',
					description:
						'The enablement status of GitHub Secret Protection features.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning: {
					type: 'string',
					description: 'The enablement status of secret scanning',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_push_protection: {
					type: 'string',
					description:
						'The enablement status of secret scanning push protection',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_validity_checks: {
					type: 'string',
					description:
						'The enablement status of secret scanning validity checks',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_non_provider_patterns: {
					type: 'string',
					description:
						'The enablement status of secret scanning non provider patterns',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_generic_secrets: {
					type: 'string',
					description: 'The enablement status of Copilot secret scanning',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_generic_secrets_push_protection: {
					type: 'string',
					description:
						'The enablement status of generic secrets push protection',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_delegated_alert_dismissal: {
					type: 'string',
					description:
						'The enablement status of secret scanning delegated alert dismissal',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_extended_metadata: {
					type: 'string',
					description:
						'The enablement status of secret scanning extended metadata',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				private_vulnerability_reporting: {
					type: 'string',
					description:
						'The enablement status of private vulnerability reporting',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				enforcement: {
					type: 'string',
					description: 'The enforcement status for a security configuration',
					enum: ['enforced', 'unenforced', 'enterprise_enforced'],
				},
			},
			required: ['enterprise', 'name'],
		},
		output: { $ref: 'code-security-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.deleteConfiguration': () => ({
		id: 'codeSecurity.deleteConfiguration',
		method: 'DELETE',
		path: '/orgs/{org}/code-security/configurations/{configuration_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['configuration_id', 'path', 'configuration_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
			},
			required: ['configuration_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codeSecurity.deleteConfigurationForEnterprise': () => ({
		id: 'codeSecurity.deleteConfigurationForEnterprise',
		method: 'DELETE',
		path: '/enterprises/{enterprise}/code-security/configurations/{configuration_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['configuration_id', 'path', 'configuration_id'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
			},
			required: ['configuration_id', 'enterprise'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codeSecurity.detachConfiguration': () => ({
		id: 'codeSecurity.detachConfiguration',
		method: 'DELETE',
		path: '/orgs/{org}/code-security/configurations/detach',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository IDs to detach from configurations. Up to 250 IDs can be provided.',
					minItems: 1,
					maxItems: 250,
					items: {
						type: 'integer',
						description: 'Unique identifier of the repository.',
					},
				},
			},
			required: ['org', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codeSecurity.getConfiguration': () => ({
		id: 'codeSecurity.getConfiguration',
		method: 'GET',
		path: '/orgs/{org}/code-security/configurations/{configuration_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['configuration_id', 'path', 'configuration_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
			},
			required: ['configuration_id', 'org'],
		},
		output: { $ref: 'code-security-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.getConfigurationForRepository': () => ({
		id: 'codeSecurity.getConfigurationForRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/code-security-configuration',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'code-security-configuration-for-repository' },
		empty: true,
		bodyAlternatives: [],
	}),
	'codeSecurity.getConfigurationsForEnterprise': () => ({
		id: 'codeSecurity.getConfigurationsForEnterprise',
		method: 'GET',
		path: '/enterprises/{enterprise}/code-security/configurations',
		request: 'none',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['enterprise'],
		},
		output: { type: 'array', items: { $ref: 'code-security-configuration' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.getConfigurationsForOrg': () => ({
		id: 'codeSecurity.getConfigurationsForOrg',
		method: 'GET',
		path: '/orgs/{org}/code-security/configurations',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['target_type', 'query', 'target_type'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				target_type: {
					type: 'string',
					enum: ['global', 'all'],
					description: 'The target type of the code security configuration',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['org'],
		},
		output: { type: 'array', items: { $ref: 'code-security-configuration' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.getDefaultConfigurations': () => ({
		id: 'codeSecurity.getDefaultConfigurations',
		method: 'GET',
		path: '/orgs/{org}/code-security/configurations/defaults',
		request: 'none',
		response: 'json',
		fields: [['org', 'path', 'org']],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'code-security-default-configurations' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.getDefaultConfigurationsForEnterprise': () => ({
		id: 'codeSecurity.getDefaultConfigurationsForEnterprise',
		method: 'GET',
		path: '/enterprises/{enterprise}/code-security/configurations/defaults',
		request: 'none',
		response: 'json',
		fields: [['enterprise', 'path', 'enterprise']],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
			},
			required: ['enterprise'],
		},
		output: { $ref: 'code-security-default-configurations' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.getRepositoriesForConfiguration': () => ({
		id: 'codeSecurity.getRepositoriesForConfiguration',
		method: 'GET',
		path: '/orgs/{org}/code-security/configurations/{configuration_id}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['configuration_id', 'path', 'configuration_id'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				status: {
					type: 'string',
					description:
						'A comma-separated list of statuses. If specified, only repositories with these attachment statuses will be returned. Can be: `all`, `attached`, `attaching`, `detached`, `removed`, `enforced`, `failed`, `updating`, `removed_by_enterprise`, `enterprise_enforced`',
				},
			},
			required: ['configuration_id', 'org'],
		},
		output: {
			type: 'array',
			items: { $ref: 'code-security-configuration-repositories' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.getRepositoriesForEnterpriseConfiguration': () => ({
		id: 'codeSecurity.getRepositoriesForEnterpriseConfiguration',
		method: 'GET',
		path: '/enterprises/{enterprise}/code-security/configurations/{configuration_id}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['configuration_id', 'path', 'configuration_id'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				status: {
					type: 'string',
					description:
						'A comma-separated list of statuses. If specified, only repositories with these attachment statuses will be returned. Can be: `all`, `attached`, `attaching`, `removed`, `enforced`, `failed`, `updating`, `removed_by_enterprise`, `enterprise_enforced`',
				},
			},
			required: ['configuration_id', 'enterprise'],
		},
		output: {
			type: 'array',
			items: { $ref: 'code-security-configuration-repositories' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.getSingleConfigurationForEnterprise': () => ({
		id: 'codeSecurity.getSingleConfigurationForEnterprise',
		method: 'GET',
		path: '/enterprises/{enterprise}/code-security/configurations/{configuration_id}',
		request: 'none',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['configuration_id', 'path', 'configuration_id'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
			},
			required: ['configuration_id', 'enterprise'],
		},
		output: { $ref: 'code-security-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.setConfigurationAsDefault': () => ({
		id: 'codeSecurity.setConfigurationAsDefault',
		method: 'PUT',
		path: '/orgs/{org}/code-security/configurations/{configuration_id}/defaults',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['configuration_id', 'path', 'configuration_id'],
			['default_for_new_repos', 'body', 'default_for_new_repos'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
				default_for_new_repos: {
					type: 'string',
					description:
						'Specify which types of repository this security configuration should be applied to by default.',
					enum: ['all', 'none', 'private_and_internal', 'public'],
				},
			},
			required: ['configuration_id', 'org'],
		},
		output: {
			type: 'object',
			properties: {
				default_for_new_repos: {
					type: 'string',
					description:
						'Specifies which types of repository this security configuration is applied to by default.',
					enum: ['all', 'none', 'private_and_internal', 'public'],
				},
				configuration: { $ref: 'code-security-configuration' },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codeSecurity.setConfigurationAsDefaultForEnterprise': () => ({
		id: 'codeSecurity.setConfigurationAsDefaultForEnterprise',
		method: 'PUT',
		path: '/enterprises/{enterprise}/code-security/configurations/{configuration_id}/defaults',
		request: 'json',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['configuration_id', 'path', 'configuration_id'],
			['default_for_new_repos', 'body', 'default_for_new_repos'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
				default_for_new_repos: {
					type: 'string',
					description:
						'Specify which types of repository this security configuration should be applied to by default.',
					enum: ['all', 'none', 'private_and_internal', 'public'],
				},
			},
			required: ['configuration_id', 'enterprise'],
		},
		output: {
			type: 'object',
			properties: {
				default_for_new_repos: {
					type: 'string',
					description:
						'Specifies which types of repository this security configuration is applied to by default.',
					enum: ['all', 'none', 'private_and_internal', 'public'],
				},
				configuration: { $ref: 'code-security-configuration' },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
