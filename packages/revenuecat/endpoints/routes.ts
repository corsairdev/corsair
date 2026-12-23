// RevenueCat REST API v2. Scope requirements come from each operation’s x-scopes.
export const routes = {
	'account.getBilling': {
		method: 'GET',
		path: '/account/billing',
		query: [],
		description: 'Get account billing. Requires account:billing:read.',
		riskLevel: 'read',
	},
	'account.listInvoices': {
		method: 'GET',
		path: '/account/billing/invoices',
		query: ['starting_after', 'limit'],
		description:
			'List account billing invoices. Requires account:billing:read.',
		riskLevel: 'read',
	},
	'apps.list': {
		method: 'GET',
		path: '/projects/{project_id}/apps',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of apps. Requires project_configuration:apps:read.',
		riskLevel: 'read',
	},
	'apps.create': {
		method: 'POST',
		path: '/projects/{project_id}/apps',
		query: [],
		description:
			'Create an app. Requires project_configuration:apps:read_write.',
		riskLevel: 'destructive',
	},
	'apps.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/apps/{app_id}',
		query: [],
		description:
			'Delete an app. This removes the record. Requires project_configuration:apps:read_write.',
		riskLevel: 'destructive',
	},
	'apps.get': {
		method: 'GET',
		path: '/projects/{project_id}/apps/{app_id}',
		query: [],
		description: 'Get an app. Requires project_configuration:apps:read.',
		riskLevel: 'read',
	},
	'apps.update': {
		method: 'POST',
		path: '/projects/{project_id}/apps/{app_id}',
		query: [],
		description:
			'Change store settings or credentials. Read operations omit secrets. Use rename to change just the name. Requires project_configuration:apps:read_write.',
		riskLevel: 'destructive',
	},
	'apps.rename': {
		method: 'POST',
		path: '/projects/{project_id}/apps/{app_id}',
		query: [],
		description:
			'Edit only name on this app. Requires project_configuration:apps:read_write.',
		riskLevel: 'write',
	},
	'apps.configureStoreNotifications': {
		method: 'POST',
		path: '/projects/{project_id}/apps/{app_id}/actions/configure_app_store_server_notifications',
		query: [],
		description:
			'Configure App Store notifications. Overwrite can replace the existing destination. Requires project_configuration:apps:read_write.',
		riskLevel: 'destructive',
	},
	'apps.listPublicKeys': {
		method: 'GET',
		path: '/projects/{project_id}/apps/{app_id}/public_api_keys',
		query: ['starting_after', 'limit'],
		description:
			'List public SDK key values with their IDs and environments. Requires project_configuration:apps:read.',
		riskLevel: 'read',
	},
	'apps.getStoreKitConfig': {
		method: 'GET',
		path: '/projects/{project_id}/apps/{app_id}/store_kit_config',
		query: [],
		description:
			'Get the StoreKit configuration for an app. Requires project_configuration:apps:read.',
		riskLevel: 'read',
	},
	'audiences.list': {
		method: 'GET',
		path: '/projects/{project_id}/audiences',
		query: ['starting_after', 'limit'],
		description: 'Get a list of Audiences. Requires audiences:audiences:read.',
		riskLevel: 'read',
	},
	'audiences.create': {
		method: 'POST',
		path: '/projects/{project_id}/audiences',
		query: [],
		description: 'Create an Audience. Requires audiences:audiences:read_write.',
		riskLevel: 'write',
	},
	'audiences.preview': {
		method: 'POST',
		path: '/projects/{project_id}/audiences/actions/preview',
		query: ['sort_by', 'sort_direction'],
		description: 'Preview Audience members. Requires audiences:audiences:read.',
		riskLevel: 'read',
	},
	'audiences.getFilterOptions': {
		method: 'GET',
		path: '/projects/{project_id}/audiences/filter_options',
		query: ['fields'],
		description:
			'Get Audience filter options. Requires audiences:audiences:read.',
		riskLevel: 'read',
	},
	'audiences.get': {
		method: 'GET',
		path: '/projects/{project_id}/audiences/{audience_id}',
		query: ['expand'],
		description: 'Get an Audience. Requires audiences:audiences:read.',
		riskLevel: 'read',
	},
	'audiences.update': {
		method: 'POST',
		path: '/projects/{project_id}/audiences/{audience_id}',
		query: [],
		description:
			'Change an audience and replace membership rules. Requires audiences:audiences:read_write.',
		riskLevel: 'destructive',
	},
	'audiences.rename': {
		method: 'POST',
		path: '/projects/{project_id}/audiences/{audience_id}',
		query: [],
		description:
			'Edit only name on this audience. Requires audiences:audiences:read_write.',
		riskLevel: 'write',
	},
	'audit.listLogs': {
		method: 'GET',
		path: '/projects/{project_id}/audit_logs',
		query: ['starting_after', 'start_date', 'end_date', 'limit'],
		description:
			'List audit logs. Requires project_configuration:audit_logs:read.',
		riskLevel: 'read',
	},
	'charts.listAnnotations': {
		method: 'GET',
		path: '/projects/{project_id}/annotations',
		query: ['start_date', 'end_date', 'starting_after', 'limit'],
		description: 'Get chart annotations. Requires charts_metrics:charts:read.',
		riskLevel: 'read',
	},
	'charts.createAnnotation': {
		method: 'POST',
		path: '/projects/{project_id}/annotations',
		query: [],
		description:
			'Create a chart annotation. Requires charts_metrics:charts:read_write.',
		riskLevel: 'write',
	},
	'charts.deleteAnnotation': {
		method: 'DELETE',
		path: '/projects/{project_id}/annotations/{annotation_id}',
		query: [],
		description:
			'Delete a chart annotation. This removes the record. Requires charts_metrics:charts:read_write.',
		riskLevel: 'destructive',
	},
	'charts.updateAnnotation': {
		method: 'POST',
		path: '/projects/{project_id}/annotations/{annotation_id}',
		query: [],
		description:
			'Update the chart annotation. Omitting end_date makes this a one-day annotation. Requires charts_metrics:charts:read_write.',
		riskLevel: 'write',
	},
	'charts.getBenchmarks': {
		method: 'GET',
		path: '/projects/{project_id}/benchmarks',
		query: ['app_id', 'comparison_category'],
		description:
			'Get industry benchmarks for a project. Requires charts_metrics:benchmarks:read.',
		riskLevel: 'read',
	},
	'charts.getData': {
		method: 'GET',
		path: '/projects/{project_id}/charts/{chart_name}',
		query: [
			'realtime',
			'filters',
			'selectors',
			'aggregate',
			'currency',
			'resolution',
			'start_date',
			'end_date',
			'expand_periods',
			'segment',
			'limit_num_segments',
			'include_annotations',
		],
		description: 'Get chart data. Requires charts_metrics:charts:read.',
		riskLevel: 'read',
	},
	'charts.getOptions': {
		method: 'GET',
		path: '/projects/{project_id}/charts/{chart_name}/options',
		query: ['realtime'],
		description:
			'Get available options for a chart. Requires charts_metrics:charts:read.',
		riskLevel: 'read',
	},
	'charts.getOverviewMetrics': {
		method: 'GET',
		path: '/projects/{project_id}/metrics/overview',
		query: ['currency'],
		description:
			'Get overview metrics for a project. Requires charts_metrics:overview:read.',
		riskLevel: 'read',
	},
	'charts.getRevenueMetric': {
		method: 'GET',
		path: '/projects/{project_id}/metrics/revenue',
		query: ['start_date', 'end_date', 'currency', 'revenue_type'],
		description:
			'Get revenue for a project. Requires charts_metrics:overview:read.',
		riskLevel: 'read',
	},
	'collaborators.list': {
		method: 'GET',
		path: '/projects/{project_id}/collaborators',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of collaborators. Requires project_configuration:collaborators:read.',
		riskLevel: 'read',
	},
	'customers.listActiveEntitlements': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/active_entitlements',
		query: ['starting_after', 'limit'],
		description:
			"Get a list of customer's active entitlements. Requires customer_information:customers:read.",
		riskLevel: 'read',
	},
	'customers.getCenterConfig': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/customer_center',
		query: ['platform', 'locale'],
		description:
			'Get customer center configuration. Requires customer_information:customers:read.',
		riskLevel: 'read',
	},
	'customers.listEvents': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/events',
		query: ['environment', 'starting_after', 'limit'],
		description:
			"Get a list of the customer's events. Requires customer_information:customers:read.",
		riskLevel: 'read',
	},
	'customers.listPurchases': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/purchases',
		query: ['environment', 'starting_after', 'limit', 'expand'],
		description:
			'Get a list of purchases associated with a customer. Requires customer_information:purchases:read.',
		riskLevel: 'read',
	},
	'customers.listSubscriptions': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/subscriptions',
		query: ['environment', 'starting_after', 'limit', 'expand'],
		description:
			'Get a list of subscriptions associated with a customer. Requires customer_information:subscriptions:read.',
		riskLevel: 'read',
	},
	'customers.list': {
		method: 'GET',
		path: '/projects/{project_id}/customers',
		query: ['starting_after', 'limit', 'search'],
		description:
			'List or search customers. Requires customer_information:customers:read.',
		riskLevel: 'read',
	},
	'customers.create': {
		method: 'POST',
		path: '/projects/{project_id}/customers',
		query: [],
		description:
			'Create a customer. Requires customer_information:customers:read_write.',
		riskLevel: 'write',
	},
	'customers.listBlocked': {
		method: 'GET',
		path: '/projects/{project_id}/customers/blocked_customers',
		query: ['starting_after', 'limit'],
		description:
			'List blocked customers. Requires customer_information:customers:read.',
		riskLevel: 'read',
	},
	'customers.unblock': {
		method: 'DELETE',
		path: '/projects/{project_id}/customers/blocked_customers/{customer_id}',
		query: [],
		description:
			'Unblock the customer. Previously deleted data is not restored. Requires customer_information:customers:read_write.',
		riskLevel: 'destructive',
	},
	'customers.block': {
		method: 'POST',
		path: '/projects/{project_id}/customers/blocked_customers/{customer_id}',
		query: [],
		description:
			'Block this customer. If the customer exists, the customer is permanently deleted. Requires customer_information:customers:read_write.',
		riskLevel: 'destructive',
	},
	'customers.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/customers/{customer_id}',
		query: [],
		description:
			'Delete a customer. This removes the record. Requires customer_information:customers:read_write.',
		riskLevel: 'destructive',
	},
	'customers.get': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}',
		query: ['expand'],
		description:
			'Get a customer. Requires customer_information:customers:read.',
		riskLevel: 'read',
	},
	'customers.assignOffering': {
		method: 'POST',
		path: '/projects/{project_id}/customers/{customer_id}/actions/assign_offering',
		query: [],
		description:
			'Assign or clear an offering override for a customer. Requires project_configuration:offerings:read, customer_information:customers:read_write.',
		riskLevel: 'destructive',
	},
	'customers.grantEntitlement': {
		method: 'POST',
		path: '/projects/{project_id}/customers/{customer_id}/actions/grant_entitlement',
		query: [],
		description:
			'Grant an entitlement to a customer. Requires customer_information:customers:read_write.',
		riskLevel: 'destructive',
	},
	'customers.restorePurchase': {
		method: 'POST',
		path: '/projects/{project_id}/customers/{customer_id}/actions/restore_purchase_by_order_id',
		query: [],
		description:
			'Restore a Google Play purchase by order ID. Requires customer_information:customers:read_write.',
		riskLevel: 'destructive',
	},
	'customers.revokeEntitlement': {
		method: 'POST',
		path: '/projects/{project_id}/customers/{customer_id}/actions/revoke_granted_entitlement',
		query: [],
		description:
			'Revoke active promotional grants for this entitlement immediately. Store purchases remain in effect. Requires customer_information:customers:read_write.',
		riskLevel: 'destructive',
	},
	'customers.transferData': {
		method: 'POST',
		path: '/projects/{project_id}/customers/{customer_id}/actions/transfer',
		query: [],
		description:
			"Transfer customer's subscriptions and one-time purchases to another customer. Requires customer_information:customers:read_write, customer_information:subscriptions:read_write, customer_information:purchases:read_write.",
		riskLevel: 'destructive',
	},
	'customers.listAliases': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/aliases',
		query: ['starting_after', 'limit'],
		description:
			"Get a list of the customer's aliases. Requires customer_information:customers:read.",
		riskLevel: 'read',
	},
	'customers.listAttributes': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/attributes',
		query: ['starting_after', 'limit'],
		description:
			"Get a list of the customer's attributes. Requires customer_information:customers:read.",
		riskLevel: 'read',
	},
	'customers.setAttributes': {
		method: 'POST',
		path: '/projects/{project_id}/customers/{customer_id}/attributes',
		query: [],
		description:
			"Set a customer's attributes. Requires customer_information:customers:read_write.",
		riskLevel: 'write',
	},
	'discounts.list': {
		method: 'GET',
		path: '/projects/{project_id}/discounts',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of discounts. Requires project_configuration:discounts:read.',
		riskLevel: 'read',
	},
	'discounts.create': {
		method: 'POST',
		path: '/projects/{project_id}/discounts',
		query: [],
		description:
			'Create a discount. Requires project_configuration:discounts:read_write.',
		riskLevel: 'destructive',
	},
	'discounts.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/discounts/{discount_id}',
		query: [],
		description:
			'Delete a discount. This removes the record. Requires project_configuration:discounts:read_write.',
		riskLevel: 'destructive',
	},
	'discounts.get': {
		method: 'GET',
		path: '/projects/{project_id}/discounts/{discount_id}',
		query: [],
		description:
			'Get a discount. Requires project_configuration:discounts:read.',
		riskLevel: 'read',
	},
	'discounts.update': {
		method: 'PATCH',
		path: '/projects/{project_id}/discounts/{discount_id}',
		query: [],
		description:
			'Update a discount offer. Requires project_configuration:discounts:read_write.',
		riskLevel: 'destructive',
	},
	'discounts.rename': {
		method: 'PATCH',
		path: '/projects/{project_id}/discounts/{discount_id}',
		query: [],
		description:
			'Edit only customer_facing_name on this discount. Requires project_configuration:discounts:read_write.',
		riskLevel: 'write',
	},
	'discounts.disable': {
		method: 'POST',
		path: '/projects/{project_id}/discounts/{discount_id}/actions/disable',
		query: [],
		description:
			'Disable a discount. Requires project_configuration:discounts:read_write.',
		riskLevel: 'destructive',
	},
	'discounts.enable': {
		method: 'POST',
		path: '/projects/{project_id}/discounts/{discount_id}/actions/enable',
		query: [],
		description:
			'Enable a discount. Requires project_configuration:discounts:read_write.',
		riskLevel: 'destructive',
	},
	'discounts.listCodes': {
		method: 'GET',
		path: '/projects/{project_id}/discounts/{discount_id}/discount_codes',
		query: ['starting_after', 'limit'],
		description:
			'List discount codes for a discount. Requires project_configuration:discounts:read.',
		riskLevel: 'read',
	},
	'discounts.createCodes': {
		method: 'POST',
		path: '/projects/{project_id}/discounts/{discount_id}/discount_codes',
		query: [],
		description:
			'Create discount codes for a discount. Requires project_configuration:discounts:read_write.',
		riskLevel: 'destructive',
	},
	'discounts.deleteCode': {
		method: 'DELETE',
		path: '/projects/{project_id}/discounts/{discount_id}/discount_codes/{discount_code}',
		query: [],
		description:
			'Delete a discount code from a discount. This removes the record. Requires project_configuration:discounts:read_write.',
		riskLevel: 'destructive',
	},
	'entitlements.list': {
		method: 'GET',
		path: '/projects/{project_id}/entitlements',
		query: ['starting_after', 'limit', 'expand'],
		description:
			'Get a list of entitlements. Requires project_configuration:entitlements:read.',
		riskLevel: 'read',
	},
	'entitlements.create': {
		method: 'POST',
		path: '/projects/{project_id}/entitlements',
		query: [],
		description:
			'Create an entitlement. Requires project_configuration:entitlements:read_write.',
		riskLevel: 'write',
	},
	'entitlements.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/entitlements/{entitlement_id}',
		query: [],
		description:
			'Delete an entitlement. This removes the record. Requires project_configuration:entitlements:read_write.',
		riskLevel: 'destructive',
	},
	'entitlements.get': {
		method: 'GET',
		path: '/projects/{project_id}/entitlements/{entitlement_id}',
		query: ['expand'],
		description:
			'Get an entitlement. Requires project_configuration:entitlements:read.',
		riskLevel: 'read',
	},
	'entitlements.update': {
		method: 'POST',
		path: '/projects/{project_id}/entitlements/{entitlement_id}',
		query: [],
		description:
			'Update an entitlement. Requires project_configuration:entitlements:read_write.',
		riskLevel: 'write',
	},
	'entitlements.archive': {
		method: 'POST',
		path: '/projects/{project_id}/entitlements/{entitlement_id}/actions/archive',
		query: [],
		description:
			'Archive an entitlement. Requires project_configuration:entitlements:read_write.',
		riskLevel: 'destructive',
	},
	'entitlements.attachProducts': {
		method: 'POST',
		path: '/projects/{project_id}/entitlements/{entitlement_id}/actions/attach_products',
		query: [],
		description:
			'Attach a set of products to an entitlement. Requires project_configuration:entitlements:read_write.',
		riskLevel: 'destructive',
	},
	'entitlements.detachProducts': {
		method: 'POST',
		path: '/projects/{project_id}/entitlements/{entitlement_id}/actions/detach_products',
		query: [],
		description:
			'Detach a set of product from an entitlement. Requires project_configuration:entitlements:read_write.',
		riskLevel: 'destructive',
	},
	'entitlements.unarchive': {
		method: 'POST',
		path: '/projects/{project_id}/entitlements/{entitlement_id}/actions/unarchive',
		query: [],
		description:
			'Unarchive an entitlement. Requires project_configuration:entitlements:read_write.',
		riskLevel: 'write',
	},
	'entitlements.listProducts': {
		method: 'GET',
		path: '/projects/{project_id}/entitlements/{entitlement_id}/products',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of products attached to a given entitlement. Requires project_configuration:entitlements:read.',
		riskLevel: 'read',
	},
	'iam.getAttributePermissions': {
		method: 'GET',
		path: '/projects/{project_id}/iam/attribute_permissions',
		query: [],
		description:
			'Get the customer attribute permissions of a project. Requires iam:settings:read. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'read',
	},
	'iam.updateAttributePermissions': {
		method: 'POST',
		path: '/projects/{project_id}/iam/attribute_permissions',
		query: [],
		description:
			'Update the customer attribute permissions of a project. Requires iam:settings:read_write. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'destructive',
	},
	'iam.listAuthenticationMethods': {
		method: 'GET',
		path: '/projects/{project_id}/iam/authentication_methods',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of IAM authentication methods. Requires iam:authentication_methods:read. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'read',
	},
	'iam.createAuthenticationMethod': {
		method: 'POST',
		path: '/projects/{project_id}/iam/authentication_methods',
		query: [],
		description:
			'Create an IAM authentication method. Requires iam:authentication_methods:read_write. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'destructive',
	},
	'iam.deleteAuthenticationMethod': {
		method: 'DELETE',
		path: '/projects/{project_id}/iam/authentication_methods/{authentication_method_id}',
		query: [],
		description:
			'Delete an IAM authentication method. This removes the record. Requires iam:authentication_methods:read_write. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'destructive',
	},
	'iam.getAuthenticationMethod': {
		method: 'GET',
		path: '/projects/{project_id}/iam/authentication_methods/{authentication_method_id}',
		query: [],
		description:
			'Get an IAM authentication method. Requires iam:authentication_methods:read. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'read',
	},
	'iam.updateAuthenticationMethod': {
		method: 'POST',
		path: '/projects/{project_id}/iam/authentication_methods/{authentication_method_id}',
		query: [],
		description:
			'Update an IAM authentication method. Requires iam:authentication_methods:read_write. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'destructive',
	},
	'iam.getSettings': {
		method: 'GET',
		path: '/projects/{project_id}/iam/settings',
		query: [],
		description:
			'Get the IAM settings of a project. Requires iam:settings:read. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'read',
	},
	'iam.updateSettings': {
		method: 'POST',
		path: '/projects/{project_id}/iam/settings',
		query: [],
		description:
			'Update the IAM settings of a project. Requires iam:settings:read_write. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'destructive',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/projects/{project_id}/integrations/webhooks',
		query: ['starting_after', 'limit'],
		description:
			'List webhook integrations. Requires project_configuration:integrations:read.',
		riskLevel: 'read',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/projects/{project_id}/integrations/webhooks',
		query: [],
		description:
			'Create a callback destination. Enable HMAC signing in the dashboard before accepting deliveries. Requires project_configuration:integrations:read_write.',
		riskLevel: 'destructive',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/integrations/webhooks/{webhook_integration_id}',
		query: [],
		description:
			'Delete a webhook integration. This removes the record. Requires project_configuration:integrations:read_write.',
		riskLevel: 'destructive',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/projects/{project_id}/integrations/webhooks/{webhook_integration_id}',
		query: [],
		description:
			'Get a webhook integration. Requires project_configuration:integrations:read.',
		riskLevel: 'read',
	},
	'webhooks.update': {
		method: 'POST',
		path: '/projects/{project_id}/integrations/webhooks/{webhook_integration_id}',
		query: [],
		description:
			'Update a webhook integration. Requires project_configuration:integrations:read_write.',
		riskLevel: 'destructive',
	},
	'invoices.list': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/invoices',
		query: ['starting_after', 'limit'],
		description:
			"Get a list of the customer's invoices. Requires customer_information:invoices:read.",
		riskLevel: 'read',
	},
	'invoices.download': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/invoices/{invoice_id}/file',
		query: [],
		description:
			'Download the invoice PDF for a customer. Requires customer_information:invoices:read.',
		riskLevel: 'read',
	},
	'offerings.list': {
		method: 'GET',
		path: '/projects/{project_id}/offerings',
		query: ['starting_after', 'limit', 'expand'],
		description:
			'Get a list of offerings. Requires project_configuration:offerings:read.',
		riskLevel: 'read',
	},
	'offerings.create': {
		method: 'POST',
		path: '/projects/{project_id}/offerings',
		query: [],
		description:
			'Create an offering. Requires project_configuration:offerings:read_write.',
		riskLevel: 'write',
	},
	'offerings.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/offerings/{offering_id}',
		query: [],
		description:
			'Delete an offering and its attached packages. This removes the record. Requires project_configuration:offerings:read_write.',
		riskLevel: 'destructive',
	},
	'offerings.get': {
		method: 'GET',
		path: '/projects/{project_id}/offerings/{offering_id}',
		query: ['expand'],
		description:
			'Get an offering. Requires project_configuration:offerings:read.',
		riskLevel: 'read',
	},
	'offerings.update': {
		method: 'POST',
		path: '/projects/{project_id}/offerings/{offering_id}',
		query: [],
		description:
			'Change the current offering or replace its metadata. Include every metadata entry to keep. Requires project_configuration:offerings:read_write.',
		riskLevel: 'destructive',
	},
	'offerings.editDetails': {
		method: 'POST',
		path: '/projects/{project_id}/offerings/{offering_id}',
		query: [],
		description:
			'Edit only display_name on this offering. Requires project_configuration:offerings:read_write.',
		riskLevel: 'write',
	},
	'offerings.archive': {
		method: 'POST',
		path: '/projects/{project_id}/offerings/{offering_id}/actions/archive',
		query: [],
		description:
			'Archive an offering. Requires project_configuration:offerings:read_write.',
		riskLevel: 'destructive',
	},
	'offerings.unarchive': {
		method: 'POST',
		path: '/projects/{project_id}/offerings/{offering_id}/actions/unarchive',
		query: [],
		description:
			'Unarchive an offering. Requires project_configuration:offerings:read_write.',
		riskLevel: 'write',
	},
	'packages.list': {
		method: 'GET',
		path: '/projects/{project_id}/offerings/{offering_id}/packages',
		query: ['starting_after', 'limit', 'expand'],
		description:
			'Get a list of packages in an offering. Requires project_configuration:packages:read.',
		riskLevel: 'read',
	},
	'packages.create': {
		method: 'POST',
		path: '/projects/{project_id}/offerings/{offering_id}/packages',
		query: [],
		description:
			'Create a package. Requires project_configuration:packages:read_write.',
		riskLevel: 'write',
	},
	'packages.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/packages/{package_id}',
		query: [],
		description:
			'Delete a package. This removes the record. Requires project_configuration:packages:read_write.',
		riskLevel: 'destructive',
	},
	'packages.get': {
		method: 'GET',
		path: '/projects/{project_id}/packages/{package_id}',
		query: ['expand'],
		description: 'Get a package. Requires project_configuration:packages:read.',
		riskLevel: 'read',
	},
	'packages.update': {
		method: 'POST',
		path: '/projects/{project_id}/packages/{package_id}',
		query: [],
		description:
			'Update a package. Requires project_configuration:packages:read_write.',
		riskLevel: 'write',
	},
	'packages.attachProducts': {
		method: 'POST',
		path: '/projects/{project_id}/packages/{package_id}/actions/attach_products',
		query: [],
		description:
			'Attach a set of products to a package. Requires project_configuration:packages:read_write.',
		riskLevel: 'destructive',
	},
	'packages.detachProducts': {
		method: 'POST',
		path: '/projects/{project_id}/packages/{package_id}/actions/detach_products',
		query: [],
		description:
			'Detach a set of products from a package. Requires project_configuration:packages:read_write.',
		riskLevel: 'destructive',
	},
	'packages.listProducts': {
		method: 'GET',
		path: '/projects/{project_id}/packages/{package_id}/products',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of products attached to a given package of an offering. Requires project_configuration:packages:read.',
		riskLevel: 'read',
	},
	'assets.listFonts': {
		method: 'GET',
		path: '/projects/{project_id}/fonts',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of fonts. Requires project_configuration:offerings:read.',
		riskLevel: 'read',
	},
	'assets.createFont': {
		method: 'POST',
		path: '/projects/{project_id}/fonts',
		query: [],
		description:
			'Upload a font. Requires project_configuration:offerings:read_write.',
		riskLevel: 'write',
	},
	'assets.listMediaAssets': {
		method: 'GET',
		path: '/projects/{project_id}/media_assets',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of media assets. Requires project_configuration:offerings:read.',
		riskLevel: 'read',
	},
	'assets.createMediaAsset': {
		method: 'POST',
		path: '/projects/{project_id}/media_assets',
		query: [],
		description:
			'Upload a media asset. Requires project_configuration:offerings:read_write.',
		riskLevel: 'write',
	},
	'paywalls.attachOffering': {
		method: 'POST',
		path: '/projects/{project_id}/paywalls/{paywall_id}/actions/attach_offering',
		query: [],
		description:
			'Attach an offering to a paywall. Requires project_configuration:offerings:read_write.',
		riskLevel: 'destructive',
	},
	'paywalls.detachOffering': {
		method: 'POST',
		path: '/projects/{project_id}/paywalls/{paywall_id}/actions/detach_offering',
		query: [],
		description:
			'Detach the offering from a paywall. Requires project_configuration:offerings:read_write.',
		riskLevel: 'destructive',
	},
	'paywalls.duplicate': {
		method: 'POST',
		path: '/projects/{project_id}/paywalls/{paywall_id}/actions/duplicate',
		query: [],
		description:
			'Copy a paywall draft or version, optionally linking it to another offering. Requires project_configuration:offerings:read_write, project_configuration:packages:read_write.',
		riskLevel: 'destructive',
	},
	'paywalls.publish': {
		method: 'POST',
		path: '/projects/{project_id}/paywalls/{paywall_id}/actions/publish',
		query: [],
		description:
			'Publish a paywall. Requires project_configuration:offerings:read_write.',
		riskLevel: 'destructive',
	},
	'paywalls.unpublish': {
		method: 'POST',
		path: '/projects/{project_id}/paywalls/{paywall_id}/actions/unpublish',
		query: [],
		description:
			'Unpublish a paywall. Requires project_configuration:offerings:read_write.',
		riskLevel: 'destructive',
	},
	'paywalls.createVersion': {
		method: 'POST',
		path: '/projects/{project_id}/paywalls/{paywall_id}/versions',
		query: [],
		description:
			'Create a paywall version. Requires project_configuration:offerings:read_write.',
		riskLevel: 'write',
	},
	'paywalls.getVersion': {
		method: 'GET',
		path: '/projects/{project_id}/paywalls/{paywall_id}/versions/{version_id}',
		query: [],
		description:
			'Get a paywall version. Requires project_configuration:offerings:read.',
		riskLevel: 'read',
	},
	'paywalls.list': {
		method: 'GET',
		path: '/projects/{project_id}/paywalls',
		query: ['starting_after', 'limit', 'expand'],
		description:
			'Get a list of paywalls. Requires project_configuration:offerings:read.',
		riskLevel: 'read',
	},
	'paywalls.create': {
		method: 'POST',
		path: '/projects/{project_id}/paywalls',
		query: [],
		description:
			'Create a paywall. Requires project_configuration:offerings:read_write.',
		riskLevel: 'write',
	},
	'paywalls.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/paywalls/{paywall_id}',
		query: [],
		description:
			'Delete a paywall. This removes the record. Requires project_configuration:offerings:read_write.',
		riskLevel: 'destructive',
	},
	'paywalls.get': {
		method: 'GET',
		path: '/projects/{project_id}/paywalls/{paywall_id}',
		query: ['expand'],
		description:
			'Get a paywall. Requires project_configuration:offerings:read.',
		riskLevel: 'read',
	},
	'paywalls.update': {
		method: 'PATCH',
		path: '/projects/{project_id}/paywalls/{paywall_id}',
		query: [],
		description:
			'Edit the paywall draft at a specific revision. Supply complete components and localization maps when replacing them. Requires project_configuration:offerings:read_write.',
		riskLevel: 'destructive',
	},
	'paywalls.rename': {
		method: 'PATCH',
		path: '/projects/{project_id}/paywalls/{paywall_id}',
		query: [],
		description:
			'Edit only revision, name on this paywall. Requires project_configuration:offerings:read_write.',
		riskLevel: 'write',
	},
	'products.list': {
		method: 'GET',
		path: '/projects/{project_id}/products',
		query: ['app_id', 'starting_after', 'limit', 'expand'],
		description:
			'Get a list of products. Requires project_configuration:products:read.',
		riskLevel: 'read',
	},
	'products.create': {
		method: 'POST',
		path: '/projects/{project_id}/products',
		query: [],
		description:
			'Create a product. Requires project_configuration:products:read_write.',
		riskLevel: 'write',
	},
	'products.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/products/{product_id}',
		query: [],
		description:
			'Delete a product. This removes the record. Requires project_configuration:products:read_write.',
		riskLevel: 'destructive',
	},
	'products.get': {
		method: 'GET',
		path: '/projects/{project_id}/products/{product_id}',
		query: ['expand'],
		description: 'Get a product. Requires project_configuration:products:read.',
		riskLevel: 'read',
	},
	'products.update': {
		method: 'POST',
		path: '/projects/{project_id}/products/{product_id}',
		query: ['expand'],
		description:
			'Update a product. Requires project_configuration:products:read_write.',
		riskLevel: 'destructive',
	},
	'products.rename': {
		method: 'POST',
		path: '/projects/{project_id}/products/{product_id}',
		query: ['expand'],
		description:
			'Edit only display_name on this product. Requires project_configuration:products:read_write.',
		riskLevel: 'write',
	},
	'products.archive': {
		method: 'POST',
		path: '/projects/{project_id}/products/{product_id}/actions/archive',
		query: [],
		description:
			'Archive a product. Requires project_configuration:products:read_write.',
		riskLevel: 'destructive',
	},
	'products.unarchive': {
		method: 'POST',
		path: '/projects/{project_id}/products/{product_id}/actions/unarchive',
		query: [],
		description:
			'Unarchive a product. Requires project_configuration:products:read_write.',
		riskLevel: 'write',
	},
	'products.createInStore': {
		method: 'POST',
		path: '/projects/{project_id}/products/{product_id}/create_in_store',
		query: [],
		description:
			'Create a product in the connected store. Check store status before retrying. Requires project_configuration:products:read_write.',
		riskLevel: 'destructive',
	},
	'projects.list': {
		method: 'GET',
		path: '/projects',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of projects. Requires project_configuration:projects:read.',
		riskLevel: 'read',
	},
	'projects.create': {
		method: 'POST',
		path: '/projects',
		query: [],
		description:
			'Creates a new project. Requires project_configuration:projects:read_write.',
		riskLevel: 'write',
	},
	'projects.getCustomerCenter': {
		method: 'GET',
		path: '/projects/{project_id}/customer_center',
		query: ['locales'],
		description:
			'Get the Customer Center configuration. Requires project_configuration:projects:read.',
		riskLevel: 'read',
	},
	'projects.updateCustomerCenter': {
		method: 'PATCH',
		path: '/projects/{project_id}/customer_center',
		query: ['locales'],
		description:
			'Change the live Customer Center. Include all entries to keep in each supplied collection. Requires project_configuration:projects:read_write.',
		riskLevel: 'destructive',
	},
	'projects.listSecretApiKeys': {
		method: 'GET',
		path: '/projects/{project_id}/secret_api_keys',
		query: ['limit', 'starting_after'],
		description:
			'List the secret API keys of a project. Requires project_configuration:api_keys:read. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'read',
	},
	'projects.createSecretApiKey': {
		method: 'POST',
		path: '/projects/{project_id}/secret_api_keys',
		query: [],
		description:
			'Create a secret API key. Save the returned key now. It cannot be retrieved again. Requires project_configuration:api_keys:read_write. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'destructive',
	},
	'projects.revokeSecretApiKey': {
		method: 'DELETE',
		path: '/projects/{project_id}/secret_api_keys/{secret_api_key_id}',
		query: [],
		description:
			'Revoke a secret API key. Requires project_configuration:api_keys:read_write. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'destructive',
	},
	'projects.getSecretApiKey': {
		method: 'GET',
		path: '/projects/{project_id}/secret_api_keys/{secret_api_key_id}',
		query: [],
		description:
			'Get a secret API key. Requires project_configuration:api_keys:read. Requires a separately scoped API key. OAuth tokens cannot be used.',
		riskLevel: 'read',
	},
	'purchases.search': {
		method: 'GET',
		path: '/projects/{project_id}/purchases',
		query: ['store_purchase_identifier', 'expand'],
		description:
			'Search one-time purchases by store purchase identifier. Requires customer_information:purchases:read.',
		riskLevel: 'read',
	},
	'purchases.get': {
		method: 'GET',
		path: '/projects/{project_id}/purchases/{purchase_id}',
		query: ['expand'],
		description:
			'Get a purchase. Requires customer_information:purchases:read.',
		riskLevel: 'read',
	},
	'purchases.refund': {
		method: 'POST',
		path: '/projects/{project_id}/purchases/{purchase_id}/actions/refund',
		query: [],
		description:
			'Refund a Web Billing purchase and revoke access immediately. Requires customer_information:purchases:read_write.',
		riskLevel: 'destructive',
	},
	'purchases.reissueRedemptionLink': {
		method: 'POST',
		path: '/projects/{project_id}/purchases/{purchase_id}/actions/reissue_redemption_link',
		query: [],
		description:
			'Issue a new link and attempt to email the purchaser unless send_email is false. Check email_sent. Suppression, failure or unconfirmed delivery can leave it false. Earlier links stop working, including those for other purchases in the same checkout. The new link is returned once. Requires customer_information:customers:read_write, customer_information:subscriptions:read_write, customer_information:purchases:read_write.',
		riskLevel: 'destructive',
	},
	'purchases.listEntitlements': {
		method: 'GET',
		path: '/projects/{project_id}/purchases/{purchase_id}/entitlements',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of entitlements associated with a purchase. Requires customer_information:purchases:read.',
		riskLevel: 'read',
	},
	'subscriptions.listStoreTransactions': {
		method: 'GET',
		path: '/projects/{project_id}/subscriptions/{subscription_id}/transactions',
		query: ['starting_after', 'limit', 'sort', 'direction'],
		description:
			"Get a Play Store or App Store subscription's transactions. Requires customer_information:subscriptions:read.",
		riskLevel: 'read',
	},
	'subscriptions.refundStoreTransaction': {
		method: 'POST',
		path: '/projects/{project_id}/subscriptions/{subscription_id}/transactions/{transaction_id}/actions/refund',
		query: [],
		description:
			'Refund a Play Store or Galaxy transaction. By default this cancels the subscription and revokes access immediately. Only Play Store supports revoke=false. Play Pass subscriptions are always revoked. Requires customer_information:subscriptions:read_write.',
		riskLevel: 'destructive',
	},
	'subscriptions.search': {
		method: 'GET',
		path: '/projects/{project_id}/subscriptions',
		query: ['store_subscription_identifier', 'include_scheduled', 'expand'],
		description:
			'Search subscriptions by store subscription identifier. Requires customer_information:subscriptions:read.',
		riskLevel: 'read',
	},
	'subscriptions.get': {
		method: 'GET',
		path: '/projects/{project_id}/subscriptions/{subscription_id}',
		query: ['expand'],
		description:
			'Get a subscription. Requires customer_information:subscriptions:read.',
		riskLevel: 'read',
	},
	'subscriptions.cancel': {
		method: 'POST',
		path: '/projects/{project_id}/subscriptions/{subscription_id}/actions/cancel',
		query: [],
		description:
			'Cancel Web Billing or Play Store renewal without a refund. Access continues until the current period ends. Requires customer_information:subscriptions:read_write.',
		riskLevel: 'destructive',
	},
	'subscriptions.extend': {
		method: 'POST',
		path: '/projects/{project_id}/subscriptions/{subscription_id}/actions/extend',
		query: [],
		description:
			'Extend the current billing period of a subscription. Requires customer_information:subscriptions:read_write.',
		riskLevel: 'destructive',
	},
	'subscriptions.refund': {
		method: 'POST',
		path: '/projects/{project_id}/subscriptions/{subscription_id}/actions/refund',
		query: [],
		description:
			'Refund the latest Web Billing payment and cancel the subscription. Access ends immediately. Requires customer_information:subscriptions:read_write.',
		riskLevel: 'destructive',
	},
	'subscriptions.reissueRedemptionLink': {
		method: 'POST',
		path: '/projects/{project_id}/subscriptions/{subscription_id}/actions/reissue_redemption_link',
		query: [],
		description:
			'Issue a new link and attempt to email the purchaser unless send_email is false. Check email_sent. Suppression, failure or unconfirmed delivery can leave it false. Earlier links stop working, including those for other purchases in the same checkout. The new link is returned once. Requires customer_information:customers:read_write, customer_information:subscriptions:read_write, customer_information:purchases:read_write.',
		riskLevel: 'destructive',
	},
	'subscriptions.listEntitlements': {
		method: 'GET',
		path: '/projects/{project_id}/subscriptions/{subscription_id}/entitlements',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of entitlements associated with a subscription. Requires customer_information:subscriptions:read.',
		riskLevel: 'read',
	},
	'currencies.listBalances': {
		method: 'GET',
		path: '/projects/{project_id}/customers/{customer_id}/virtual_currencies',
		query: ['include_empty_balances', 'starting_after', 'limit'],
		description:
			"Get a list of customer's in-app currency (virtual currency) balances. Requires customer_information:purchases:read.",
		riskLevel: 'read',
	},
	'currencies.createTransaction': {
		method: 'POST',
		path: '/projects/{project_id}/customers/{customer_id}/virtual_currencies/transactions',
		query: ['include_empty_balances'],
		description:
			'Create an in-app currency (virtual currency) transaction. Requires customer_information:purchases:read_write.',
		riskLevel: 'destructive',
	},
	'currencies.updateBalance': {
		method: 'POST',
		path: '/projects/{project_id}/customers/{customer_id}/virtual_currencies/update_balance',
		query: ['include_empty_balances'],
		description:
			'Update an in-app currency (virtual currency) balance without creating a transaction. Requires customer_information:purchases:read_write.',
		riskLevel: 'destructive',
	},
	'currencies.list': {
		method: 'GET',
		path: '/projects/{project_id}/virtual_currencies',
		query: ['starting_after', 'limit'],
		description:
			'Get a list of in-app currencies (virtual currencies). Requires project_configuration:virtual_currencies:read.',
		riskLevel: 'read',
	},
	'currencies.create': {
		method: 'POST',
		path: '/projects/{project_id}/virtual_currencies',
		query: [],
		description:
			'Create an in-app currency (virtual currency). Requires project_configuration:virtual_currencies:read_write.',
		riskLevel: 'write',
	},
	'currencies.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}/virtual_currencies/{virtual_currency_code}',
		query: [],
		description:
			'Delete an in-app currency (virtual currency). This removes the record. Requires project_configuration:virtual_currencies:read_write.',
		riskLevel: 'destructive',
	},
	'currencies.get': {
		method: 'GET',
		path: '/projects/{project_id}/virtual_currencies/{virtual_currency_code}',
		query: [],
		description:
			'Get an in-app currency (virtual currency). Requires project_configuration:virtual_currencies:read.',
		riskLevel: 'read',
	},
	'currencies.update': {
		method: 'POST',
		path: '/projects/{project_id}/virtual_currencies/{virtual_currency_code}',
		query: [],
		description:
			'Change the currency and its product grants. Include all grants to keep. Requires project_configuration:virtual_currencies:read_write.',
		riskLevel: 'destructive',
	},
	'currencies.editDetails': {
		method: 'POST',
		path: '/projects/{project_id}/virtual_currencies/{virtual_currency_code}',
		query: [],
		description:
			'Edit only name, description on this virtual currency. Requires project_configuration:virtual_currencies:read_write.',
		riskLevel: 'write',
	},
	'currencies.archive': {
		method: 'POST',
		path: '/projects/{project_id}/virtual_currencies/{virtual_currency_code}/actions/archive',
		query: [],
		description:
			'Archive an in-app currency (virtual currency). Requires project_configuration:virtual_currencies:read_write.',
		riskLevel: 'destructive',
	},
	'currencies.unarchive': {
		method: 'POST',
		path: '/projects/{project_id}/virtual_currencies/{virtual_currency_code}/actions/unarchive',
		query: [],
		description:
			'Unarchive an in-app currency (virtual currency). Requires project_configuration:virtual_currencies:read_write.',
		riskLevel: 'write',
	},
} as const;
