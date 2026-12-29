// Generated from Neo4j's OpenAPI spec (https://neo4j.com/docs/aura/api/specification/ (Aura API v1, v1beta5, v2beta1, v2beta2 specs) and https://github.com/neo4j/docs-query-api (Query API docs, branch dev),
// fetched 2026-12-10); neo4j-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type Neo4jJsonValue =
	| null
	| boolean
	| number
	| string
	| Neo4jJsonValue[]
	| { [key: string]: Neo4jJsonValue | undefined };

export const NEO4J_OPERATION_IDS = [
	'customerManagedKeys.create',
	'customerManagedKeys.delete',
	'customerManagedKeys.get',
	'customerManagedKeys.list',
	'graphAnalytics.sessions.create',
	'graphAnalytics.sessions.delete',
	'graphAnalytics.sessions.estimateSize',
	'graphAnalytics.sessions.get',
	'graphAnalytics.sessions.list',
	'graphqlApis.authProviders.create',
	'graphqlApis.authProviders.delete',
	'graphqlApis.authProviders.get',
	'graphqlApis.authProviders.list',
	'graphqlApis.authProviders.update',
	'graphqlApis.create',
	'graphqlApis.delete',
	'graphqlApis.get',
	'graphqlApis.list',
	'graphqlApis.pause',
	'graphqlApis.resume',
	'graphqlApis.update',
	'instances.create',
	'instances.delete',
	'instances.estimateSize',
	'instances.get',
	'instances.list',
	'instances.overwrite',
	'instances.snapshots.create',
	'instances.snapshots.get',
	'instances.snapshots.list',
	'instances.snapshots.restore',
	'instances.update',
	'instances.upgrade',
	'organizations.billing.getLedger',
	'organizations.billing.getUsage',
	'organizations.get',
	'organizations.graphAnalyticsSessions.list',
	'organizations.invites.create',
	'organizations.invites.delete',
	'organizations.invites.list',
	'organizations.ipFilters.create',
	'organizations.ipFilters.delete',
	'organizations.ipFilters.get',
	'organizations.ipFilters.list',
	'organizations.ipFilters.update',
	'organizations.list',
	'organizations.listActivity',
	'organizations.listUserActivities',
	'organizations.users.get',
	'organizations.users.list',
	'organizations.users.remove',
	'organizations.users.update',
	'projects.agents.create',
	'projects.agents.delete',
	'projects.agents.evaluationDatasets.create',
	'projects.agents.evaluationDatasets.delete',
	'projects.agents.evaluationDatasets.get',
	'projects.agents.evaluationDatasets.getVersion',
	'projects.agents.evaluationDatasets.list',
	'projects.agents.evaluationDatasets.listVersions',
	'projects.agents.evaluationDatasets.update',
	'projects.agents.evaluationRuns.cancel',
	'projects.agents.evaluationRuns.delete',
	'projects.agents.evaluationRuns.get',
	'projects.agents.evaluationRuns.list',
	'projects.agents.evaluationRuns.start',
	'projects.agents.get',
	'projects.agents.invoke',
	'projects.agents.list',
	'projects.agents.replace',
	'projects.agents.update',
	'projects.create',
	'projects.delete',
	'projects.fleetManager.deployments.create',
	'projects.fleetManager.deployments.createToken',
	'projects.fleetManager.deployments.delete',
	'projects.fleetManager.deployments.deleteToken',
	'projects.fleetManager.deployments.get',
	'projects.fleetManager.deployments.list',
	'projects.fleetManager.deployments.listDatabases',
	'projects.fleetManager.deployments.listServerDatabases',
	'projects.fleetManager.deployments.listServers',
	'projects.fleetManager.deployments.replaceToken',
	'projects.get',
	'projects.graphAnalytics.sessions.createOrGet',
	'projects.graphAnalytics.sessions.delete',
	'projects.graphAnalytics.sessions.estimateSize',
	'projects.graphAnalytics.sessions.get',
	'projects.graphAnalytics.sessions.list',
	'projects.importJobs.cancel',
	'projects.importJobs.create',
	'projects.importJobs.get',
	'projects.instances.create',
	'projects.instances.createBackup',
	'projects.instances.databases.create',
	'projects.instances.databases.createBackup',
	'projects.instances.databases.delete',
	'projects.instances.databases.get',
	'projects.instances.databases.getBackup',
	'projects.instances.databases.list',
	'projects.instances.databases.listBackups',
	'projects.instances.databases.promote',
	'projects.instances.databases.restore',
	'projects.instances.delete',
	'projects.instances.get',
	'projects.instances.getRestorePoint',
	'projects.instances.list',
	'projects.instances.listIpFilters',
	'projects.instances.pause',
	'projects.instances.restore',
	'projects.instances.resume',
	'projects.instances.update',
	'projects.list',
	'projects.listActivity',
	'projects.listUserActivities',
	'projects.restore',
	'projects.selfManagedDeployments.create',
	'projects.selfManagedDeployments.createToken',
	'projects.selfManagedDeployments.delete',
	'projects.selfManagedDeployments.deleteToken',
	'projects.selfManagedDeployments.get',
	'projects.selfManagedDeployments.getToken',
	'projects.selfManagedDeployments.list',
	'projects.selfManagedDeployments.listDatabases',
	'projects.selfManagedDeployments.listServerDatabases',
	'projects.selfManagedDeployments.listServers',
	'projects.selfManagedDeployments.regenerateToken',
	'projects.unstructuredImportJobs.create',
	'projects.unstructuredImportJobs.get',
	'projects.unstructuredImportJobs.getOperation',
	'projects.update',
	'projects.users.add',
	'projects.users.list',
	'projects.users.remove',
	'projects.users.update',
	'projects.virtualGraphs.create',
	'projects.virtualGraphs.delete',
	'projects.virtualGraphs.get',
	'projects.virtualGraphs.getAllowedConfigs',
	'projects.virtualGraphs.list',
	'projects.virtualGraphs.update',
	'query.discover',
	'query.read',
	'query.run',
	'tenants.get',
	'tenants.getMetricsIntegration',
	'tenants.list',
	'transactions.begin',
	'transactions.commit',
	'transactions.rollback',
	'transactions.run',
] as const;

export type Neo4jOperationId = (typeof NEO4J_OPERATION_IDS)[number];

/** Input for creating an API Key authentication provider for a Data API. */
export type Neo4jV1B5DataApiApiKeyAuthProviderCreateInputInput = {
	/** The name of the authentication provider. */
	name: string;
	/** The type of the authentication provider. */
	type: 'api-key';
	/** Indicates if the authentication provider is allowed to access the Data API. Default is true. */
	enabled?: boolean;
};

/** Input for creating an authentication provider for a Data API. */
export type Neo4jV1B5DataApiAuthProviderCreateInputInput =
	| Neo4jV1B5DataApiApiKeyAuthProviderCreateInputInput
	| Neo4jV1B5DataApiJwksAuthProviderCreateInputInput;

/** Input for creating a JWKS authentication provider for a Data API. */
export type Neo4jV1B5DataApiJwksAuthProviderCreateInputInput = {
	/** The name of the authentication provider. */
	name: string;
	/** The type of the authentication provider. */
	type: 'jwks';
	/** Indicates if the authentication provider is allowed to access the Data API. Default is true. */
	enabled?: boolean;
	/** The JWKS URL that you want the bearer tokens in incoming Data API requests to be validated against. */
	url: string;
};

/** The cloud provider hosting the instance. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid cloud_providers for your project. */
export type Neo4jV1CloudProviderInput = 'gcp' | 'aws' | 'azure';

/** The size of the instance memory in GB. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid sizes for your project. */
export type Neo4jV1InstanceMemoryInput = string;

/** The region where the instance is hosted. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid regions for your project. */
export type Neo4jV1InstanceRegionInput = string;

/** The size of the instance storage in GB. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid sizes for your project. This field is NOT returned for Aura DB Free instances. */
export type Neo4jV1InstanceStorageInput = string;

/** The type of the instance. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid types for your project. The `enterprise-db` type is used to represent Virtual Dedicated Cloud. */
export type Neo4jV1InstanceTypeInput =
	| 'enterprise-db'
	| 'enterprise-ds'
	| 'business-critical'
	| 'professional-db'
	| 'professional-ds'
	| 'free-db';

/** The Neo4j version of the instance. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid versions for your project. */
export type Neo4jV1InstanceVersionInput = string;

/** Details of an API Key authentication provider for a Data API. */
export type Neo4jV1B5DataApiApiKeyAuthProvider = {
	/** The ID of the authentication provider. */
	id?: string | null;
	/** The name of the authentication provider. */
	name?: string | null;
	/** The type of the authentication provider. */
	type?: string | null;
	/** Indicates if the authentication provider is allowed to access the Data API. */
	enabled?: boolean | null;
};

/** Details of a newly created API Key authentication provider for a Data API. */
export type Neo4jV1B5DataApiApiKeyAuthProviderWithKey =
	Neo4jV1B5DataApiApiKeyAuthProvider & {
		/** The API key that can be used to authenticate requests to the Data API. It can be provided as an x-api-key header with requests to your Data API. Make sure to save this key and keep it secure as it cannot be requested or changed. */
		key?: string | null;
	};

/** Details of an authentication provider for a Data API. */
export type Neo4jV1B5DataApiAuthProvider =
	| Neo4jV1B5DataApiApiKeyAuthProvider
	| Neo4jV1B5DataApiJwksAuthProvider;

/** Summary of an authentication provider for a Data API. */
export type Neo4jV1B5DataApiAuthProviderSummary = {
	/** The ID of the authentication provider. */
	id?: string | null;
	/** The name of the authentication provider. */
	name?: string | null;
	/** The type of the authentication provider. */
	type?: string | null;
	/** Indicates if the authentication provider is allowed to access the Data API. */
	enabled?: boolean | null;
};

/** Details of a newly created authentication provider for a Data API. */
export type Neo4jV1B5DataApiAuthProviderWithApiKey =
	| Neo4jV1B5DataApiApiKeyAuthProviderWithKey
	| Neo4jV1B5DataApiJwksAuthProvider;

/** Details of a JWKS authentication provider for a Data API. */
export type Neo4jV1B5DataApiJwksAuthProvider = {
	/** The ID of the authentication provider. */
	id?: string | null;
	/** The name of the authentication provider. */
	name?: string | null;
	/** The type of the authentication provider. */
	type?: string | null;
	/** Indicates if the authentication provider is allowed to access the Data API. */
	enabled?: boolean | null;
	/** The JWKS URL that you want the bearer tokens in incoming Data API requests to be validated against. */
	url?: string | null;
};

/** Describes an Aura GraphQL Data API. */
export type Neo4jV1B5GraphQLDataAPI = Neo4jV1B5GraphQLDataAPISummary & {
	/** Base64-encoded @neo4j/graphql type definitions. These must be compatible with version 7 of the library. */
	type_definitions?: string | null;
	/** Configuration options for the Data API. */
	features?: {
		/** Enables the GraphQL Data API to act as a subgraph in a federated context. */
		subgraph?: boolean | null;
	} | null;
	/** Security configuration options for the Data API. */
	security?: {
		/** Configuration options for the CORS policy of the Data API. */
		cors_policy?: {
			/** List of allowed origins for the Data API. These must be exact matches for the allowed origins. */
			allowed_origins?: Array<string> | null;
		} | null;
	} | null;
};

/** Summary of an Aura GraphQL Data API. */
export type Neo4jV1B5GraphQLDataAPISummary = {
	/** The ID of the Data API. */
	id?: string | null;
	/** The name of the Data API. */
	name?: string | null;
	/** The status of the Data API. */
	status?: string | null;
	/** The URL from which this Data API can be accessed. */
	url?: string | null;
};

export type Neo4jV1B5GraphQLDataAPISummaryWithAuthProviders =
	Neo4jV1B5GraphQLDataAPISummary & {
		authentication_providers?: Array<Neo4jV1B5DataApiAuthProviderWithApiKey> | null;
	};

/** The cloud provider hosting the instance. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid cloud_providers for your project. */
export type Neo4jV1CloudProvider = string;

/** Describes a Customer Managed Key */
export type Neo4jV1CustomerManagedKey = {
	data?: {
		/** The id of the key */
		id?: string | null;
		/** The name of the key */
		name?: string | null;
		/** The cloud provider of the key */
		cloud_provider?: string | null;
		/** The region where this key was configured for. The key will be only be available for encrypting instances in this region. */
		region?: string | null;
		/** The type of instances this key was configured for. Either 'enterprise-db' or 'enterprise-ds'. */
		instance_type?: string | null;
		/** The ID of the key in your Cloud Provider. Equal to Key ARN for AWS. */
		key_id?: string | null;
		/** Timestamp when the key was created */
		created?: string | null;
		/** The status of the key */
		status?: string | null;
		/** The project to which the key belongs to */
		tenant_id?: string | null;
	} | null;
};

/** Used for describing one or more errors returned by an endpoint. */
export type Neo4jV1Error = {
	errors?: Array<{
		/** Detailed explanation of an error that has been encountered. Aimed at developers debugging issues, not recommended to be passed onto the end user. */
		message?: string | null;
		/** The category of the error. */
		reason?: string | null;
		/** The name of the property in the request body that this error refers to, if applicable. */
		field?: string | null;
	}> | null;
};

/** Describes a GDS Session */
export type Neo4jV1GdsSessionDetails = {
	data?: {
		/** The cloud provider of the session */
		cloud_provider?: string | null;
		/** The timestamp when the session was created */
		created_at?: string | null;
		/** The timestamp when the session will expire */
		expiry_date?: string | null;
		/** The host where the session is running */
		host?: string | null;
		/** The unique identifier for this session */
		id?: string | null;
		/** The id for the instance the session is associated with. Empty if not attached to any instance. */
		instance_id?: string | null;
		/** The UUID of the Neo4j database from which the session was created from. Empty if not attached to any instance. */
		database_uuid?: string | null;
		/** The size of the session main memory in GB */
		memory?: string | null;
		/** The name of the session */
		name?: string | null;
		/** The project to which the instance belongs to */
		tenant_id?: string | null;
		/** The region where the session is hosted */
		region?: string | null;
		/** The status of the session */
		status?: string | null;
		/** The time to live of an inactive session before it expires. */
		ttl?: number | null;
		/** The user who created the session */
		user_id?: string | null;
	} | null;
};

/** Describes an Aura instance. */
export type Neo4jV1Instance = {
	data?: {
		/** The id of the instance */
		id?: string | null;
		/** The name of the instance */
		name?: string | null;
		/** The status of the instance */
		status?: string | null;
		/** URL for connecting to the Neo4j instance */
		connection_url?: string | null;
		/** The timestamp when the instance was created */
		created_at?: string | null;
		/** Metrics integration endpoint URL for the Neo4j instance */
		metrics_integration_url?: string | null;
		region?: Neo4jV1InstanceRegion | null;
		type?: Neo4jV1InstanceType | null;
		cloud_provider?: Neo4jV1CloudProvider | null;
		/** The project to which the instance belongs to */
		tenant_id?: string | null;
		memory?: Neo4jV1InstanceMemory | null;
		storage?: Neo4jV1InstanceStorage | null;
		/** ID of the Customer Managed Key if one was used for creating the instance */
		customer_managed_key_id?: string | null;
		/** The number of nodes in an Instance. **This field is returned ONLY for free instances** */
		graph_nodes?: string | null;
		/** The number of relationships in an Instance. **This field is returned ONLY for free instances** */
		graph_relationships?: string | null;
		/** The number of secondaries in an Instance. **This field is returned ONLY for VDC instances** */
		secondaries_count?: number | null;
		/** The CDC mode of the instance. **This field is returned ONLY for VDC or BC instances** */
		cdc_enrichment_mode?: string | null;
		/** The vector optimization configuration of the instance. */
		vector_optimized?: boolean | null;
		/** The graph analytics plugin configuration of the instance. */
		graph_analytics_plugin?: boolean | null;
	} | null;
};

/** The size of the instance memory in GB. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid sizes for your project. */
export type Neo4jV1InstanceMemory = string;

/** The region where the instance is hosted. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid regions for your project. */
export type Neo4jV1InstanceRegion = string;

/** The size of the instance storage in GB. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid sizes for your project. This field is NOT returned for Aura DB Free instances. */
export type Neo4jV1InstanceStorage = string;

/** Summary of an Aura instance details, as returned in the get instances endpoint. */
export type Neo4jV1InstanceSummary = {
	/** The id of the instance */
	id?: string | null;
	/** The name of the instance */
	name?: string | null;
	/** The project to which the instance belongs to */
	tenant_id?: string | null;
	/** The cloud provider of the instance */
	cloud_provider?: string | null;
	/** The timestamp when the instance was created */
	created_at?: string | null;
};

/** The type of the instance. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid types for your project. The `enterprise-db` type is used to represent Virtual Dedicated Cloud. */
export type Neo4jV1InstanceType = string;

/** The Neo4j version of the instance. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid versions for your project. */
export type Neo4jV1InstanceVersion = string;

/** Details about project metrics integration. */
export type Neo4jV1MetricsIntegrationDetails = {
	data?: {
		/** Metrics integration endpoint URL. */
		endpoint?: string | null;
	} | null;
};

