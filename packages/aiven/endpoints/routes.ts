// https://api.aiven.io/doc/openapi.json
export const routes = {
	'accounts.createAuthenticationMethod': {
		path: '/account/{account_id}/authentication',
		method: 'POST',
		description:
			'Create a new authentication method. OAuth needs accounts:write, authentication:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'accounts.listAuthenticationMethods': {
		path: '/account/{account_id}/authentication',
		method: 'GET',
		description:
			'List authentication methods. OAuth needs accounts:read, authentication:read.',
		riskLevel: 'read',
		empty: false,
	},
	'accounts.create': {
		path: '/account',
		method: 'POST',
		description: 'Create a new account. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'accounts.list': {
		path: '/account',
		method: 'GET',
		description: 'List accounts you have access to. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'accounts.delete': {
		path: '/account/{account_id}',
		method: 'DELETE',
		description: 'Delete empty account. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'accounts.get': {
		path: '/account/{account_id}',
		method: 'GET',
		description: 'Get account details. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'accounts.update': {
		path: '/account/{account_id}',
		method: 'PUT',
		description: 'Update existing account. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'accounts.move': {
		path: '/account/{account_id}/parent_account',
		method: 'PUT',
		description:
			'Move an existing organization unit. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'accounts.listUserProjects': {
		path: '/account/{account_id}/user/{user_id}/projects',
		method: 'GET',
		description:
			'List projects associated with this account that user has access to. OAuth needs accounts:read, projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listDiscoveredOrganization': {
		path: '/organization/{organization_id}/discovered-organizations',
		method: 'GET',
		description:
			'List the other organizations that existing managed users are part of. OAuth needs accounts:read, user:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getAuthenticationConfig': {
		path: '/organization/{organization_id}/config/authentication',
		method: 'GET',
		description:
			'Retrieve authentication configuration. OAuth needs accounts:read, authentication:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.updateAuthenticationConfig': {
		path: '/organization/{organization_id}/config/authentication',
		method: 'PATCH',
		description:
			'Update authentication configuration. OAuth needs accounts:write, authentication:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getBillingReport': {
		path: '/organization/{organization_id}/billing-report',
		method: 'POST',
		description:
			'Get the billing report for an organization. OAuth needs billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.delete': {
		path: '/organization/{organization_id}',
		method: 'DELETE',
		description: 'Delete an organization. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.get': {
		path: '/organization/{organization_id}',
		method: 'GET',
		description:
			'Get information about an organization. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.update': {
		path: '/organization/{organization_id}',
		method: 'PATCH',
		description: "Update organization's details. OAuth needs accounts:write.",
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getEventLogs': {
		path: '/organization/{organization_id}/event-logs',
		method: 'POST',
		description: 'Get platform event log entries. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.createGovernanceAccess': {
		path: '/organization/{organization_id}/governance/access',
		method: 'POST',
		description: 'Create organization access. OAuth needs accounts:read.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.listGovernanceAccess': {
		path: '/organization/{organization_id}/governance/access',
		method: 'GET',
		description: 'List access for organization. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.deleteGovernanceAccess': {
		path: '/organization/{organization_id}/governance/access/{access_id}',
		method: 'DELETE',
		description: 'Delete organization access. OAuth needs accounts:read.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getGovernanceAccess': {
		path: '/organization/{organization_id}/governance/access/{access_id}',
		method: 'GET',
		description: 'Get organization access details. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getIpAllowList': {
		path: '/organization/{organization_id}/config/api-client-ip-allowlist',
		method: 'GET',
		description:
			'Get organization IP range allowlist. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.setIpAllowList': {
		path: '/organization/{organization_id}/config/api-client-ip-allowlist',
		method: 'PUT',
		description:
			'Set organization IP range allowlist. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.createProjects': {
		path: '/organization/{organization_id}/projects',
		method: 'POST',
		description:
			'Create project under the organization. OAuth needs accounts:write, projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.listProjects': {
		path: '/organization/{organization_id}/projects',
		method: 'GET',
		description:
			'List projects under the organization. OAuth needs accounts:read, projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.deleteProjects': {
		path: '/organization/{organization_id}/project/{project_id}',
		method: 'DELETE',
		description:
			'Delete project under the organization. OAuth needs accounts:write, projects:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.getProjects': {
		path: '/organization/{organization_id}/project/{project_id}',
		method: 'GET',
		description:
			'Retrieve project under the organization. OAuth needs accounts:read, projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.updateProjects': {
		path: '/organization/{organization_id}/project/{project_id}',
		method: 'PATCH',
		description:
			'Update project under the organization. OAuth needs accounts:write, projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getServiceLogCounts': {
		path: '/organization/{organization_id}/project/{project_id}/service/{service_id}/logs/counts',
		method: 'POST',
		description:
			'Get the number of service log entries per severity in a time window, in total and per time bucket. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getServiceLogs': {
		path: '/organization/{organization_id}/project/{project_id}/service/{service_id}/logs',
		method: 'POST',
		description: 'Get service log entries. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.acceptInvitation': {
		path: '/organization/{organization_id}/invitation/{user_email}',
		method: 'POST',
		description:
			'Accept a user invitation to the organization. OAuth needs accounts:read.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.deleteUserInvitation': {
		path: '/organization/{organization_id}/invitation/{user_email}',
		method: 'DELETE',
		description:
			'Remove an invitation to the organization. OAuth needs accounts:read.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.listUserInvitations': {
		path: '/organization/{organization_id}/invitation',
		method: 'GET',
		description:
			'List user invitations to the organization. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.inviteUser': {
		path: '/organization/{organization_id}/invitation',
		method: 'POST',
		description:
			'Invite a user to the organization. OAuth needs accounts:read.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.getProjectEventLogs': {
		path: '/organization/{organization_id}/project/{project_id}/event-logs',
		method: 'POST',
		description:
			'Get platform event log entries for a project. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.createUserOrganization': {
		path: '/organizations',
		method: 'POST',
		description: 'Create an organization. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.list': {
		path: '/organizations',
		method: 'GET',
		description:
			'List organizations the user belongs to. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listVcsIntegration': {
		path: '/organization/{organization_id}/application/vcs-integrations',
		method: 'GET',
		description:
			'List VCS integrations of an organization. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listVcsIntegrationRepositoryBranch': {
		path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories/{remote_repository_id}/branches',
		method: 'GET',
		description:
			'List branches of a repository of a VCS integration. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listVcsIntegrationRepositoryContainerManifestFiles': {
		path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories/{remote_repository_id}/refs/{commit_sha}/container-manifest-files',
		method: 'GET',
		description:
			'List container manifest files (Docker and Docker Compose files) in a repository at a specific commit. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listVcsIntegrationRepository': {
		path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories',
		method: 'GET',
		description:
			'List repositories of a VCS integration. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getListProjectVpcPeeringConnectionTypes': {
		path: '/project/{project}/vpc-peering-connection-types',
		method: 'GET',
		description:
			'List VPC peering connection types for a project. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listAlerts': {
		path: '/project/{project}/alerts',
		method: 'GET',
		description: 'List active alerts for a project. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getGenerateSbomDownloadUrl': {
		path: '/project/{project}/generate-sbom-download-url/{file_format}',
		method: 'GET',
		description: 'Generate SBOM for project. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listPrivatelinkAvailability': {
		path: '/project/{project}/privatelink-availability',
		method: 'GET',
		description:
			'List Privatelink cloud availability and prices for a project. OAuth needs privatelink:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listServicePlan': {
		path: '/project/{project}/service-types/{service_type}/plans',
		method: 'GET',
		description: 'List service plans. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getServicePlanPrice': {
		path: '/project/{project}/pricing/service-types/{service_type}/plans/{service_plan}/clouds/{cloud}',
		method: 'GET',
		description: 'Get plan pricing. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getServicePlanSpecs': {
		path: '/project/{project}/service-types/{service_type}/plans/{service_plan}',
		method: 'GET',
		description: 'Get service plan details. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getServiceTypes': {
		path: '/project/{project}/service-types/{service_type}',
		method: 'GET',
		description: 'Get service type details. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listServiceTypes': {
		path: '/project/{project}/service-types',
		method: 'GET',
		description: 'List service types. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listTags': {
		path: '/project/{project}/tags',
		method: 'GET',
		description:
			'List all tags attached to this project. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.updateTags': {
		path: '/project/{project}/tags',
		method: 'PATCH',
		description:
			"Update one or more tags, creating ones that don't exist, and deleting ones given NULL value. OAuth needs projects:write.",
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.createVpc': {
		path: '/project/{project}/vpcs',
		method: 'POST',
		description:
			'Create a VPC in a cloud for the project. OAuth needs projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.listVpc': {
		path: '/project/{project}/vpcs',
		method: 'GET',
		description: 'List VPCs for a project. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.deleteVpc': {
		path: '/project/{project}/vpcs/{project_vpc_id}',
		method: 'DELETE',
		description: 'Delete a project VPC. OAuth needs projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.getVpc': {
		path: '/project/{project}/vpcs/{project_vpc_id}',
		method: 'GET',
		description: 'Get VPC information. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.createVpcPeeringConnection': {
		path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections',
		method: 'POST',
		description:
			'Create a peering connection for a project VPC. OAuth needs projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.deleteVpcPeeringConnection': {
		path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/peer-accounts/{peer_cloud_account}/peer-vpcs/{peer_vpc}',
		method: 'DELETE',
		description:
			'Delete a peering connection for a project VPC. OAuth needs projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.updateVpcPeeringConnection': {
		path: '/project/{project}/vpcs/{project_vpc_id}/user-peer-network-cidrs',
		method: 'PUT',
		description:
			'Update user-defined peer network CIDRs for a project VPC. OAuth needs projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.deleteVpcPeeringConnectionWithRegion': {
		path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/peer-accounts/{peer_cloud_account}/peer-vpcs/{peer_vpc}/peer-regions/{peer_region}',
		method: 'DELETE',
		description:
			'Delete a peering connection for a project VPC. OAuth needs projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.deleteVpcPeeringConnectionWithResourceGroup': {
		path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/peer-accounts/{peer_cloud_account}/peer-resource-groups/{peer_resource_group}/peer-vpcs/{peer_vpc}',
		method: 'DELETE',
		description:
			'Delete a peering connection for a project VPC. OAuth needs projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.refreshVpcPeeringConnections': {
		path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/refresh',
		method: 'POST',
		description:
			'Check if the state of peering connections in the cloud has changed. OAuth needs projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.addAcl': {
		path: '/project/{project}/service/{service_name}/acl',
		method: 'POST',
		description: 'Add Aiven Kafka ACL entry. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.listAcl': {
		path: '/project/{project}/service/{service_name}/acl',
		method: 'GET',
		description:
			'List Aiven ACL entries for Kafka service. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.deleteAcl': {
		path: '/project/{project}/service/{service_name}/acl/{kafka_acl_id}',
		method: 'DELETE',
		description: 'Delete a Kafka ACL entry. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.addNativeAcl': {
		path: '/project/{project}/service/{service_name}/kafka/acl',
		method: 'POST',
		description: 'Add a Kafka-native ACL entry. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.listNativeAcl': {
		path: '/project/{project}/service/{service_name}/kafka/acl',
		method: 'GET',
		description: 'List Kafka-native ACL entries. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.deleteNativeAcl': {
		path: '/project/{project}/service/{service_name}/kafka/acl/{kafka_acl_id}',
		method: 'DELETE',
		description: 'Delete a Kafka-native ACL entry. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.getNativeAcl': {
		path: '/project/{project}/service/{service_name}/kafka/acl/{kafka_acl_id}',
		method: 'GET',
		description:
			'Get single Kafka-native ACL entry. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.createQuota': {
		path: '/project/{project}/service/{service_name}/quota',
		method: 'POST',
		description: 'Create Kafka quota. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.deleteQuota': {
		path: '/project/{project}/service/{service_name}/quota',
		method: 'DELETE',
		description: 'Delete Kafka quota. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.listQuota': {
		path: '/project/{project}/service/{service_name}/quota',
		method: 'GET',
		description: 'List Kafka quotas. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.getQuotaDescribe': {
		path: '/project/{project}/service/{service_name}/quota/describe',
		method: 'GET',
		description: 'Describe Specific Kafka quotas. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.getTieredStorageStorageUsageByTopic': {
		path: '/project/{project}/service/{service_name}/kafka/tiered-storage/storage-usage/by-topic',
		method: 'GET',
		description:
			'Get the Kafka tiered storage object storage usage by topic. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.getTieredStorageStorageUsageTotal': {
		path: '/project/{project}/service/{service_name}/kafka/tiered-storage/storage-usage/total',
		method: 'GET',
		description:
			'Get the Kafka tiered storage total object storage usage. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.getTieredStorageSummary': {
		path: '/project/{project}/service/{service_name}/kafka/tiered-storage/summary',
		method: 'GET',
		description:
			'Get the Kafka tiered storage summary. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.createTopic': {
		path: '/project/{project}/service/{service_name}/topic',
		method: 'POST',
		description: 'Create a Kafka topic. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.listTopic': {
		path: '/project/{project}/service/{service_name}/topic',
		method: 'GET',
		description: 'Get Kafka topic list. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.deleteTopic': {
		path: '/project/{project}/service/{service_name}/topic/{topic_name}',
		method: 'DELETE',
		description: 'Delete a Kafka topic. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.getTopic': {
		path: '/project/{project}/service/{service_name}/topic/{topic_name}',
		method: 'GET',
		description: 'Get Kafka topic info. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.updateTopic': {
		path: '/project/{project}/service/{service_name}/topic/{topic_name}',
		method: 'PUT',
		description: 'Update a Kafka topic. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.listTopicMessage': {
		path: '/project/{project}/service/{service_name}/kafka/rest/topics/{topic_name}/messages',
		method: 'POST',
		description: 'List kafka topic messages. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.produceMessage': {
		path: '/project/{project}/service/{service_name}/kafka/rest/topics/{topic_name}/produce',
		method: 'POST',
		description:
			'Produce message into a kafka topic. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.addSchemaRegistryAcl': {
		path: '/project/{project}/service/{service_name}/kafka/schema-registry/acl',
		method: 'POST',
		description: 'Add a Schema Registry ACL entry. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.listSchemaRegistryAcl': {
		path: '/project/{project}/service/{service_name}/kafka/schema-registry/acl',
		method: 'GET',
		description: 'List Schema Registry ACL entries. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.deleteSchemaRegistryAcl': {
		path: '/project/{project}/service/{service_name}/kafka/schema-registry/acl/{schema_registry_acl_id}',
		method: 'DELETE',
		description:
			'Delete a Schema Registry ACL entry. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.checkSchemaCompatibility': {
		path: '/project/{project}/service/{service_name}/kafka/schema/compatibility/subjects/{subject_name}/versions/{version_id}',
		method: 'POST',
		description:
			'Check compatibility of schema in Schema Registry. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.getSchemaRegistrySchema': {
		path: '/project/{project}/service/{service_name}/kafka/schema/schemas/ids/{schema_id}',
		method: 'GET',
		description: 'Get schema in Schema Registry. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.deleteSchemaRegistrySubject': {
		path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}',
		method: 'DELETE',
		description: 'Delete Schema Registry subject. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.deleteSchemaRegistrySubjectVersion': {
		path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}',
		method: 'DELETE',
		description:
			'Delete Schema Registry subject version. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.getSchemaRegistrySubjectVersion': {
		path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}',
		method: 'GET',
		description:
			'Get Schema Registry Subject version. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.registerSchemaVersion': {
		path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions',
		method: 'POST',
		description:
			'Register a new Schema in Schema Registry. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafka.getSchemaRegistrySubjectVersions': {
		path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions',
		method: 'GET',
		description:
			'Get Schema Registry subject versions. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafka.getSchemaRegistrySubjects': {
		path: '/project/{project}/service/{service_name}/kafka/schema/subjects',
		method: 'GET',
		description: 'Lists Schema Registry subjects. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.getListProjectServiceTypes': {
		path: '/project/{project}/service_types',
		method: 'GET',
		description: 'List service types for a project. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.getLogs': {
		path: '/project/{project}/service/{service_name}/logs',
		method: 'POST',
		description: 'Get service log entries. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.listProjectServiceTags': {
		path: '/project/{project}/service/{service_name}/tags',
		method: 'GET',
		description:
			'List all tags attached to the service. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.updateProjectServiceTags': {
		path: '/project/{project}/service/{service_name}/tags',
		method: 'PATCH',
		description:
			"Update one or more tags, creating ones that don't exist, and deleting ones given NULL value. OAuth needs services:write.",
		riskLevel: 'destructive',
		empty: false,
	},
	'services.listAlerts': {
		path: '/project/{project}/service/{service_name}/alerts',
		method: 'GET',
		description: 'List active alerts for service. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.getBackupReport': {
		path: '/project/{project}/service/{service_name}/backup_to_another_region/report',
		method: 'POST',
		description:
			"Get service's backup to another region information. OAuth needs services:write.",
		riskLevel: 'read',
		empty: false,
	},
	'services.getBackups': {
		path: '/project/{project}/service/{service_name}/backups',
		method: 'GET',
		description: 'Get service backup information. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.create': {
		path: '/project/{project}/service',
		method: 'POST',
		description: 'Create a service. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.list': {
		path: '/project/{project}/service',
		method: 'GET',
		description: 'List services. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.createDatabase': {
		path: '/project/{project}/service/{service_name}/db',
		method: 'POST',
		description:
			'Create a new logical database for service. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.listDatabase': {
		path: '/project/{project}/service/{service_name}/db',
		method: 'GET',
		description: 'List service databases. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.deleteDatabase': {
		path: '/project/{project}/service/{service_name}/db/{dbname}',
		method: 'DELETE',
		description: 'Delete a logical database. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.delete': {
		path: '/project/{project}/service/{service_name}',
		method: 'DELETE',
		description: 'Terminate a service. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.get': {
		path: '/project/{project}/service/{service_name}',
		method: 'GET',
		description: 'Get service information. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.update': {
		path: '/project/{project}/service/{service_name}',
		method: 'PUT',
		description: 'Update service configuration. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.enableWrites': {
		path: '/project/{project}/service/{service_name}/enable-writes',
		method: 'POST',
		description:
			'Temporarily enable writes for a service in read-only mode. Will only work if disk usage is lower than 99.0%. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.getGetMigrationStatus': {
		path: '/project/{project}/service/{service_name}/migration',
		method: 'GET',
		description: 'Get migration status. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.startMaintenance': {
		path: '/project/{project}/service/{service_name}/maintenance/start',
		method: 'PUT',
		description: 'Start maintenance updates. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.listPrivatelinkAwsConnection': {
		path: '/project/{project}/service/{service_name}/privatelink/aws/connections',
		method: 'GET',
		description:
			'List VPC Endpoint connections for an AWS Privatelink Endpoint Service. OAuth needs privatelink:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.createPrivatelinkAws': {
		path: '/project/{project}/service/{service_name}/privatelink/aws',
		method: 'POST',
		description:
			'Create an AWS Privatelink Endpoint Service. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.deletePrivatelinkAws': {
		path: '/project/{project}/service/{service_name}/privatelink/aws',
		method: 'DELETE',
		description:
			'Delete an AWS Privatelink Endpoint Service. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.getPrivatelinkAws': {
		path: '/project/{project}/service/{service_name}/privatelink/aws',
		method: 'GET',
		description:
			'Get AWS Privatelink Endpoint Service information. OAuth needs privatelink:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.updatePrivatelinkAws': {
		path: '/project/{project}/service/{service_name}/privatelink/aws',
		method: 'PUT',
		description:
			'Update an AWS Privatelink Endpoint Service. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.approveAzureConnection': {
		path: '/project/{project}/service/{service_name}/privatelink/azure/connections/{privatelink_connection_id}/approve',
		method: 'POST',
		description:
			'Approve an Azure private endpoint connection pending user approval. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.listPrivatelinkAzureConnection': {
		path: '/project/{project}/service/{service_name}/privatelink/azure/connections',
		method: 'GET',
		description:
			'List private endpoint connections for an Azure Privatelink Service. OAuth needs privatelink:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.updatePrivatelinkAzureConnection': {
		path: '/project/{project}/service/{service_name}/privatelink/azure/connections/{privatelink_connection_id}',
		method: 'PUT',
		description:
			'Update a private endpoint connection for an Azure Privatelink Service. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.createPrivatelinkAzure': {
		path: '/project/{project}/service/{service_name}/privatelink/azure',
		method: 'POST',
		description:
			'Create an Azure Privatelink Service. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.deletePrivatelinkAzure': {
		path: '/project/{project}/service/{service_name}/privatelink/azure',
		method: 'DELETE',
		description:
			'Delete an Azure Privatelink Service. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.getPrivatelinkAzure': {
		path: '/project/{project}/service/{service_name}/privatelink/azure',
		method: 'GET',
		description:
			'Get Azure Privatelink Service information. OAuth needs privatelink:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.updatePrivatelinkAzure': {
		path: '/project/{project}/service/{service_name}/privatelink/azure',
		method: 'PUT',
		description:
			'Update an Azure Privatelink Service. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.refreshPrivatelinkAzure': {
		path: '/project/{project}/service/{service_name}/privatelink/azure/refresh',
		method: 'POST',
		description:
			'Refresh the list of Azure private endpoint connections. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.createPrivatelinkGoogleConnection': {
		path: '/project/{project}/service/{service_name}/privatelink/google/connections/{privatelink_connection_id}/approve',
		method: 'POST',
		description:
			'Approve a new Google Private Service Connect connection. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.listPrivatelinkGoogleConnection': {
		path: '/project/{project}/service/{service_name}/privatelink/google/connections',
		method: 'GET',
		description:
			'List Google Private Service Connect connections for a service. OAuth needs privatelink:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.createPrivatelinkGoogle': {
		path: '/project/{project}/service/{service_name}/privatelink/google',
		method: 'POST',
		description:
			'Create a Google Private Service Connect endpoint for a service. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.deletePrivatelinkGoogle': {
		path: '/project/{project}/service/{service_name}/privatelink/google',
		method: 'DELETE',
		description:
			'Delete a Google Private Service Connect endpoint for a service. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.getPrivatelinkGoogle': {
		path: '/project/{project}/service/{service_name}/privatelink/google',
		method: 'GET',
		description:
			'Return status of Google Private Service Connect endpoint. OAuth needs privatelink:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.refreshPrivatelinkGoogle': {
		path: '/project/{project}/service/{service_name}/privatelink/google/refresh',
		method: 'POST',
		description:
			'Initiate fetch from cloud & update to aiven DB of connections to this privatelink. OAuth needs privatelink:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.createTask': {
		path: '/project/{project}/service/{service_name}/task',
		method: 'POST',
		description: 'Create a new task for service. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.getTask': {
		path: '/project/{project}/service/{service_name}/task/{task_id}',
		method: 'GET',
		description: 'Get task result. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'services.createUser': {
		path: '/project/{project}/service/{service_name}/user',
		method: 'POST',
		description:
			'Create a new (sub) user for service. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.deleteUser': {
		path: '/project/{project}/service/{service_name}/user/{service_username}',
		method: 'DELETE',
		description: 'Delete a service user. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'services.getUser': {
		path: '/project/{project}/service/{service_name}/user/{service_username}',
		method: 'GET',
		description: 'Get details for a single user. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'authenticationMethods.linkDomain': {
		path: '/organization/{organization_id}/authentication-methods/{authentication_method_id}/domains',
		method: 'PUT',
		description:
			"Link a domain to an organization's identity provider. OAuth needs accounts:write.",
		riskLevel: 'destructive',
		empty: true,
	},
	'authenticationMethods.listOrganizationAuthDomain': {
		path: '/organization/{organization_id}/authentication-methods/{authentication_method_id}/domains',
		method: 'GET',
		description:
			"List domains linked to an organization's identity provider. OAuth needs accounts:read.",
		riskLevel: 'read',
		empty: false,
	},
	'authenticationMethods.deleteOrganizationAuthDomainUnlink': {
		path: '/organization/{organization_id}/authentication-methods/{authentication_method_id}/domains/{domain_id}',
		method: 'DELETE',
		description:
			'Unlink domain from authentication method. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'billingGroup.claimCredits': {
		path: '/billing-group/{billing_group_id}/credits',
		method: 'POST',
		description: 'Claim a credit code. OAuth needs billing:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billingGroup.listCredits': {
		path: '/billing-group/{billing_group_id}/credits',
		method: 'GET',
		description: 'List billing group credits. OAuth needs billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'billingGroup.getFeeBreakdownAggregate': {
		path: '/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown',
		method: 'GET',
		description:
			'Show fee breakdown for a billing group, aggregated by type of usage and/or service. OAuth needs accounts:read, billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'billing.createOrganizationAddress': {
		path: '/organization/{organization_id}/addresses',
		method: 'POST',
		description:
			'Create new address for an organization. OAuth needs accounts:write, billing:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billing.listOrganizationAddress': {
		path: '/organization/{organization_id}/addresses',
		method: 'GET',
		description:
			'List addresses of an organization. OAuth needs accounts:read, billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'billing.deleteOrganizationAddress': {
		path: '/organization/{organization_id}/address/{address_id}',
		method: 'DELETE',
		description:
			'Delete an address of an organization. OAuth needs accounts:write, billing:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billing.getOrganizationAddress': {
		path: '/organization/{organization_id}/address/{address_id}',
		method: 'GET',
		description:
			'Get organization address info. OAuth needs accounts:read, billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'billing.updateOrganizationAddress': {
		path: '/organization/{organization_id}/address/{address_id}',
		method: 'PATCH',
		description:
			'Update an address of an organization. OAuth needs accounts:write, billing:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudPlatforms.getListProjectClouds': {
		path: '/project/{project}/clouds',
		method: 'GET',
		description:
			'List cloud platforms for a project. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'customCloud.createEnvironment': {
		path: '/organization/{organization_id}/custom-cloud-environments',
		method: 'POST',
		description: 'Create a custom cloud. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'customCloud.deleteEnvironment': {
		path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}',
		method: 'DELETE',
		description: 'Delete a custom cloud. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'customCloud.getEnvironment': {
		path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}',
		method: 'GET',
		description: 'Retrieve a custom cloud. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'customCloud.updateEnvironment': {
		path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}',
		method: 'PUT',
		description: 'Update a custom cloud. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'customCloud.getEnvironmentPermissions': {
		path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}/permissions',
		method: 'GET',
		description:
			'Retrieve custom cloud permissions. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'customCloud.setEnvironmentPermissions': {
		path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}/permissions',
		method: 'PUT',
		description: 'Update custom cloud permissions. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'customCloud.provisionEnvironment': {
		path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}/provision',
		method: 'POST',
		description:
			'Provision custom cloud resources in Aiven. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.addOrganizationDomain': {
		path: '/organization/{organization_id}/domains',
		method: 'POST',
		description: 'Create a domain. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.listOrganizationDomains': {
		path: '/organization/{organization_id}/domains',
		method: 'GET',
		description: 'List domains. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.updateOrganizationDomain': {
		path: '/organization/{organization_id}/domains/{domain_id}',
		method: 'PATCH',
		description: 'Update a domain. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.removeOrganizationDomains': {
		path: '/organization/{organization_id}/domains/{domain_id}',
		method: 'DELETE',
		description: 'Delete a domain. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'domains.verifyOrganizationDomain': {
		path: '/organization/{organization_id}/domains/{domain_id}/verify',
		method: 'POST',
		description: 'Verify a domain. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'groups.createUserGroup': {
		path: '/organization/{organization_id}/user-groups',
		method: 'POST',
		description: 'Create a group. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'groups.listUserGroups': {
		path: '/organization/{organization_id}/user-groups',
		method: 'GET',
		description: 'List groups. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'groups.deleteUserGroup': {
		path: '/organization/{organization_id}/user-groups/{user_group_id}',
		method: 'DELETE',
		description: 'Delete a group. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'groups.getUserGroup': {
		path: '/organization/{organization_id}/user-groups/{user_group_id}',
		method: 'GET',
		description: 'Retrieve a group. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'groups.updateUserGroup': {
		path: '/organization/{organization_id}/user-groups/{user_group_id}',
		method: 'PATCH',
		description: 'Update a group. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'groups.listUserGroupMember': {
		path: '/organization/{organization_id}/user-groups/{user_group_id}/members',
		method: 'GET',
		description: 'List group members. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'groups.updateUserGroupMembers': {
		path: '/organization/{organization_id}/user-groups/{user_group_id}/members',
		method: 'PATCH',
		description: 'Add or remove group members. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'oAuth2.getUserInfo': {
		path: '/userinfo',
		method: 'GET',
		description:
			'Return the identity of the authenticated user (OIDC UserInfo). OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationBillingGroup.create': {
		path: '/organization/{organization_id}/billing-groups',
		method: 'POST',
		description:
			'Create an organization billing group. OAuth needs billing:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizationBillingGroup.list': {
		path: '/organization/{organization_id}/billing-groups',
		method: 'GET',
		description:
			'List billing groups in an organization. OAuth needs billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationBillingGroup.delete': {
		path: '/organization/{organization_id}/billing-group/{billing_group_id}',
		method: 'DELETE',
		description:
			'Delete an organization billing group. OAuth needs billing:read.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizationBillingGroup.get': {
		path: '/organization/{organization_id}/billing-group/{billing_group_id}',
		method: 'GET',
		description:
			'Get organization billing group details. OAuth needs billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationBillingGroup.update': {
		path: '/organization/{organization_id}/billing-group/{billing_group_id}',
		method: 'PUT',
		description:
			'Update organization billing group details. OAuth needs billing:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizationBillingGroup.getOrganizationBillingInvoice': {
		path: '/organization/{organization_id}/invoice/{invoice_number}',
		method: 'GET',
		description: 'Get a single invoice. OAuth needs billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationBillingGroup.listOrganizationBillingInvoiceLines': {
		path: '/organization/{organization_id}/invoice/{invoice_number}/lines',
		method: 'GET',
		description:
			'Get invoice lines for a single invoice. OAuth needs billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationBillingGroup.listOrganizationBillingInvoice': {
		path: '/organization/{organization_id}/invoices',
		method: 'GET',
		description: 'Get a list of invoices. OAuth needs billing:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationEmissions.gets': {
		path: '/organization/{organization_id}/emissions',
		method: 'GET',
		description: 'Get organization emissions data. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationVpc.listClouds': {
		path: '/organization/{organization_id}/vpc-clouds',
		method: 'GET',
		description: 'List organization VPC clouds. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationVpc.create': {
		path: '/organization/{organization_id}/vpcs',
		method: 'POST',
		description: 'Create organization VPC. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizationVpc.list': {
		path: '/organization/{organization_id}/vpcs',
		method: 'GET',
		description: 'List organization VPCs. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationVpc.delete': {
		path: '/organization/{organization_id}/vpc/{organization_vpc_id}',
		method: 'DELETE',
		description: 'Delete organization VPC. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizationVpc.get': {
		path: '/organization/{organization_id}/vpc/{organization_vpc_id}',
		method: 'GET',
		description: 'Get organization VPC. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationVpc.update': {
		path: '/organization/{organization_id}/vpc/{organization_vpc_id}',
		method: 'PUT',
		description: 'Update organization VPC. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizationVpc.createPeeringConnection': {
		path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connections',
		method: 'POST',
		description: 'Create organization VPC peering. OAuth needs accounts:read.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizationVpc.deletePeeringConnectionDeleteById': {
		path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connection/{peering_connection_id}',
		method: 'DELETE',
		description: 'Delete organization VPC peering. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizationVpc.updatePeerNetworkCidrs': {
		path: '/organization/{organization_id}/vpc/{organization_vpc_id}/user-peer-network-cidrs',
		method: 'PUT',
		description:
			'Update organization VPC user peer network CIDRs. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizationVpc.listPeeringConnectionTypes': {
		path: '/organization/{organization_id}/vpc-peering-connection-types',
		method: 'GET',
		description:
			'List organization VPC peering connection types. OAuth needs accounts:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationVpc.refreshPeeringConnections': {
		path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connections/refresh',
		method: 'POST',
		description:
			'Check if the state of peering connections in the cloud has changed. OAuth needs accounts:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'permissions.gets': {
		path: '/organization/{organization_id}/permissions/{resource_type}/{resource_id}',
		method: 'GET',
		description:
			'List of permissions. OAuth needs accounts:read, authentication:read.',
		riskLevel: 'read',
		empty: false,
	},
	'permissions.sets': {
		path: '/organization/{organization_id}/permissions/{resource_type}/{resource_id}',
		method: 'PUT',
		description:
			'Set permissions. OAuth needs accounts:write, authentication:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'permissions.updates': {
		path: '/organization/{organization_id}/permissions/{resource_type}/{resource_id}',
		method: 'PATCH',
		description:
			'Update permissions. OAuth needs accounts:write, authentication:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'projectKeyManagement.getProjectKmsGetCa': {
		path: '/project/{project}/kms/ca',
		method: 'GET',
		description: 'Retrieve project CA certificate. OAuth needs projects:read.',
		riskLevel: 'read',
		empty: false,
	},
	'application.redeploy': {
		path: '/project/{project}/service/{service_name}/application/redeploy',
		method: 'POST',
		description:
			'Trigger a rebuild and deploy of the application from its configured branch. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'clickHouse.createDatabase': {
		path: '/project/{project}/service/{service_name}/clickhouse/db',
		method: 'POST',
		description: 'Create a database. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'clickHouse.listDatabase': {
		path: '/project/{project}/service/{service_name}/clickhouse/db',
		method: 'GET',
		description: 'List all databases. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'clickHouse.deleteDatabase': {
		path: '/project/{project}/service/{service_name}/clickhouse/db/{database}',
		method: 'DELETE',
		description: 'Delete a database. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'clickHouse.deleteRole': {
		path: '/project/{project}/service/{service_name}/clickhouse/role/{role_uuid}',
		method: 'DELETE',
		description: 'Delete a role. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'clickHouse.listRole': {
		path: '/project/{project}/service/{service_name}/clickhouse/role',
		method: 'GET',
		description: 'List all roles. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'clickHouse.getTieredStorageSummary': {
		path: '/project/{project}/service/{service_name}/clickhouse/tiered-storage/summary',
		method: 'GET',
		description:
			'Get the ClickHouse tiered storage summary. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'clickHouse.createUser': {
		path: '/project/{project}/service/{service_name}/clickhouse/user',
		method: 'POST',
		description: 'Create a ClickHouse user. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'clickHouse.listUser': {
		path: '/project/{project}/service/{service_name}/clickhouse/user',
		method: 'GET',
		description: 'List all users. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'clickHouse.deleteUser': {
		path: '/project/{project}/service/{service_name}/clickhouse/user/{user_uuid}',
		method: 'DELETE',
		description: 'Delete a user. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafkaMirrorMaker.createReplicationFlow': {
		path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows',
		method: 'POST',
		description: 'Create a replication flow. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafkaMirrorMaker.getGetReplicationFlows': {
		path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows',
		method: 'GET',
		description: 'Get replication flows. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafkaMirrorMaker.deleteDeleteReplicationFlow': {
		path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows/{source_cluster}/{target_cluster}',
		method: 'DELETE',
		description: 'Delete a replication flow. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'kafkaMirrorMaker.getGetReplicationFlow': {
		path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows/{source_cluster}/{target_cluster}',
		method: 'GET',
		description: 'Get a replication flow. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'kafkaMirrorMaker.patchReplicationFlow': {
		path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows/{source_cluster}/{target_cluster}',
		method: 'PUT',
		description: 'Update a replication flow. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'openSearch.getAcl': {
		path: '/project/{project}/service/{service_name}/opensearch/acl',
		method: 'GET',
		description:
			'Show OpenSearch ACL configuration. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'openSearch.setAcl': {
		path: '/project/{project}/service/{service_name}/opensearch/acl',
		method: 'POST',
		description:
			'Set OpenSearch ACL configuration. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'openSearch.updateAcl': {
		path: '/project/{project}/service/{service_name}/opensearch/acl',
		method: 'PUT',
		description:
			'Update OpenSearch ACL configuration. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'openSearch.closeIndex': {
		path: '/project/{project}/service/{service_name}/opensearch/{index_pattern}/_close',
		method: 'POST',
		description: 'Close OpenSearch indices. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'openSearch.closeIndices': {
		path: '/project/{project}/service/{service_name}/index/close_multiple',
		method: 'POST',
		description:
			'Close multiple OpenSearch indexes. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'openSearch.deleteIndex': {
		path: '/project/{project}/service/{service_name}/index/{index_pattern}',
		method: 'DELETE',
		description: 'Delete an OpenSearch index. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'openSearch.listIndex': {
		path: '/project/{project}/service/{service_name}/index',
		method: 'GET',
		description: 'List OpenSearch indexes. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'openSearch.openIndex': {
		path: '/project/{project}/service/{service_name}/opensearch/{index_pattern}/_open',
		method: 'POST',
		description: 'Open OpenSearch indices. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'openSearch.openIndices': {
		path: '/project/{project}/service/{service_name}/index/open_multiple',
		method: 'POST',
		description:
			'Open multiple OpenSearch indexes. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'openSearch.getListRestorationsInProgress': {
		path: '/project/{project}/service/{service_name}/opensearch/_snapshot/restoration_in_progress',
		method: 'GET',
		description:
			'List restorations in progress for this service. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'openSearch.getTieredStorageSummary': {
		path: '/project/{project}/service/{service_name}/opensearch/tiered-storage/summary',
		method: 'GET',
		description:
			'Get OpenSearch tiered storage summary. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'postgreSql.getPgServiceAvailableExtensions': {
		path: '/project/{project}/service/{service_name}/pg/available-extensions',
		method: 'GET',
		description:
			'List PostgreSQL extensions that can be loaded with CREATE EXTENSION in this service. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'postgreSql.createPgBouncer': {
		path: '/project/{project}/service/{service_name}/connection_pool',
		method: 'POST',
		description:
			'Create a new connection pool for service. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'postgreSql.deletePgBouncer': {
		path: '/project/{project}/service/{service_name}/connection_pool/{pool_name}',
		method: 'DELETE',
		description: 'Delete a connection pool. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'postgreSql.updatePgBouncer': {
		path: '/project/{project}/service/{service_name}/connection_pool/{pool_name}',
		method: 'PUT',
		description: 'Update a connection pool. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'thanos.getSStorageSummary': {
		path: '/project/{project}/service/{service_name}/thanos/storage/summary',
		method: 'GET',
		description:
			'Get Thanos object storage summary. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'integrations.create': {
		path: '/project/{project}/integration',
		method: 'POST',
		description:
			'Create a new service integration. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'integrations.delete': {
		path: '/project/{project}/integration/{integration_id}',
		method: 'DELETE',
		description: 'Delete a service integration. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'integrations.get': {
		path: '/project/{project}/integration/{integration_id}',
		method: 'GET',
		description: 'Get service integration. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'integrations.update': {
		path: '/project/{project}/integration/{integration_id}',
		method: 'PUT',
		description: 'Update a service integration. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'integrations.createEndpoint': {
		path: '/project/{project}/integration_endpoint',
		method: 'POST',
		description:
			'Create a new service integration endpoint. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'integrations.listEndpoint': {
		path: '/project/{project}/integration_endpoint',
		method: 'GET',
		description:
			'List available integration endpoints for project. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'integrations.deleteEndpoint': {
		path: '/project/{project}/integration_endpoint/{integration_endpoint_id}',
		method: 'DELETE',
		description:
			'Delete a service integration endpoint. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'integrations.getEndpoint': {
		path: '/project/{project}/integration_endpoint/{integration_endpoint_id}',
		method: 'GET',
		description: 'Get service integration endpoint. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'integrations.updateEndpoint': {
		path: '/project/{project}/integration_endpoint/{integration_endpoint_id}',
		method: 'PUT',
		description:
			'Update a service integration endpoint. Reads omit connection settings. Supply the complete configuration to keep. OAuth needs services:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'integrations.getEndpointTypes': {
		path: '/project/{project}/integration_endpoint_types',
		method: 'GET',
		description:
			'List available service integration endpoint types. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'integrations.list': {
		path: '/project/{project}/service/{service_name}/integration',
		method: 'GET',
		description:
			'List available integrations for a service. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'integrations.getTypes': {
		path: '/project/{project}/integration_types',
		method: 'GET',
		description:
			'List available service integration types. OAuth needs services:read.',
		riskLevel: 'read',
		empty: false,
	},
	'staticIp.associate': {
		path: '/project/{project}/static-ips/{static_ip_address_id}/association',
		method: 'POST',
		description:
			'Associate a static IP address with a service. OAuth needs static_ips:read, projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'staticIp.deleteProjectStaticIpDissociate': {
		path: '/project/{project}/static-ips/{static_ip_address_id}/association',
		method: 'DELETE',
		description:
			'Dissociate a static IP address from a service. OAuth needs static_ips:read, projects:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'staticIp.listProjectStaticIpAvailability': {
		path: '/project/{project}/static-ip-availability',
		method: 'GET',
		description:
			'List static IP address cloud availability and prices for a project. OAuth needs static_ips:read.',
		riskLevel: 'read',
		empty: false,
	},
	'staticIp.patchProjectStaticIp': {
		path: '/project/{project}/static-ips/{static_ip_address_id}',
		method: 'PATCH',
		description:
			'Update a static IP address configuration. OAuth needs static_ips:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'staticIp.delete': {
		path: '/project/{project}/static-ips/{static_ip_address_id}',
		method: 'DELETE',
		description: 'Delete a static IP address. OAuth needs static_ips:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'staticIp.create': {
		path: '/project/{project}/static-ips',
		method: 'POST',
		description: 'Create static IP address. OAuth needs static_ips:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'staticIp.list': {
		path: '/project/{project}/static-ips',
		method: 'GET',
		description: 'List static IP addresses. OAuth needs static_ips:read.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.setTags': {
		path: '/project/{project}/tags',
		method: 'PATCH',
		description:
			'Set named tags without deleting any existing keys. Use projects.updateTags for removals.',
		riskLevel: 'write',
		empty: false,
	},
	'services.setProjectServiceTags': {
		path: '/project/{project}/service/{service_name}/tags',
		method: 'PATCH',
		description:
			'Set named tags without deleting any existing keys. Use services.updateProjectServiceTags for removals.',
		riskLevel: 'write',
		empty: false,
	},
} as const;