/** Describes an Aura project. */
export type Neo4jV1Project = {
	data?: {
		/** The id of the project */
		id?: string | null;
		/** The name of the project */
		name?: string | null;
		/** A list of instance configurations that are supported by the project */
		instance_configurations?: Array<{
			region?: Neo4jV1InstanceRegion | null;
			/** A human-friendly name for the region */
			region_name?: string | null;
			type?: Neo4jV1InstanceType | null;
			memory?: Neo4jV1InstanceMemory | null;
			storage?: Neo4jV1InstanceStorage | null;
			version?: Neo4jV1InstanceVersion | null;
			cloud_provider?: Neo4jV1CloudProvider | null;
		}> | null;
	} | null;
};

/** Summary of an Aura project details, as returned in the get projects endpoint. */
export type Neo4jV1ProjectSummary = {
	/** The id of the project */
	id?: string | null;
	/** The name of the project */
	name?: string | null;
};

/** Activity log */
export type Neo4jV2B1ActivityLog = {
	/** The action ID */
	action_id?: string | null;
	/** A human readable name for the activity */
	action_name?: string | null;
	/** The description of the activity */
	description?: string | null;
	/** The user's email */
	email?: string | null;
	/** Activity log ID */
	id?: string | null;
	/** The user IP address */
	ip_address?: string | null;
	/** The time when the activity happened */
	logged_at?: string | null;
	/** The organization ID the activity belongs to */
	org_id?: string | null;
	/** The payload for the activity with detailed information */
	payload?: string | null;
	/** The project ID the activity belongs to */
	project_id?: string | null;
	/** The project name the activity belongs to */
	project_name?: string | null;
	/** The activity status */
	status?: string | null;
	/** The timestamp for when the activity was stored in the system */
	timestamp?: number | null;
	/** The user responsible of the activity */
	user_id?: string | null;
};

/** Whether the agent can currently be invoked, with a human-readable explanation. */
export type Neo4jV2B1AgentAvailability = {
	/** A human-readable explanation of the status, for example that the agent's database instance has been deleted. The wording may change at any time, so do not parse it; use `status` to decide what to do */
	reason?: string | null;
	/** The aggregate availability of the agent */
	status?: string | null;
};

/** Detailed information about an Aura Agent. */
export type Neo4jV2B1AgentDetails = {
	availability?: Neo4jV2B1AgentAvailability | null;
	/** The user who created the agent */
	created_by?: string | null;
	/** The ID of the database instance */
	dbid?: string | null;
	/** A description of the agent */
	description?: string | null;
	/** The unique identifier of the agent */
	id?: string | null;
	/** Whether the agent is backed by a graph engine instance rather than an Aura database instance. Defaults to false (an Aura database instance). */
	is_graph_engine?: boolean | null;
	/** Whether MCP is enabled for the agent. Only a public agent (`is_private: false`) can have MCP enabled. */
	is_mcp_enabled?: boolean | null;
	/** Whether the agent is private */
	is_private?: boolean | null;
	/** The name of the agent */
	name?: string | null;
	/** The organization ID the agent belongs to */
	organization_id?: string | null;
	/** The project ID the agent belongs to */
	project_id?: string | null;
	/** The system prompt for the agent */
	system_prompt?: string | null;
	tools?: Array<Neo4jV2B1Tool> | null;
};

/** Summary information for an agent returned when listing agents. */
export type Neo4jV2B1AgentSummary = {
	availability?: Neo4jV2B1AgentAvailability | null;
	/** The ID of the database instance */
	dbid?: string | null;
	/** A description of the agent */
	description?: string | null;
	/** The public endpoint link for the agent */
	endpoint_link?: string | null;
	/** The unique identifier of the agent */
	id?: string | null;
	/** Whether the agent is backed by a graph engine instance rather than an Aura database instance. Defaults to false (an Aura database instance). */
	is_graph_engine?: boolean | null;
	/** Whether MCP is enabled for the agent. Only a public agent (`is_private: false`) can have MCP enabled. */
	is_mcp_enabled?: boolean | null;
	/** Whether the agent is private */
	is_private?: boolean | null;
	/** The MCP endpoint link for the agent */
	mcp_endpoint_link?: string | null;
	/** The name of the agent */
	name?: string | null;
	/** The organization ID the agent belongs to */
	organization_id?: string | null;
	/** The project ID the agent belongs to */
	project_id?: string | null;
	/** A summary of the tools attached to the agent. */
	tools?: Array<{
		/** The name of the tool */
		name?: string | null;
		/** The type of the tool */
		type?: string | null;
	}> | null;
};

/** The response returned when a Backup has been scheduled */
export type Neo4jV2B1CreateDatabaseBackupResponse = {
	/** The ID of the scheduled Backup, used to poll its status */
	id?: string | null;
};

/** Response returned when creating an Instance. */
export type Neo4jV2B1CreateInstanceResponse = {
	/** The cloud provider hosting the Instance */
	cloud_provider?: string | null;
	/** The URL to connect to the Neo4j Instance with */
	connection_url?: string | null;
	/** The timestamp when the Instance was created */
	created_at?: string | null;
	/** The ID of the default database */
	default_database_id?: string | null;
	/** The Instance ID */
	id?: string | null;
	/** The status of the Instance */
	legacy_status?: string | null;
	/** The size of the Instance memory */
	memory?: string | null;
	/** Whether multi-database is enabled */
	multi_database?: boolean | null;
	/** The name of the Instance */
	name?: string | null;
	/** The initial password for authenticating with this Instance */
	password?: string | null;
	/** The project ID the Instance belongs to */
	project_id?: string | null;
	/** The region where the Instance is hosted */
	region?: string | null;
	/** The size of the Instance storage */
	storage?: string | null;
	/** The type of the Instance */
	type?: string | null;
	/** The initial username for authenticating with this Instance */
	username?: string | null;
	/** Whether the Instance is vector optimized */
	vector_optimized?: boolean | null;
};

/** A parameter definition for a Cypher template. */
export type Neo4jV2B1CypherParameterConfig = {
	/** The data type of the parameter. When is_list is true, this is the type of each list element. */
	data_type?: string | null;
	/** The value bound when an optional parameter is omitted by the model. Required when is_optional is true. Its type must match data_type, and it must be an array when is_list is true; an explicit null is permitted. Type compatibility is validated by the server. */
	default?: Neo4jJsonValue | null;
	/** A description of the parameter */
	description?: string | null;
	/** Whether the parameter is a list whose elements are of data_type. Defaults to false (a single scalar value). */
	is_list?: boolean | null;
	/** Whether the model may omit the parameter. Defaults to false (the parameter is required). When true, a default value must be provided. */
	is_optional?: boolean | null;
	/** The name of the parameter */
	name?: string | null;
};

/** A tool that runs a parameterized Cypher template. */
export type Neo4jV2B1CypherTemplateTool = {
	/** The Cypher template and its parameter definitions. */
	config?: {
		parameters?: Array<Neo4jV2B1CypherParameterConfig> | null;
		template?: string | null;
	} | null;
	description?: string | null;
	enabled?: boolean | null;
	name?: string | null;
	type?: string | null;
};

/** A DBMS database for a deployment */
export type Neo4jV2B1Database = {
	/** Database access */
	access?: string | null;
	/** Aliases in the database */
	aliases?: Array<string> | null;
	/** The time when the database was created */
	creation_time?: string | null;
	/** The current count of primary databases */
	current_primaries_count?: string | null;
	/** The current count of secondary databases */
	current_secondaries_count?: string | null;
	/** If this is the default database in the cluster */
	default?: boolean | null;
	/** The UUID of the deployment the database belongs to */
	deployment_id?: string | null;
	/** The database ID */
	id?: string | null;
	/** The time when the database was last started */
	last_start_time?: string | null;
	/** The node count in the database */
	node_count?: number | null;
	/** The relationships count in the database */
	relationship_count?: number | null;
	/** The requested amount of primary databases */
	requested_primaries_count?: string | null;
	/** The requested amount of secondary databases */
	requested_secondaries_count?: string | null;
	/** Requested database status */
	requested_status?: string | null;
	/** The store type for the database */
	store?: string | null;
};

/** Details about a Backup of an Aura Database */
export type Neo4jV2B1DatabaseBackup = {
	/** Whether the Backup can be exported and downloaded */
	exportable?: boolean | null;
	/** The ID of the Backup */
	id?: string | null;
	/** The status of the Backup */
	status?: string | null;
	/** The time the Backup was taken */
	timestamp?: string | null;
};

/** Detailed information about an Aura Database. */
export type Neo4jV2B1DatabaseDetails = {
	/** The append index of the last transaction committed on the Database, as reported by SHOW DATABASES. Absent until the Database has reported one. */
	append_index?: number | null;
	/** The ID of the Database */
	id?: string | null;
	/** The name of the Database */
	name?: string | null;
	/** The replication this Database takes part in, and the append indices either side of it. */
	replication?: Neo4jV2B1DatabaseReplication | null;
};

/** A Database and the Instance it lives in. */
export type Neo4jV2B1DatabaseInstance = {
	/** The ID of the Database */
	database_id?: string | null;
	/** The ID of the Instance the Database lives in */
	instance_id?: string | null;
};

/** The replication this Database takes part in, and the append indices either side of it. */
export type Neo4jV2B1DatabaseReplication = {
	/** How far this Database trails its Source Database: the Source's append index minus this Database's. Populated for a replica whose Source has a reported append index. */
	append_index_lag?: number | null;
	/** The Source Database this Database replicates from, with the Instance it lives in. An empty object when this Database is not a replica. */
	source?: (Neo4jV2B1DatabaseInstance | Neo4jJsonValue) | null;
	/** The append index of the Source Database, as reported by SHOW DATABASES. Absent when this Database is not a replica, or its Source has not reported one. */
	source_append_index?: number | null;
	/** The Databases replicating from this Database, each with the Instance it lives in. Absent when none do. */
	targets?: Array<Neo4jV2B1DatabaseInstance> | null;
};

/** Summary information about an Aura Database */
export type Neo4jV2B1DatabaseSummary = {
	/** The ID of the Database */
	id?: string | null;
	/** The name of the Database */
	name?: string | null;
};

/** Response for deleting a session. */
export type Neo4jV2B1DeleteSessionResponse = {
	/** The ID of the deleted session. */
	id?: string | null;
};

/** Describes a Fleet Manager deployment */
export type Neo4jV2B1Deployment = {
	/** The connection URL of the deployment */
	connection_url?: string | null;
	/** The ID of the user who created the deployment */
	created_by?: string | null;
	id?: string | null;
	/** The name of the deployment */
	name?: string | null;
	/** The status of the deployment */
	status?: string | null;
};

/** Describes a Fleet Manager deployment with more details */
export type Neo4jV2B1DetailedDeployment = {
	/** The connection URL of the deployment */
	connection_url?: string | null;
	/** The ID of the user who created the deployment */
	created_by?: string | null;
	/** The DBMS of the deployment */
	dbms?: {
		/** The edition of the DBMS */
		edition?: string | null;
		/** The packaging used by the DBMS */
		packaging?: string | null;
	} | null;
	/** The ID of the deployment */
	id?: string | null;
	/** The name of the deployment */
	name?: string | null;
	/** The status of the deployment */
	status?: string | null;
	/** The token registered to the deployment */
	token?: {
		/** Defines if the token will auto renew on expiry */
		auto_rotated?: boolean | null;
		/** The time when the token was claimed by a DBMS */
		claimed_time?: string | null;
		/** The ID of the user that created the token */
		created_by?: string | null;
		/** The time the token was created */
		creation_time?: string | null;
		/** The time when the token expires */
		expiry_time?: string | null;
		/** The token ID */
		id?: string | null;
		/** The time the token was last used */
		last_used_time?: string | null;
		/** The time the token was released */
		release_time?: string | null;
	} | null;
};

/** The response returned by the evaluated agent. */
export type Neo4jV2B1EvaluationAgentResponse = {
	content?: Array<{
		id?: string | null;
		input?: Record<string, Neo4jJsonValue> | null;
		name?: string | null;
		output?: Record<string, Neo4jJsonValue> | null;
		text?: string | null;
		thinking?: string | null;
		tool_use_id?: string | null;
		type?: string | null;
	}> | null;
	end_reason?: string | null;
	error?: {
		message?: string | null;
		status_code?: number | null;
		type?: string | null;
	} | null;
	/** The response identifier */
	id?: string | null;
	/** The message role */
	role?: string | null;
	status?: string | null;
	/** The response type */
	type?: string | null;
	usage?: {
		request_tokens?: number | null;
		response_tokens?: number | null;
		total_tokens?: number | null;
	} | null;
};

/** An evaluation dataset and its questions. */
export type Neo4jV2B1EvaluationDatasetDetail = {
	/** Questions added relative to the previous version */
	added_question_count?: number | null;
	/** Questions changed relative to the previous version */
	changed_question_count?: number | null;
	/** When the dataset was created */
	created_at?: string | null;
	/** The dataset’s current version identifier */
	current_version_id?: string | null;
	/** The dataset’s current version label */
	current_version_label?: string | null;
	/** The name of the dataset */
	dataset_name?: string | null;
	/** Questions deleted relative to the previous version */
	deleted_question_count?: number | null;
	/** A description of the dataset */
	description?: string | null;
	/** The unique identifier of the dataset */
	id?: string | null;
	/** The questions in the dataset */
	questions?: Array<Neo4jV2B1EvaluationDatasetQuestion> | null;
	/** When the dataset was last updated */
	updated_at?: string | null;
};

/** A question and its expected result in an evaluation dataset. */
export type Neo4jV2B1EvaluationDatasetQuestion = {
	/** The expected answer used by evaluation metrics */
	expected_answer?: string | null;
	/** The tool calls expected while answering the question */
	expected_tool_calls?: Array<Neo4jV2B1EvaluationExpectedToolCall> | null;
	/** The question's position in the dataset */
	query_number?: number | null;
	/** The prompt sent to the agent */
	query_text?: string | null;
	/** The stable identifier of the question */
	question_id?: string | null;
};

/** Summary information about an evaluation dataset. */
export type Neo4jV2B1EvaluationDatasetSummary = {
	/** When the dataset was created */
	created_at?: string | null;
	/** The dataset’s current version identifier */
	current_version_id?: string | null;
	/** The dataset’s current version label */
	current_version_label?: string | null;
	/** The name of the dataset */
	dataset_name?: string | null;
	/** A description of the dataset */
	description?: string | null;
	/** The unique identifier of the dataset */
	id?: string | null;
	/** The number of questions in the dataset */
	question_count?: number | null;
	/** When the dataset was last updated */
	updated_at?: string | null;
};

/** One immutable version of an evaluation dataset question set. */
export type Neo4jV2B1EvaluationDatasetVersion = {
	/** Questions added relative to the previous version */
	added_question_count?: number | null;
	/** Questions changed relative to the previous version */
	changed_question_count?: number | null;
	/** When the version was created */
	created_at?: string | null;
	/** Questions deleted relative to the previous version */
	deleted_question_count?: number | null;
	/** The version identifier */
	id?: string | null;
	/** The version label, unique within its dataset: client-supplied free text, or a generated vN when omitted */
	label?: string | null;
	/** The number of questions in this version */
	question_count?: number | null;
};

/** A single evaluation dataset version with its questions and parent dataset metadata. */
export type Neo4jV2B1EvaluationDatasetVersionDetail = {
	/** Questions added relative to the previous version */
	added_question_count?: number | null;
	/** Questions changed relative to the previous version */
	changed_question_count?: number | null;
	/** When the selected version was created */
	created_at?: string | null;
	/** The dataset’s current version identifier */
	current_version_id?: string | null;
	/** The dataset’s current version label */
	current_version_label?: string | null;
	/** When the parent dataset was created */
	dataset_created_at?: string | null;
	/** The parent dataset identifier */
	dataset_id?: string | null;
	/** The dataset name */
	dataset_name?: string | null;
	/** When the parent dataset was last updated */
	dataset_updated_at?: string | null;
	/** Questions deleted relative to the previous version */
	deleted_question_count?: number | null;
	/** The dataset description */
	description?: string | null;
	/** The version identifier */
	id?: string | null;
	/** The version label, unique within its dataset: client-supplied free text, or a generated vN when omitted */
	label?: string | null;
	/** The questions in the version */
	questions?: Array<Neo4jV2B1EvaluationDatasetQuestion> | null;
};

/** A tool call expected while answering an evaluation question. */
export type Neo4jV2B1EvaluationExpectedToolCall = {
	/** The expected tool input */
	tool_input?: Record<string, Neo4jJsonValue> | null;
	/** The name of the tool */
	tool_name?: string | null;
	/** The expected tool output */
	tool_output?: Neo4jJsonValue | null;
	/** The type of the tool */
	tool_type?: string | null;
};

/** The result of one metric for one evaluation question. */
export type Neo4jV2B1EvaluationMetricOutcome = {
	/** The evaluator error when the metric could not be scored */
	error?: string | null;
	/** The metric name */
	name?: string | null;
	/** An explanation of the score; omitted when unavailable */
	reason?: string | null;
	/** The metric score; omitted when the metric did not apply or failed. A score of zero is included */
	value?: number | null;
};

export type Neo4jV2B1EvaluationPaginationLinks = {
	/** The first page */
	first?: string | null;
	/** The next page; omitted on the last page */
	next?: string | null;
	/** The current page */
	self?: string | null;
};

export type Neo4jV2B1EvaluationRunDetail = Neo4jV2B1EvaluationRunSummary & {
	questions?: Array<Neo4jV2B1EvaluationRunQuestionResult> | null;
};

/** Derived progress counts for an evaluation run. */
export type Neo4jV2B1EvaluationRunProgress = {
	/** Questions that recorded an evaluation error */
	failed?: number | null;
	/** Questions evaluated without an error */
	success?: number | null;
	/** Questions in the dataset version used by the run */
	total?: number | null;
};

/** An evaluation question and its result, when available. */
export type Neo4jV2B1EvaluationRunQuestionResult = {
	agent_response?: Neo4jV2B1EvaluationAgentResponse | null;
	error?: string | null;
	error_category?: string | null;
	expected_answer?: string | null;
	expected_tool_calls?: Array<Neo4jV2B1EvaluationExpectedToolCall> | null;
	/** The recorded latency; omitted until a question outcome records it. A latency of zero is included */
	latency_ms?: number | null;
	metrics?: Array<Neo4jV2B1EvaluationMetricOutcome> | null;
	query_number?: number | null;
	query_text?: string | null;
	/** The stable identifier of the question; preserved when the question is edited in place */
	question_id?: string | null;
	/** Whether the agent was reached before the question failed; omitted when unknown */
	reached_agent?: boolean | null;
};

/** Summary information and aggregate scores for an evaluation run. */
export type Neo4jV2B1EvaluationRunSummary = {
	agent_id?: string | null;
	agent_version_id?: string | null;
	/** Average accuracy; omitted when no accuracy score has been recorded */
	avg_accuracy?: number | null;
	/** Average groundedness; omitted when no groundedness score has been recorded */
	avg_groundedness?: number | null;
	/** Average recorded latency; omitted when no latency has been recorded */
	avg_latency_ms?: number | null;
	/** Average relevance; omitted when no relevance score has been recorded */
	avg_relevance?: number | null;
	/** Average tool trajectory score; omitted when no tool trajectory score has been recorded */
	avg_tool_trajectory?: number | null;
	created_at?: string | null;
	dataset_id?: string | null;
	dataset_version_id?: string | null;
	dataset_version_label?: string | null;
	error_category?: string | null;
	error_detail?: string | null;
	expires_at?: string | null;
	/** When execution finished; omitted until the run reaches a terminal state */
	finished_at?: string | null;
	id?: string | null;
	metrics?: Array<string> | null;
	progress?: Neo4jV2B1EvaluationRunProgress | null;
	/** When execution started; omitted until the run starts */
	started_at?: string | null;
	status?: string | null;
};

/** Error response schema. */
export type Neo4jV2B1GDSError = {
	/** A unique identifier for the error, useful for tracking and debugging. */
	id?: string | null;
	/** A human-readable message providing more details about the error. */
	message?: string | null;
	/** A brief reason for the error, which can be used for categorization or filtering. */
	reason?: string | null;
};

export type Neo4jV2B1ImportExitStatus = {
	message?: string | null;
	state?: string | null;
};

export type Neo4jV2B1ImportJob = {
	aura_target?: {
		db_id?: string | null;
		project_id?: string | null;
	} | null;
	data_source?: {
		id?: string | null;
		name?: string | null;
		type?: string | null;
	} | null;
	id?: string | null;
	import_type?: string | null;
	info?: Neo4jV2B1ImportJobInfo | null;
	user_id?: string | null;
};

/** Envelope containing import job details */
export type Neo4jV2B1ImportJobEnvelope = {
	data?: Neo4jV2B1ImportJob | null;
};

export type Neo4jV2B1ImportJobInfo = {
	cancellation_requested_time?: string | null;
	completion_time?: string | null;
	exit_status?: Neo4jV2B1ImportExitStatus | null;
	last_update_time?: string | null;
	percentage_complete?: number | null;
	progress?: Neo4jV2B1ImportJobProgress | null;
	start_time?: string | null;
	state?: string | null;
	submitted_time?: string | null;
};

export type Neo4jV2B1ImportJobProgress = {
	nodes?: Array<Neo4jV2B1NodeProgress> | null;
	relationships?: Array<Neo4jV2B1RelationshipProgress> | null;
};

/** Detailed information about an Instance. */
export type Neo4jV2B1InstanceDetails = {
	/** The cloud provider hosting the Instance */
	cloud_provider?: string | null;
	/** The graph analytics capability of the Instance */
	graph_analytics?: string | null;
	/** The ID of the Instance */
	id?: string | null;
	/** The status of the Instance in the legacy v1 response format. */
	legacy_status?: string | null;
	/** The size of the Instance memory */
	memory?: string | null;
	/** Whether multi-database is enabled */
	multi_database?: boolean | null;
	/** The name of the Instance */
	name?: string | null;
	/** The region where the Instance is hosted */
	region?: string | null;
	/** The size of the Instance storage */
	storage?: string | null;
	/** The type of the Instance */
	type?: string | null;
	/** Whether the Instance is vector optimized */
	vector_optimized?: boolean | null;
};

/** The Restore Point of an Instance for a given point in time: what each database of the Instance would be restored to, based on the latest Backup of the system database and of each user database at or before it. */
export type Neo4jV2B1InstanceRestorePoint = {
	/** The system database's entry in the Restore Point. */
	system_database?: {
		/** The latest system database Backup at or before the requested time, or null when no system Backup exists that far back. */
		backup?: {
			/** The time the Backup was taken */
			created_at?: string | null;
		} | null;
	} | null;
	/** One entry per user Database currently belonging to the Instance. A Database with no Backup at or before the requested time reports `backup` as null. A Database deleted since its last Backup is not listed. */
	user_databases?: Array<{
		/** The latest Backup of the Database at or before the requested time, or null when the Database has none and would be reset to an empty Database by a restore. */
		backup?: {
			/** The time the Backup was taken */
			created_at?: string | null;
			/** The ID of the Backup */
			id?: string | null;
		} | null;
		/** The ID of the user Database */
		database_id?: string | null;
	}> | null;
};

/** The response returned when an Instance restore has been scheduled */
export type Neo4jV2B1InstanceRestoreResponse = {
	/** The ID of the Instance being restored */
	instance_id?: string | null;
	/** The ID of the scheduled restore */
	restore_id?: string | null;
};

/** Summary of an Instance. */
export type Neo4jV2B1InstanceSummary = {
	/** The cloud provider hosting the Instance */
	cloud_provider?: string | null;
	/** The timestamp when the Instance was created */
	created_at?: string | null;
	/** The ID of the Instance */
	id?: string | null;
	/** The name of the Instance */
	name?: string | null;
};

/** A single content block produced by an agent during invocation. */
export type Neo4jV2B1InvokeAgentContent = {
	/** The tool use ID (for `tool_use` and `cypher_template_tool_use` types) */
	id?: string | null;
	/** The tool input (for `tool_use` and `cypher_template_tool_use` types) */
	input?: Record<string, Neo4jJsonValue> | null;
	/** The tool name (for `tool_use` and `cypher_template_tool_use` types) */
	name?: string | null;
	/** The tool output (for `tool_result` and `cypher_template_tool_result` types) */
	output?: Record<string, Neo4jJsonValue> | null;
	/** Text content (for `text` type) */
	text?: string | null;
	/** Thinking content (for `thinking` type) */
	thinking?: string | null;
	/** Opaque model reasoning token. May appear on `thinking`, `tool_use`, and `text` blocks. Only the signature on the final `text` block should be echoed back on the assistant message in the next request; signatures on other blocks are informational. */
	thought_signature?: string | null;
	/** The referenced tool use ID (for `tool_result` and `cypher_template_tool_result` types) */
	tool_use_id?: string | null;
	/** The content block type. */
	type?: string | null;
};

/** Error details returned when an invocation fails. */
export type Neo4jV2B1InvokeAgentError = {
	/** Human-readable error message. */
	message?: string | null;
	/** Upstream HTTP status code, when applicable. */
	status_code?: number | null;
	/** Error category (for example `EXECUTION_ERROR`). */
	type?: string | null;
};

/** The response body returned by a non-streaming agent invocation. */
export type Neo4jV2B1InvokeAgentResponse = {
	/** Content blocks in the response message (for `message` responses). */
	content?: Array<Neo4jV2B1InvokeAgentContent> | null;
	/** The reason the response ended. For successful invocations this is `FINAL_ANSWER_PROVIDED`. */
	end_reason?: string | null;
	error?: Neo4jV2B1InvokeAgentError | null;
	/** The role of the responder (for `message` responses, always `assistant`). */
	role?: string | null;
	/** The status of the invocation. For successful invocations this is `SUCCESS`. */
	status?: string | null;
	/** The response type */
	type?: string | null;
	usage?: Neo4jV2B1InvokeAgentUsage | null;
};

/** Token usage for an agent invocation. */
export type Neo4jV2B1InvokeAgentUsage = {
	/** Number of tokens consumed by the request (prompt and tool inputs). */
	request_tokens?: number | null;
	/** Number of tokens produced in the response (including reasoning tokens). */
	response_tokens?: number | null;
	/** Sum of request and response tokens. */
	total_tokens?: number | null;
};

/** Describes an IP filter */
export type Neo4jV2B1IpFilter = {
	/** A list of CIDR that are allowed by the filter */
	allow_list?: Array<{
		/** The CIDR IP address */
		address?: string | null;
		/** A human-friendly description of the CIDR */
		description?: string | null;
		/** The prefix length of the CIDR */
		prefix_len?: number | null;
	}> | null;
	/** The name of the project */
	description?: string | null;
	/** The entities that are currently filtered by this IP filter rule */
	filtered_entities?: {
		/** A list containing a summary of Aura instances filtered by this IP filter rule */
		instances?: Array<string> | null;
		/** A list of organizations that are filtered by this IP filter rule */
		organizations?: Array<string> | null;
		/** A list of projects that are filtered by this IP filter rule */
		projects?: Array<string> | null;
	} | null;
	/** Indicates if the IP filter is disabled */
	filtering_disabled?: boolean | null;
	id?: string | null;
	/** The name of the IP filter */
	name?: string | null;
	/** The id of the organization that owns the IP filter */
	organization_id?: string | null;
	updated_at?: string | null;
};

/** Envelope containing a job ID */
export type Neo4jV2B1JobIdEnvelope = {
	data?: {
		id?: string | null;
	} | null;
};

/** Represents credit ledger data for an organization, including balance and credit information */
export type Neo4jV2B1LedgerData = {
	balance_date?: string | null;
	billing_account_id?: string | null;
	initial_credit_quantity?: number | null;
	organization_id?: string | null;
	remaining_credit_quantity?: number | null;
};

export type Neo4jV2B1Links = {
	first?: string | null;
	next?: string | null;
	self?: string | null;
};

/** A cursor-paginated page of evaluation datasets. */
export type Neo4jV2B1ListEvaluationDatasetsResponse = {
	data?: Array<Neo4jV2B1EvaluationDatasetSummary> | null;
	links?: Neo4jV2B1EvaluationPaginationLinks | null;
};

/** A page of evaluation runs. */
export type Neo4jV2B1ListEvaluationRunsResponse = {
	data?: Array<Neo4jV2B1EvaluationRunSummary> | null;
	links?: Neo4jV2B1EvaluationPaginationLinks | null;
};

export type Neo4jV2B1NodeProgress = {
	created_constraints?: number | null;
	created_indexes?: number | null;
	created_nodes?: number | null;
	id?: string | null;
	labels?: Array<string> | null;
	processed_rows?: number | null;
	total_rows?: number | null;
};

/** Holds details about an Aura Organization */
export type Neo4jV2B1OrganizationDetails = {
	/** The UUID of the Aura organization */
	id?: string | null;
	/** The name of the company */
	name?: string | null;
};

/** Holds details about an invite to an Aura Organization */
export type Neo4jV2B1OrganizationInvite = {
	/** The email this invite is sent to */
	email?: string | null;
	/** The time after which this invite will no longer be possible to accept */
	expires_at?: string | null;
	/** The UUID of the invite */
	id?: string | null;
	/** The UUID of the user who created the invite */
	invited_by?: string | null;
	/** The UUID of the organization */
	organization_id?: string | null;
	/** Organization roles this invite will grant to the invitee */
	organization_roles?: Array<string> | null;
	/** Project roles to be assigned to the invitee */
	project_invites?: Array<{
		/** UUID of an organization's project */
		project_id?: string | null;
		/** List of project roles */
		project_roles?: Array<string> | null;
	}> | null;
	/** Status of the invite */
	status?: string | null;
};

/** A user within an Aura Organization */
export type Neo4jV2B1OrganizationUser = {
	/** The email address of the user */
	email?: string | null;
	/** Whether the user is exempt from automatic removal due to inactivity */
	exempt_from_automatic_removal?: boolean | null;
	/** The timestamp of the user's last activity */
	last_activity_at?: string | null;
	/** The MFA methods the user has enrolled in */
	mfa_enrolled_methods?: Array<{
		/** The timestamp when the user enrolled in this MFA method */
		enrolled_at?: string | null;
		/** The MFA method identifier */
		id?: string | null;
	}> | null;
	/** The MFA enrollment status of the user */
	mfa_enrollment_status?: string | null;
	/** The user's roles within the organization */
	organization_roles?: Array<string> | null;
	/** The UUID of the user */
	user_id?: string | null;
};

/** Detailed information about a user in an Aura Organization, including project-level access */
export type Neo4jV2B1OrganizationUserDetails = Neo4jV2B1OrganizationUser & {
	/** The projects the user has access to within the organization */
	projects?: Array<Neo4jV2B1OrganizationUserProject> | null;
};

/** A project membership for a user within an organization */
export type Neo4jV2B1OrganizationUserProject = {
	/** The UUID of the project */
	id?: string | null;
	/** The name of the project */
	name?: string | null;
	/** The user's roles within the project */
	project_roles?: Array<string> | null;
};

/** Outcome of a project deletion request */
export type Neo4jV2B1ProjectDeletion = {
	/** The date and time at which the project will be permanently deleted */
	scheduled_hard_delete_at?: string | null;
	/** The status of the project following the deletion request */
	status?: string | null;
};

/** Holds details about a project */
export type Neo4jV2B1ProjectDetails = {
	/** The UUID of the project */
	id?: string | null;
	/** The name of the project */
	name?: string | null;
};

/** A user within an Aura Project */
export type Neo4jV2B1ProjectUser = {
	/** The email address of the user */
	email?: string | null;
	/** The roles assigned to the user within the project */
	project_roles?: Array<string> | null;
	/** The UUID of the user */
	user_id?: string | null;
};

export type Neo4jV2B1RelationshipProgress = {
	created_constraints?: number | null;
	created_indexes?: number | null;
	created_relationships?: number | null;
	id?: string | null;
	processed_rows?: number | null;
	total_rows?: number | null;
	type?: string | null;
};

/** A DBMS server for a deployment */
export type Neo4jV2B1Server = {
	/** The address of the server */
	address?: string | null;
	/** The UUID of the deployment the server belongs to */
	deployment_id?: string | null;
	/** The server UUID */
	id?: string | null;
	/** The JVM vendor of the server */
	jvm_vendor?: string | null;
	/** The JVM version of the server */
	jvm_version?: string | null;
	/** The time when the server last pinged fleet-manager-api */
	last_ping?: string | null;
	/** The license on the server */
	license?: {
		/** The amount of days left on the trial */
		days_left_on_trial?: number | null;
		/** The state of the license */
		state?: string | null;
		/** The total amount of days on the trial */
		total_trial_days?: number | null;
		/** The type of the license */
		type?: string | null;
	} | null;
	/** The mode constraint of the server */
	mode_constraint?: string | null;
	/** The name of the server */
	name?: string | null;
	/** The OS architecture of the server */
	os_arch?: string | null;
	/** The OS name of the server */
	os_name?: string | null;
	/** The OS version of the server */
	os_version?: string | null;
	/** The version of the plugin running on the server */
	plugin_version?: string | null;
	/** The plugins installed on the server */
	plugins?: Array<{
		/** The filename of the plugin */
		filename?: string | null;
		/** The name of the plugin */
		name?: string | null;
		/** The version of the plugin */
		version?: string | null;
	}> | null;
	/** The state of the server */
	state?: string | null;
	/** The status of the server */
	status?: string | null;
	/** The version of the server */
	version?: string | null;
};

/** A DBMS server database for a deployment */
export type Neo4jV2B1ServerDatabase = {
	/** The current status of the database */
	current_status?: string | null;
	/** The UUID of the deployment the database belongs to */
	deployment_id?: string | null;
	/** The graph shards of the database */
	graph_shards?: Array<string> | null;
	/** The database ID */
	id?: string | null;
	/** The number of the last committed transaction */
	last_committed_txn?: number | null;
	/** The name of the database */
	name?: string | null;
	/** The property shards of the database */
	property_shards?: Array<string> | null;
	/** The replication lag on the database */
	replication_lag?: number | null;
	/** The role of the database */
	role?: string | null;
	/** The UUID of the server the database belongs to */
	server_id?: string | null;
	/** The current status message of the database */
	status_message?: string | null;
	/** The type of the database */
	type?: string | null;
	/** Defines if this database is a writer in the cluster */
	writer?: boolean | null;
};

/** Information about the creator of the session. */
export type Neo4jV2B1SessionCreatedBy = {
	/** The UUID of the console user. Only present when `type` is `CONSOLE`. */
	console_user_id?: string | null;
	/** The database username. Only present when `type` is `DATABASE`. */
	database_username?: string | null;
	/** The ID of the database the user is using. Only present when `type` is `DATABASE`. */
	database_uuid?: string | null;
	/** The type of user that created the session. */
	type?: string | null;
};

/** A GDS session. */
export type Neo4jV2B1SessionResponse = {
	/** The cloud provider the session is running in. */
	cloud_provider?: string | null;
	/** The timestamp when the session was created. */
	created_at?: string | null;
	created_by?: Neo4jV2B1SessionCreatedBy | null;
	/** The ID of the AuraDatabase associated with the session. Relevant for Aura multi-db instances. */
	database_id?: string | null;
	/** The timestamp when the session will expire. Independent of the TTL. */
	expiry_date?: string | null;
	/** The hostname of the session, used to connect to it from the client. */
	host?: string | null;
	/** The ID of the session. */
	id?: string | null;
	/** The ID of the AuraInstance associated with the session. Projection and write-back are limited to this database. */
	instance_id?: string | null;
	/** The memory allocated to the session, e.g., "2GB". */
	memory?: string | null;
	/** The name of the session, given by the user on creation. Should be descriptive and unique on a project level. */
	name?: string | null;
	/** The ID of the console project the session belongs to. */
	project_id?: string | null;
	/** The region the session is running in. */
	region?: string | null;
	/** The status of the session. */
	status?: string | null;
	/** The TTL of the session as a duration string, e.g., "1h0m0s". Refreshes on usage of the session. Only present if relevant. */
	ttl?: string | null;
};

/** An estimated memory size for a session. */
export type Neo4jV2B1SessionSizeResponse = {
	/** The estimated memory required, e.g., "1.6GB". */
	estimated_memory?: string | null;
	/** The recommended session size, e.g., "2GB". */
	recommended_size?: string | null;
};

/** A tool that performs vector similarity search against a vector index. */
export type Neo4jV2B1SimilaritySearchTool = {
	/** The vector similarity search configuration. */
	config?: {
		/** The embedding dimensions, when the provider or index requires an explicit size. */
		dimensions?: number | null;
		/** The name of the vector index to query. */
		index?: string | null;
		/** The embedding model. Must be compatible with the selected provider. Supported `openai` models: `text-embedding-3-small`, `text-embedding-3-large`, `text-embedding-ada-002`. Supported `vertexai` models: `gemini-embedding-001`, `text-embedding-005`, `text-multilingual-embedding-002`. */
		model?: string | null;
		/** Optional read-only Cypher appended to the vector search and executed as a single query. The matched node and its score are exposed as `node` and `score`. Write queries are rejected. */
		post_processing_cypher?: string | null;
		/** The embedding provider used to generate query embeddings. */
		provider?: string | null;
		/** The maximum number of matches to return. */
		top_k?: number | null;
	} | null;
	description?: string | null;
	enabled?: boolean | null;
	name?: string | null;
	type?: string | null;
};

/** A tool that converts natural language to Cypher queries. */
export type Neo4jV2B1Text2CypherTool = {
	/** This tool type takes no configuration. */
	config?: Record<string, Neo4jJsonValue> | null;
	description?: string | null;
	enabled?: boolean | null;
	name?: string | null;
	type?: string | null;
};

/** A tool attached to an agent. The configuration is type-specific. */
export type Neo4jV2B1Tool =
	| Neo4jV2B1CypherTemplateTool
	| Neo4jV2B1SimilaritySearchTool
	| Neo4jV2B1Text2CypherTool;

/** Represents usage data for billing purposes, including resource consumption and pricing details */
export type Neo4jV2B1UsageData = {
	base_sku?: string | null;
	/** Size of the billable resource. This field is omitted when the size is zero or not available. */
	billable_size?: number | null;
	/** Unit of the resource size (e.g., GB). This field is omitted when the resource size is not available. */
	billable_size_unit?: string | null;
	billing_account_id?: string | null;
	billing_account_type?: string | null;
	charge_period_end?: string | null;
	charge_period_start?: string | null;
	cloud_service_provider?: string | null;
	consumed_quantity?: number | null;
	consumed_unit?: string | null;
	invoice_issuer_name?: string | null;
	list_cost?: number | null;
	list_unit_price?: number | null;
	organization_id?: string | null;
	payment_method?: string | null;
	pricing_currency?: string | null;
	project_id?: string | null;
	project_name?: string | null;
	region_id?: string | null;
	resource_id?: string | null;
	resource_name?: string | null;
	resource_type?: string | null;
	service_name?: string | null;
	tier?: string | null;
};

/** A Virtual Graph instance in the caller's project. */
export type Neo4jV2B1VirtualGraph = {
	/** Public Bolt connection URL for the instance. */
	bolt_url?: string | null;
	/** Cloud provider the instance is deployed on. */
	cloud_provider?: string | null;
	/** Creation timestamp. */
	created_at?: string | null;
	/** ID of the federated data source backing this instance. */
	data_source_id?: string | null;
	/** Data source connector type. */
	data_source_type?: string | null;
	/** User-facing error detail when status is ERROR. */
	error_detail?: string | null;
	/** Virtual Graph instance ID (for example ge82059a). */
	id?: string | null;
	/** Per-query bytes-billed cap. Present only for BigQuery-backed instances. */
	maximum_bytes_billed?: number | null;
	/** Allocated memory (for example 4Gi). */
	memory?: string | null;
	/** User-defined display name. */
	name?: string | null;
	/** Whether the instance accepts connections over private networking (VDC / private link). */
	private_access_enabled?: boolean | null;
	/** Private Bolt connection URL for the instance. Present only when private access is enabled. */
	private_bolt_url?: string | null;
	/** Whether the instance accepts connections over the public internet. */
	public_access_enabled?: boolean | null;
	/** Cloud region the instance is deployed in. */
	region?: string | null;
	/** Lifecycle state. */
	status?: string | null;
};

/** Allowed configurations for Virtual Graph instances in the caller's project. */
export type Neo4jV2B1VirtualGraphAllowedConfigs = {
	/** Selectable configurations for a Virtual Graph instance. */
	configs?: Array<{
		/** Memory allocation (for example 4Gi). */
		memory?: string | null;
		/** Resolved price for this configuration. Omitted when no price could be resolved. */
		price?: {
			/** Unit price as a decimal string (for example 0.5). */
			amount?: string | null;
			/** Billing unit the price applies to (for example hour). */
			metric_unit?: string | null;
			/** Consumption SKU the price belongs to. */
			sku?: string | null;
		} | null;
	}> | null;
	/** Default setting applied when omitted on create. */
	default_memory?: string | null;
};

export type Neo4jV2B1VirtualGraphCreateResponse = Neo4jV2B1VirtualGraph & {
	/** Initial Neo4j password. Returned only on create; store securely. */
	plain_password?: string | null;
};

/** Pagination links. */
export type Neo4jV2B2Links = {
	/** The first page. */
	first?: string | null;
	/** The next page. Omitted on the last page. */
	next?: string | null;
	/** The current page. */
	self?: string | null;
};

export type Neo4jV2B2ProjectUserActivity = Neo4jV2B2UserActivity & {
	/** The project ID the activity belongs to. */
	project_id?: string | null;
	/** The project name at the time of the activity. Omitted when the project name is unavailable. */
	project_name?: string | null;
};

/** A self-managed deployment registered with Fleet Manager. */
export type Neo4jV2B2SelfManagedDeployment = {
	/** The connection URL recorded for the deployment, or an empty string when none is recorded. */
	connection_url?: string | null;
	/** The ID of the user who registered the deployment. */
	created_by?: string | null;
	/** The ID of the deployment. */
	id?: string | null;
	/** The name of the deployment. */
	name?: string | null;
	/** The steady state of the deployment. */
	status?: string | null;
};

/** A database of a self-managed deployment. */
export type Neo4jV2B2SelfManagedDeploymentDatabase = {
	/** The access mode of the database, for example `read_write`. */
	access?: string | null;
	/** The aliases of the database. Omitted when it has none. */
	aliases?: Array<string> | null;
	/** When the database was created. */
	created_at?: string | null;
	/** The current number of primaries of the database. */
	current_primaries_count?: number | null;
	/** The current number of secondaries of the database. */
	current_secondaries_count?: number | null;
	/** Whether this is the default database of the deployment. */
	default?: boolean | null;
	/** The ID of the deployment the database belongs to. */
	deployment_id?: string | null;
	/** The ID of the database. */
	id?: string | null;
	/** When the database was last started. Omitted for a database that has never started. */
	last_started_at?: string | null;
	/** The name of the database. */
	name?: string | null;
	/** The number of nodes in the database. Omitted while the deployment has not reported graph counts. */
	node_count?: number | null;
	/** The number of relationships in the database. Omitted while the deployment has not reported graph counts. */
	relationship_count?: number | null;
	/** The requested number of primaries of the database. */
	requested_primaries_count?: number | null;
	/** The requested number of secondaries of the database. */
	requested_secondaries_count?: number | null;
	/** The status the database was last asked to be in, for example `online`. */
	requested_status?: string | null;
	/** The store format of the database, for example `block-block-1.1`. Omitted while the plugin has not reported it. */
	store?: string | null;
};

/** A self-managed deployment registered with Fleet Manager, with its DBMS. */
export type Neo4jV2B2SelfManagedDeploymentDetails = {
	/** The connection URL recorded for the deployment, or an empty string when none is recorded. */
	connection_url?: string | null;
	/** The ID of the user who registered the deployment. */
	created_by?: string | null;
	/** The DBMS running on the deployment. Omitted until the deployment has been registered with Fleet Manager. */
	dbms?: {
		/** The edition of the DBMS. */
		edition?: string | null;
		/** The packaging of the DBMS, for example `docker bullseye`. */
		packaging?: string | null;
	} | null;
	/** The ID of the deployment. */
	id?: string | null;
	/** The name of the deployment. */
	name?: string | null;
	/** The steady state of the deployment. */
	status?: string | null;
};

/** A DBMS server of a self-managed deployment. */
export type Neo4jV2B2SelfManagedDeploymentServer = {
	/** The address the server is reachable at, as reported by its plugin. Omitted until the server first reports online. */
	address?: string | null;
	/** The ID of the deployment the server belongs to. */
	deployment_id?: string | null;
	/** The ID of the server. */
	id?: string | null;
	/** The vendor of the JVM the server runs on. Omitted while the plugin has not reported it for this server. */
	jvm_vendor?: string | null;
	/** The version of the JVM the server runs on. Omitted while the plugin has not reported it for this server. */
	jvm_version?: string | null;
	/** When the server last reported to Fleet Manager. Omitted for a server that has never reported. */
	last_ping_at?: string | null;
	/** The license on the server. Omitted when the server reports none. */
	license?: {
		/** The time left on an evaluation license, as an ISO 8601 duration, for example `P21D`. Omitted when the license is not an evaluation one. */
		days_left_on_trial?: string | null;
		/** The state of the license. */
		state?: string | null;
		/** The length of an evaluation license, as an ISO 8601 duration, for example `P30D`. Omitted when the license is not an evaluation one. */
		total_trial_days?: string | null;
		/** The type of the license. */
		type?: string | null;
	} | null;
	/** The mode constraint of the server, for example `none`, `primary` or `secondary`. Omitted while the plugin has not reported it. */
	mode_constraint?: string | null;
	/** The name of the server, as reported by its plugin. Omitted while the plugin has not reported it. */
	name?: string | null;
	/** The architecture of the operating system the server runs on. Omitted while the plugin has not reported it for this server. */
	os_arch?: string | null;
	/** The name of the operating system the server runs on. Omitted while the plugin has not reported it for this server. */
	os_name?: string | null;
	/** The version of the operating system the server runs on. Omitted while the plugin has not reported it for this server. */
	os_version?: string | null;
	/** The version of the plugin the server runs. Omitted while the plugin has not reported it for this server. */
	plugin_version?: string | null;
	/** The plugins installed on the server. Omitted when the server reports none. */
	plugins?: Array<{
		/** The file name of the plugin. */
		filename?: string | null;
		/** The name of the plugin. */
		name?: string | null;
		/** The vendor of the plugin. */
		vendor?: string | null;
		/** The version of the plugin. */
		version?: string | null;
	}> | null;
	/** The state of the server, as reported by its plugin, for example `enabled`. Omitted while the plugin has not reported it. */
	state?: string | null;
	/** The steady state of the server. */
	status?: string | null;
	/** The Neo4j version the server runs. Omitted until the server first reports online. */
	version?: string | null;
};

/** A database as seen by one server of a self-managed deployment. */
export type Neo4jV2B2SelfManagedDeploymentServerDatabase = {
	/** The current status of the database, for example `online`. */
	current_status?: string | null;
	/** The ID of the deployment the database belongs to. */
	deployment_id?: string | null;
	/** The graph shards the database has on this server. Omitted when it has none. */
	graph_shards?: Array<string> | null;
	/** The ID of the database. */
	id?: string | null;
	/** The last transaction committed on this server. Omitted while the database has not committed one. */
	last_committed_txn?: number | null;
	/** The name of the database. */
	name?: string | null;
	/** The property shards the database has on this server. Omitted when it has none. */
	property_shards?: Array<string> | null;
	/** The number of transactions this server is behind the writer of the database. `0` on the writer and on a standalone server. */
	replication_lag?: number | null;
	/** The role of the database on this server, for example `primary` or `secondary`. Omitted while the plugin has not reported it. */
	role?: string | null;
	/** The ID of the server the database is reported by. */
	server_id?: string | null;
	/** A message describing the current status. Omitted when there is none. */
	status_message?: string | null;
	/** The type of the database, for example `standard` or `system`. Omitted while the plugin has not reported it. */
	type?: string | null;
	/** Whether this server is the writer for the database. */
	writer?: boolean | null;
};

/** The token registered to a self-managed deployment. The deployment identifies it, so it has no ID of its own. */
export type Neo4jV2B2SelfManagedDeploymentToken = {
	/** Whether the token rotates automatically before it expires. */
	auto_rotated?: boolean | null;
	/** When the DBMS claimed the token. Omitted while the token is unclaimed. */
	claimed_at?: string | null;
	/** When the token was created. */
	created_at?: string | null;
	/** The ID of the user who created the token. */
	created_by?: string | null;
	/** When the token expires. */
	expires_at?: string | null;
	/** When the token was released. Omitted while the token is in use. */
	released_at?: string | null;
};

/** User activity */
export type Neo4jV2B2UserActivity = {
	/** The action ID. */
	action_id?: string | null;
	/** A human-readable name for the activity. */
	action_name?: string | null;
	/** The description of the activity. Omitted when no description is available. */
	description?: string | null;
	/** The user's email. Omitted when no email is available. */
	email?: string | null;
	/** User activity ID. */
	id?: string | null;
	/** The user's IP address. */
	ip_address?: string | null;
	/** The time when the activity happened. */
	logged_at?: string | null;
	/** The organization ID the activity belongs to. */
	organization_id?: string | null;
	/** Activity-specific, free-form data captured when the action happened. Keys are snake_case and vary by action_name. The payload has no strict schema, and its structure may change over time. Consumers should not rely on its structure remaining stable. We aim to minimize breaking changes, but cannot… */
	payload?: Record<string, Neo4jJsonValue> | null;
	/** The project ID the activity belongs to. Omitted when the activity is not project-scoped. */
	project_id?: string | null;
	/** The project name the activity belongs to. Omitted when the activity is not project-scoped or the project name is unavailable. */
	project_name?: string | null;
	/** The activity status. */
	status?: string | null;
	/** The time when the activity was stored in the system. */
	stored_at?: string | null;
	/** The user responsible for the activity. Omitted when the activity has no associated user. */
	user_id?: string | null;
};

export type Neo4jOperationInputs = {
	'customerManagedKeys.create': {
		region: Neo4jV1InstanceRegionInput;
		/** The name of the key (any UTF-8 characters with no trailing or leading whitespace). */
		name: string;
		instance_type: Neo4jV1InstanceTypeInput;
		/** Project ID */
		tenant_id: string;
		cloud_provider: Neo4jV1CloudProviderInput;
		key_id: string;
	};
	'customerManagedKeys.delete': {
		/** Customer Managed Key ID */
		customerManagedKeyId: string;
	};
	'customerManagedKeys.get': {
		/** Customer Managed Key ID */
		customerManagedKeyId: string;
	};
	'customerManagedKeys.list': {
		/** An optional project ID to filter customer managed keys in a project */
		tenantId?: string;
	};
	'graphAnalytics.sessions.create': {
		/** The name of the session. */
		name?: string;
		/** The memory of the session in 'GB' */
		memory?: string;
		/** The time to live of the session. If not specified, defaults to 1 hour. */
		ttl?: string;
		/** The ID of the instance the session will be attached to. Enables projecting data from the instance and write-back of results. */
		instance_id?: string;
		/** The UUID of the Neo4j database from which the session was created from. */
		database_uuid?: string;
		/** The ID of the Tenant/Project to which the session belongs. */
		tenant_id?: string;
		/** The cloud provider hosting the session. Please refer to your Aura project configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid cloud_providers for your project. */
		cloud_provider?: 'gcp' | 'aws' | 'azure';
		/** The region where the session is hosted. Please refer to your Aura project instance configurations, returned by the GET /tenants/{tenantId} endpoint, for a list of valid regions for your project. */
		region?: string;
	};
	'graphAnalytics.sessions.delete': {
		/** GDS Session ID */
		sessionId: string;
	};
	'graphAnalytics.sessions.estimateSize': {
		/** The number of nodes to be stored in the instance. */
		node_count: number;
		/** The number of properties per node. */
		node_property_count?: number;
		/** The number of labels per node. */
		node_label_count?: number;
		/** The number of relationships to be stored in the instance. */
		relationship_count: number;
		/** The number of properties per relationship. */
		relationship_property_count?: number;
		/** The algorithm categories to be used in the instance. */
		algorithm_categories?: Array<string>;
	};
	'graphAnalytics.sessions.get': {
		/** GDS Session ID */
		sessionId: string;
	};
	'graphAnalytics.sessions.list': {
		/** Instance ID */
		instanceId?: string;
		/** An optional project ID to filter GDS Sessions */
		tenantId?: string;
		/** An optional organization ID to filter GDS Sessions */
		organizationId?: string;
	};
	'graphqlApis.authProviders.create': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
		/** The name of the authentication provider. */
		name: string;
		/** The type of the authentication provider. */
		type: 'api-key' | 'jwks';
		/** Indicates if the authentication provider is allowed to access the Data API. Default is true. */
		enabled?: boolean;
		/** The JWKS URL that you want the bearer tokens in incoming Data API requests to be validated against. */
		url?: string;
	};
	'graphqlApis.authProviders.delete': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
		/** Authentication provider ID */
		authProviderId: string;
	};
	'graphqlApis.authProviders.get': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
		/** Authentication provider ID */
		authProviderId: string;
	};
	'graphqlApis.authProviders.list': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
	};
	'graphqlApis.authProviders.update': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
		/** Authentication provider ID */
		authProviderId: string;
		/** The name of the authentication provider. */
		name?: string;
		/** Indicates if the authentication provider is allowed to access the Data API. */
		enabled?: boolean;
		/** The JWKS URL that you want the bearer tokens in incoming Data API requests to be validated against. Only applicable for JWKS type providers. */
		url?: string;
	};
	'graphqlApis.create': {
		/** Instance ID */
		instanceId: string;
		/** The name of the Data API. */
		name: string;
		aura_instance: {
			/** The username of your Aura instance. */
			username: string;
			/** The password of your Aura instance. */
			password: string;
		};
		/** Your base64-encoded @neo4j/graphql type definitions. These should be compatabile with version 7 of the library. You can validate your type definitions by visiting https://graphql-toolbox.neo4j.io/. */
		type_definitions: string;
		features?: {
			/** Enables the GraphQL Data API to act as a subgraph in a federated context. */
			subgraph?: boolean;
		};
		security: {
			/** Configuration options for the CORS policy of the Data API. */
			cors_policy?: {
				/** List of allowed origins for the Data API. These must be exact matches for the allowed origins. */
				allowed_origins: Array<string>;
			};
			authentication_providers: Array<Neo4jV1B5DataApiAuthProviderCreateInputInput>;
		};
	};
	'graphqlApis.delete': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
	};
	'graphqlApis.get': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
	};
	'graphqlApis.list': {
		/** Instance ID */
		instanceId: string;
	};
	'graphqlApis.pause': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
	};
	'graphqlApis.resume': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
	};
	'graphqlApis.update': {
		/** Instance ID */
		instanceId: string;
		/** Data API ID */
		dataApiId: string;
		/** The name of the GraphQL Data API. */
		name?: string;
		/** Your base64-encoded @neo4j/graphql type definitions. These must be compatible with version 7 of the library. You can validate your type definitions by visiting https://graphql-toolbox.neo4j.io/. */
		type_definitions?: string;
		features?: {
			/** Enables the GraphQL Data API to act as a subgraph in a federated context. */
			subgraph?: boolean;
		};
		aura_instance?: {
			/** The username of your Aura instance. */
			username?: string;
			/** The password of your Aura instance. */
			password?: string;
		};
		/** Security configuration options for the Data API. */
		security?: {
			/** Configuration options for the CORS policy of the Data API. */
			cors_policy?: {
				/** List of allowed origins for the Data API. These must be exact matches for the allowed origins. Updates to this field will overwrite the existing list of allowed origins. */
				allowed_origins?: Array<string>;
			};
		};
	};
	'instances.create': {
		version: Neo4jV1InstanceVersionInput;
		region: Neo4jV1InstanceRegionInput;
		memory: Neo4jV1InstanceMemoryInput;
		/** The name of the instance (any UTF-8 characters with no trailing or leading whitespace). */
		name: string;
		type: Neo4jV1InstanceTypeInput;
		/** Project ID */
		tenant_id: string;
		/** The ID of the source instance when cloning. */
		source_instance_id?: string;
		/** An optional snapshot ID to create an instance from a specific snapshot. `source_instance_id` must also be provided. Note that the snapshot must be exportable in order to create a new instance with it. */
		source_snapshot_id?: string;
		cloud_provider: Neo4jV1CloudProviderInput;
		/** An optional customer managed key to be used for instance creation. */
		customer_managed_key_id?: string;
		/** An optional vector optimization configuration to be set during instance creation. */
		vector_optimized?: boolean;
		/** An optional graph analytics plugin configuration to be set during instance creation. */
		graph_analytics_plugin?: boolean;
	};
	'instances.delete': {
		/** Instance ID */
		instanceId: string;
	};
	'instances.estimateSize': {
		/** The number of nodes to be stored in the instance. */
		node_count: number;
		/** The number of relationships to be stored in the instance. */
		relationship_count: number;
		instance_type?: Neo4jV1InstanceTypeInput;
		/** The algorithm categories to be used in the instance. */
		algorithm_categories?: Array<string>;
	};
	'instances.get': {
		/** Instance ID */
		instanceId: string;
	};
	'instances.list': {
		/** An optional project ID to filter instances in a project */
		tenantId?: string;
	};
	'instances.overwrite': {
		/** Instance ID */
		instanceId: string;
		source_instance_id: string;
		source_snapshot_id?: string;
	};
	'instances.snapshots.create': {
		/** Instance ID */
		instanceId: string;
	};
	'instances.snapshots.get': {
		/** Instance ID */
		instanceId: string;
		/** Snapshot ID. */
		snapshotId: string;
	};
	'instances.snapshots.list': {
		/** Instance ID */
		instanceId: string;
		/** An optional date parameter to list snapshots for a given day, defaults to today. */
		date?: string;
	};
	'instances.snapshots.restore': {
		/** Instance ID */
		instanceId: string;
		/** Snapshot ID. */
		snapshotId: string;
	};
	'instances.update': {
		/** Instance ID */
		instanceId: string;
		/** Edit the instance name in the Aura Console. The name may include any UTF-8 characters with no trailing or leading whitespace. */
		name?: string;
		memory?: Neo4jV1InstanceMemoryInput;
		/** Add or remove the instance vector optimization. */
		vector_optimized?: boolean;
		/** Add or remove the instance graph analytics plugin. */
		graph_analytics_plugin?: boolean;
		storage?: Neo4jV1InstanceStorageInput;
	};
	'instances.upgrade': {
		/** Instance ID */
		instanceId: string;
		memory?: string;
		storage?: string;
	};
	'organizations.billing.getLedger': {
		start: string;
		end: string;
		page_token?: string;
		page_limit?: string;
		/** The ID of the Organization. */
		organization_id: string;
	};
	'organizations.billing.getUsage': {
		start: string;
		end: string;
		page_token?: string;
		page_limit?: string;
		project_id?: string;
		/** The ID of the Organization. */
		organization_id: string;
	};
	'organizations.get': {
		/** The ID of the Organization. */
		organization_id: string;
	};
	'organizations.graphAnalyticsSessions.list': {
		list_only_owned: string;
		include_deleted: string;
		start_date: string;
		end_date: string;
		page: string;
		page_size: string;
		/** The ID of the Organization. */
		organization_id: string;
	};
	'organizations.invites.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The e-mail the invite will be sent to */
		email: string;
		/** Project roles to be assigned to the invitee */
		project_invites: Array<{
			/** UUID of an organization's project */
			project_id: string;
			/** List of project roles */
			project_roles: Array<
				| 'namespace-viewer'
				| 'namespace-member'
				| 'namespace-admin'
				| 'namespace-metrics-integration-reader'
			>;
		}>;
		/** The organization roles the invitee wil be assigned */
		roles: Array<
			'organization-owner' | 'organization-admin' | 'organization-member'
		>;
	};
	'organizations.invites.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Organization Invite. */
		invite_id: string;
	};
	'organizations.invites.list': {
		/** The ID of the Organization. */
		organization_id: string;
	};
	'organizations.ipFilters.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The name of the IP filter. */
		name: string;
		/** A description of the IP filter. */
		description?: string;
		/** A list of CIDR that are allowed by the filter */
		allow_list: Array<{
			/** The CIDR IP address */
			address: string;
			/** A human-friendly description of the CIDR */
			description?: string;
			/** The prefix length of the CIDR */
			prefix_len: number;
		}>;
		/** The instances and projects the filter applies to. */
		filtered_entities?: {
			/** Aura instance ids. */
			instances?: Array<string>;
			/** Project ids. */
			projects?: Array<string>;
		};
		/** Turns the filter off without deleting it. */
		filtering_disabled?: boolean;
	};
	'organizations.ipFilters.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the IP Filter. */
		ip_filter_id: string;
	};
	'organizations.ipFilters.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the IP Filter. */
		ip_filter_id: string;
	};
	'organizations.ipFilters.list': {
		/** The ID of the Organization. */
		organization_id: string;
	};
	'organizations.ipFilters.update': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the IP Filter. */
		ip_filter_id: string;
		/** The name of the IP filter. */
		name?: string;
		/** A description of the IP filter. */
		description?: string;
		/** A list of CIDR that are allowed by the filter */
		allow_list?: Array<{
			/** The CIDR IP address */
			address: string;
			/** A human-friendly description of the CIDR */
			description?: string;
			/** The prefix length of the CIDR */
			prefix_len: number;
		}>;
		/** The instances and projects the filter applies to. */
		filtered_entities?: {
			/** Aura instance ids. */
			instances?: Array<string>;
			/** Project ids. */
			projects?: Array<string>;
		};
		/** Turns the filter off without deleting it. */
		filtering_disabled?: boolean;
	};
	'organizations.list': Record<string, never>;
	'organizations.listActivity': {
		start: string;
		end: string;
		page_limit?: string;
		page_token?: string;
		/** The ID of the Organization. */
		organization_id: string;
	};
	'organizations.listUserActivities': {
		/** Only return activities stored at or after this ISO 8601 UTC date time. Defaults to 30 days before now, and cannot be earlier than 30 days before now. */
		stored_at_from?: string;
		/** Only return activities stored at or before this ISO 8601 UTC date time. Defaults to now. */
		stored_at_to?: string;
		/** The number of records per page. Defaults to 100 with a maximum value of 1000. */
		page_limit?: number;
		/** The opaque cursor for the page to return. Omit it for the first page, then take it from links.next. */
		page_token?: string;
		/** The ID of the Organization. */
		organization_id: string;
	};
	'organizations.users.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the User. */
		user_id: string;
	};
	'organizations.users.list': {
		/** The ID of the Organization. */
		organization_id: string;
	};
	'organizations.users.remove': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the User. */
		user_id: string;
	};
	'organizations.users.update': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the User. */
		user_id: string;
		/** The organization role to assign to the user. Exactly one role must be provided. */
		organization_roles: Array<
			'organization-owner' | 'organization-admin' | 'organization-member'
		>;
	};
	'projects.agents.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Aura database instance the agent is connected to */
		dbid: string;
		/** A description of the agent */
		description: string;
		/** Whether the agent is backed by a graph engine instance rather than an Aura database instance */
		is_graph_engine?: boolean;
		/** Whether MCP is enabled for the agent. Only a public agent (`is_private: false`) can have MCP enabled. */
		is_mcp_enabled?: boolean;
		/** Whether the agent is private */
		is_private: boolean;
		/** The name of the agent */
		name: string;
		/** An optional system prompt for the agent */
		system_prompt?: string;
		/** The tools configured for the agent. Each tool includes type-specific configuration. */
		tools: Array<
			| {
					/** The Cypher template and its parameter definitions. */
					config: {
						parameters?: Array<{
							/** The data type of the parameter. When is_list is true, this is the type of each list element. */
							data_type: 'string' | 'number' | 'boolean' | 'integer';
							/** The value bound when an optional parameter is omitted by the model. Required when is_optional is true. Its type must match data_type, and it must be an array when is_list is true; an explicit null is permitted. Type compatibility is validated by the server. */
							default?: Neo4jJsonValue;
							/** A description of the parameter */
							description: string;
							/** Whether the parameter is a list whose elements are of data_type. Defaults to false (a single scalar value). */
							is_list?: boolean;
							/** Whether the model may omit the parameter. Defaults to false (the parameter is required). When true, a default value must be provided. */
							is_optional?: boolean;
							/** The name of the parameter */
							name: string;
						}>;
						template: string;
					};
					description: string;
					enabled?: boolean;
					name: string;
					type: 'cypherTemplate';
			  }
			| {
					/** The vector similarity search configuration. */
					config: {
						/** The embedding dimensions, when the provider or index requires an explicit size. */
						dimensions?: number;
						/** The name of the vector index to query. */
						index: string;
						/** The embedding model. Must be compatible with the selected provider. Supported `openai` models: `text-embedding-3-small`, `text-embedding-3-large`, `text-embedding-ada-002`. Supported `vertexai` models: `gemini-embedding-001`, `text-embedding-005`, `text-multilingual-embedding-002`. */
						model: string;
						/** Optional read-only Cypher appended to the vector search and executed as a single query. The matched node and its score are exposed as `node` and `score`. Write queries are rejected. */
						post_processing_cypher?: string;
						/** The embedding provider used to generate query embeddings. */
						provider: 'openai' | 'vertexai';
						/** The maximum number of matches to return. */
						top_k: number;
					};
					description: string;
					enabled?: boolean;
					name: string;
					type: 'similaritySearch';
			  }
			| {
					/** This tool type takes no configuration. */
					config?: Record<string, Neo4jJsonValue>;
					description: string;
					enabled?: boolean;
					name: string;
					type: 'text2cypher';
			  }
		>;
	};
	'projects.agents.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Agent. */
		agent_id: string;
	};
	'projects.agents.evaluationDatasets.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The name of the dataset. */
		dataset_name: string;
		/** A description of the dataset. */
		description?: string;
		questions: Array<{
			expected_answer: string;
			expected_tool_calls?: Array<{
				tool_input?: Record<string, Neo4jJsonValue>;
				tool_name: string;
				tool_output?: Neo4jJsonValue;
				tool_type: string;
			}>;
			query_number: number;
			query_text: string;
		}>;
		/** The free-text label stored on the initial version. Must be unique within the dataset; when omitted the service assigns the next vN label. */
		version_label?: string;
	};
	'projects.agents.evaluationDatasets.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Evaluation Dataset. */
		evaluation_dataset_id: string;
	};
	'projects.agents.evaluationDatasets.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Evaluation Dataset. */
		evaluation_dataset_id: string;
	};
	'projects.agents.evaluationDatasets.getVersion': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Evaluation Dataset. */
		evaluation_dataset_id: string;
		/** The ID of the Evaluation Dataset Version. */
		evaluation_dataset_version_id: string;
	};
	'projects.agents.evaluationDatasets.list': {
		/** Sort field. Only created_at is supported and is the default; id breaks ties. */
		sort_by?: 'created_at';
		/** Sort direction. Defaults to desc (newest first). */
		sort_order?: 'asc' | 'desc';
		/** The number of datasets per page. Defaults to 20; minimum 1, maximum 100. */
		page_limit?: string;
		/** Opaque cursor from links.next. Omit for the first page; maximum 2048 characters. */
		page_token?: string;
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.agents.evaluationDatasets.listVersions': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Evaluation Dataset. */
		evaluation_dataset_id: string;
	};
	'projects.agents.evaluationDatasets.update': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Evaluation Dataset. */
		evaluation_dataset_id: string;
		dataset_name?: string;
		description?: string;
		questions?: Array<{
			expected_answer: string;
			expected_tool_calls?: Array<{
				tool_input?: Record<string, Neo4jJsonValue>;
				tool_name: string;
				tool_output?: Neo4jJsonValue;
				tool_type: string;
			}>;
			query_number: number;
			query_text: string;
			question_id?: string;
		}>;
		/** The free-text label stored on the new version. Requires questions. Must be unique within the dataset; when omitted the service assigns the next vN label. */
		version_label?: string;
	};
	'projects.agents.evaluationRuns.cancel': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Evaluation Run. */
		evaluation_run_id: string;
	};
	'projects.agents.evaluationRuns.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Evaluation Run. */
		evaluation_run_id: string;
	};
	'projects.agents.evaluationRuns.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Evaluation Run. */
		evaluation_run_id: string;
	};
	'projects.agents.evaluationRuns.list': {
		/** Only return runs for this agent. */
		agent_id?: string;
		/** Sort field. Only created_at is supported and is the default; id breaks ties. */
		sort_by?: 'created_at';
		/** Sort direction. Defaults to desc (newest first). */
		sort_order?: 'asc' | 'desc';
		/** The number of runs per page. Defaults to 20; minimum 1, maximum 100. */
		page_limit?: string;
		/** Opaque cursor from links.next. Omit for the first page; maximum 2048 characters. */
		page_token?: string;
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.agents.evaluationRuns.start': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The agent to evaluate. */
		agent_id: string;
		/** The dataset to evaluate the agent against. */
		dataset_id: string;
		/** The metrics to calculate. Latency is always recorded and is not selected here. */
		metrics: Array<
			'accuracy' | 'tool_trajectory' | 'groundedness' | 'relevance'
		>;
	};
	'projects.agents.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Agent. */
		agent_id: string;
	};
	'projects.agents.invoke': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Agent. */
		agent_id: string;
		/** The agent input. Either a string (interpreted as a single user message) or an array of messages. Each message object must include `role` and `content`. */
		input:
			| string
			| Array<{
					/** The content of the message */
					content: string;
					/** The role of the message sender */
					role: string;
					/** Opaque model reasoning token. Only meaningful on assistant messages: echo it back byte-identical so the model can resume prior reasoning. Omit when the turn has none. */
					thought_signature?: string;
			  }>;
	};
	'projects.agents.list': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.agents.replace': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Agent. */
		agent_id: string;
		/** The ID of the Aura database instance the agent is connected to */
		dbid: string;
		/** A description of the agent */
		description: string;
		/** Whether the agent is backed by a graph engine instance rather than an Aura database instance */
		is_graph_engine?: boolean;
		/** Whether MCP is enabled for the agent. Only a public agent (`is_private: false`) can have MCP enabled. */
		is_mcp_enabled?: boolean;
		/** Whether the agent is private */
		is_private: boolean;
		/** The name of the agent */
		name: string;
		/** An optional system prompt for the agent */
		system_prompt?: string;
		/** The tools configured for the agent. Each tool includes type-specific configuration. */
		tools: Array<
			| {
					/** The Cypher template and its parameter definitions. */
					config: {
						parameters?: Array<{
							/** The data type of the parameter. When is_list is true, this is the type of each list element. */
							data_type: 'string' | 'number' | 'boolean' | 'integer';
							/** The value bound when an optional parameter is omitted by the model. Required when is_optional is true. Its type must match data_type, and it must be an array when is_list is true; an explicit null is permitted. Type compatibility is validated by the server. */
							default?: Neo4jJsonValue;
							/** A description of the parameter */
							description: string;
							/** Whether the parameter is a list whose elements are of data_type. Defaults to false (a single scalar value). */
							is_list?: boolean;
							/** Whether the model may omit the parameter. Defaults to false (the parameter is required). When true, a default value must be provided. */
							is_optional?: boolean;
							/** The name of the parameter */
							name: string;
						}>;
						template: string;
					};
					description: string;
					enabled?: boolean;
					name: string;
					type: 'cypherTemplate';
			  }
			| {
					/** The vector similarity search configuration. */
					config: {
						/** The embedding dimensions, when the provider or index requires an explicit size. */
						dimensions?: number;
						/** The name of the vector index to query. */
						index: string;
						/** The embedding model. Must be compatible with the selected provider. Supported `openai` models: `text-embedding-3-small`, `text-embedding-3-large`, `text-embedding-ada-002`. Supported `vertexai` models: `gemini-embedding-001`, `text-embedding-005`, `text-multilingual-embedding-002`. */
						model: string;
						/** Optional read-only Cypher appended to the vector search and executed as a single query. The matched node and its score are exposed as `node` and `score`. Write queries are rejected. */
						post_processing_cypher?: string;
						/** The embedding provider used to generate query embeddings. */
						provider: 'openai' | 'vertexai';
						/** The maximum number of matches to return. */
						top_k: number;
					};
					description: string;
					enabled?: boolean;
					name: string;
					type: 'similaritySearch';
			  }
			| {
					/** This tool type takes no configuration. */
					config?: Record<string, Neo4jJsonValue>;
					description: string;
					enabled?: boolean;
					name: string;
					type: 'text2cypher';
			  }
		>;
	};
	'projects.agents.update': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Agent. */
		agent_id: string;
		/** The ID of the Aura database instance the agent is connected to */
		dbid?: string;
		/** A description of the agent */
		description?: string;
		/** Whether the agent is backed by a graph engine instance rather than an Aura database instance */
		is_graph_engine?: boolean;
		/** Whether MCP is enabled for the agent. Only a public agent (`is_private: false`) can have MCP enabled. */
		is_mcp_enabled?: boolean;
		/** Whether the agent is private */
		is_private?: boolean;
		/** The name of the agent */
		name?: string;
		/** An optional system prompt for the agent */
		system_prompt?: string;
		/** When present, replaces the agent's tools. Each tool includes type-specific configuration. */
		tools?: Array<
			| {
					/** The Cypher template and its parameter definitions. */
					config: {
						parameters?: Array<{
							/** The data type of the parameter. When is_list is true, this is the type of each list element. */
							data_type: 'string' | 'number' | 'boolean' | 'integer';
							/** The value bound when an optional parameter is omitted by the model. Required when is_optional is true. Its type must match data_type, and it must be an array when is_list is true; an explicit null is permitted. Type compatibility is validated by the server. */
							default?: Neo4jJsonValue;
							/** A description of the parameter */
							description: string;
							/** Whether the parameter is a list whose elements are of data_type. Defaults to false (a single scalar value). */
							is_list?: boolean;
							/** Whether the model may omit the parameter. Defaults to false (the parameter is required). When true, a default value must be provided. */
							is_optional?: boolean;
							/** The name of the parameter */
							name: string;
						}>;
						template: string;
					};
					description: string;
					enabled?: boolean;
					name: string;
					type: 'cypherTemplate';
			  }
			| {
					/** The vector similarity search configuration. */
					config: {
						/** The embedding dimensions, when the provider or index requires an explicit size. */
						dimensions?: number;
						/** The name of the vector index to query. */
						index: string;
						/** The embedding model. Must be compatible with the selected provider. Supported `openai` models: `text-embedding-3-small`, `text-embedding-3-large`, `text-embedding-ada-002`. Supported `vertexai` models: `gemini-embedding-001`, `text-embedding-005`, `text-multilingual-embedding-002`. */
						model: string;
						/** Optional read-only Cypher appended to the vector search and executed as a single query. The matched node and its score are exposed as `node` and `score`. Write queries are rejected. */
						post_processing_cypher?: string;
						/** The embedding provider used to generate query embeddings. */
						provider: 'openai' | 'vertexai';
						/** The maximum number of matches to return. */
						top_k: number;
					};
					description: string;
					enabled?: boolean;
					name: string;
					type: 'similaritySearch';
			  }
			| {
					/** This tool type takes no configuration. */
					config?: Record<string, Neo4jJsonValue>;
					description: string;
					enabled?: boolean;
					name: string;
					type: 'text2cypher';
			  }
		>;
	};
	'projects.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the billing account to assign to the project. Optional when the organization has exactly one billing account, which is then used. */
		billing_account_id?: string;
		/** The name of the project. */
		name: string;
		/** The IDs of the organization's SSO configurations to apply to the project. */
		sso_config_ids?: Array<string>;
	};
	'projects.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.fleetManager.deployments.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** Optional connection url for the deployment */
		connection_url?: string;
		/** The name for the deployment */
		name: string;
	};
	'projects.fleetManager.deployments.createToken': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.fleetManager.deployments.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.fleetManager.deployments.deleteToken': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.fleetManager.deployments.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.fleetManager.deployments.list': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.fleetManager.deployments.listDatabases': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.fleetManager.deployments.listServerDatabases': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
		/** The ID of the Fleet Manager Server. */
		server_id: string;
	};
	'projects.fleetManager.deployments.listServers': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.fleetManager.deployments.replaceToken': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.graphAnalytics.sessions.createOrGet': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the AuraDB database to attach the session to (relevant for multi-db instances). */
		database_id?: string;
		/** The ID of the AuraDB instance to attach the session to. */
		instance_id?: string;
		/** Selects what `instance_id` refers to: an AuraDB instance (default), a virtual graph or a composite. Only meaningful for attached sessions. */
		instance_type?: 'database' | 'virtual_graph' | 'composite';
		/** The amount of memory to allocate for the session. Must be a valid memory size string (e.g., '2GB', '512MB'). */
		memory: string;
		/** The name of the session. */
		name: string;
		/** The time-to-live (TTL) for the session. Must be a valid duration string (e.g., '4d1h', '1h', '30m'). */
		ttl?: string;
		/** The cloud provider where the standalone session will be created. */
		cloud_provider?: 'aws' | 'gcp' | 'azure';
		/** The region where the standalone session will be created (e.g., 'us-east-1', 'europe-west1'). */
		region?: string;
	};
	'projects.graphAnalytics.sessions.delete': {
		database_username: string;
		database_uuid: string;
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Graph Analytics Session. */
		graph_analytics_session_id: string;
	};
	'projects.graphAnalytics.sessions.estimateSize': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The algorithm categories to be used in the session. */
		algorithm_categories?: Array<
			| 'centrality'
			| 'community-detection'
			| 'machine-learning'
			| 'node-embedding'
			| 'path-finding'
			| 'similarity'
		>;
		/** A list of algorithms and their configuration to run estimation against. This field is mutually exclusive with algorithm_categories; only one of the two may be provided. */
		algorithms?: Array<{
			/** The configuration for the algorithm. */
			config?: Record<string, Neo4jJsonValue>;
			/** The name of the algorithm to run estimation against. */
			name: string;
		}>;
		/** Number of nodes to be stored in the session. */
		node_count: number;
		/** Number of node labels. */
		node_label_count?: number;
		/** Number of node properties. */
		node_property_count?: number;
		/** Number of relationships to be stored in the session. */
		relationship_count?: number;
		/** Number of relationship properties. */
		relationship_property_count?: number;
	};
	'projects.graphAnalytics.sessions.get': {
		database_username: string;
		database_uuid: string;
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Graph Analytics Session. */
		graph_analytics_session_id: string;
	};
	'projects.graphAnalytics.sessions.list': {
		instance_id: string;
		database_id: string;
		database_username: string;
		database_uuid: string;
		list_only_owned: string;
		include_deleted: string;
		start_date: string;
		end_date: string;
		page: string;
		page_size: string;
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.importJobs.cancel': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Import Job. */
		import_job_id: string;
	};
	'projects.importJobs.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** Aura credentials for specifying target database. */
		auraCredentials: {
			/** Unique identifier of Aura DB ID. */
			dbId: string;
			/** Optional. Only for Free or VDC DB instances. */
			password?: string;
			/** Optional. Only for Free or VDC DB instances. */
			user?: string;
		};
		/** Additional import job configuration */
		importConfig?: {
			/** Optional. The type of import job to create. Warning: bulk imports overwrite all existing data in the database. */
			importType?: string;
		};
		/** The unique identifier of an import model. */
		importModelId: string;
	};
	'projects.importJobs.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Import Job. */
		import_job_id: string;
	};
	'projects.instances.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The cloud provider to host the Instance. */
		cloud_provider: 'gcp' | 'aws' | 'azure';
		/** The Graph Analytics capability of the Instance. */
		graph_analytics?: 'unavailable' | 'serverless' | 'plugin';
		/** The memory size of the Instance. Required for all Instances except Free tier. */
		memory?: string;
		/** Whether multi-database is enabled. Defaults to false. */
		multi_database?: boolean;
		/** The name of the Instance. */
		name: string;
		/** The region where the Instance is deployed. */
		region: string;
		/** The storage size of the Instance. Optional for all paid tiers; defaults are applied when omitted. Fixed at 2GB for Free tier. */
		storage?: string;
		/** The type of the Instance. */
		type:
			| 'virtual-dedicated-cloud'
			| 'business-critical'
			| 'professional'
			| 'free';
		/** Whether the Instance is vector optimized. Defaults to false. */
		vector_optimized?: boolean;
	};
	'projects.instances.createBackup': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
	};
	'projects.instances.databases.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The name of the new Database. 3-63 characters, lowercase letters, digits and dashes; must start with a letter and end with a letter or digit. */
		name?: string;
		/** The Database this one replicates from. The new Database becomes a replica of it. */
		replication?: {
			/** The Database to replicate from, and the Instance it lives in. An empty object when the new Database is not a replica. */
			source?:
				| {
						/** The ID of the Database */
						database_id: string;
						/** The ID of the Instance the Database lives in */
						instance_id: string;
				  }
				| {};
		};
	};
	'projects.instances.databases.createBackup': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The ID of the Database. */
		database_id: string;
	};
	'projects.instances.databases.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The ID of the Database. */
		database_id: string;
	};
	'projects.instances.databases.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The ID of the Database. */
		database_id: string;
	};
	'projects.instances.databases.getBackup': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The ID of the Database. */
		database_id: string;
		/** The ID of the Backup. */
		backup_id: string;
	};
	'projects.instances.databases.list': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
	};
	'projects.instances.databases.listBackups': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The ID of the Database. */
		database_id: string;
	};
	'projects.instances.databases.promote': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The ID of the Database. */
		database_id: string;
	};
	'projects.instances.databases.restore': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The ID of the Database. */
		database_id: string;
		/** The ID of the Backup to restore the Database from */
		backup_id?: string;
	};
	'projects.instances.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
	};
	'projects.instances.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
	};
	'projects.instances.getRestorePoint': {
		/** The point in time to resolve the Restore Point at, as an ISO 8601 UTC timestamp (e.g. 2026-01-01T00:00:00Z). */
		latest_before: string;
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
	};
	'projects.instances.list': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.instances.listIpFilters': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
	};
	'projects.instances.pause': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
	};
	'projects.instances.restore': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The point in time to restore the Instance to, as an ISO 8601 UTC timestamp (e.g. 2026-01-01T00:00:00Z). Each Database is restored to its latest Backup at or before this time. A Database with no Backup at or before this time is restored to an empty Database. */
		latest_before: string;
	};
	'projects.instances.resume': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
	};
	'projects.instances.update': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Instance. */
		instance_id: string;
		/** The desired memory for the Instance. Must be provided together with storage. */
		memory?: string;
		/** The IDs of the private endpoints for the Instance. Replaces the current list. Send an empty array to detach all private endpoints. */
		private_endpoint_ids?: Array<string>;
		/** The desired storage for the Instance. Must be provided together with memory. */
		storage?: string;
		/** The desired ingress traffic type for the Instance. One of public_only, private_only, hybrid. */
		traffic_type?: 'public_only' | 'private_only' | 'hybrid';
	};
	'projects.list': {
		/** Filter projects by status */
		status?: 'deletion_requested' | 'deleted' | 'active';
		/** Optionally filter projects by SSO config ID */
		sso_config_id?: string;
		/** The ID of the Organization. */
		organization_id: string;
	};
	'projects.listActivity': {
		start: string;
		end: string;
		page_limit?: string;
		page_token?: string;
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.listUserActivities': {
		/** Only return activities stored at or after this ISO 8601 UTC date time. Defaults to 30 days before now, and cannot be earlier than 30 days before now. */
		stored_at_from?: string;
		/** Only return activities stored at or before this ISO 8601 UTC date time. Defaults to now. */
		stored_at_to?: string;
		/** The number of records per page. Defaults to 100 with a maximum value of 1000. */
		page_limit?: number;
		/** The opaque cursor for the page to return. Omit it for the first page, then take it from links.next. */
		page_token?: string;
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.restore': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.selfManagedDeployments.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The connection URL of the deployment. Defaults to an empty string. */
		connection_url?: string;
		/** The name of the deployment. */
		name: string;
	};
	'projects.selfManagedDeployments.createToken': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.selfManagedDeployments.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.selfManagedDeployments.deleteToken': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.selfManagedDeployments.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.selfManagedDeployments.getToken': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.selfManagedDeployments.list': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.selfManagedDeployments.listDatabases': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.selfManagedDeployments.listServerDatabases': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
		/** The ID of the Fleet Manager Server. */
		server_id: string;
	};
	'projects.selfManagedDeployments.listServers': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.selfManagedDeployments.regenerateToken': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Fleet Manager Deployment. */
		deployment_id: string;
	};
	'projects.unstructuredImportJobs.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** ID of a data source created in the console. */
		data_source_id: string;
		/** ID of the AuraDB instance to load into. */
		instance_id: string;
		/** Graph schema for the import, as a JSON object. */
		schema: Record<string, Neo4jJsonValue>;
	};
	'projects.unstructuredImportJobs.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Unstructured Import Job. */
		unstructured_import_job_id: string;
	};
	'projects.unstructuredImportJobs.getOperation': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Unstructured Import Job. */
		unstructured_import_job_id: string;
		/** The ID of the Operation. */
		operation_id: string;
	};
	'projects.update': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The new display name of the project. */
		name: string;
	};
	'projects.users.add': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The role to assign to the user. Exactly one role must be provided. */
		project_roles: Array<
			| 'project-admin'
			| 'project-member'
			| 'project-viewer'
			| 'project-metrics-integration-reader'
		>;
		/** The UUID of the user to add to the project. */
		user_id: string;
	};
	'projects.users.list': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.users.remove': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the User. */
		user_id: string;
	};
	'projects.users.update': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the User. */
		user_id: string;
		/** The role to assign to the user. Exactly one role must be provided. */
		project_roles: Array<
			| 'project-admin'
			| 'project-member'
			| 'project-viewer'
			| 'project-metrics-integration-reader'
		>;
	};
	'projects.virtualGraphs.create': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** Cloud provider for deployment. */
		cloud_provider: 'gcp' | 'aws' | 'azure';
		/** ID of a data source created in Data Importer (for example a Databricks or Snowflake connector). */
		data_source_id: string;
		/** ID of a graph data model stored in Data Importer. The model is fetched on the caller's behalf to build the Virtual Graph. */
		import_model_id: string;
		/** Optional. Per-query bytes-billed cap for BigQuery data sources; ignored for other source types. */
		maximum_bytes_billed?: number;
		/** Optional. Memory allocation (for example 4Gi). Must be one of the values from GET …/virtual-graphs/allowed-configs. */
		memory?: string;
		/** Display name for the Virtual Graph. */
		name: string;
		/** Cloud region for deployment (for example europe-west1). */
		region: string;
	};
	'projects.virtualGraphs.delete': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Virtual Graph. */
		virtual_graph_id: string;
	};
	'projects.virtualGraphs.get': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Virtual Graph. */
		virtual_graph_id: string;
	};
	'projects.virtualGraphs.getAllowedConfigs': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.virtualGraphs.list': {
		page_limit?: string;
		page_token?: string;
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
	};
	'projects.virtualGraphs.update': {
		/** The ID of the Organization. */
		organization_id: string;
		/** The ID of the Project. */
		project_id: string;
		/** The ID of the Virtual Graph. */
		virtual_graph_id: string;
		/** ID of a graph data model stored in Data Importer. When provided, the Virtual Graph's graph model schema is updated from this model. */
		import_model_id?: string;
		/** New memory allocation (for example 8Gi). Must be one of the values from GET …/virtual-graphs/allowed-configs. */
		memory?: string;
		/** New display name. */
		name?: string;
	};
	'query.discover': Record<string, never>;
	'query.read': {
		/** The database name, for example `neo4j` (an Aura instance has one database named `neo4j`). */
		database: string;
		/** The Cypher query. Pass values as `$name` placeholders filled from `parameters`, never written into the text. */
		statement: string;
		/** Values for the `$name` placeholders in the statement. */
		parameters?: Record<string, Neo4jJsonValue>;
		/** Bookmarks from earlier answers: the query waits until the database has those transactions (causal consistency across cluster members). */
		bookmarks?: Array<string>;
		/** Return `counters` (nodes, relationships, properties, labels, indexes and constraints the query changed). */
		includeCounters?: boolean;
		/** Transaction timeout in seconds; the server ends a transaction that runs longer. The server sets the default. */
		maxExecutionTime?: number;
		/** Metadata attached to the transaction, logged in query.log and shown by SHOW TRANSACTIONS. */
		txMetadata?: Record<string, Neo4jJsonValue>;
	};
	'query.run': {
		/** The database name, for example `neo4j` (an Aura instance has one database named `neo4j`). */
		database: string;
		/** The Cypher query. Pass values as `$name` placeholders filled from `parameters`, never written into the text. */
		statement: string;
		/** Values for the `$name` placeholders in the statement. */
		parameters?: Record<string, Neo4jJsonValue>;
		/** Read sends the query to a cluster reader, and Neo4j refuses any write in it (Neo.ClientError.Statement.AccessMode); Write (the default) to a writer. */
		accessMode?: 'Read' | 'Write';
		/** Bookmarks from earlier answers: the query waits until the database has those transactions (causal consistency across cluster members). */
		bookmarks?: Array<string>;
		/** Run the query as this database user (needs the IMPERSONATE privilege). */
		impersonatedUser?: string;
		/** Return `counters` (nodes, relationships, properties, labels, indexes and constraints the query changed). */
		includeCounters?: boolean;
		/** Transaction timeout in seconds; the server ends a transaction that runs longer. The server sets the default. */
		maxExecutionTime?: number;
		/** Metadata attached to the transaction, logged in query.log and shown by SHOW TRANSACTIONS. */
		txMetadata?: Record<string, Neo4jJsonValue>;
	};
	'tenants.get': {
		/** Project ID */
		tenantId: string;
	};
	'tenants.getMetricsIntegration': {
		/** Project ID */
		tenantId: string;
	};
	'tenants.list': Record<string, never>;
	'transactions.begin': {
		/** The database name, for example `neo4j` (an Aura instance has one database named `neo4j`). */
		database: string;
		/** The Cypher query. Pass values as `$name` placeholders filled from `parameters`, never written into the text. */
		statement?: string;
		/** Values for the `$name` placeholders in the statement. */
		parameters?: Record<string, Neo4jJsonValue>;
		/** Read sends the query to a cluster reader, and Neo4j refuses any write in it (Neo.ClientError.Statement.AccessMode); Write (the default) to a writer. */
		accessMode?: 'Read' | 'Write';
		/** Bookmarks from earlier answers: the query waits until the database has those transactions (causal consistency across cluster members). */
		bookmarks?: Array<string>;
		/** Run the query as this database user (needs the IMPERSONATE privilege). */
		impersonatedUser?: string;
		/** Return `counters` (nodes, relationships, properties, labels, indexes and constraints the query changed). */
		includeCounters?: boolean;
		/** Transaction timeout in seconds; the server ends a transaction that runs longer. The server sets the default. */
		maxExecutionTime?: number;
		/** Metadata attached to the transaction, logged in query.log and shown by SHOW TRANSACTIONS. */
		txMetadata?: Record<string, Neo4jJsonValue>;
	};
	'transactions.commit': {
		/** The database name, for example `neo4j` (an Aura instance has one database named `neo4j`). */
		database: string;
		/** The `transaction.id` from transactions.begin. */
		transactionId: string;
		/** The `clusterAffinity` transactions.begin returned (Aura only): it routes the request to the cluster member holding the transaction. Leave it out for self-managed servers, which send none. */
		clusterAffinity?: string;
		/** The Cypher query. Pass values as `$name` placeholders filled from `parameters`, never written into the text. */
		statement?: string;
		/** Values for the `$name` placeholders in the statement. */
		parameters?: Record<string, Neo4jJsonValue>;
		/** Return `counters` (nodes, relationships, properties, labels, indexes and constraints the query changed). */
		includeCounters?: boolean;
	};
	'transactions.rollback': {
		/** The database name, for example `neo4j` (an Aura instance has one database named `neo4j`). */
		database: string;
		/** The `transaction.id` from transactions.begin. */
		transactionId: string;
		/** The `clusterAffinity` transactions.begin returned (Aura only): it routes the request to the cluster member holding the transaction. Leave it out for self-managed servers, which send none. */
		clusterAffinity?: string;
	};
	'transactions.run': {
		/** The database name, for example `neo4j` (an Aura instance has one database named `neo4j`). */
		database: string;
		/** The `transaction.id` from transactions.begin. */
		transactionId: string;
		/** The `clusterAffinity` transactions.begin returned (Aura only): it routes the request to the cluster member holding the transaction. Leave it out for self-managed servers, which send none. */
		clusterAffinity?: string;
		/** The Cypher query. Pass values as `$name` placeholders filled from `parameters`, never written into the text. */
		statement?: string;
		/** Values for the `$name` placeholders in the statement. */
		parameters?: Record<string, Neo4jJsonValue>;
		/** Return `counters` (nodes, relationships, properties, labels, indexes and constraints the query changed). */
		includeCounters?: boolean;
	};
};

export type Neo4jOperationOutputs = {
	'customerManagedKeys.create': Neo4jV1CustomerManagedKey;
	'customerManagedKeys.delete': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'customerManagedKeys.get': Neo4jV1CustomerManagedKey;
	'customerManagedKeys.list': {
		data?: Array<{
			/** The UUID of the key */
			id?: string | null;
			/** The name of the key */
			name?: string | null;
			/** The id of the project which the key belongs to */
			tenant_id?: string | null;
		}> | null;
	};
	'graphAnalytics.sessions.create': {
		data?: Record<string, Neo4jJsonValue> | null;
		errors?: Neo4jV1Error | null;
	};
	'graphAnalytics.sessions.delete': {
		data?: {
			id?: string | null;
		} | null;
		errors?: Neo4jV1Error | null;
	};
	'graphAnalytics.sessions.estimateSize': {
		data?: {
			/** The recommended session size. */
			recommended_size?: string | null;
			/** The estimated memory for the session. */
			estimated_memory?: string | null;
		} | null;
	};
	'graphAnalytics.sessions.get': {
		data?: Record<string, Neo4jJsonValue> | null;
		errors?: Neo4jV1Error | null;
	};
	'graphAnalytics.sessions.list': {
		data?: Array<Neo4jV1GdsSessionDetails> | null;
	};
	'graphqlApis.authProviders.create': {
		data?: Neo4jV1B5DataApiAuthProviderWithApiKey | null;
	};
	'graphqlApis.authProviders.delete': {
		data?: Neo4jV1B5DataApiAuthProvider | null;
	};
	'graphqlApis.authProviders.get': {
		data?: Neo4jV1B5DataApiAuthProvider | null;
	};
	'graphqlApis.authProviders.list': {
		data?: Array<Neo4jV1B5DataApiAuthProviderSummary> | null;
	};
	'graphqlApis.authProviders.update': {
		data?: Neo4jV1B5DataApiAuthProvider | null;
	};
	'graphqlApis.create': {
		data?: Neo4jV1B5GraphQLDataAPISummaryWithAuthProviders | null;
	};
	'graphqlApis.delete': {
		data?: Neo4jV1B5GraphQLDataAPISummary | null;
	};
	'graphqlApis.get': {
		data?: Neo4jV1B5GraphQLDataAPI | null;
		errors?: Array<{
			/** Detailed explanation of an error that has been encountered. Aimed at developers debugging issues, not recommended to be passed onto the end user. */
			message?: string | null;
			/** The category of the error. */
			reason?: string | null;
			/** The name of the property in the request body that this error refers to, if applicable. */
			field?: string | null;
		}> | null;
	};
	'graphqlApis.list': {
		data?: Array<Neo4jV1B5GraphQLDataAPISummary> | null;
	};
	'graphqlApis.pause': {
		data?: Neo4jV1B5GraphQLDataAPISummary | null;
	};
	'graphqlApis.resume': {
		data?: Neo4jV1B5GraphQLDataAPISummary | null;
	};
	'graphqlApis.update': {
		data?: Neo4jV1B5GraphQLDataAPISummary | null;
	};
	'instances.create': {
		data?: {
			/** The instance ID. */
			id?: string | null;
			/** The URL to connect to the Neo4j instance with. */
			connection_url?: string | null;
			/** The initial username for authenticating with this instance. */
			username?: string | null;
			/** The initial password for authenticating with this instance. */
			password?: string | null;
			/** The ID for the project. */
			tenant_id?: string | null;
			cloud_provider?: Neo4jV1CloudProvider | null;
			region?: Neo4jV1InstanceRegion | null;
			/** Name of the instance */
			name?: string | null;
			type?: Neo4jV1InstanceType | null;
			/** The timestamp when the instance was created. */
			created_at?: string | null;
			/** The vector optimization configuration when the instance was created. */
			vector_optimized?: boolean | null;
			/** The graph analytics plugin configuration when the instance was created. */
			graph_analytics_plugin?: boolean | null;
		} | null;
	};
	'instances.delete': Neo4jV1Instance;
	'instances.estimateSize': {
		data?: {
			/** The recommended instance size. */
			recommended_size?: string | null;
			/** The minimum required memory for the instance. */
			min_required_memory?: string | null;
			/** Indicates if the instance size exceeds the maximum allowed. */
			did_exceed_maximum?: boolean | null;
		} | null;
	};
	'instances.get': Neo4jV1Instance;
	'instances.list': {
		data?: Array<Neo4jV1InstanceSummary> | null;
	};
	'instances.overwrite': Neo4jV1Instance;
	'instances.snapshots.create': {
		data?: {
			/** The ID of the created snapshot */
			snapshot_id?: string | null;
		} | null;
	};
	'instances.snapshots.get': {
		data?: {
			instance_id?: string | null;
			profile?: string | null;
			snapshot_id?: string | null;
			status?: string | null;
			timestamp?: string | null;
		} | null;
	};
	'instances.snapshots.list': {
		data?: Array<{
			instance_id?: string | null;
			profile?: string | null;
			snapshot_id?: string | null;
			status?: string | null;
			timestamp?: string | null;
		}> | null;
	};
	'instances.snapshots.restore': Neo4jV1Instance;
	'instances.update': Neo4jV1Instance | Record<string, Neo4jJsonValue>;
	'instances.upgrade': Neo4jV1Instance;
	'organizations.billing.getLedger': {
		data?: Array<Neo4jV2B1LedgerData> | null;
		links?: Neo4jV2B1Links | null;
	};
	'organizations.billing.getUsage': {
		data?: Array<Neo4jV2B1UsageData> | null;
		links?: Neo4jV2B1Links | null;
	};
	'organizations.get': {
		data?: Neo4jV2B1OrganizationDetails | null;
	};
	'organizations.graphAnalyticsSessions.list': {
		data?: Array<Neo4jV2B1SessionResponse> | null;
		errors?: Array<Neo4jV2B1GDSError> | null;
	};
	'organizations.invites.create': {
		data?: Neo4jV2B1OrganizationInvite | null;
	};
	'organizations.invites.delete': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.invites.list': {
		data?: Array<Neo4jV2B1OrganizationInvite> | null;
	};
	'organizations.ipFilters.create': Neo4jV2B1IpFilter;
	'organizations.ipFilters.delete': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.ipFilters.get': Neo4jV2B1IpFilter;
	'organizations.ipFilters.list': Array<Neo4jV2B1IpFilter>;
	'organizations.ipFilters.update': Neo4jV2B1IpFilter;
	'organizations.list': {
		data?: Array<Neo4jV2B1OrganizationDetails> | null;
	};
	'organizations.listActivity': {
		data?: Array<Neo4jV2B1ActivityLog> | null;
		links?: Neo4jV2B1Links | null;
	};
	'organizations.listUserActivities': {
		data?: Array<Neo4jV2B2UserActivity> | null;
		links?: Neo4jV2B2Links | null;
	};
	'organizations.users.get': {
		data?: Neo4jV2B1OrganizationUserDetails | null;
	};
	'organizations.users.list': {
		data?: Array<Neo4jV2B1OrganizationUser> | null;
	};
	'organizations.users.remove': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.users.update': {
		data?: Neo4jV2B1OrganizationUserDetails | null;
	};
	'projects.agents.create': Neo4jV2B1AgentDetails;
	'projects.agents.delete': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'projects.agents.evaluationDatasets.create': {
		data?: {
			id?: string | null;
		} | null;
		links?: {
			resource?: string | null;
		} | null;
	};
	'projects.agents.evaluationDatasets.delete': Record<string, Neo4jJsonValue>;
	'projects.agents.evaluationDatasets.get': {
		data?: Neo4jV2B1EvaluationDatasetDetail | null;
	};
	'projects.agents.evaluationDatasets.getVersion': {
		data?: Neo4jV2B1EvaluationDatasetVersionDetail | null;
	};
	'projects.agents.evaluationDatasets.list': Neo4jV2B1ListEvaluationDatasetsResponse;
	'projects.agents.evaluationDatasets.listVersions': {
		data?: Array<Neo4jV2B1EvaluationDatasetVersion> | null;
	};
	'projects.agents.evaluationDatasets.update': {
		data?: Neo4jV2B1EvaluationDatasetDetail | null;
	};
	'projects.agents.evaluationRuns.cancel': {
		data?: {
			id?: string | null;
			status?: string | null;
		} | null;
	};
	'projects.agents.evaluationRuns.delete': Record<string, Neo4jJsonValue>;
	'projects.agents.evaluationRuns.get': {
		data?: Neo4jV2B1EvaluationRunDetail | null;
	};
	'projects.agents.evaluationRuns.list': Neo4jV2B1ListEvaluationRunsResponse;
	'projects.agents.evaluationRuns.start': {
		data?: {
			id?: string | null;
			status?: string | null;
		} | null;
		links?: {
			resource?: string | null;
		} | null;
	};
	'projects.agents.get': Neo4jV2B1AgentDetails;
	'projects.agents.invoke': Neo4jV2B1InvokeAgentResponse & {
		/** The `X-Agent-Invocation-Id` header: quote it when reporting a problem with this invocation. */
		invocationId: string | null;
	};
	'projects.agents.list': Array<Neo4jV2B1AgentSummary>;
	'projects.agents.replace': Neo4jV2B1AgentDetails;
	'projects.agents.update': Neo4jV2B1AgentDetails;
	'projects.create': {
		data?: Neo4jV2B1ProjectDetails | null;
		links?: {
			/** The address of the new project. */
			resource?: string | null;
		} | null;
	};
	'projects.delete': {
		data?: Neo4jV2B1ProjectDeletion | null;
	};
	'projects.fleetManager.deployments.create': {
		data?: {
			/** The ID of the created deployment */
			id?: string | null;
		} | null;
	};
	'projects.fleetManager.deployments.createToken': {
		data?: {
			/** Token to register the deployment with Fleet Manager. This token should be applied to the deployment through 'call.fleetManagement.registerToken("token")'; */
			token?: string | null;
		} | null;
	};
	'projects.fleetManager.deployments.delete': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'projects.fleetManager.deployments.deleteToken': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'projects.fleetManager.deployments.get': {
		data?: Neo4jV2B1DetailedDeployment | null;
	};
	'projects.fleetManager.deployments.list': {
		data?: Array<Neo4jV2B1Deployment> | null;
	};
	'projects.fleetManager.deployments.listDatabases': {
		data?: Array<Neo4jV2B1Database> | null;
	};
	'projects.fleetManager.deployments.listServerDatabases': {
		data?: Array<Neo4jV2B1ServerDatabase> | null;
	};
	'projects.fleetManager.deployments.listServers': {
		data?: Array<Neo4jV2B1Server> | null;
	};
	'projects.fleetManager.deployments.replaceToken': {
		data?: {
			/** The new token for the given deployment. This token should be applied to the deployment through 'call.fleetManagement.registerToken("token")'; */
			token?: string | null;
		} | null;
	};
	'projects.get': {
		data?: Neo4jV2B1ProjectDetails | null;
	};
	'projects.graphAnalytics.sessions.createOrGet': {
		data?: Neo4jV2B1SessionResponse | null;
		errors?: Array<Neo4jV2B1GDSError> | null;
	};
	'projects.graphAnalytics.sessions.delete': {
		data?: Neo4jV2B1DeleteSessionResponse | null;
		errors?: Array<Neo4jV2B1GDSError> | null;
	};
	'projects.graphAnalytics.sessions.estimateSize': {
		data?: Neo4jV2B1SessionSizeResponse | null;
		errors?: Array<Neo4jV2B1GDSError> | null;
	};
	'projects.graphAnalytics.sessions.get': {
		data?: Neo4jV2B1SessionResponse | null;
		errors?: Array<Neo4jV2B1GDSError> | null;
	};
	'projects.graphAnalytics.sessions.list': {
		data?: Array<Neo4jV2B1SessionResponse> | null;
		errors?: Array<Neo4jV2B1GDSError> | null;
	};
	'projects.importJobs.cancel': Neo4jV2B1JobIdEnvelope;
	'projects.importJobs.create': Neo4jV2B1JobIdEnvelope;
	'projects.importJobs.get': Neo4jV2B1ImportJobEnvelope;
	'projects.instances.create': {
		data?: Neo4jV2B1CreateInstanceResponse | null;
	};
	'projects.instances.createBackup': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'projects.instances.databases.create': {
		data?: Neo4jV2B1DatabaseDetails | null;
	};
	'projects.instances.databases.createBackup': {
		data?: Neo4jV2B1CreateDatabaseBackupResponse | null;
	};
	'projects.instances.databases.delete': {
		data?: Neo4jV2B1DatabaseDetails | null;
	};
	'projects.instances.databases.get': {
		data?: Neo4jV2B1DatabaseDetails | null;
	};
	'projects.instances.databases.getBackup': {
		data?: Neo4jV2B1DatabaseBackup | null;
	};
	'projects.instances.databases.list': {
		data?: Array<Neo4jV2B1DatabaseSummary> | null;
	};
	'projects.instances.databases.listBackups': {
		data?: Array<Neo4jV2B1DatabaseBackup> | null;
	};
	'projects.instances.databases.promote': {
		data?: Neo4jV2B1DatabaseSummary | null;
	};
	'projects.instances.databases.restore': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'projects.instances.delete': {
		data?: Neo4jV2B1InstanceDetails | null;
	};
	'projects.instances.get': {
		data?: Neo4jV2B1InstanceDetails | null;
	};
	'projects.instances.getRestorePoint': {
		data?: Neo4jV2B1InstanceRestorePoint | null;
	};
	'projects.instances.list': {
		data?: Array<Neo4jV2B1InstanceSummary> | null;
	};
	'projects.instances.listIpFilters': Neo4jV2B1IpFilter & {
		/** The status of the IP filter on the Instance */
		status?: string | null;
	};
	'projects.instances.pause': {
		data?: Neo4jV2B1InstanceDetails | null;
	};
	'projects.instances.restore': {
		data?: Neo4jV2B1InstanceRestoreResponse | null;
	};
	'projects.instances.resume': {
		data?: Neo4jV2B1InstanceDetails | null;
	};
	'projects.instances.update': {
		data?: Neo4jV2B1InstanceDetails | null;
	};
	'projects.list': {
		data?: Array<Neo4jV2B1ProjectDetails> | null;
	};
	'projects.listActivity': {
		data?: Array<Neo4jV2B1ActivityLog> | null;
		links?: Neo4jV2B1Links | null;
	};
	'projects.listUserActivities': {
		data?: Array<Neo4jV2B2ProjectUserActivity> | null;
		links?: Neo4jV2B2Links | null;
	};
	'projects.restore': {
		data?: Neo4jV2B1ProjectDetails | null;
	};
	'projects.selfManagedDeployments.create': {
		data?: {
			/** The ID of the new deployment. */
			id?: string | null;
		} | null;
		links?: {
			/** The address of the new deployment. */
			resource?: string | null;
		} | null;
	};
	'projects.selfManagedDeployments.createToken': {
		data?: {
			/** The token to register the DBMS with Fleet Manager. */
			token?: string | null;
		} | null;
		links?: {
			/** The address of the token. */
			resource?: string | null;
		} | null;
	};
	'projects.selfManagedDeployments.delete': Record<string, Neo4jJsonValue>;
	'projects.selfManagedDeployments.deleteToken': Record<string, Neo4jJsonValue>;
	'projects.selfManagedDeployments.get': {
		data?: Neo4jV2B2SelfManagedDeploymentDetails | null;
	};
	'projects.selfManagedDeployments.getToken': {
		data?: Neo4jV2B2SelfManagedDeploymentToken | null;
	};
	'projects.selfManagedDeployments.list': {
		data?: Array<Neo4jV2B2SelfManagedDeployment> | null;
	};
	'projects.selfManagedDeployments.listDatabases': {
		data?: Array<Neo4jV2B2SelfManagedDeploymentDatabase> | null;
	};
	'projects.selfManagedDeployments.listServerDatabases': {
		data?: Array<Neo4jV2B2SelfManagedDeploymentServerDatabase> | null;
	};
	'projects.selfManagedDeployments.listServers': {
		data?: Array<Neo4jV2B2SelfManagedDeploymentServer> | null;
	};
	'projects.selfManagedDeployments.regenerateToken': {
		data?: {
			/** The new token to register the DBMS with Fleet Manager. */
			token?: string | null;
		} | null;
		links?: {
			/** The address of the token. */
			resource?: string | null;
		} | null;
	};
	'projects.unstructuredImportJobs.create': {
		/** Neo4j's 2xx status (202: the import has started). */
		status: number;
		/** The `Location` header Neo4j answered with, if any. */
		location: string | null;
		/** The job id the Location (or body) names: poll projects.unstructuredImportJobs.get. */
		unstructured_import_job_id: string | null;
		/** The operation id the Location (or body) names: poll projects.unstructuredImportJobs.getOperation. */
		operation_id: string | null;
		/** Any body Neo4j sent, as it came back. */
		body: unknown;
	};
	'projects.unstructuredImportJobs.get': {
		/** The import job status; poll until it is terminal (for example completed, failed or cancelled). */
		status?: string | null;
	};
	'projects.unstructuredImportJobs.getOperation': {
		/** The operation status; poll until it is terminal (for example completed, failed or cancelled). */
		status?: string | null;
	};
	'projects.update': {
		data?: Neo4jV2B1ProjectDetails | null;
	};
	'projects.users.add': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'projects.users.list': {
		data?: Array<Neo4jV2B1ProjectUser> | null;
	};
	'projects.users.remove': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'projects.users.update': {
		data?: Neo4jV2B1ProjectUser | null;
	};
	'projects.virtualGraphs.create': {
		data?: Neo4jV2B1VirtualGraphCreateResponse | null;
	};
	'projects.virtualGraphs.delete': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'projects.virtualGraphs.get': {
		data?: Neo4jV2B1VirtualGraph | null;
	};
	'projects.virtualGraphs.getAllowedConfigs': {
		data?: Neo4jV2B1VirtualGraphAllowedConfigs | null;
	};
	'projects.virtualGraphs.list': {
		data?: Array<Neo4jV2B1VirtualGraph> | null;
		/** Cursor-pagination links. */
		links?: {
			/** URL of the first page. */
			first?: string | null;
			/** URL of the next page, or null on the last page. */
			next?: string | null;
			/** URL of the current page. */
			self?: string | null;
		} | null;
	};
	'projects.virtualGraphs.update': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'query.discover': {
		query?: string | null;
		query_api?: string | null;
		query_api_versions?: Array<string> | null;
		neo4j_version?: string | null;
		neo4j_edition?: string | null;
		bolt_routing?: string | null;
		bolt_direct?: string | null;
		transaction?: string | null;
	};
	'query.read': {
		/** The result: column names in `fields`, one row per entry of `values` in the same order. */
		data?: {
			fields?: Array<string> | null;
			values?: Array<Array<Neo4jJsonValue>> | null;
		} | null;
		bookmarks?: Array<string> | null;
		counters?: {
			containsUpdates?: boolean | null;
			nodesCreated?: number | null;
			nodesDeleted?: number | null;
			propertiesSet?: number | null;
			relationshipsCreated?: number | null;
			relationshipsDeleted?: number | null;
			labelsAdded?: number | null;
			labelsRemoved?: number | null;
			indexesAdded?: number | null;
			indexesRemoved?: number | null;
			constraintsAdded?: number | null;
			constraintsRemoved?: number | null;
			containsSystemUpdates?: boolean | null;
			systemUpdates?: number | null;
		} | null;
		notifications?: Array<{
			code?: string | null;
			title?: string | null;
			description?: string | null;
			severity?: string | null;
			category?: string | null;
			position?: {
				offset?: number | null;
				line?: number | null;
				column?: number | null;
			} | null;
		}> | null;
		queryPlan?: Record<string, Neo4jJsonValue> | null;
		profiledQueryPlan?: Record<string, Neo4jJsonValue> | null;
		/** r (read only), rw (read write), w (write only) or s (schema write); Neo4j 2026.07 and later. */
		queryType?: string | null;
		resultAvailableAfter?: number | null;
		resultConsumedAfter?: number | null;
	};
	'query.run': {
		/** The result: column names in `fields`, one row per entry of `values` in the same order. */
		data?: {
			fields?: Array<string> | null;
			values?: Array<Array<Neo4jJsonValue>> | null;
		} | null;
		bookmarks?: Array<string> | null;
		counters?: {
			containsUpdates?: boolean | null;
			nodesCreated?: number | null;
			nodesDeleted?: number | null;
			propertiesSet?: number | null;
			relationshipsCreated?: number | null;
			relationshipsDeleted?: number | null;
			labelsAdded?: number | null;
			labelsRemoved?: number | null;
			indexesAdded?: number | null;
			indexesRemoved?: number | null;
			constraintsAdded?: number | null;
			constraintsRemoved?: number | null;
			containsSystemUpdates?: boolean | null;
			systemUpdates?: number | null;
		} | null;
		notifications?: Array<{
			code?: string | null;
			title?: string | null;
			description?: string | null;
			severity?: string | null;
			category?: string | null;
			position?: {
				offset?: number | null;
				line?: number | null;
				column?: number | null;
			} | null;
		}> | null;
		queryPlan?: Record<string, Neo4jJsonValue> | null;
		profiledQueryPlan?: Record<string, Neo4jJsonValue> | null;
		/** r (read only), rw (read write), w (write only) or s (schema write); Neo4j 2026.07 and later. */
		queryType?: string | null;
		resultAvailableAfter?: number | null;
		resultConsumedAfter?: number | null;
	};
	'tenants.get': Neo4jV1Project;
	'tenants.getMetricsIntegration': Neo4jV1MetricsIntegrationDetails;
	'tenants.list': {
		data?: Array<Neo4jV1ProjectSummary> | null;
	};
	'transactions.begin': {
		/** The result: column names in `fields`, one row per entry of `values` in the same order. */
		data?: {
			fields?: Array<string> | null;
			values?: Array<Array<Neo4jJsonValue>> | null;
		} | null;
		bookmarks?: Array<string> | null;
		counters?: {
			containsUpdates?: boolean | null;
			nodesCreated?: number | null;
			nodesDeleted?: number | null;
			propertiesSet?: number | null;
			relationshipsCreated?: number | null;
			relationshipsDeleted?: number | null;
			labelsAdded?: number | null;
			labelsRemoved?: number | null;
			indexesAdded?: number | null;
			indexesRemoved?: number | null;
			constraintsAdded?: number | null;
			constraintsRemoved?: number | null;
			containsSystemUpdates?: boolean | null;
			systemUpdates?: number | null;
		} | null;
		notifications?: Array<{
			code?: string | null;
			title?: string | null;
			description?: string | null;
			severity?: string | null;
			category?: string | null;
			position?: {
				offset?: number | null;
				line?: number | null;
				column?: number | null;
			} | null;
		}> | null;
		queryPlan?: Record<string, Neo4jJsonValue> | null;
		profiledQueryPlan?: Record<string, Neo4jJsonValue> | null;
		/** r (read only), rw (read write), w (write only) or s (schema write); Neo4j 2026.07 and later. */
		queryType?: string | null;
		resultAvailableAfter?: number | null;
		resultConsumedAfter?: number | null;
		/** The open transaction; absent once it is closed (after most errors). */
		transaction?: {
			id?: string | null;
			expires?: string | null;
		} | null;
		/** The `neo4j-cluster-affinity` header Aura answers with; pass it as `neo4j-cluster-affinity` to every later call on this transaction (self-managed servers send none). */
		clusterAffinity?: string | null;
	};
	'transactions.commit': {
		/** The result: column names in `fields`, one row per entry of `values` in the same order. */
		data?: {
			fields?: Array<string> | null;
			values?: Array<Array<Neo4jJsonValue>> | null;
		} | null;
		bookmarks?: Array<string> | null;
		counters?: {
			containsUpdates?: boolean | null;
			nodesCreated?: number | null;
			nodesDeleted?: number | null;
			propertiesSet?: number | null;
			relationshipsCreated?: number | null;
			relationshipsDeleted?: number | null;
			labelsAdded?: number | null;
			labelsRemoved?: number | null;
			indexesAdded?: number | null;
			indexesRemoved?: number | null;
			constraintsAdded?: number | null;
			constraintsRemoved?: number | null;
			containsSystemUpdates?: boolean | null;
			systemUpdates?: number | null;
		} | null;
		notifications?: Array<{
			code?: string | null;
			title?: string | null;
			description?: string | null;
			severity?: string | null;
			category?: string | null;
			position?: {
				offset?: number | null;
				line?: number | null;
				column?: number | null;
			} | null;
		}> | null;
		queryPlan?: Record<string, Neo4jJsonValue> | null;
		profiledQueryPlan?: Record<string, Neo4jJsonValue> | null;
		/** r (read only), rw (read write), w (write only) or s (schema write); Neo4j 2026.07 and later. */
		queryType?: string | null;
		resultAvailableAfter?: number | null;
		resultConsumedAfter?: number | null;
	};
	'transactions.rollback': {
		/** Neo4j accepted the call; it answered with no body. */
		success: true;
	};
	'transactions.run': {
		/** The result: column names in `fields`, one row per entry of `values` in the same order. */
		data?: {
			fields?: Array<string> | null;
			values?: Array<Array<Neo4jJsonValue>> | null;
		} | null;
		bookmarks?: Array<string> | null;
		counters?: {
			containsUpdates?: boolean | null;
			nodesCreated?: number | null;
			nodesDeleted?: number | null;
			propertiesSet?: number | null;
			relationshipsCreated?: number | null;
			relationshipsDeleted?: number | null;
			labelsAdded?: number | null;
			labelsRemoved?: number | null;
			indexesAdded?: number | null;
			indexesRemoved?: number | null;
			constraintsAdded?: number | null;
			constraintsRemoved?: number | null;
			containsSystemUpdates?: boolean | null;
			systemUpdates?: number | null;
		} | null;
		notifications?: Array<{
			code?: string | null;
			title?: string | null;
			description?: string | null;
			severity?: string | null;
			category?: string | null;
			position?: {
				offset?: number | null;
				line?: number | null;
				column?: number | null;
			} | null;
		}> | null;
		queryPlan?: Record<string, Neo4jJsonValue> | null;
		profiledQueryPlan?: Record<string, Neo4jJsonValue> | null;
		/** r (read only), rw (read write), w (write only) or s (schema write); Neo4j 2026.07 and later. */
		queryType?: string | null;
		resultAvailableAfter?: number | null;
		resultConsumedAfter?: number | null;
		/** The open transaction; absent once it is closed (after most errors). */
		transaction?: {
			id?: string | null;
			expires?: string | null;
		} | null;
	};
};
