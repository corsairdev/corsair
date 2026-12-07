// Generated with endpoints/operation-types.ts from Elasticsearch's OpenAPI spec:
// one entry per operation in elasticsearch-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { elasticsearchSchemaEntry } from './openapi-schema';
import { createElasticsearchOperation as op } from './operations';

export const elasticsearchEndpointsNested = {
	aliases: {
		applyChanges: op('aliases.applyChanges'),
		delete: op('aliases.delete'),
		get: op('aliases.get'),
		list: op('aliases.list'),
		replace: op('aliases.replace'),
	},
	cat: {
		aliases: op('cat.aliases'),
		allocation: op('cat.allocation'),
		circuitBreaker: op('cat.circuitBreaker'),
		componentTemplates: op('cat.componentTemplates'),
		count: op('cat.count'),
		fielddata: op('cat.fielddata'),
		health: op('cat.health'),
		help: op('cat.help'),
		master: op('cat.master'),
		mlDataFrameAnalytics: op('cat.mlDataFrameAnalytics'),
		mlDatafeeds: op('cat.mlDatafeeds'),
		mlJobs: op('cat.mlJobs'),
		mlTrainedModels: op('cat.mlTrainedModels'),
		nodeattrs: op('cat.nodeattrs'),
		nodes: op('cat.nodes'),
		pendingTasks: op('cat.pendingTasks'),
		plugins: op('cat.plugins'),
		recovery: op('cat.recovery'),
		repositories: op('cat.repositories'),
		segments: op('cat.segments'),
		shards: op('cat.shards'),
		snapshots: op('cat.snapshots'),
		templates: op('cat.templates'),
		threadPool: op('cat.threadPool'),
		transforms: op('cat.transforms'),
	},
	ccr: {
		autoFollowPattern: {
			delete: op('ccr.autoFollowPattern.delete'),
			get: op('ccr.autoFollowPattern.get'),
			replace: op('ccr.autoFollowPattern.replace'),
		},
		follow: op('ccr.follow'),
		followInfo: op('ccr.followInfo'),
		followStats: op('ccr.followStats'),
		forgetFollower: op('ccr.forgetFollower'),
		pauseAutoFollowPattern: op('ccr.pauseAutoFollowPattern'),
		pauseFollow: op('ccr.pauseFollow'),
		resumeAutoFollowPattern: op('ccr.resumeAutoFollowPattern'),
		resumeFollow: op('ccr.resumeFollow'),
		stats: op('ccr.stats'),
		unfollow: op('ccr.unfollow'),
	},
	cluster: {
		allocationExplain: op('cluster.allocationExplain'),
		getClusterInfo: op('cluster.getClusterInfo'),
		getSettings: op('cluster.getSettings'),
		health: op('cluster.health'),
		indexHealth: op('cluster.indexHealth'),
		info: op('cluster.info'),
		nodesHotThreads: op('cluster.nodesHotThreads'),
		nodesReloadSecureSettings: op('cluster.nodesReloadSecureSettings'),
		nodesUsage: op('cluster.nodesUsage'),
		pendingTasks: op('cluster.pendingTasks'),
		remoteInfo: op('cluster.remoteInfo'),
		reroute: op('cluster.reroute'),
		state: op('cluster.state'),
		stats: op('cluster.stats'),
		updateSettings: op('cluster.updateSettings'),
		votingConfigExclusions: {
			delete: op('cluster.votingConfigExclusions.delete'),
			submit: op('cluster.votingConfigExclusions.submit'),
		},
	},
	dataStream: {
		indicesCreateDataStream: op('dataStream.indicesCreateDataStream'),
		indicesDataStreamsStats: op('dataStream.indicesDataStreamsStats'),
		indicesDeleteDataStream: op('dataStream.indicesDeleteDataStream'),
		indicesDeleteDataStreamOptions: op(
			'dataStream.indicesDeleteDataStreamOptions',
		),
		indicesDownsample: op('dataStream.indicesDownsample'),
		indicesExplainDataLifecycle: op('dataStream.indicesExplainDataLifecycle'),
		indicesGetDataLifecycle: op('dataStream.indicesGetDataLifecycle'),
		indicesGetDataLifecycleStats: op('dataStream.indicesGetDataLifecycleStats'),
		indicesGetDataStream: op('dataStream.indicesGetDataStream'),
		indicesGetDataStreamMappings: op('dataStream.indicesGetDataStreamMappings'),
		indicesGetDataStreamOptions: op('dataStream.indicesGetDataStreamOptions'),
		indicesGetDataStreamSettings: op('dataStream.indicesGetDataStreamSettings'),
		indicesMigrateToDataStream: op('dataStream.indicesMigrateToDataStream'),
		indicesModifyDataStream: op('dataStream.indicesModifyDataStream'),
		indicesPromoteDataStream: op('dataStream.indicesPromoteDataStream'),
		indicesPutDataLifecycle: op('dataStream.indicesPutDataLifecycle'),
		indicesPutDataStreamMappings: op('dataStream.indicesPutDataStreamMappings'),
		indicesPutDataStreamOptions: op('dataStream.indicesPutDataStreamOptions'),
		indicesPutDataStreamSettings: op('dataStream.indicesPutDataStreamSettings'),
	},
	documents: {
		bulk: op('documents.bulk'),
		byQueryRethrottle: {
			delete: op('documents.byQueryRethrottle.delete'),
			update: op('documents.byQueryRethrottle.update'),
		},
		create: op('documents.create'),
		createWithId: op('documents.createWithId'),
		delete: op('documents.delete'),
		deleteByQuery: op('documents.deleteByQuery'),
		get: op('documents.get'),
		getMany: op('documents.getMany'),
		index: op('documents.index'),
		mtermvectors: op('documents.mtermvectors'),
		reindex: op('documents.reindex'),
		reindexRethrottle: op('documents.reindexRethrottle'),
		source: {
			get: op('documents.source.get'),
		},
		termvectors: op('documents.termvectors'),
		update: op('documents.update'),
		updateByQuery: op('documents.updateByQuery'),
	},
	enrich: {
		policy: {
			delete: op('enrich.policy.delete'),
			execute: op('enrich.policy.execute'),
			get: op('enrich.policy.get'),
			replace: op('enrich.policy.replace'),
		},
		stats: op('enrich.stats'),
	},
	eql: {
		delete: op('eql.delete'),
		get: op('eql.get'),
		search: op('eql.search'),
		status: {
			get: op('eql.status.get'),
		},
	},
	esql: {
		asyncQuery: op('esql.asyncQuery'),
		asyncQueryDelete: op('esql.asyncQueryDelete'),
		asyncQueryGet: op('esql.asyncQueryGet'),
		asyncQueryStop: op('esql.asyncQueryStop'),
		query: op('esql.query'),
	},
	features: {
		features: {
			get: op('features.features.get'),
		},
	},
	fleet: {
		globalCheckpoints: op('fleet.globalCheckpoints'),
	},
	graph: {
		explore: op('graph.explore'),
	},
	healthReport: {
		get: op('healthReport.get'),
	},
	ilm: {
		explainLifecycle: op('ilm.explainLifecycle'),
		lifecycle: {
			delete: op('ilm.lifecycle.delete'),
			get: op('ilm.lifecycle.get'),
			replace: op('ilm.lifecycle.replace'),
		},
		migrateToDataTiers: op('ilm.migrateToDataTiers'),
		moveToStep: op('ilm.moveToStep'),
		policy: {
			remove: op('ilm.policy.remove'),
		},
		retry: op('ilm.retry'),
		start: op('ilm.start'),
		status: {
			get: op('ilm.status.get'),
		},
		stop: op('ilm.stop'),
	},
	indexTemplates: {
		delete: op('indexTemplates.delete'),
		get: op('indexTemplates.get'),
		list: op('indexTemplates.list'),
		replace: op('indexTemplates.replace'),
	},
	indices: {
		analyze: op('indices.analyze'),
		block: {
			add: op('indices.block.add'),
			remove: op('indices.block.remove'),
		},
		cache: {
			clear: op('indices.cache.clear'),
		},
		clone: op('indices.clone'),
		close: op('indices.close'),
		clusterDeleteComponentTemplate: op(
			'indices.clusterDeleteComponentTemplate',
		),
		clusterGetComponentTemplate: op('indices.clusterGetComponentTemplate'),
		clusterPutComponentTemplate: op('indices.clusterPutComponentTemplate'),
		create: op('indices.create'),
		danglingIndicesDeleteDanglingIndex: op(
			'indices.danglingIndicesDeleteDanglingIndex',
		),
		danglingIndicesImportDanglingIndex: op(
			'indices.danglingIndicesImportDanglingIndex',
		),
		danglingIndicesListDanglingIndices: op(
			'indices.danglingIndicesListDanglingIndices',
		),
		dataLifecycle: {
			delete: op('indices.dataLifecycle.delete'),
		},
		deleteMany: op('indices.deleteMany'),
		fieldMapping: {
			get: op('indices.fieldMapping.get'),
		},
		flush: op('indices.flush'),
		forcemerge: op('indices.forcemerge'),
		get: op('indices.get'),
		getMapping: op('indices.getMapping'),
		getSettings: op('indices.getSettings'),
		indexTemplate: {
			simulate: op('indices.indexTemplate.simulate'),
		},
		list: op('indices.list'),
		open: op('indices.open'),
		query: {
			validate: op('indices.query.validate'),
		},
		recovery: op('indices.recovery'),
		refresh: op('indices.refresh'),
		reloadSearchAnalyzers: op('indices.reloadSearchAnalyzers'),
		resolveCluster: op('indices.resolveCluster'),
		resolveIndex: op('indices.resolveIndex'),
		rollover: op('indices.rollover'),
		segments: op('indices.segments'),
		shardStores: op('indices.shardStores'),
		shrink: op('indices.shrink'),
		split: op('indices.split'),
		stats: op('indices.stats'),
		template: {
			simulate: op('indices.template.simulate'),
		},
		updateMapping: op('indices.updateMapping'),
		updateSettings: op('indices.updateSettings'),
	},
	inference: {
		ai21: {
			replace: op('inference.ai21.replace'),
		},
		alibabacloud: {
			replace: op('inference.alibabacloud.replace'),
		},
		amazonbedrock: {
			replace: op('inference.amazonbedrock.replace'),
		},
		amazonsagemaker: {
			replace: op('inference.amazonsagemaker.replace'),
		},
		anthropic: {
			replace: op('inference.anthropic.replace'),
		},
		azureaistudio: {
			replace: op('inference.azureaistudio.replace'),
		},
		azureopenai: {
			replace: op('inference.azureopenai.replace'),
		},
		chatCompletionUnified: op('inference.chatCompletionUnified'),
		cohere: {
			replace: op('inference.cohere.replace'),
		},
		completion: op('inference.completion'),
		contextualai: {
			replace: op('inference.contextualai.replace'),
		},
		custom: {
			replace: op('inference.custom.replace'),
		},
		deepseek: {
			replace: op('inference.deepseek.replace'),
		},
		delete: op('inference.delete'),
		elasticsearch: {
			replace: op('inference.elasticsearch.replace'),
		},
		fireworksai: {
			replace: op('inference.fireworksai.replace'),
		},
		get: op('inference.get'),
		googleaistudio: {
			replace: op('inference.googleaistudio.replace'),
		},
		googlevertexai: {
			replace: op('inference.googlevertexai.replace'),
		},
		groq: {
			replace: op('inference.groq.replace'),
		},
		huggingFace: {
			replace: op('inference.huggingFace.replace'),
		},
		inference: op('inference.inference'),
		jinaai: {
			replace: op('inference.jinaai.replace'),
		},
		llama: {
			replace: op('inference.llama.replace'),
		},
		mistral: {
			replace: op('inference.mistral.replace'),
		},
		nvidia: {
			replace: op('inference.nvidia.replace'),
		},
		openai: {
			replace: op('inference.openai.replace'),
		},
		openshiftAi: {
			replace: op('inference.openshiftAi.replace'),
		},
		put: op('inference.put'),
		regionPolicy: {
			delete: op('inference.regionPolicy.delete'),
			get: op('inference.regionPolicy.get'),
			replace: op('inference.regionPolicy.replace'),
		},
		rerank: op('inference.rerank'),
		sparseEmbedding: op('inference.sparseEmbedding'),
		streamCompletion: op('inference.streamCompletion'),
		textEmbedding: op('inference.textEmbedding'),
		update: op('inference.update'),
		voyageai: {
			replace: op('inference.voyageai.replace'),
		},
		watsonx: {
			replace: op('inference.watsonx.replace'),
		},
	},
	ingest: {
		geoIpStats: op('ingest.geoIpStats'),
		geoipDatabase: {
			delete: op('ingest.geoipDatabase.delete'),
			get: op('ingest.geoipDatabase.get'),
			replace: op('ingest.geoipDatabase.replace'),
		},
		ipLocationDatabase: {
			delete: op('ingest.ipLocationDatabase.delete'),
			get: op('ingest.ipLocationDatabase.get'),
			replace: op('ingest.ipLocationDatabase.replace'),
		},
		processorGrok: op('ingest.processorGrok'),
	},
	license: {
		basicStatus: {
			get: op('license.basicStatus.get'),
		},
		delete: op('license.delete'),
		get: op('license.get'),
		post: op('license.post'),
		startBasic: {
			submit: op('license.startBasic.submit'),
		},
		startTrial: {
			submit: op('license.startTrial.submit'),
		},
		trialStatus: {
			get: op('license.trialStatus.get'),
		},
	},
	logstash: {
		pipeline: {
			delete: op('logstash.pipeline.delete'),
			get: op('logstash.pipeline.get'),
			replace: op('logstash.pipeline.replace'),
		},
	},
	migration: {
		deprecations: op('migration.deprecations'),
		featureUpgrade: {
			submit: op('migration.featureUpgrade.submit'),
		},
		featureUpgradeStatus: {
			get: op('migration.featureUpgradeStatus.get'),
		},
		indicesCancelMigrateReindex: op('migration.indicesCancelMigrateReindex'),
		indicesCreateFrom: op('migration.indicesCreateFrom'),
		indicesGetMigrateReindexStatus: op(
			'migration.indicesGetMigrateReindexStatus',
		),
		indicesMigrateReindex: op('migration.indicesMigrateReindex'),
	},
	ml: {
		info: op('ml.info'),
		memoryStats: {
			get: op('ml.memoryStats.get'),
		},
		upgradeMode: {
			set: op('ml.upgradeMode.set'),
		},
	},
	mlAnomaly: {
		mlCloseJob: op('mlAnomaly.mlCloseJob'),
		mlDeleteCalendar: op('mlAnomaly.mlDeleteCalendar'),
		mlDeleteCalendarEvent: op('mlAnomaly.mlDeleteCalendarEvent'),
		mlDeleteCalendarJob: op('mlAnomaly.mlDeleteCalendarJob'),
		mlDeleteDatafeed: op('mlAnomaly.mlDeleteDatafeed'),
		mlDeleteExpiredData: op('mlAnomaly.mlDeleteExpiredData'),
		mlDeleteFilter: op('mlAnomaly.mlDeleteFilter'),
		mlDeleteForecast: op('mlAnomaly.mlDeleteForecast'),
		mlDeleteJob: op('mlAnomaly.mlDeleteJob'),
		mlDeleteModelSnapshot: op('mlAnomaly.mlDeleteModelSnapshot'),
		mlEstimateModelMemory: op('mlAnomaly.mlEstimateModelMemory'),
		mlForecast: op('mlAnomaly.mlForecast'),
		mlGetBuckets: op('mlAnomaly.mlGetBuckets'),
		mlGetCalendarEvents: op('mlAnomaly.mlGetCalendarEvents'),
		mlGetCalendars: op('mlAnomaly.mlGetCalendars'),
		mlGetCategories: op('mlAnomaly.mlGetCategories'),
		mlGetDatafeedStats: op('mlAnomaly.mlGetDatafeedStats'),
		mlGetDatafeeds: op('mlAnomaly.mlGetDatafeeds'),
		mlGetFilters: op('mlAnomaly.mlGetFilters'),
		mlGetInfluencers: op('mlAnomaly.mlGetInfluencers'),
		mlGetJobStats: op('mlAnomaly.mlGetJobStats'),
		mlGetJobs: op('mlAnomaly.mlGetJobs'),
		mlGetModelSnapshotUpgradeStats: op(
			'mlAnomaly.mlGetModelSnapshotUpgradeStats',
		),
		mlGetModelSnapshots: op('mlAnomaly.mlGetModelSnapshots'),
		mlGetOverallBuckets: op('mlAnomaly.mlGetOverallBuckets'),
		mlGetRecords: op('mlAnomaly.mlGetRecords'),
		mlOpenJob: op('mlAnomaly.mlOpenJob'),
		mlPostCalendarEvents: op('mlAnomaly.mlPostCalendarEvents'),
		mlPreviewDatafeed: op('mlAnomaly.mlPreviewDatafeed'),
		mlPutCalendar: op('mlAnomaly.mlPutCalendar'),
		mlPutCalendarJob: op('mlAnomaly.mlPutCalendarJob'),
		mlPutDatafeed: op('mlAnomaly.mlPutDatafeed'),
		mlPutFilter: op('mlAnomaly.mlPutFilter'),
		mlPutJob: op('mlAnomaly.mlPutJob'),
		mlResetJob: op('mlAnomaly.mlResetJob'),
		mlRevertModelSnapshot: op('mlAnomaly.mlRevertModelSnapshot'),
		mlStartDatafeed: op('mlAnomaly.mlStartDatafeed'),
		mlStopDatafeed: op('mlAnomaly.mlStopDatafeed'),
		mlUpdateDatafeed: op('mlAnomaly.mlUpdateDatafeed'),
		mlUpdateFilter: op('mlAnomaly.mlUpdateFilter'),
		mlUpdateJob: op('mlAnomaly.mlUpdateJob'),
		mlUpdateModelSnapshot: op('mlAnomaly.mlUpdateModelSnapshot'),
		mlUpgradeJobSnapshot: op('mlAnomaly.mlUpgradeJobSnapshot'),
	},
	mlDataFrame: {
		mlDeleteDataFrameAnalytics: op('mlDataFrame.mlDeleteDataFrameAnalytics'),
		mlEvaluateDataFrame: op('mlDataFrame.mlEvaluateDataFrame'),
		mlExplainDataFrameAnalytics: op('mlDataFrame.mlExplainDataFrameAnalytics'),
		mlGetDataFrameAnalytics: op('mlDataFrame.mlGetDataFrameAnalytics'),
		mlGetDataFrameAnalyticsStats: op(
			'mlDataFrame.mlGetDataFrameAnalyticsStats',
		),
		mlPreviewDataFrameAnalytics: op('mlDataFrame.mlPreviewDataFrameAnalytics'),
		mlPutDataFrameAnalytics: op('mlDataFrame.mlPutDataFrameAnalytics'),
		mlStartDataFrameAnalytics: op('mlDataFrame.mlStartDataFrameAnalytics'),
		mlStopDataFrameAnalytics: op('mlDataFrame.mlStopDataFrameAnalytics'),
		mlUpdateDataFrameAnalytics: op('mlDataFrame.mlUpdateDataFrameAnalytics'),
	},
	mlTrainedModel: {
		mlClearTrainedModelDeploymentCache: op(
			'mlTrainedModel.mlClearTrainedModelDeploymentCache',
		),
		mlDeleteTrainedModel: op('mlTrainedModel.mlDeleteTrainedModel'),
		mlDeleteTrainedModelAlias: op('mlTrainedModel.mlDeleteTrainedModelAlias'),
		mlGetTrainedModels: op('mlTrainedModel.mlGetTrainedModels'),
		mlGetTrainedModelsStats: op('mlTrainedModel.mlGetTrainedModelsStats'),
		mlInferTrainedModel: op('mlTrainedModel.mlInferTrainedModel'),
		mlPutTrainedModel: op('mlTrainedModel.mlPutTrainedModel'),
		mlPutTrainedModelAlias: op('mlTrainedModel.mlPutTrainedModelAlias'),
		mlPutTrainedModelDefinitionPart: op(
			'mlTrainedModel.mlPutTrainedModelDefinitionPart',
		),
		mlPutTrainedModelVocabulary: op(
			'mlTrainedModel.mlPutTrainedModelVocabulary',
		),
		mlStartTrainedModelDeployment: op(
			'mlTrainedModel.mlStartTrainedModelDeployment',
		),
		mlStopTrainedModelDeployment: op(
			'mlTrainedModel.mlStopTrainedModelDeployment',
		),
		mlUpdateTrainedModelDeployment: op(
			'mlTrainedModel.mlUpdateTrainedModelDeployment',
		),
	},
	nodes: {
		get: op('nodes.get'),
		list: op('nodes.list'),
		stats: op('nodes.stats'),
	},
	pipelines: {
		delete: op('pipelines.delete'),
		get: op('pipelines.get'),
		list: op('pipelines.list'),
		replace: op('pipelines.replace'),
		simulate: op('pipelines.simulate'),
	},
	queryRules: {
		rule: {
			delete: op('queryRules.rule.delete'),
			get: op('queryRules.rule.get'),
			replace: op('queryRules.rule.replace'),
		},
		ruleset: {
			delete: op('queryRules.ruleset.delete'),
			get: op('queryRules.ruleset.get'),
			replace: op('queryRules.ruleset.replace'),
		},
		rulesets: {
			list: op('queryRules.rulesets.list'),
		},
		test: op('queryRules.test'),
	},
	reindex: {
		reindex: {
			cancel: op('reindex.reindex.cancel'),
			get: op('reindex.reindex.get'),
			list: op('reindex.reindex.list'),
		},
	},
	script: {
		script: {
			delete: op('script.script.delete'),
			get: op('script.script.get'),
			replace: op('script.script.replace'),
		},
		scriptContext: {
			get: op('script.scriptContext.get'),
		},
		scriptLanguages: {
			get: op('script.scriptLanguages.get'),
		},
	},
	search: {
		asyncSearchDelete: op('search.asyncSearchDelete'),
		asyncSearchGet: op('search.asyncSearchGet'),
		asyncSearchStatus: op('search.asyncSearchStatus'),
		asyncSearchSubmit: op('search.asyncSearchSubmit'),
		clearScroll: op('search.clearScroll'),
		closePointInTime: op('search.closePointInTime'),
		count: op('search.count'),
		explain: op('search.explain'),
		fieldCaps: op('search.fieldCaps'),
		getScrollPage: op('search.getScrollPage'),
		msearch: op('search.msearch'),
		msearchTemplate: op('search.msearchTemplate'),
		mvt: op('search.mvt'),
		openPointInTime: op('search.openPointInTime'),
		query: op('search.query'),
		queryIndex: op('search.queryIndex'),
		rankEval: op('search.rankEval'),
		renderSearchTemplate: op('search.renderSearchTemplate'),
		shards: op('search.shards'),
		template: op('search.template'),
		termsEnum: op('search.termsEnum'),
	},
	searchableSnapshots: {
		mount: op('searchableSnapshots.mount'),
		stats: op('searchableSnapshots.stats'),
	},
	security: {
		apiKey: {
			create: op('security.apiKey.create'),
			get: op('security.apiKey.get'),
			update: op('security.apiKey.update'),
		},
		apiKeyCache: {
			clear: op('security.apiKeyCache.clear'),
		},
		apiKeys: {
			query: op('security.apiKeys.query'),
		},
		authenticate: op('security.authenticate'),
		builtinPrivileges: {
			get: op('security.builtinPrivileges.get'),
		},
		bulkDeleteRole: op('security.bulkDeleteRole'),
		bulkPutRole: op('security.bulkPutRole'),
		bulkUpdateApiKeys: op('security.bulkUpdateApiKeys'),
		cachedPrivileges: {
			clear: op('security.cachedPrivileges.clear'),
		},
		cachedRealms: {
			clear: op('security.cachedRealms.clear'),
		},
		cachedRoles: {
			clear: op('security.cachedRoles.clear'),
		},
		cachedServiceTokens: {
			clear: op('security.cachedServiceTokens.clear'),
		},
		changePassword: op('security.changePassword'),
		crossClusterApiKey: {
			create: op('security.crossClusterApiKey.create'),
			update: op('security.crossClusterApiKey.update'),
		},
		delegatePki: op('security.delegatePki'),
		enrollKibana: op('security.enrollKibana'),
		enrollNode: op('security.enrollNode'),
		grantApiKey: op('security.grantApiKey'),
		hasPrivileges: op('security.hasPrivileges'),
		hasPrivilegesUserProfile: op('security.hasPrivilegesUserProfile'),
		invalidateApiKey: op('security.invalidateApiKey'),
		invalidateToken: op('security.invalidateToken'),
		oidcAuthenticate: op('security.oidcAuthenticate'),
		oidcLogout: op('security.oidcLogout'),
		oidcPrepareAuthentication: op('security.oidcPrepareAuthentication'),
		privileges: {
			delete: op('security.privileges.delete'),
			get: op('security.privileges.get'),
			replace: op('security.privileges.replace'),
		},
		role: {
			delete: op('security.role.delete'),
			get: op('security.role.get'),
			query: op('security.role.query'),
			replace: op('security.role.replace'),
		},
		roleMapping: {
			delete: op('security.roleMapping.delete'),
			get: op('security.roleMapping.get'),
			replace: op('security.roleMapping.replace'),
		},
		samlAuthenticate: op('security.samlAuthenticate'),
		samlCompleteLogout: op('security.samlCompleteLogout'),
		samlInvalidate: op('security.samlInvalidate'),
		samlLogout: op('security.samlLogout'),
		samlPrepareAuthentication: op('security.samlPrepareAuthentication'),
		samlServiceProviderMetadata: op('security.samlServiceProviderMetadata'),
		serviceAccounts: {
			get: op('security.serviceAccounts.get'),
		},
		serviceCredentials: {
			get: op('security.serviceCredentials.get'),
		},
		serviceToken: {
			create: op('security.serviceToken.create'),
			delete: op('security.serviceToken.delete'),
		},
		settings: {
			get: op('security.settings.get'),
			update: op('security.settings.update'),
		},
		sslCertificates: op('security.sslCertificates'),
		stats: {
			get: op('security.stats.get'),
		},
		suggestUserProfiles: op('security.suggestUserProfiles'),
		token: {
			get: op('security.token.get'),
		},
		user: {
			delete: op('security.user.delete'),
			disable: op('security.user.disable'),
			enable: op('security.user.enable'),
			get: op('security.user.get'),
			query: op('security.user.query'),
			replace: op('security.user.replace'),
		},
		userPrivileges: {
			get: op('security.userPrivileges.get'),
		},
		userProfile: {
			activate: op('security.userProfile.activate'),
			disable: op('security.userProfile.disable'),
			enable: op('security.userProfile.enable'),
			get: op('security.userProfile.get'),
		},
		userProfileData: {
			update: op('security.userProfileData.update'),
		},
	},
	slm: {
		lifecycle: {
			delete: op('slm.lifecycle.delete'),
			execute: op('slm.lifecycle.execute'),
			get: op('slm.lifecycle.get'),
			replace: op('slm.lifecycle.replace'),
		},
		retention: {
			execute: op('slm.retention.execute'),
		},
		start: op('slm.start'),
		stats: {
			get: op('slm.stats.get'),
		},
		status: {
			get: op('slm.status.get'),
		},
		stop: op('slm.stop'),
	},
	snapshot: {
		cleanupRepository: op('snapshot.cleanupRepository'),
		clone: op('snapshot.clone'),
		create: op('snapshot.create'),
		delete: op('snapshot.delete'),
		get: op('snapshot.get'),
		repository: {
			create: op('snapshot.repository.create'),
			delete: op('snapshot.repository.delete'),
			get: op('snapshot.repository.get'),
		},
		repositoryAnalyze: op('snapshot.repositoryAnalyze'),
		restore: op('snapshot.restore'),
		status: op('snapshot.status'),
		verifyRepository: op('snapshot.verifyRepository'),
	},
	sql: {
		async: {
			delete: op('sql.async.delete'),
			get: op('sql.async.get'),
		},
		asyncStatus: {
			get: op('sql.asyncStatus.get'),
		},
		cursor: {
			clear: op('sql.cursor.clear'),
		},
		query: op('sql.query'),
		translate: op('sql.translate'),
	},
	synonyms: {
		synonym: {
			delete: op('synonyms.synonym.delete'),
			get: op('synonyms.synonym.get'),
			replace: op('synonyms.synonym.replace'),
		},
		synonymRule: {
			delete: op('synonyms.synonymRule.delete'),
			get: op('synonyms.synonymRule.get'),
			replace: op('synonyms.synonymRule.replace'),
		},
		synonymsSets: {
			get: op('synonyms.synonymsSets.get'),
		},
	},
	textStructure: {
		findFieldStructure: op('textStructure.findFieldStructure'),
		findMessageStructure: op('textStructure.findMessageStructure'),
		findStructure: op('textStructure.findStructure'),
		testGrokPattern: op('textStructure.testGrokPattern'),
	},
	transform: {
		nodeStats: {
			get: op('transform.nodeStats.get'),
		},
		previewTransform: op('transform.previewTransform'),
		scheduleNowTransform: op('transform.scheduleNowTransform'),
		transform: {
			delete: op('transform.transform.delete'),
			get: op('transform.transform.get'),
			replace: op('transform.transform.replace'),
			reset: op('transform.transform.reset'),
			start: op('transform.transform.start'),
			stop: op('transform.transform.stop'),
			update: op('transform.transform.update'),
		},
		transformStats: {
			get: op('transform.transformStats.get'),
		},
		upgradeMode: {
			set: op('transform.upgradeMode.set'),
		},
		upgradeTransforms: op('transform.upgradeTransforms'),
	},
	watcher: {
		ackWatch: op('watcher.ackWatch'),
		settings: {
			get: op('watcher.settings.get'),
			update: op('watcher.settings.update'),
		},
		start: op('watcher.start'),
		stats: op('watcher.stats'),
		stop: op('watcher.stop'),
		watch: {
			activate: op('watcher.watch.activate'),
			deactivate: op('watcher.watch.deactivate'),
			execute: op('watcher.watch.execute'),
		},
		watches: {
			query: op('watcher.watches.query'),
		},
	},
	watches: {
		delete: op('watches.delete'),
		get: op('watches.get'),
		replace: op('watches.replace'),
	},
	xpack: {
		info: op('xpack.info'),
		usage: op('xpack.usage'),
	},
} as const;

export const elasticsearchEndpointSchemas = {
	'aliases.applyChanges': elasticsearchSchemaEntry('aliases.applyChanges'),
	'aliases.delete': elasticsearchSchemaEntry('aliases.delete'),
	'aliases.get': elasticsearchSchemaEntry('aliases.get'),
	'aliases.list': elasticsearchSchemaEntry('aliases.list'),
	'aliases.replace': elasticsearchSchemaEntry('aliases.replace'),
	'cat.aliases': elasticsearchSchemaEntry('cat.aliases'),
	'cat.allocation': elasticsearchSchemaEntry('cat.allocation'),
	'cat.circuitBreaker': elasticsearchSchemaEntry('cat.circuitBreaker'),
	'cat.componentTemplates': elasticsearchSchemaEntry('cat.componentTemplates'),
	'cat.count': elasticsearchSchemaEntry('cat.count'),
	'cat.fielddata': elasticsearchSchemaEntry('cat.fielddata'),
	'cat.health': elasticsearchSchemaEntry('cat.health'),
	'cat.help': elasticsearchSchemaEntry('cat.help'),
	'cat.master': elasticsearchSchemaEntry('cat.master'),
	'cat.mlDataFrameAnalytics': elasticsearchSchemaEntry(
		'cat.mlDataFrameAnalytics',
	),
	'cat.mlDatafeeds': elasticsearchSchemaEntry('cat.mlDatafeeds'),
	'cat.mlJobs': elasticsearchSchemaEntry('cat.mlJobs'),
	'cat.mlTrainedModels': elasticsearchSchemaEntry('cat.mlTrainedModels'),
	'cat.nodeattrs': elasticsearchSchemaEntry('cat.nodeattrs'),
	'cat.nodes': elasticsearchSchemaEntry('cat.nodes'),
	'cat.pendingTasks': elasticsearchSchemaEntry('cat.pendingTasks'),
	'cat.plugins': elasticsearchSchemaEntry('cat.plugins'),
	'cat.recovery': elasticsearchSchemaEntry('cat.recovery'),
	'cat.repositories': elasticsearchSchemaEntry('cat.repositories'),
	'cat.segments': elasticsearchSchemaEntry('cat.segments'),
	'cat.shards': elasticsearchSchemaEntry('cat.shards'),
	'cat.snapshots': elasticsearchSchemaEntry('cat.snapshots'),
	'cat.templates': elasticsearchSchemaEntry('cat.templates'),
	'cat.threadPool': elasticsearchSchemaEntry('cat.threadPool'),
	'cat.transforms': elasticsearchSchemaEntry('cat.transforms'),
	'ccr.autoFollowPattern.delete': elasticsearchSchemaEntry(
		'ccr.autoFollowPattern.delete',
	),
	'ccr.autoFollowPattern.get': elasticsearchSchemaEntry(
		'ccr.autoFollowPattern.get',
	),
	'ccr.autoFollowPattern.replace': elasticsearchSchemaEntry(
		'ccr.autoFollowPattern.replace',
	),
	'ccr.follow': elasticsearchSchemaEntry('ccr.follow'),
	'ccr.followInfo': elasticsearchSchemaEntry('ccr.followInfo'),
	'ccr.followStats': elasticsearchSchemaEntry('ccr.followStats'),
	'ccr.forgetFollower': elasticsearchSchemaEntry('ccr.forgetFollower'),
	'ccr.pauseAutoFollowPattern': elasticsearchSchemaEntry(
		'ccr.pauseAutoFollowPattern',
	),
	'ccr.pauseFollow': elasticsearchSchemaEntry('ccr.pauseFollow'),
	'ccr.resumeAutoFollowPattern': elasticsearchSchemaEntry(
		'ccr.resumeAutoFollowPattern',
	),
	'ccr.resumeFollow': elasticsearchSchemaEntry('ccr.resumeFollow'),
	'ccr.stats': elasticsearchSchemaEntry('ccr.stats'),
	'ccr.unfollow': elasticsearchSchemaEntry('ccr.unfollow'),
	'cluster.allocationExplain': elasticsearchSchemaEntry(
		'cluster.allocationExplain',
	),
	'cluster.getClusterInfo': elasticsearchSchemaEntry('cluster.getClusterInfo'),
	'cluster.getSettings': elasticsearchSchemaEntry('cluster.getSettings'),
	'cluster.health': elasticsearchSchemaEntry('cluster.health'),
	'cluster.indexHealth': elasticsearchSchemaEntry('cluster.indexHealth'),
	'cluster.info': elasticsearchSchemaEntry('cluster.info'),
	'cluster.nodesHotThreads': elasticsearchSchemaEntry(
		'cluster.nodesHotThreads',
	),
	'cluster.nodesReloadSecureSettings': elasticsearchSchemaEntry(
		'cluster.nodesReloadSecureSettings',
	),
	'cluster.nodesUsage': elasticsearchSchemaEntry('cluster.nodesUsage'),
	'cluster.pendingTasks': elasticsearchSchemaEntry('cluster.pendingTasks'),
	'cluster.remoteInfo': elasticsearchSchemaEntry('cluster.remoteInfo'),
	'cluster.reroute': elasticsearchSchemaEntry('cluster.reroute'),
	'cluster.state': elasticsearchSchemaEntry('cluster.state'),
	'cluster.stats': elasticsearchSchemaEntry('cluster.stats'),
	'cluster.updateSettings': elasticsearchSchemaEntry('cluster.updateSettings'),
	'cluster.votingConfigExclusions.delete': elasticsearchSchemaEntry(
		'cluster.votingConfigExclusions.delete',
	),
	'cluster.votingConfigExclusions.submit': elasticsearchSchemaEntry(
		'cluster.votingConfigExclusions.submit',
	),
	'dataStream.indicesCreateDataStream': elasticsearchSchemaEntry(
		'dataStream.indicesCreateDataStream',
	),
	'dataStream.indicesDataStreamsStats': elasticsearchSchemaEntry(
		'dataStream.indicesDataStreamsStats',
	),
	'dataStream.indicesDeleteDataStream': elasticsearchSchemaEntry(
		'dataStream.indicesDeleteDataStream',
	),
	'dataStream.indicesDeleteDataStreamOptions': elasticsearchSchemaEntry(
		'dataStream.indicesDeleteDataStreamOptions',
	),
	'dataStream.indicesDownsample': elasticsearchSchemaEntry(
		'dataStream.indicesDownsample',
	),
	'dataStream.indicesExplainDataLifecycle': elasticsearchSchemaEntry(
		'dataStream.indicesExplainDataLifecycle',
	),
	'dataStream.indicesGetDataLifecycle': elasticsearchSchemaEntry(
		'dataStream.indicesGetDataLifecycle',
	),
	'dataStream.indicesGetDataLifecycleStats': elasticsearchSchemaEntry(
		'dataStream.indicesGetDataLifecycleStats',
	),
	'dataStream.indicesGetDataStream': elasticsearchSchemaEntry(
		'dataStream.indicesGetDataStream',
	),
	'dataStream.indicesGetDataStreamMappings': elasticsearchSchemaEntry(
		'dataStream.indicesGetDataStreamMappings',
	),
	'dataStream.indicesGetDataStreamOptions': elasticsearchSchemaEntry(
		'dataStream.indicesGetDataStreamOptions',
	),
	'dataStream.indicesGetDataStreamSettings': elasticsearchSchemaEntry(
		'dataStream.indicesGetDataStreamSettings',
	),
	'dataStream.indicesMigrateToDataStream': elasticsearchSchemaEntry(
		'dataStream.indicesMigrateToDataStream',
	),
	'dataStream.indicesModifyDataStream': elasticsearchSchemaEntry(
		'dataStream.indicesModifyDataStream',
	),
	'dataStream.indicesPromoteDataStream': elasticsearchSchemaEntry(
		'dataStream.indicesPromoteDataStream',
	),
	'dataStream.indicesPutDataLifecycle': elasticsearchSchemaEntry(
		'dataStream.indicesPutDataLifecycle',
	),
	'dataStream.indicesPutDataStreamMappings': elasticsearchSchemaEntry(
		'dataStream.indicesPutDataStreamMappings',
	),
	'dataStream.indicesPutDataStreamOptions': elasticsearchSchemaEntry(
		'dataStream.indicesPutDataStreamOptions',
	),
	'dataStream.indicesPutDataStreamSettings': elasticsearchSchemaEntry(
		'dataStream.indicesPutDataStreamSettings',
	),
	'documents.bulk': elasticsearchSchemaEntry('documents.bulk'),
	'documents.byQueryRethrottle.delete': elasticsearchSchemaEntry(
		'documents.byQueryRethrottle.delete',
	),
	'documents.byQueryRethrottle.update': elasticsearchSchemaEntry(
		'documents.byQueryRethrottle.update',
	),
	'documents.create': elasticsearchSchemaEntry('documents.create'),
	'documents.createWithId': elasticsearchSchemaEntry('documents.createWithId'),
	'documents.delete': elasticsearchSchemaEntry('documents.delete'),
	'documents.deleteByQuery': elasticsearchSchemaEntry(
		'documents.deleteByQuery',
	),
	'documents.get': elasticsearchSchemaEntry('documents.get'),
	'documents.getMany': elasticsearchSchemaEntry('documents.getMany'),
	'documents.index': elasticsearchSchemaEntry('documents.index'),
	'documents.mtermvectors': elasticsearchSchemaEntry('documents.mtermvectors'),
	'documents.reindex': elasticsearchSchemaEntry('documents.reindex'),
	'documents.reindexRethrottle': elasticsearchSchemaEntry(
		'documents.reindexRethrottle',
	),
	'documents.source.get': elasticsearchSchemaEntry('documents.source.get'),
	'documents.termvectors': elasticsearchSchemaEntry('documents.termvectors'),
	'documents.update': elasticsearchSchemaEntry('documents.update'),
	'documents.updateByQuery': elasticsearchSchemaEntry(
		'documents.updateByQuery',
	),
	'enrich.policy.delete': elasticsearchSchemaEntry('enrich.policy.delete'),
	'enrich.policy.execute': elasticsearchSchemaEntry('enrich.policy.execute'),
	'enrich.policy.get': elasticsearchSchemaEntry('enrich.policy.get'),
	'enrich.policy.replace': elasticsearchSchemaEntry('enrich.policy.replace'),
	'enrich.stats': elasticsearchSchemaEntry('enrich.stats'),
	'eql.delete': elasticsearchSchemaEntry('eql.delete'),
	'eql.get': elasticsearchSchemaEntry('eql.get'),
	'eql.search': elasticsearchSchemaEntry('eql.search'),
	'eql.status.get': elasticsearchSchemaEntry('eql.status.get'),
	'esql.asyncQuery': elasticsearchSchemaEntry('esql.asyncQuery'),
	'esql.asyncQueryDelete': elasticsearchSchemaEntry('esql.asyncQueryDelete'),
	'esql.asyncQueryGet': elasticsearchSchemaEntry('esql.asyncQueryGet'),
	'esql.asyncQueryStop': elasticsearchSchemaEntry('esql.asyncQueryStop'),
	'esql.query': elasticsearchSchemaEntry('esql.query'),
	'features.features.get': elasticsearchSchemaEntry('features.features.get'),
	'fleet.globalCheckpoints': elasticsearchSchemaEntry(
		'fleet.globalCheckpoints',
	),
	'graph.explore': elasticsearchSchemaEntry('graph.explore'),
	'healthReport.get': elasticsearchSchemaEntry('healthReport.get'),
	'ilm.explainLifecycle': elasticsearchSchemaEntry('ilm.explainLifecycle'),
	'ilm.lifecycle.delete': elasticsearchSchemaEntry('ilm.lifecycle.delete'),
	'ilm.lifecycle.get': elasticsearchSchemaEntry('ilm.lifecycle.get'),
	'ilm.lifecycle.replace': elasticsearchSchemaEntry('ilm.lifecycle.replace'),
	'ilm.migrateToDataTiers': elasticsearchSchemaEntry('ilm.migrateToDataTiers'),
	'ilm.moveToStep': elasticsearchSchemaEntry('ilm.moveToStep'),
	'ilm.policy.remove': elasticsearchSchemaEntry('ilm.policy.remove'),
	'ilm.retry': elasticsearchSchemaEntry('ilm.retry'),
	'ilm.start': elasticsearchSchemaEntry('ilm.start'),
	'ilm.status.get': elasticsearchSchemaEntry('ilm.status.get'),
	'ilm.stop': elasticsearchSchemaEntry('ilm.stop'),
	'indexTemplates.delete': elasticsearchSchemaEntry('indexTemplates.delete'),
	'indexTemplates.get': elasticsearchSchemaEntry('indexTemplates.get'),
	'indexTemplates.list': elasticsearchSchemaEntry('indexTemplates.list'),
	'indexTemplates.replace': elasticsearchSchemaEntry('indexTemplates.replace'),
	'indices.analyze': elasticsearchSchemaEntry('indices.analyze'),
	'indices.block.add': elasticsearchSchemaEntry('indices.block.add'),
	'indices.block.remove': elasticsearchSchemaEntry('indices.block.remove'),
	'indices.cache.clear': elasticsearchSchemaEntry('indices.cache.clear'),
	'indices.clone': elasticsearchSchemaEntry('indices.clone'),
	'indices.close': elasticsearchSchemaEntry('indices.close'),
	'indices.clusterDeleteComponentTemplate': elasticsearchSchemaEntry(
		'indices.clusterDeleteComponentTemplate',
	),
	'indices.clusterGetComponentTemplate': elasticsearchSchemaEntry(
		'indices.clusterGetComponentTemplate',
	),
	'indices.clusterPutComponentTemplate': elasticsearchSchemaEntry(
		'indices.clusterPutComponentTemplate',
	),
	'indices.create': elasticsearchSchemaEntry('indices.create'),
	'indices.danglingIndicesDeleteDanglingIndex': elasticsearchSchemaEntry(
		'indices.danglingIndicesDeleteDanglingIndex',
	),
	'indices.danglingIndicesImportDanglingIndex': elasticsearchSchemaEntry(
		'indices.danglingIndicesImportDanglingIndex',
	),
	'indices.danglingIndicesListDanglingIndices': elasticsearchSchemaEntry(
		'indices.danglingIndicesListDanglingIndices',
	),
	'indices.dataLifecycle.delete': elasticsearchSchemaEntry(
		'indices.dataLifecycle.delete',
	),
	'indices.deleteMany': elasticsearchSchemaEntry('indices.deleteMany'),
	'indices.fieldMapping.get': elasticsearchSchemaEntry(
		'indices.fieldMapping.get',
	),
	'indices.flush': elasticsearchSchemaEntry('indices.flush'),
	'indices.forcemerge': elasticsearchSchemaEntry('indices.forcemerge'),
	'indices.get': elasticsearchSchemaEntry('indices.get'),
	'indices.getMapping': elasticsearchSchemaEntry('indices.getMapping'),
	'indices.getSettings': elasticsearchSchemaEntry('indices.getSettings'),
	'indices.indexTemplate.simulate': elasticsearchSchemaEntry(
		'indices.indexTemplate.simulate',
	),
	'indices.list': elasticsearchSchemaEntry('indices.list'),
	'indices.open': elasticsearchSchemaEntry('indices.open'),
	'indices.query.validate': elasticsearchSchemaEntry('indices.query.validate'),
	'indices.recovery': elasticsearchSchemaEntry('indices.recovery'),
	'indices.refresh': elasticsearchSchemaEntry('indices.refresh'),
	'indices.reloadSearchAnalyzers': elasticsearchSchemaEntry(
		'indices.reloadSearchAnalyzers',
	),
	'indices.resolveCluster': elasticsearchSchemaEntry('indices.resolveCluster'),
	'indices.resolveIndex': elasticsearchSchemaEntry('indices.resolveIndex'),
	'indices.rollover': elasticsearchSchemaEntry('indices.rollover'),
	'indices.segments': elasticsearchSchemaEntry('indices.segments'),
	'indices.shardStores': elasticsearchSchemaEntry('indices.shardStores'),
	'indices.shrink': elasticsearchSchemaEntry('indices.shrink'),
	'indices.split': elasticsearchSchemaEntry('indices.split'),
	'indices.stats': elasticsearchSchemaEntry('indices.stats'),
	'indices.template.simulate': elasticsearchSchemaEntry(
		'indices.template.simulate',
	),
	'indices.updateMapping': elasticsearchSchemaEntry('indices.updateMapping'),
	'indices.updateSettings': elasticsearchSchemaEntry('indices.updateSettings'),
	'inference.ai21.replace': elasticsearchSchemaEntry('inference.ai21.replace'),
	'inference.alibabacloud.replace': elasticsearchSchemaEntry(
		'inference.alibabacloud.replace',
	),
	'inference.amazonbedrock.replace': elasticsearchSchemaEntry(
		'inference.amazonbedrock.replace',
	),
	'inference.amazonsagemaker.replace': elasticsearchSchemaEntry(
		'inference.amazonsagemaker.replace',
	),
	'inference.anthropic.replace': elasticsearchSchemaEntry(
		'inference.anthropic.replace',
	),
	'inference.azureaistudio.replace': elasticsearchSchemaEntry(
		'inference.azureaistudio.replace',
	),
	'inference.azureopenai.replace': elasticsearchSchemaEntry(
		'inference.azureopenai.replace',
	),
	'inference.chatCompletionUnified': elasticsearchSchemaEntry(
		'inference.chatCompletionUnified',
	),
	'inference.cohere.replace': elasticsearchSchemaEntry(
		'inference.cohere.replace',
	),
	'inference.completion': elasticsearchSchemaEntry('inference.completion'),
	'inference.contextualai.replace': elasticsearchSchemaEntry(
		'inference.contextualai.replace',
	),
	'inference.custom.replace': elasticsearchSchemaEntry(
		'inference.custom.replace',
	),
	'inference.deepseek.replace': elasticsearchSchemaEntry(
		'inference.deepseek.replace',
	),
	'inference.delete': elasticsearchSchemaEntry('inference.delete'),
	'inference.elasticsearch.replace': elasticsearchSchemaEntry(
		'inference.elasticsearch.replace',
	),
	'inference.fireworksai.replace': elasticsearchSchemaEntry(
		'inference.fireworksai.replace',
	),
	'inference.get': elasticsearchSchemaEntry('inference.get'),
	'inference.googleaistudio.replace': elasticsearchSchemaEntry(
		'inference.googleaistudio.replace',
	),
	'inference.googlevertexai.replace': elasticsearchSchemaEntry(
		'inference.googlevertexai.replace',
	),
	'inference.groq.replace': elasticsearchSchemaEntry('inference.groq.replace'),
	'inference.huggingFace.replace': elasticsearchSchemaEntry(
		'inference.huggingFace.replace',
	),
	'inference.inference': elasticsearchSchemaEntry('inference.inference'),
	'inference.jinaai.replace': elasticsearchSchemaEntry(
		'inference.jinaai.replace',
	),
	'inference.llama.replace': elasticsearchSchemaEntry(
		'inference.llama.replace',
	),
	'inference.mistral.replace': elasticsearchSchemaEntry(
		'inference.mistral.replace',
	),
	'inference.nvidia.replace': elasticsearchSchemaEntry(
		'inference.nvidia.replace',
	),
	'inference.openai.replace': elasticsearchSchemaEntry(
		'inference.openai.replace',
	),
	'inference.openshiftAi.replace': elasticsearchSchemaEntry(
		'inference.openshiftAi.replace',
	),
	'inference.put': elasticsearchSchemaEntry('inference.put'),
	'inference.regionPolicy.delete': elasticsearchSchemaEntry(
		'inference.regionPolicy.delete',
	),
	'inference.regionPolicy.get': elasticsearchSchemaEntry(
		'inference.regionPolicy.get',
	),
	'inference.regionPolicy.replace': elasticsearchSchemaEntry(
		'inference.regionPolicy.replace',
	),
	'inference.rerank': elasticsearchSchemaEntry('inference.rerank'),
	'inference.sparseEmbedding': elasticsearchSchemaEntry(
		'inference.sparseEmbedding',
	),
	'inference.streamCompletion': elasticsearchSchemaEntry(
		'inference.streamCompletion',
	),
	'inference.textEmbedding': elasticsearchSchemaEntry(
		'inference.textEmbedding',
	),
	'inference.update': elasticsearchSchemaEntry('inference.update'),
	'inference.voyageai.replace': elasticsearchSchemaEntry(
		'inference.voyageai.replace',
	),
	'inference.watsonx.replace': elasticsearchSchemaEntry(
		'inference.watsonx.replace',
	),
	'ingest.geoIpStats': elasticsearchSchemaEntry('ingest.geoIpStats'),
	'ingest.geoipDatabase.delete': elasticsearchSchemaEntry(
		'ingest.geoipDatabase.delete',
	),
	'ingest.geoipDatabase.get': elasticsearchSchemaEntry(
		'ingest.geoipDatabase.get',
	),
	'ingest.geoipDatabase.replace': elasticsearchSchemaEntry(
		'ingest.geoipDatabase.replace',
	),
	'ingest.ipLocationDatabase.delete': elasticsearchSchemaEntry(
		'ingest.ipLocationDatabase.delete',
	),
	'ingest.ipLocationDatabase.get': elasticsearchSchemaEntry(
		'ingest.ipLocationDatabase.get',
	),
	'ingest.ipLocationDatabase.replace': elasticsearchSchemaEntry(
		'ingest.ipLocationDatabase.replace',
	),
	'ingest.processorGrok': elasticsearchSchemaEntry('ingest.processorGrok'),
	'license.basicStatus.get': elasticsearchSchemaEntry(
		'license.basicStatus.get',
	),
	'license.delete': elasticsearchSchemaEntry('license.delete'),
	'license.get': elasticsearchSchemaEntry('license.get'),
	'license.post': elasticsearchSchemaEntry('license.post'),
	'license.startBasic.submit': elasticsearchSchemaEntry(
		'license.startBasic.submit',
	),
	'license.startTrial.submit': elasticsearchSchemaEntry(
		'license.startTrial.submit',
	),
	'license.trialStatus.get': elasticsearchSchemaEntry(
		'license.trialStatus.get',
	),
	'logstash.pipeline.delete': elasticsearchSchemaEntry(
		'logstash.pipeline.delete',
	),
	'logstash.pipeline.get': elasticsearchSchemaEntry('logstash.pipeline.get'),
	'logstash.pipeline.replace': elasticsearchSchemaEntry(
		'logstash.pipeline.replace',
	),
	'migration.deprecations': elasticsearchSchemaEntry('migration.deprecations'),
	'migration.featureUpgrade.submit': elasticsearchSchemaEntry(
		'migration.featureUpgrade.submit',
	),
	'migration.featureUpgradeStatus.get': elasticsearchSchemaEntry(
		'migration.featureUpgradeStatus.get',
	),
	'migration.indicesCancelMigrateReindex': elasticsearchSchemaEntry(
		'migration.indicesCancelMigrateReindex',
	),
	'migration.indicesCreateFrom': elasticsearchSchemaEntry(
		'migration.indicesCreateFrom',
	),
	'migration.indicesGetMigrateReindexStatus': elasticsearchSchemaEntry(
		'migration.indicesGetMigrateReindexStatus',
	),
	'migration.indicesMigrateReindex': elasticsearchSchemaEntry(
		'migration.indicesMigrateReindex',
	),
	'ml.info': elasticsearchSchemaEntry('ml.info'),
	'ml.memoryStats.get': elasticsearchSchemaEntry('ml.memoryStats.get'),
	'ml.upgradeMode.set': elasticsearchSchemaEntry('ml.upgradeMode.set'),
	'mlAnomaly.mlCloseJob': elasticsearchSchemaEntry('mlAnomaly.mlCloseJob'),
	'mlAnomaly.mlDeleteCalendar': elasticsearchSchemaEntry(
		'mlAnomaly.mlDeleteCalendar',
	),
	'mlAnomaly.mlDeleteCalendarEvent': elasticsearchSchemaEntry(
		'mlAnomaly.mlDeleteCalendarEvent',
	),
	'mlAnomaly.mlDeleteCalendarJob': elasticsearchSchemaEntry(
		'mlAnomaly.mlDeleteCalendarJob',
	),
	'mlAnomaly.mlDeleteDatafeed': elasticsearchSchemaEntry(
		'mlAnomaly.mlDeleteDatafeed',
	),
	'mlAnomaly.mlDeleteExpiredData': elasticsearchSchemaEntry(
		'mlAnomaly.mlDeleteExpiredData',
	),
	'mlAnomaly.mlDeleteFilter': elasticsearchSchemaEntry(
		'mlAnomaly.mlDeleteFilter',
	),
	'mlAnomaly.mlDeleteForecast': elasticsearchSchemaEntry(
		'mlAnomaly.mlDeleteForecast',
	),
	'mlAnomaly.mlDeleteJob': elasticsearchSchemaEntry('mlAnomaly.mlDeleteJob'),
	'mlAnomaly.mlDeleteModelSnapshot': elasticsearchSchemaEntry(
		'mlAnomaly.mlDeleteModelSnapshot',
	),
	'mlAnomaly.mlEstimateModelMemory': elasticsearchSchemaEntry(
		'mlAnomaly.mlEstimateModelMemory',
	),
	'mlAnomaly.mlForecast': elasticsearchSchemaEntry('mlAnomaly.mlForecast'),
	'mlAnomaly.mlGetBuckets': elasticsearchSchemaEntry('mlAnomaly.mlGetBuckets'),
	'mlAnomaly.mlGetCalendarEvents': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetCalendarEvents',
	),
	'mlAnomaly.mlGetCalendars': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetCalendars',
	),
	'mlAnomaly.mlGetCategories': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetCategories',
	),
	'mlAnomaly.mlGetDatafeedStats': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetDatafeedStats',
	),
	'mlAnomaly.mlGetDatafeeds': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetDatafeeds',
	),
	'mlAnomaly.mlGetFilters': elasticsearchSchemaEntry('mlAnomaly.mlGetFilters'),
	'mlAnomaly.mlGetInfluencers': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetInfluencers',
	),
	'mlAnomaly.mlGetJobStats': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetJobStats',
	),
	'mlAnomaly.mlGetJobs': elasticsearchSchemaEntry('mlAnomaly.mlGetJobs'),
	'mlAnomaly.mlGetModelSnapshotUpgradeStats': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetModelSnapshotUpgradeStats',
	),
	'mlAnomaly.mlGetModelSnapshots': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetModelSnapshots',
	),
	'mlAnomaly.mlGetOverallBuckets': elasticsearchSchemaEntry(
		'mlAnomaly.mlGetOverallBuckets',
	),
	'mlAnomaly.mlGetRecords': elasticsearchSchemaEntry('mlAnomaly.mlGetRecords'),
	'mlAnomaly.mlOpenJob': elasticsearchSchemaEntry('mlAnomaly.mlOpenJob'),
	'mlAnomaly.mlPostCalendarEvents': elasticsearchSchemaEntry(
		'mlAnomaly.mlPostCalendarEvents',
	),
	'mlAnomaly.mlPreviewDatafeed': elasticsearchSchemaEntry(
		'mlAnomaly.mlPreviewDatafeed',
	),
	'mlAnomaly.mlPutCalendar': elasticsearchSchemaEntry(
		'mlAnomaly.mlPutCalendar',
	),
	'mlAnomaly.mlPutCalendarJob': elasticsearchSchemaEntry(
		'mlAnomaly.mlPutCalendarJob',
	),
	'mlAnomaly.mlPutDatafeed': elasticsearchSchemaEntry(
		'mlAnomaly.mlPutDatafeed',
	),
	'mlAnomaly.mlPutFilter': elasticsearchSchemaEntry('mlAnomaly.mlPutFilter'),
	'mlAnomaly.mlPutJob': elasticsearchSchemaEntry('mlAnomaly.mlPutJob'),
	'mlAnomaly.mlResetJob': elasticsearchSchemaEntry('mlAnomaly.mlResetJob'),
	'mlAnomaly.mlRevertModelSnapshot': elasticsearchSchemaEntry(
		'mlAnomaly.mlRevertModelSnapshot',
	),
	'mlAnomaly.mlStartDatafeed': elasticsearchSchemaEntry(
		'mlAnomaly.mlStartDatafeed',
	),
	'mlAnomaly.mlStopDatafeed': elasticsearchSchemaEntry(
		'mlAnomaly.mlStopDatafeed',
	),
	'mlAnomaly.mlUpdateDatafeed': elasticsearchSchemaEntry(
		'mlAnomaly.mlUpdateDatafeed',
	),
	'mlAnomaly.mlUpdateFilter': elasticsearchSchemaEntry(
		'mlAnomaly.mlUpdateFilter',
	),
	'mlAnomaly.mlUpdateJob': elasticsearchSchemaEntry('mlAnomaly.mlUpdateJob'),
	'mlAnomaly.mlUpdateModelSnapshot': elasticsearchSchemaEntry(
		'mlAnomaly.mlUpdateModelSnapshot',
	),
	'mlAnomaly.mlUpgradeJobSnapshot': elasticsearchSchemaEntry(
		'mlAnomaly.mlUpgradeJobSnapshot',
	),
	'mlDataFrame.mlDeleteDataFrameAnalytics': elasticsearchSchemaEntry(
		'mlDataFrame.mlDeleteDataFrameAnalytics',
	),
	'mlDataFrame.mlEvaluateDataFrame': elasticsearchSchemaEntry(
		'mlDataFrame.mlEvaluateDataFrame',
	),
	'mlDataFrame.mlExplainDataFrameAnalytics': elasticsearchSchemaEntry(
		'mlDataFrame.mlExplainDataFrameAnalytics',
	),
	'mlDataFrame.mlGetDataFrameAnalytics': elasticsearchSchemaEntry(
		'mlDataFrame.mlGetDataFrameAnalytics',
	),
	'mlDataFrame.mlGetDataFrameAnalyticsStats': elasticsearchSchemaEntry(
		'mlDataFrame.mlGetDataFrameAnalyticsStats',
	),
	'mlDataFrame.mlPreviewDataFrameAnalytics': elasticsearchSchemaEntry(
		'mlDataFrame.mlPreviewDataFrameAnalytics',
	),
	'mlDataFrame.mlPutDataFrameAnalytics': elasticsearchSchemaEntry(
		'mlDataFrame.mlPutDataFrameAnalytics',
	),
	'mlDataFrame.mlStartDataFrameAnalytics': elasticsearchSchemaEntry(
		'mlDataFrame.mlStartDataFrameAnalytics',
	),
	'mlDataFrame.mlStopDataFrameAnalytics': elasticsearchSchemaEntry(
		'mlDataFrame.mlStopDataFrameAnalytics',
	),
	'mlDataFrame.mlUpdateDataFrameAnalytics': elasticsearchSchemaEntry(
		'mlDataFrame.mlUpdateDataFrameAnalytics',
	),
	'mlTrainedModel.mlClearTrainedModelDeploymentCache': elasticsearchSchemaEntry(
		'mlTrainedModel.mlClearTrainedModelDeploymentCache',
	),
	'mlTrainedModel.mlDeleteTrainedModel': elasticsearchSchemaEntry(
		'mlTrainedModel.mlDeleteTrainedModel',
	),
	'mlTrainedModel.mlDeleteTrainedModelAlias': elasticsearchSchemaEntry(
		'mlTrainedModel.mlDeleteTrainedModelAlias',
	),
	'mlTrainedModel.mlGetTrainedModels': elasticsearchSchemaEntry(
		'mlTrainedModel.mlGetTrainedModels',
	),
	'mlTrainedModel.mlGetTrainedModelsStats': elasticsearchSchemaEntry(
		'mlTrainedModel.mlGetTrainedModelsStats',
	),
	'mlTrainedModel.mlInferTrainedModel': elasticsearchSchemaEntry(
		'mlTrainedModel.mlInferTrainedModel',
	),
	'mlTrainedModel.mlPutTrainedModel': elasticsearchSchemaEntry(
		'mlTrainedModel.mlPutTrainedModel',
	),
	'mlTrainedModel.mlPutTrainedModelAlias': elasticsearchSchemaEntry(
		'mlTrainedModel.mlPutTrainedModelAlias',
	),
	'mlTrainedModel.mlPutTrainedModelDefinitionPart': elasticsearchSchemaEntry(
		'mlTrainedModel.mlPutTrainedModelDefinitionPart',
	),
	'mlTrainedModel.mlPutTrainedModelVocabulary': elasticsearchSchemaEntry(
		'mlTrainedModel.mlPutTrainedModelVocabulary',
	),
	'mlTrainedModel.mlStartTrainedModelDeployment': elasticsearchSchemaEntry(
		'mlTrainedModel.mlStartTrainedModelDeployment',
	),
	'mlTrainedModel.mlStopTrainedModelDeployment': elasticsearchSchemaEntry(
		'mlTrainedModel.mlStopTrainedModelDeployment',
	),
	'mlTrainedModel.mlUpdateTrainedModelDeployment': elasticsearchSchemaEntry(
		'mlTrainedModel.mlUpdateTrainedModelDeployment',
	),
	'nodes.get': elasticsearchSchemaEntry('nodes.get'),
	'nodes.list': elasticsearchSchemaEntry('nodes.list'),
	'nodes.stats': elasticsearchSchemaEntry('nodes.stats'),
	'pipelines.delete': elasticsearchSchemaEntry('pipelines.delete'),
	'pipelines.get': elasticsearchSchemaEntry('pipelines.get'),
	'pipelines.list': elasticsearchSchemaEntry('pipelines.list'),
	'pipelines.replace': elasticsearchSchemaEntry('pipelines.replace'),
	'pipelines.simulate': elasticsearchSchemaEntry('pipelines.simulate'),
	'queryRules.rule.delete': elasticsearchSchemaEntry('queryRules.rule.delete'),
	'queryRules.rule.get': elasticsearchSchemaEntry('queryRules.rule.get'),
	'queryRules.rule.replace': elasticsearchSchemaEntry(
		'queryRules.rule.replace',
	),
	'queryRules.ruleset.delete': elasticsearchSchemaEntry(
		'queryRules.ruleset.delete',
	),
	'queryRules.ruleset.get': elasticsearchSchemaEntry('queryRules.ruleset.get'),
	'queryRules.ruleset.replace': elasticsearchSchemaEntry(
		'queryRules.ruleset.replace',
	),
	'queryRules.rulesets.list': elasticsearchSchemaEntry(
		'queryRules.rulesets.list',
	),
	'queryRules.test': elasticsearchSchemaEntry('queryRules.test'),
	'reindex.reindex.cancel': elasticsearchSchemaEntry('reindex.reindex.cancel'),
	'reindex.reindex.get': elasticsearchSchemaEntry('reindex.reindex.get'),
	'reindex.reindex.list': elasticsearchSchemaEntry('reindex.reindex.list'),
	'script.script.delete': elasticsearchSchemaEntry('script.script.delete'),
	'script.script.get': elasticsearchSchemaEntry('script.script.get'),
	'script.script.replace': elasticsearchSchemaEntry('script.script.replace'),
	'script.scriptContext.get': elasticsearchSchemaEntry(
		'script.scriptContext.get',
	),
	'script.scriptLanguages.get': elasticsearchSchemaEntry(
		'script.scriptLanguages.get',
	),
	'search.asyncSearchDelete': elasticsearchSchemaEntry(
		'search.asyncSearchDelete',
	),
	'search.asyncSearchGet': elasticsearchSchemaEntry('search.asyncSearchGet'),
	'search.asyncSearchStatus': elasticsearchSchemaEntry(
		'search.asyncSearchStatus',
	),
	'search.asyncSearchSubmit': elasticsearchSchemaEntry(
		'search.asyncSearchSubmit',
	),
	'search.clearScroll': elasticsearchSchemaEntry('search.clearScroll'),
	'search.closePointInTime': elasticsearchSchemaEntry(
		'search.closePointInTime',
	),
	'search.count': elasticsearchSchemaEntry('search.count'),
	'search.explain': elasticsearchSchemaEntry('search.explain'),
	'search.fieldCaps': elasticsearchSchemaEntry('search.fieldCaps'),
	'search.getScrollPage': elasticsearchSchemaEntry('search.getScrollPage'),
	'search.msearch': elasticsearchSchemaEntry('search.msearch'),
	'search.msearchTemplate': elasticsearchSchemaEntry('search.msearchTemplate'),
	'search.mvt': elasticsearchSchemaEntry('search.mvt'),
	'search.openPointInTime': elasticsearchSchemaEntry('search.openPointInTime'),
	'search.query': elasticsearchSchemaEntry('search.query'),
	'search.queryIndex': elasticsearchSchemaEntry('search.queryIndex'),
	'search.rankEval': elasticsearchSchemaEntry('search.rankEval'),
	'search.renderSearchTemplate': elasticsearchSchemaEntry(
		'search.renderSearchTemplate',
	),
	'search.shards': elasticsearchSchemaEntry('search.shards'),
	'search.template': elasticsearchSchemaEntry('search.template'),
	'search.termsEnum': elasticsearchSchemaEntry('search.termsEnum'),
	'searchableSnapshots.mount': elasticsearchSchemaEntry(
		'searchableSnapshots.mount',
	),
	'searchableSnapshots.stats': elasticsearchSchemaEntry(
		'searchableSnapshots.stats',
	),
	'security.apiKey.create': elasticsearchSchemaEntry('security.apiKey.create'),
	'security.apiKey.get': elasticsearchSchemaEntry('security.apiKey.get'),
	'security.apiKey.update': elasticsearchSchemaEntry('security.apiKey.update'),
	'security.apiKeyCache.clear': elasticsearchSchemaEntry(
		'security.apiKeyCache.clear',
	),
	'security.apiKeys.query': elasticsearchSchemaEntry('security.apiKeys.query'),
	'security.authenticate': elasticsearchSchemaEntry('security.authenticate'),
	'security.builtinPrivileges.get': elasticsearchSchemaEntry(
		'security.builtinPrivileges.get',
	),
	'security.bulkDeleteRole': elasticsearchSchemaEntry(
		'security.bulkDeleteRole',
	),
	'security.bulkPutRole': elasticsearchSchemaEntry('security.bulkPutRole'),
	'security.bulkUpdateApiKeys': elasticsearchSchemaEntry(
		'security.bulkUpdateApiKeys',
	),
	'security.cachedPrivileges.clear': elasticsearchSchemaEntry(
		'security.cachedPrivileges.clear',
	),
	'security.cachedRealms.clear': elasticsearchSchemaEntry(
		'security.cachedRealms.clear',
	),
	'security.cachedRoles.clear': elasticsearchSchemaEntry(
		'security.cachedRoles.clear',
	),
	'security.cachedServiceTokens.clear': elasticsearchSchemaEntry(
		'security.cachedServiceTokens.clear',
	),
	'security.changePassword': elasticsearchSchemaEntry(
		'security.changePassword',
	),
	'security.crossClusterApiKey.create': elasticsearchSchemaEntry(
		'security.crossClusterApiKey.create',
	),
	'security.crossClusterApiKey.update': elasticsearchSchemaEntry(
		'security.crossClusterApiKey.update',
	),
	'security.delegatePki': elasticsearchSchemaEntry('security.delegatePki'),
	'security.enrollKibana': elasticsearchSchemaEntry('security.enrollKibana'),
	'security.enrollNode': elasticsearchSchemaEntry('security.enrollNode'),
	'security.grantApiKey': elasticsearchSchemaEntry('security.grantApiKey'),
	'security.hasPrivileges': elasticsearchSchemaEntry('security.hasPrivileges'),
	'security.hasPrivilegesUserProfile': elasticsearchSchemaEntry(
		'security.hasPrivilegesUserProfile',
	),
	'security.invalidateApiKey': elasticsearchSchemaEntry(
		'security.invalidateApiKey',
	),
	'security.invalidateToken': elasticsearchSchemaEntry(
		'security.invalidateToken',
	),
	'security.oidcAuthenticate': elasticsearchSchemaEntry(
		'security.oidcAuthenticate',
	),
	'security.oidcLogout': elasticsearchSchemaEntry('security.oidcLogout'),
	'security.oidcPrepareAuthentication': elasticsearchSchemaEntry(
		'security.oidcPrepareAuthentication',
	),
	'security.privileges.delete': elasticsearchSchemaEntry(
		'security.privileges.delete',
	),
	'security.privileges.get': elasticsearchSchemaEntry(
		'security.privileges.get',
	),
	'security.privileges.replace': elasticsearchSchemaEntry(
		'security.privileges.replace',
	),
	'security.role.delete': elasticsearchSchemaEntry('security.role.delete'),
	'security.role.get': elasticsearchSchemaEntry('security.role.get'),
	'security.role.query': elasticsearchSchemaEntry('security.role.query'),
	'security.role.replace': elasticsearchSchemaEntry('security.role.replace'),
	'security.roleMapping.delete': elasticsearchSchemaEntry(
		'security.roleMapping.delete',
	),
	'security.roleMapping.get': elasticsearchSchemaEntry(
		'security.roleMapping.get',
	),
	'security.roleMapping.replace': elasticsearchSchemaEntry(
		'security.roleMapping.replace',
	),
	'security.samlAuthenticate': elasticsearchSchemaEntry(
		'security.samlAuthenticate',
	),
	'security.samlCompleteLogout': elasticsearchSchemaEntry(
		'security.samlCompleteLogout',
	),
	'security.samlInvalidate': elasticsearchSchemaEntry(
		'security.samlInvalidate',
	),
	'security.samlLogout': elasticsearchSchemaEntry('security.samlLogout'),
	'security.samlPrepareAuthentication': elasticsearchSchemaEntry(
		'security.samlPrepareAuthentication',
	),
	'security.samlServiceProviderMetadata': elasticsearchSchemaEntry(
		'security.samlServiceProviderMetadata',
	),
	'security.serviceAccounts.get': elasticsearchSchemaEntry(
		'security.serviceAccounts.get',
	),
	'security.serviceCredentials.get': elasticsearchSchemaEntry(
		'security.serviceCredentials.get',
	),
	'security.serviceToken.create': elasticsearchSchemaEntry(
		'security.serviceToken.create',
	),
	'security.serviceToken.delete': elasticsearchSchemaEntry(
		'security.serviceToken.delete',
	),
	'security.settings.get': elasticsearchSchemaEntry('security.settings.get'),
	'security.settings.update': elasticsearchSchemaEntry(
		'security.settings.update',
	),
	'security.sslCertificates': elasticsearchSchemaEntry(
		'security.sslCertificates',
	),
	'security.stats.get': elasticsearchSchemaEntry('security.stats.get'),
	'security.suggestUserProfiles': elasticsearchSchemaEntry(
		'security.suggestUserProfiles',
	),
	'security.token.get': elasticsearchSchemaEntry('security.token.get'),
	'security.user.delete': elasticsearchSchemaEntry('security.user.delete'),
	'security.user.disable': elasticsearchSchemaEntry('security.user.disable'),
	'security.user.enable': elasticsearchSchemaEntry('security.user.enable'),
	'security.user.get': elasticsearchSchemaEntry('security.user.get'),
	'security.user.query': elasticsearchSchemaEntry('security.user.query'),
	'security.user.replace': elasticsearchSchemaEntry('security.user.replace'),
	'security.userPrivileges.get': elasticsearchSchemaEntry(
		'security.userPrivileges.get',
	),
	'security.userProfile.activate': elasticsearchSchemaEntry(
		'security.userProfile.activate',
	),
	'security.userProfile.disable': elasticsearchSchemaEntry(
		'security.userProfile.disable',
	),
	'security.userProfile.enable': elasticsearchSchemaEntry(
		'security.userProfile.enable',
	),
	'security.userProfile.get': elasticsearchSchemaEntry(
		'security.userProfile.get',
	),
	'security.userProfileData.update': elasticsearchSchemaEntry(
		'security.userProfileData.update',
	),
	'slm.lifecycle.delete': elasticsearchSchemaEntry('slm.lifecycle.delete'),
	'slm.lifecycle.execute': elasticsearchSchemaEntry('slm.lifecycle.execute'),
	'slm.lifecycle.get': elasticsearchSchemaEntry('slm.lifecycle.get'),
	'slm.lifecycle.replace': elasticsearchSchemaEntry('slm.lifecycle.replace'),
	'slm.retention.execute': elasticsearchSchemaEntry('slm.retention.execute'),
	'slm.start': elasticsearchSchemaEntry('slm.start'),
	'slm.stats.get': elasticsearchSchemaEntry('slm.stats.get'),
	'slm.status.get': elasticsearchSchemaEntry('slm.status.get'),
	'slm.stop': elasticsearchSchemaEntry('slm.stop'),
	'snapshot.cleanupRepository': elasticsearchSchemaEntry(
		'snapshot.cleanupRepository',
	),
	'snapshot.clone': elasticsearchSchemaEntry('snapshot.clone'),
	'snapshot.create': elasticsearchSchemaEntry('snapshot.create'),
	'snapshot.delete': elasticsearchSchemaEntry('snapshot.delete'),
	'snapshot.get': elasticsearchSchemaEntry('snapshot.get'),
	'snapshot.repository.create': elasticsearchSchemaEntry(
		'snapshot.repository.create',
	),
	'snapshot.repository.delete': elasticsearchSchemaEntry(
		'snapshot.repository.delete',
	),
	'snapshot.repository.get': elasticsearchSchemaEntry(
		'snapshot.repository.get',
	),
	'snapshot.repositoryAnalyze': elasticsearchSchemaEntry(
		'snapshot.repositoryAnalyze',
	),
	'snapshot.restore': elasticsearchSchemaEntry('snapshot.restore'),
	'snapshot.status': elasticsearchSchemaEntry('snapshot.status'),
	'snapshot.verifyRepository': elasticsearchSchemaEntry(
		'snapshot.verifyRepository',
	),
	'sql.async.delete': elasticsearchSchemaEntry('sql.async.delete'),
	'sql.async.get': elasticsearchSchemaEntry('sql.async.get'),
	'sql.asyncStatus.get': elasticsearchSchemaEntry('sql.asyncStatus.get'),
	'sql.cursor.clear': elasticsearchSchemaEntry('sql.cursor.clear'),
	'sql.query': elasticsearchSchemaEntry('sql.query'),
	'sql.translate': elasticsearchSchemaEntry('sql.translate'),
	'synonyms.synonym.delete': elasticsearchSchemaEntry(
		'synonyms.synonym.delete',
	),
	'synonyms.synonym.get': elasticsearchSchemaEntry('synonyms.synonym.get'),
	'synonyms.synonym.replace': elasticsearchSchemaEntry(
		'synonyms.synonym.replace',
	),
	'synonyms.synonymRule.delete': elasticsearchSchemaEntry(
		'synonyms.synonymRule.delete',
	),
	'synonyms.synonymRule.get': elasticsearchSchemaEntry(
		'synonyms.synonymRule.get',
	),
	'synonyms.synonymRule.replace': elasticsearchSchemaEntry(
		'synonyms.synonymRule.replace',
	),
	'synonyms.synonymsSets.get': elasticsearchSchemaEntry(
		'synonyms.synonymsSets.get',
	),
	'textStructure.findFieldStructure': elasticsearchSchemaEntry(
		'textStructure.findFieldStructure',
	),
	'textStructure.findMessageStructure': elasticsearchSchemaEntry(
		'textStructure.findMessageStructure',
	),
	'textStructure.findStructure': elasticsearchSchemaEntry(
		'textStructure.findStructure',
	),
	'textStructure.testGrokPattern': elasticsearchSchemaEntry(
		'textStructure.testGrokPattern',
	),
	'transform.nodeStats.get': elasticsearchSchemaEntry(
		'transform.nodeStats.get',
	),
	'transform.previewTransform': elasticsearchSchemaEntry(
		'transform.previewTransform',
	),
	'transform.scheduleNowTransform': elasticsearchSchemaEntry(
		'transform.scheduleNowTransform',
	),
	'transform.transform.delete': elasticsearchSchemaEntry(
		'transform.transform.delete',
	),
	'transform.transform.get': elasticsearchSchemaEntry(
		'transform.transform.get',
	),
	'transform.transform.replace': elasticsearchSchemaEntry(
		'transform.transform.replace',
	),
	'transform.transform.reset': elasticsearchSchemaEntry(
		'transform.transform.reset',
	),
	'transform.transform.start': elasticsearchSchemaEntry(
		'transform.transform.start',
	),
	'transform.transform.stop': elasticsearchSchemaEntry(
		'transform.transform.stop',
	),
	'transform.transform.update': elasticsearchSchemaEntry(
		'transform.transform.update',
	),
	'transform.transformStats.get': elasticsearchSchemaEntry(
		'transform.transformStats.get',
	),
	'transform.upgradeMode.set': elasticsearchSchemaEntry(
		'transform.upgradeMode.set',
	),
	'transform.upgradeTransforms': elasticsearchSchemaEntry(
		'transform.upgradeTransforms',
	),
	'watcher.ackWatch': elasticsearchSchemaEntry('watcher.ackWatch'),
	'watcher.settings.get': elasticsearchSchemaEntry('watcher.settings.get'),
	'watcher.settings.update': elasticsearchSchemaEntry(
		'watcher.settings.update',
	),
	'watcher.start': elasticsearchSchemaEntry('watcher.start'),
	'watcher.stats': elasticsearchSchemaEntry('watcher.stats'),
	'watcher.stop': elasticsearchSchemaEntry('watcher.stop'),
	'watcher.watch.activate': elasticsearchSchemaEntry('watcher.watch.activate'),
	'watcher.watch.deactivate': elasticsearchSchemaEntry(
		'watcher.watch.deactivate',
	),
	'watcher.watch.execute': elasticsearchSchemaEntry('watcher.watch.execute'),
	'watcher.watches.query': elasticsearchSchemaEntry('watcher.watches.query'),
	'watches.delete': elasticsearchSchemaEntry('watches.delete'),
	'watches.get': elasticsearchSchemaEntry('watches.get'),
	'watches.replace': elasticsearchSchemaEntry('watches.replace'),
	'xpack.info': elasticsearchSchemaEntry('xpack.info'),
	'xpack.usage': elasticsearchSchemaEntry('xpack.usage'),
} satisfies RequiredPluginEndpointSchemas<typeof elasticsearchEndpointsNested>;

export const elasticsearchEndpointMeta = {
	'aliases.applyChanges': {
		riskLevel: 'write',
		description: 'Update aliases and delete indices atomically.',
	},
	'aliases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an alias (DELETE /{index}/_alias/{name}).',
	},
	'aliases.get': {
		riskLevel: 'read',
		description: 'Get aliases (GET /_alias/{name}).',
	},
	'aliases.list': {
		riskLevel: 'read',
		description: 'Get aliases (GET /_alias).',
	},
	'aliases.replace': {
		riskLevel: 'write',
		description: 'Create or update an alias.',
	},
	'cat.aliases': {
		riskLevel: 'read',
		description: 'Get a compact list of aliases.',
	},
	'cat.allocation': {
		riskLevel: 'read',
		description: 'Get shard allocation information.',
	},
	'cat.circuitBreaker': {
		riskLevel: 'read',
		description: 'Get circuit breakers statistics.',
	},
	'cat.componentTemplates': {
		riskLevel: 'read',
		description: 'Get a compact list of component templates.',
	},
	'cat.count': {
		riskLevel: 'read',
		description: 'Get a document count.',
	},
	'cat.fielddata': {
		riskLevel: 'read',
		description: 'Get field data cache information.',
	},
	'cat.health': {
		riskLevel: 'read',
		description: 'Get a compact cluster health summary.',
	},
	'cat.help': {
		riskLevel: 'read',
		description: 'Get CAT help (GET /_cat).',
	},
	'cat.master': {
		riskLevel: 'read',
		description: 'Get master node information.',
	},
	'cat.mlDataFrameAnalytics': {
		riskLevel: 'read',
		description: 'Get data frame analytics jobs.',
	},
	'cat.mlDatafeeds': {
		riskLevel: 'read',
		description: 'Get datafeeds (GET /_cat/ml/datafeeds).',
	},
	'cat.mlJobs': {
		riskLevel: 'read',
		description: 'Get anomaly detection jobs.',
	},
	'cat.mlTrainedModels': {
		riskLevel: 'read',
		description: 'Get trained models (GET /_cat/ml/trained_models).',
	},
	'cat.nodeattrs': {
		riskLevel: 'read',
		description: 'Get node attribute information.',
	},
	'cat.nodes': {
		riskLevel: 'read',
		description: 'Get a compact list of nodes.',
	},
	'cat.pendingTasks': {
		riskLevel: 'read',
		description: 'Get pending task information.',
	},
	'cat.plugins': {
		riskLevel: 'read',
		description: 'Get plugin information.',
	},
	'cat.recovery': {
		riskLevel: 'read',
		description: 'Get shard recovery information.',
	},
	'cat.repositories': {
		riskLevel: 'read',
		description: 'Get a compact list of snapshot repositories.',
	},
	'cat.segments': {
		riskLevel: 'read',
		description: 'Get segment information.',
	},
	'cat.shards': {
		riskLevel: 'read',
		description: 'Get shard information.',
	},
	'cat.snapshots': {
		riskLevel: 'read',
		description: 'Get a compact list of snapshots.',
	},
	'cat.templates': {
		riskLevel: 'read',
		description: 'Get index template information.',
	},
	'cat.threadPool': {
		riskLevel: 'read',
		description: 'Get thread pool statistics.',
	},
	'cat.transforms': {
		riskLevel: 'read',
		description: 'Get transform information.',
	},
	'ccr.autoFollowPattern.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete auto-follow patterns.',
	},
	'ccr.autoFollowPattern.get': {
		riskLevel: 'read',
		description: 'Get auto-follow patterns.',
	},
	'ccr.autoFollowPattern.replace': {
		riskLevel: 'write',
		description: 'Create or update auto-follow patterns.',
	},
	'ccr.follow': {
		riskLevel: 'write',
		description: 'Create a follower (PUT /{index}/_ccr/follow).',
	},
	'ccr.followInfo': {
		riskLevel: 'read',
		description: 'Get follower information.',
	},
	'ccr.followStats': {
		riskLevel: 'read',
		description: 'Get follower stats (GET /{index}/_ccr/stats).',
	},
	'ccr.forgetFollower': {
		riskLevel: 'write',
		description: 'Forget a follower (POST /{index}/_ccr/forget_follower).',
	},
	'ccr.pauseAutoFollowPattern': {
		riskLevel: 'write',
		description: 'Pause an auto-follow pattern.',
	},
	'ccr.pauseFollow': {
		riskLevel: 'write',
		description: 'Pause a follower (POST /{index}/_ccr/pause_follow).',
	},
	'ccr.resumeAutoFollowPattern': {
		riskLevel: 'write',
		description: 'Resume an auto-follow pattern.',
	},
	'ccr.resumeFollow': {
		riskLevel: 'write',
		description: 'Resume a follower (POST /{index}/_ccr/resume_follow).',
	},
	'ccr.stats': {
		riskLevel: 'read',
		description: 'Get cross-cluster replication stats.',
	},
	'ccr.unfollow': {
		riskLevel: 'write',
		description: 'Unfollow an index (POST /{index}/_ccr/unfollow).',
	},
	'cluster.allocationExplain': {
		riskLevel: 'read',
		description: 'Explain the shard allocations.',
	},
	'cluster.getClusterInfo': {
		riskLevel: 'read',
		description: 'Get cluster subsystem info.',
	},
	'cluster.getSettings': {
		riskLevel: 'read',
		description: 'Get cluster-wide settings.',
	},
	'cluster.health': {
		riskLevel: 'read',
		description: 'Get the cluster health status.',
	},
	'cluster.indexHealth': {
		riskLevel: 'read',
		description: 'Get the cluster health status.',
	},
	'cluster.info': {
		riskLevel: 'read',
		description: 'Get cluster info (GET /).',
	},
	'cluster.nodesHotThreads': {
		riskLevel: 'read',
		description: 'Get the hot threads for nodes.',
	},
	'cluster.nodesReloadSecureSettings': {
		riskLevel: 'write',
		description: 'Reload the keystore on nodes in the cluster.',
	},
	'cluster.nodesUsage': {
		riskLevel: 'read',
		description: 'Get feature usage information.',
	},
	'cluster.pendingTasks': {
		riskLevel: 'read',
		description: 'Get the pending cluster tasks.',
	},
	'cluster.remoteInfo': {
		riskLevel: 'read',
		description: 'Get remote cluster information.',
	},
	'cluster.reroute': {
		riskLevel: 'destructive',
		description: 'Reroute the cluster (POST /_cluster/reroute).',
	},
	'cluster.state': {
		riskLevel: 'read',
		description: 'Get the cluster state.',
	},
	'cluster.stats': {
		riskLevel: 'read',
		description: 'Get cluster statistics.',
	},
	'cluster.updateSettings': {
		riskLevel: 'write',
		description: 'Update the cluster settings.',
	},
	'cluster.votingConfigExclusions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear cluster voting config exclusions.',
	},
	'cluster.votingConfigExclusions.submit': {
		riskLevel: 'write',
		description: 'Update voting configuration exclusions.',
	},
	'dataStream.indicesCreateDataStream': {
		riskLevel: 'write',
		description: 'Create a data stream.',
	},
	'dataStream.indicesDataStreamsStats': {
		riskLevel: 'read',
		description: 'Get data stream stats.',
	},
	'dataStream.indicesDeleteDataStream': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete data streams (DELETE /_data_stream/{name}).',
	},
	'dataStream.indicesDeleteDataStreamOptions': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete data stream options.',
	},
	'dataStream.indicesDownsample': {
		riskLevel: 'write',
		description:
			'Downsample an index (POST /{index}/_downsample/{target_index}).',
	},
	'dataStream.indicesExplainDataLifecycle': {
		riskLevel: 'read',
		description: 'Get the status for a data stream lifecycle.',
	},
	'dataStream.indicesGetDataLifecycle': {
		riskLevel: 'read',
		description: 'Get data stream lifecycles.',
	},
	'dataStream.indicesGetDataLifecycleStats': {
		riskLevel: 'read',
		description: 'Get data stream lifecycle stats.',
	},
	'dataStream.indicesGetDataStream': {
		riskLevel: 'read',
		description: 'Get data streams (GET /_data_stream).',
	},
	'dataStream.indicesGetDataStreamMappings': {
		riskLevel: 'read',
		description: 'Get data stream mappings.',
	},
	'dataStream.indicesGetDataStreamOptions': {
		riskLevel: 'read',
		description: 'Get data stream options.',
	},
	'dataStream.indicesGetDataStreamSettings': {
		riskLevel: 'read',
		description: 'Get data stream settings.',
	},
	'dataStream.indicesMigrateToDataStream': {
		riskLevel: 'write',
		description: 'Convert an index alias to a data stream.',
	},
	'dataStream.indicesModifyDataStream': {
		riskLevel: 'write',
		description: 'Update data streams (POST /_data_stream/_modify).',
	},
	'dataStream.indicesPromoteDataStream': {
		riskLevel: 'write',
		description: 'Promote a data stream.',
	},
	'dataStream.indicesPutDataLifecycle': {
		riskLevel: 'write',
		description: 'Update data stream lifecycles.',
	},
	'dataStream.indicesPutDataStreamMappings': {
		riskLevel: 'write',
		description: 'Update data stream mappings.',
	},
	'dataStream.indicesPutDataStreamOptions': {
		riskLevel: 'write',
		description: 'Update data stream options.',
	},
	'dataStream.indicesPutDataStreamSettings': {
		riskLevel: 'write',
		description: 'Update data stream settings.',
	},
	'documents.bulk': {
		riskLevel: 'destructive',
		description: 'Bulk index or delete documents.',
	},
	'documents.byQueryRethrottle.delete': {
		riskLevel: 'write',
		description: 'Throttle a delete by query operation.',
	},
	'documents.byQueryRethrottle.update': {
		riskLevel: 'write',
		description: 'Throttle an update by query operation.',
	},
	'documents.create': {
		riskLevel: 'write',
		description: 'Create or update a document in an index.',
	},
	'documents.createWithId': {
		riskLevel: 'write',
		description: 'Create a new document in the index.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a document (DELETE /{index}/_doc/{id}).',
	},
	'documents.deleteByQuery': {
		riskLevel: 'destructive',
		description: 'Delete documents (POST /{index}/_delete_by_query).',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Get a document by its ID.',
	},
	'documents.getMany': {
		riskLevel: 'read',
		description: 'Get multiple documents.',
	},
	'documents.index': {
		riskLevel: 'write',
		description: 'Create or update a document in an index.',
	},
	'documents.mtermvectors': {
		riskLevel: 'write',
		description: 'Get multiple term vectors.',
	},
	'documents.reindex': {
		riskLevel: 'destructive',
		description: 'Reindex documents (POST /_reindex).',
	},
	'documents.reindexRethrottle': {
		riskLevel: 'destructive',
		description: 'Throttle a reindex operation.',
	},
	'documents.source.get': {
		riskLevel: 'read',
		description: "Get a document's source.",
	},
	'documents.termvectors': {
		riskLevel: 'write',
		description: 'Get term vector information.',
	},
	'documents.update': {
		riskLevel: 'write',
		description: 'Update a document (POST /{index}/_update/{id}).',
	},
	'documents.updateByQuery': {
		riskLevel: 'destructive',
		description: 'Update documents (POST /{index}/_update_by_query).',
	},
	'enrich.policy.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an enrich policy.',
	},
	'enrich.policy.execute': {
		riskLevel: 'destructive',
		description: 'Run an enrich policy.',
	},
	'enrich.policy.get': {
		riskLevel: 'read',
		description: 'Get an enrich policy.',
	},
	'enrich.policy.replace': {
		riskLevel: 'write',
		description: 'Create an enrich policy.',
	},
	'enrich.stats': {
		riskLevel: 'read',
		description: 'Get enrich stats (GET /_enrich/_stats).',
	},
	'eql.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an async EQL search.',
	},
	'eql.get': {
		riskLevel: 'read',
		description: 'Get async EQL search results.',
	},
	'eql.search': {
		riskLevel: 'read',
		description: 'Get EQL search results.',
	},
	'eql.status.get': {
		riskLevel: 'read',
		description: 'Get the async EQL status.',
	},
	'esql.asyncQuery': {
		riskLevel: 'write',
		description: 'Run an async ES|QL query.',
	},
	'esql.asyncQueryDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an async ES|QL query.',
	},
	'esql.asyncQueryGet': {
		riskLevel: 'read',
		description: 'Get async ES|QL query results.',
	},
	'esql.asyncQueryStop': {
		riskLevel: 'destructive',
		description: 'Stop async ES|QL query.',
	},
	'esql.query': {
		riskLevel: 'write',
		description: 'Run an ES|QL query (POST /_query).',
	},
	'features.features.get': {
		riskLevel: 'read',
		description: 'Get the features (GET /_features).',
	},
	'fleet.globalCheckpoints': {
		riskLevel: 'read',
		description: 'Get global checkpoints.',
	},
	'graph.explore': {
		riskLevel: 'write',
		description: 'Explore graph analytics.',
	},
	'healthReport.get': {
		riskLevel: 'read',
		description: 'Get the cluster health.',
	},
	'ilm.explainLifecycle': {
		riskLevel: 'read',
		description: 'Explain the lifecycle state.',
	},
	'ilm.lifecycle.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a lifecycle policy.',
	},
	'ilm.lifecycle.get': {
		riskLevel: 'read',
		description: 'Get lifecycle policies.',
	},
	'ilm.lifecycle.replace': {
		riskLevel: 'write',
		description: 'Create or update a lifecycle policy.',
	},
	'ilm.migrateToDataTiers': {
		riskLevel: 'write',
		description: 'Migrate to data tiers routing.',
	},
	'ilm.moveToStep': {
		riskLevel: 'write',
		description: 'Move to a lifecycle step.',
	},
	'ilm.policy.remove': {
		riskLevel: 'write',
		description: 'Remove policies from an index.',
	},
	'ilm.retry': {
		riskLevel: 'write',
		description: 'Retry a policy (POST /{index}/_ilm/retry).',
	},
	'ilm.start': {
		riskLevel: 'destructive',
		description: 'Start the ILM plugin.',
	},
	'ilm.status.get': {
		riskLevel: 'read',
		description: 'Get the ILM status (GET /_ilm/status).',
	},
	'ilm.stop': {
		riskLevel: 'destructive',
		description: 'Stop the ILM plugin (POST /_ilm/stop).',
	},
	'indexTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an index template.',
	},
	'indexTemplates.get': {
		riskLevel: 'read',
		description: 'Get index templates (GET /_index_template/{name}).',
	},
	'indexTemplates.list': {
		riskLevel: 'read',
		description: 'Get index templates (GET /_index_template).',
	},
	'indexTemplates.replace': {
		riskLevel: 'write',
		description: 'Create or update an index template.',
	},
	'indices.analyze': {
		riskLevel: 'read',
		description: 'Get tokens from text analysis.',
	},
	'indices.block.add': {
		riskLevel: 'write',
		description: 'Add an index block (PUT /{index}/_block/{block}).',
	},
	'indices.block.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an index block.',
	},
	'indices.cache.clear': {
		riskLevel: 'destructive',
		description: 'Clear the cache (POST /_cache/clear).',
	},
	'indices.clone': {
		riskLevel: 'write',
		description: 'Clone an index (PUT /{index}/_clone/{target}).',
	},
	'indices.close': {
		riskLevel: 'destructive',
		description: 'Close an index (POST /{index}/_close).',
	},
	'indices.clusterDeleteComponentTemplate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete component templates.',
	},
	'indices.clusterGetComponentTemplate': {
		riskLevel: 'read',
		description: 'Get component templates.',
	},
	'indices.clusterPutComponentTemplate': {
		riskLevel: 'write',
		description: 'Create or update a component template.',
	},
	'indices.create': {
		riskLevel: 'write',
		description: 'Create an index (PUT /{index}).',
	},
	'indices.danglingIndicesDeleteDanglingIndex': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a dangling index.',
	},
	'indices.danglingIndicesImportDanglingIndex': {
		riskLevel: 'write',
		description: 'Import a dangling index.',
	},
	'indices.danglingIndicesListDanglingIndices': {
		riskLevel: 'read',
		description: 'Get the dangling indices.',
	},
	'indices.dataLifecycle.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete data stream lifecycles.',
	},
	'indices.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete indices (DELETE /{index}).',
	},
	'indices.fieldMapping.get': {
		riskLevel: 'read',
		description: 'Get field mapping definitions.',
	},
	'indices.flush': {
		riskLevel: 'write',
		description: 'Flush data streams or indices.',
	},
	'indices.forcemerge': {
		riskLevel: 'write',
		description: 'Force a merge (POST /_forcemerge).',
	},
	'indices.get': {
		riskLevel: 'read',
		description: 'Get index information.',
	},
	'indices.getMapping': {
		riskLevel: 'read',
		description: 'Get mapping definitions.',
	},
	'indices.getSettings': {
		riskLevel: 'read',
		description: 'Get index settings (GET /{index}/_settings).',
	},
	'indices.indexTemplate.simulate': {
		riskLevel: 'read',
		description:
			'Simulate an index (POST /_index_template/_simulate_index/{name}).',
	},
	'indices.list': {
		riskLevel: 'read',
		description: 'Get a compact list of indices.',
	},
	'indices.open': {
		riskLevel: 'write',
		description: 'Open a closed index (POST /{index}/_open).',
	},
	'indices.query.validate': {
		riskLevel: 'write',
		description: 'Validate a query (POST /_validate/query).',
	},
	'indices.recovery': {
		riskLevel: 'read',
		description: 'Get index recovery information.',
	},
	'indices.refresh': {
		riskLevel: 'write',
		description: 'Refresh an index (POST /{index}/_refresh).',
	},
	'indices.reloadSearchAnalyzers': {
		riskLevel: 'write',
		description: 'Reload search analyzers.',
	},
	'indices.resolveCluster': {
		riskLevel: 'read',
		description: 'Resolve the cluster (GET /_resolve/cluster).',
	},
	'indices.resolveIndex': {
		riskLevel: 'write',
		description: 'Resolve indices (POST /_resolve/index/{name}).',
	},
	'indices.rollover': {
		riskLevel: 'write',
		description: 'Roll over to a new index.',
	},
	'indices.segments': {
		riskLevel: 'read',
		description: 'Get index segments (GET /_segments).',
	},
	'indices.shardStores': {
		riskLevel: 'read',
		description: 'Get index shard stores.',
	},
	'indices.shrink': {
		riskLevel: 'write',
		description: 'Shrink an index (PUT /{index}/_shrink/{target}).',
	},
	'indices.split': {
		riskLevel: 'write',
		description: 'Split an index (PUT /{index}/_split/{target}).',
	},
	'indices.stats': {
		riskLevel: 'read',
		description: 'Get index statistics.',
	},
	'indices.template.simulate': {
		riskLevel: 'read',
		description: 'Simulate an index template.',
	},
	'indices.updateMapping': {
		riskLevel: 'write',
		description: 'Update field mappings.',
	},
	'indices.updateSettings': {
		riskLevel: 'write',
		description: 'Update index settings.',
	},
	'inference.ai21.replace': {
		riskLevel: 'write',
		description: 'Create a AI21 inference endpoint.',
	},
	'inference.alibabacloud.replace': {
		riskLevel: 'write',
		description: 'Create an AlibabaCloud AI Search inference endpoint.',
	},
	'inference.amazonbedrock.replace': {
		riskLevel: 'write',
		description: 'Create an Amazon Bedrock inference endpoint.',
	},
	'inference.amazonsagemaker.replace': {
		riskLevel: 'write',
		description: 'Create an Amazon SageMaker inference endpoint.',
	},
	'inference.anthropic.replace': {
		riskLevel: 'write',
		description: 'Create an Anthropic inference endpoint.',
	},
	'inference.azureaistudio.replace': {
		riskLevel: 'write',
		description: 'Create an Azure AI studio inference endpoint.',
	},
	'inference.azureopenai.replace': {
		riskLevel: 'write',
		description: 'Create an Azure OpenAI inference endpoint.',
	},
	'inference.chatCompletionUnified': {
		riskLevel: 'write',
		description: 'Perform chat completion inference on the service.',
	},
	'inference.cohere.replace': {
		riskLevel: 'write',
		description: 'Create a Cohere inference endpoint.',
	},
	'inference.completion': {
		riskLevel: 'write',
		description: 'Perform completion inference on the service.',
	},
	'inference.contextualai.replace': {
		riskLevel: 'write',
		description: 'Create an Contextual AI inference endpoint.',
	},
	'inference.custom.replace': {
		riskLevel: 'write',
		description: 'Create a custom inference endpoint.',
	},
	'inference.deepseek.replace': {
		riskLevel: 'write',
		description: 'Create a DeepSeek inference endpoint.',
	},
	'inference.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an inference endpoint.',
	},
	'inference.elasticsearch.replace': {
		riskLevel: 'write',
		description: 'Create an Elasticsearch inference endpoint.',
	},
	'inference.fireworksai.replace': {
		riskLevel: 'write',
		description: 'Create a Fireworks AI inference endpoint.',
	},
	'inference.get': {
		riskLevel: 'read',
		description: 'Get an inference endpoint.',
	},
	'inference.googleaistudio.replace': {
		riskLevel: 'write',
		description: 'Create an Google AI Studio inference endpoint.',
	},
	'inference.googlevertexai.replace': {
		riskLevel: 'write',
		description: 'Create a Google Vertex AI inference endpoint.',
	},
	'inference.groq.replace': {
		riskLevel: 'write',
		description: 'Create a Groq inference endpoint.',
	},
	'inference.huggingFace.replace': {
		riskLevel: 'write',
		description: 'Create a Hugging Face inference endpoint.',
	},
	'inference.inference': {
		riskLevel: 'write',
		description: 'Perform inference on the service.',
	},
	'inference.jinaai.replace': {
		riskLevel: 'write',
		description: 'Create an JinaAI inference endpoint.',
	},
	'inference.llama.replace': {
		riskLevel: 'write',
		description: 'Create a Llama inference endpoint.',
	},
	'inference.mistral.replace': {
		riskLevel: 'write',
		description: 'Create a Mistral inference endpoint.',
	},
	'inference.nvidia.replace': {
		riskLevel: 'write',
		description: 'Create an Nvidia inference endpoint.',
	},
	'inference.openai.replace': {
		riskLevel: 'write',
		description: 'Create an OpenAI inference endpoint.',
	},
	'inference.openshiftAi.replace': {
		riskLevel: 'write',
		description: 'Create an OpenShift AI inference endpoint.',
	},
	'inference.put': {
		riskLevel: 'write',
		description: 'Create an inference endpoint.',
	},
	'inference.regionPolicy.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the inference region policy.',
	},
	'inference.regionPolicy.get': {
		riskLevel: 'read',
		description: 'Get the inference region policy.',
	},
	'inference.regionPolicy.replace': {
		riskLevel: 'write',
		description: 'Create or update the inference region policy.',
	},
	'inference.rerank': {
		riskLevel: 'write',
		description: 'Perform reranking inference on the service.',
	},
	'inference.sparseEmbedding': {
		riskLevel: 'write',
		description: 'Perform sparse embedding inference on the service.',
	},
	'inference.streamCompletion': {
		riskLevel: 'write',
		description: 'Perform streaming completion inference on the service.',
	},
	'inference.textEmbedding': {
		riskLevel: 'write',
		description: 'Perform text embedding inference on the service.',
	},
	'inference.update': {
		riskLevel: 'write',
		description: 'Update an inference endpoint.',
	},
	'inference.voyageai.replace': {
		riskLevel: 'write',
		description: 'Create a VoyageAI inference endpoint.',
	},
	'inference.watsonx.replace': {
		riskLevel: 'write',
		description: 'Create a Watsonx inference endpoint.',
	},
	'ingest.geoIpStats': {
		riskLevel: 'read',
		description: 'Get GeoIP statistics.',
	},
	'ingest.geoipDatabase.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete GeoIP database configurations.',
	},
	'ingest.geoipDatabase.get': {
		riskLevel: 'read',
		description: 'Get GeoIP database configurations.',
	},
	'ingest.geoipDatabase.replace': {
		riskLevel: 'write',
		description: 'Create or update a GeoIP database configuration.',
	},
	'ingest.ipLocationDatabase.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete IP geolocation database configurations.',
	},
	'ingest.ipLocationDatabase.get': {
		riskLevel: 'read',
		description: 'Get IP geolocation database configurations.',
	},
	'ingest.ipLocationDatabase.replace': {
		riskLevel: 'write',
		description: 'Create or update an IP geolocation database configuration.',
	},
	'ingest.processorGrok': {
		riskLevel: 'read',
		description: 'Run a grok processor.',
	},
	'license.basicStatus.get': {
		riskLevel: 'read',
		description: 'Get the basic license status.',
	},
	'license.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the license (DELETE /_license).',
	},
	'license.get': {
		riskLevel: 'read',
		description: 'Get license information.',
	},
	'license.post': {
		riskLevel: 'write',
		description: 'Update the license (PUT /_license).',
	},
	'license.startBasic.submit': {
		riskLevel: 'destructive',
		description: 'Start a basic license.',
	},
	'license.startTrial.submit': {
		riskLevel: 'destructive',
		description: 'Start a trial (POST /_license/start_trial).',
	},
	'license.trialStatus.get': {
		riskLevel: 'read',
		description: 'Get the trial status.',
	},
	'logstash.pipeline.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Logstash pipeline.',
	},
	'logstash.pipeline.get': {
		riskLevel: 'read',
		description: 'Get Logstash pipelines.',
	},
	'logstash.pipeline.replace': {
		riskLevel: 'write',
		description: 'Create or update a Logstash pipeline.',
	},
	'migration.deprecations': {
		riskLevel: 'read',
		description: 'Get deprecation information.',
	},
	'migration.featureUpgrade.submit': {
		riskLevel: 'destructive',
		description: 'Start the feature migration.',
	},
	'migration.featureUpgradeStatus.get': {
		riskLevel: 'read',
		description: 'Get feature migration information.',
	},
	'migration.indicesCancelMigrateReindex': {
		riskLevel: 'destructive',
		description: 'Cancel a migration reindex operation.',
	},
	'migration.indicesCreateFrom': {
		riskLevel: 'write',
		description: 'Create an index from a source index.',
	},
	'migration.indicesGetMigrateReindexStatus': {
		riskLevel: 'read',
		description: 'Get the migration reindexing status.',
	},
	'migration.indicesMigrateReindex': {
		riskLevel: 'destructive',
		description: 'Reindex legacy backing indices.',
	},
	'ml.info': {
		riskLevel: 'read',
		description: 'Get machine learning information.',
	},
	'ml.memoryStats.get': {
		riskLevel: 'read',
		description: 'Get machine learning memory usage info.',
	},
	'ml.upgradeMode.set': {
		riskLevel: 'write',
		description: 'Set upgrade_mode for ML indices.',
	},
	'mlAnomaly.mlCloseJob': {
		riskLevel: 'write',
		description: 'Close anomaly detection jobs.',
	},
	'mlAnomaly.mlDeleteCalendar': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a calendar (DELETE /_ml/calendars/{calendar_id}).',
	},
	'mlAnomaly.mlDeleteCalendarEvent': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete events from a calendar.',
	},
	'mlAnomaly.mlDeleteCalendarJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete anomaly jobs from a calendar.',
	},
	'mlAnomaly.mlDeleteDatafeed': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a datafeed (DELETE /_ml/datafeeds/{datafeed_id}).',
	},
	'mlAnomaly.mlDeleteExpiredData': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete expired ML data.',
	},
	'mlAnomaly.mlDeleteFilter': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a filter (DELETE /_ml/filters/{filter_id}).',
	},
	'mlAnomaly.mlDeleteForecast': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete forecasts from a job.',
	},
	'mlAnomaly.mlDeleteJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an anomaly detection job.',
	},
	'mlAnomaly.mlDeleteModelSnapshot': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a model snapshot.',
	},
	'mlAnomaly.mlEstimateModelMemory': {
		riskLevel: 'read',
		description: 'Estimate job model memory usage.',
	},
	'mlAnomaly.mlForecast': {
		riskLevel: 'write',
		description: 'Predict future behavior of a time series.',
	},
	'mlAnomaly.mlGetBuckets': {
		riskLevel: 'write',
		description: 'Get anomaly detection job results for buckets.',
	},
	'mlAnomaly.mlGetCalendarEvents': {
		riskLevel: 'read',
		description: 'Get info about events in calendars.',
	},
	'mlAnomaly.mlGetCalendars': {
		riskLevel: 'write',
		description: 'Get calendar configuration info.',
	},
	'mlAnomaly.mlGetCategories': {
		riskLevel: 'write',
		description: 'Get anomaly detection job results for categories.',
	},
	'mlAnomaly.mlGetDatafeedStats': {
		riskLevel: 'read',
		description:
			'Get datafeed stats (GET /_ml/datafeeds/{datafeed_id}/_stats).',
	},
	'mlAnomaly.mlGetDatafeeds': {
		riskLevel: 'read',
		description: 'Get datafeeds configuration info.',
	},
	'mlAnomaly.mlGetFilters': {
		riskLevel: 'read',
		description: 'Get filters (GET /_ml/filters).',
	},
	'mlAnomaly.mlGetInfluencers': {
		riskLevel: 'write',
		description: 'Get anomaly detection job results for influencers.',
	},
	'mlAnomaly.mlGetJobStats': {
		riskLevel: 'read',
		description: 'Get anomaly detection job stats.',
	},
	'mlAnomaly.mlGetJobs': {
		riskLevel: 'read',
		description: 'Get anomaly detection jobs configuration info.',
	},
	'mlAnomaly.mlGetModelSnapshotUpgradeStats': {
		riskLevel: 'read',
		description: 'Get anomaly detection job model snapshot upgrade usage info.',
	},
	'mlAnomaly.mlGetModelSnapshots': {
		riskLevel: 'write',
		description: 'Get model snapshots info.',
	},
	'mlAnomaly.mlGetOverallBuckets': {
		riskLevel: 'write',
		description: 'Get overall bucket results.',
	},
	'mlAnomaly.mlGetRecords': {
		riskLevel: 'write',
		description: 'Get anomaly records for an anomaly detection job.',
	},
	'mlAnomaly.mlOpenJob': {
		riskLevel: 'write',
		description: 'Open anomaly detection jobs.',
	},
	'mlAnomaly.mlPostCalendarEvents': {
		riskLevel: 'write',
		description: 'Add scheduled events to the calendar.',
	},
	'mlAnomaly.mlPreviewDatafeed': {
		riskLevel: 'read',
		description:
			'Preview a datafeed (POST /_ml/datafeeds/{datafeed_id}/_preview).',
	},
	'mlAnomaly.mlPutCalendar': {
		riskLevel: 'write',
		description: 'Create a calendar (PUT /_ml/calendars/{calendar_id}).',
	},
	'mlAnomaly.mlPutCalendarJob': {
		riskLevel: 'write',
		description: 'Add anomaly detection job to calendar.',
	},
	'mlAnomaly.mlPutDatafeed': {
		riskLevel: 'write',
		description: 'Create a datafeed (PUT /_ml/datafeeds/{datafeed_id}).',
	},
	'mlAnomaly.mlPutFilter': {
		riskLevel: 'write',
		description: 'Create a filter (PUT /_ml/filters/{filter_id}).',
	},
	'mlAnomaly.mlPutJob': {
		riskLevel: 'write',
		description: 'Create an anomaly detection job.',
	},
	'mlAnomaly.mlResetJob': {
		riskLevel: 'destructive',
		description: 'Reset an anomaly detection job.',
	},
	'mlAnomaly.mlRevertModelSnapshot': {
		riskLevel: 'write',
		description: 'Revert to a snapshot.',
	},
	'mlAnomaly.mlStartDatafeed': {
		riskLevel: 'destructive',
		description: 'Start datafeeds (POST /_ml/datafeeds/{datafeed_id}/_start).',
	},
	'mlAnomaly.mlStopDatafeed': {
		riskLevel: 'destructive',
		description: 'Stop datafeeds (POST /_ml/datafeeds/{datafeed_id}/_stop).',
	},
	'mlAnomaly.mlUpdateDatafeed': {
		riskLevel: 'write',
		description:
			'Update a datafeed (POST /_ml/datafeeds/{datafeed_id}/_update).',
	},
	'mlAnomaly.mlUpdateFilter': {
		riskLevel: 'write',
		description: 'Update a filter (POST /_ml/filters/{filter_id}/_update).',
	},
	'mlAnomaly.mlUpdateJob': {
		riskLevel: 'write',
		description: 'Update an anomaly detection job.',
	},
	'mlAnomaly.mlUpdateModelSnapshot': {
		riskLevel: 'write',
		description:
			'Update a snapshot (POST /_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}/_update).',
	},
	'mlAnomaly.mlUpgradeJobSnapshot': {
		riskLevel: 'write',
		description:
			'Upgrade a snapshot (POST /_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}/_upgrade).',
	},
	'mlDataFrame.mlDeleteDataFrameAnalytics': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a data frame analytics job.',
	},
	'mlDataFrame.mlEvaluateDataFrame': {
		riskLevel: 'write',
		description: 'Evaluate data frame analytics.',
	},
	'mlDataFrame.mlExplainDataFrameAnalytics': {
		riskLevel: 'read',
		description: 'Explain data frame analytics config.',
	},
	'mlDataFrame.mlGetDataFrameAnalytics': {
		riskLevel: 'read',
		description: 'Get data frame analytics job configuration info.',
	},
	'mlDataFrame.mlGetDataFrameAnalyticsStats': {
		riskLevel: 'read',
		description: 'Get data frame analytics job stats.',
	},
	'mlDataFrame.mlPreviewDataFrameAnalytics': {
		riskLevel: 'read',
		description: 'Preview features used by data frame analytics.',
	},
	'mlDataFrame.mlPutDataFrameAnalytics': {
		riskLevel: 'write',
		description: 'Create a data frame analytics job.',
	},
	'mlDataFrame.mlStartDataFrameAnalytics': {
		riskLevel: 'destructive',
		description: 'Start a data frame analytics job.',
	},
	'mlDataFrame.mlStopDataFrameAnalytics': {
		riskLevel: 'destructive',
		description: 'Stop data frame analytics jobs.',
	},
	'mlDataFrame.mlUpdateDataFrameAnalytics': {
		riskLevel: 'write',
		description: 'Update a data frame analytics job.',
	},
	'mlTrainedModel.mlClearTrainedModelDeploymentCache': {
		riskLevel: 'destructive',
		description: 'Clear trained model deployment cache.',
	},
	'mlTrainedModel.mlDeleteTrainedModel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an unreferenced trained model.',
	},
	'mlTrainedModel.mlDeleteTrainedModelAlias': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a trained model alias.',
	},
	'mlTrainedModel.mlGetTrainedModels': {
		riskLevel: 'read',
		description: 'Get trained model configuration info.',
	},
	'mlTrainedModel.mlGetTrainedModelsStats': {
		riskLevel: 'read',
		description: 'Get trained models usage info.',
	},
	'mlTrainedModel.mlInferTrainedModel': {
		riskLevel: 'destructive',
		description: 'Evaluate a trained model.',
	},
	'mlTrainedModel.mlPutTrainedModel': {
		riskLevel: 'write',
		description: 'Create a trained model.',
	},
	'mlTrainedModel.mlPutTrainedModelAlias': {
		riskLevel: 'write',
		description: 'Create or update a trained model alias.',
	},
	'mlTrainedModel.mlPutTrainedModelDefinitionPart': {
		riskLevel: 'write',
		description: 'Create part of a trained model definition.',
	},
	'mlTrainedModel.mlPutTrainedModelVocabulary': {
		riskLevel: 'write',
		description: 'Create a trained model vocabulary.',
	},
	'mlTrainedModel.mlStartTrainedModelDeployment': {
		riskLevel: 'destructive',
		description: 'Start a trained model deployment.',
	},
	'mlTrainedModel.mlStopTrainedModelDeployment': {
		riskLevel: 'destructive',
		description: 'Stop a trained model deployment.',
	},
	'mlTrainedModel.mlUpdateTrainedModelDeployment': {
		riskLevel: 'write',
		description: 'Update a trained model deployment.',
	},
	'nodes.get': {
		riskLevel: 'read',
		description: 'Get node information.',
	},
	'nodes.list': {
		riskLevel: 'read',
		description: 'Get node information.',
	},
	'nodes.stats': {
		riskLevel: 'read',
		description: 'Get node statistics (GET /_nodes/stats).',
	},
	'pipelines.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete pipelines (DELETE /_ingest/pipeline/{id}).',
	},
	'pipelines.get': {
		riskLevel: 'read',
		description: 'Get pipelines (GET /_ingest/pipeline/{id}).',
	},
	'pipelines.list': {
		riskLevel: 'read',
		description: 'Get pipelines (GET /_ingest/pipeline).',
	},
	'pipelines.replace': {
		riskLevel: 'write',
		description: 'Create or update a pipeline.',
	},
	'pipelines.simulate': {
		riskLevel: 'read',
		description: 'Simulate a pipeline (POST /_ingest/pipeline/{id}/_simulate).',
	},
	'queryRules.rule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a query rule (DELETE /_query_rules/{ruleset_id}/_rule/{rule_id}).',
	},
	'queryRules.rule.get': {
		riskLevel: 'read',
		description:
			'Get a query rule (GET /_query_rules/{ruleset_id}/_rule/{rule_id}).',
	},
	'queryRules.rule.replace': {
		riskLevel: 'write',
		description: 'Create or update a query rule.',
	},
	'queryRules.ruleset.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a query ruleset.',
	},
	'queryRules.ruleset.get': {
		riskLevel: 'read',
		description: 'Get a query ruleset (GET /_query_rules/{ruleset_id}).',
	},
	'queryRules.ruleset.replace': {
		riskLevel: 'write',
		description: 'Create or update a query ruleset.',
	},
	'queryRules.rulesets.list': {
		riskLevel: 'read',
		description: 'Get all query rulesets.',
	},
	'queryRules.test': {
		riskLevel: 'write',
		description: 'Test a query ruleset.',
	},
	'reindex.reindex.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an ongoing reindex task.',
	},
	'reindex.reindex.get': {
		riskLevel: 'read',
		description: 'Get the status and progress of a specific reindex task.',
	},
	'reindex.reindex.list': {
		riskLevel: 'read',
		description: 'Get information about all currently running reindex tasks.',
	},
	'script.script.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a script or search template.',
	},
	'script.script.get': {
		riskLevel: 'read',
		description: 'Get a script or search template.',
	},
	'script.script.replace': {
		riskLevel: 'write',
		description: 'Create or update a script or search template.',
	},
	'script.scriptContext.get': {
		riskLevel: 'read',
		description: 'Get script contexts (GET /_script_context).',
	},
	'script.scriptLanguages.get': {
		riskLevel: 'read',
		description: 'Get script languages.',
	},
	'search.asyncSearchDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an async search.',
	},
	'search.asyncSearchGet': {
		riskLevel: 'read',
		description: 'Get async search results.',
	},
	'search.asyncSearchStatus': {
		riskLevel: 'read',
		description: 'Get the async search status.',
	},
	'search.asyncSearchSubmit': {
		riskLevel: 'read',
		description: 'Run an async search (POST /_async_search).',
	},
	'search.clearScroll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear a scrolling search.',
	},
	'search.closePointInTime': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Close a point in time.',
	},
	'search.count': {
		riskLevel: 'read',
		description: 'Count search results.',
	},
	'search.explain': {
		riskLevel: 'read',
		description: 'Explain a document match result.',
	},
	'search.fieldCaps': {
		riskLevel: 'write',
		description: 'Get the field capabilities.',
	},
	'search.getScrollPage': {
		riskLevel: 'read',
		description: 'Run a scrolling search.',
	},
	'search.msearch': {
		riskLevel: 'write',
		description: 'Run multiple searches.',
	},
	'search.msearchTemplate': {
		riskLevel: 'write',
		description: 'Run multiple templated searches.',
	},
	'search.mvt': {
		riskLevel: 'read',
		description: 'Search a vector tile.',
	},
	'search.openPointInTime': {
		riskLevel: 'read',
		description: 'Open a point in time.',
	},
	'search.query': {
		riskLevel: 'read',
		description: 'Run a search (POST /_search).',
	},
	'search.queryIndex': {
		riskLevel: 'read',
		description: 'Run a search (POST /{index}/_search).',
	},
	'search.rankEval': {
		riskLevel: 'write',
		description: 'Evaluate ranked search results.',
	},
	'search.renderSearchTemplate': {
		riskLevel: 'read',
		description: 'Render a search template.',
	},
	'search.shards': {
		riskLevel: 'read',
		description: 'Get the search shards.',
	},
	'search.template': {
		riskLevel: 'read',
		description: 'Run a search with a search template.',
	},
	'search.termsEnum': {
		riskLevel: 'write',
		description: 'Get terms in an index.',
	},
	'searchableSnapshots.mount': {
		riskLevel: 'write',
		description:
			'Mount a snapshot (POST /_snapshot/{repository}/{snapshot}/_mount).',
	},
	'searchableSnapshots.stats': {
		riskLevel: 'read',
		description: 'Get searchable snapshot statistics.',
	},
	'security.apiKey.create': {
		riskLevel: 'write',
		description: 'Create an API key (PUT /_security/api_key).',
	},
	'security.apiKey.get': {
		riskLevel: 'read',
		description: 'Get API key information.',
	},
	'security.apiKey.update': {
		riskLevel: 'write',
		description: 'Update an API key (PUT /_security/api_key/{id}).',
	},
	'security.apiKeyCache.clear': {
		riskLevel: 'destructive',
		description: 'Clear the API key cache.',
	},
	'security.apiKeys.query': {
		riskLevel: 'write',
		description: 'Find API keys with a query.',
	},
	'security.authenticate': {
		riskLevel: 'read',
		description: 'Authenticate a user (GET /_security/_authenticate).',
	},
	'security.builtinPrivileges.get': {
		riskLevel: 'read',
		description: 'Get builtin privileges.',
	},
	'security.bulkDeleteRole': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Bulk delete roles (DELETE /_security/role).',
	},
	'security.bulkPutRole': {
		riskLevel: 'write',
		description: 'Bulk create or update roles.',
	},
	'security.bulkUpdateApiKeys': {
		riskLevel: 'write',
		description: 'Bulk update API keys.',
	},
	'security.cachedPrivileges.clear': {
		riskLevel: 'destructive',
		description: 'Clear the privileges cache.',
	},
	'security.cachedRealms.clear': {
		riskLevel: 'destructive',
		description: 'Clear the user cache.',
	},
	'security.cachedRoles.clear': {
		riskLevel: 'destructive',
		description: 'Clear the roles cache.',
	},
	'security.cachedServiceTokens.clear': {
		riskLevel: 'destructive',
		description: 'Clear service account token caches.',
	},
	'security.changePassword': {
		riskLevel: 'destructive',
		description: 'Change passwords (PUT /_security/user/{username}/_password).',
	},
	'security.crossClusterApiKey.create': {
		riskLevel: 'write',
		description: 'Create a cross-cluster API key.',
	},
	'security.crossClusterApiKey.update': {
		riskLevel: 'write',
		description: 'Update a cross-cluster API key.',
	},
	'security.delegatePki': {
		riskLevel: 'write',
		description: 'Delegate PKI authentication.',
	},
	'security.enrollKibana': {
		riskLevel: 'read',
		description: 'Enroll Kibana (GET /_security/enroll/kibana).',
	},
	'security.enrollNode': {
		riskLevel: 'read',
		description: 'Enroll a node (GET /_security/enroll/node).',
	},
	'security.grantApiKey': {
		riskLevel: 'write',
		description: 'Grant an API key (POST /_security/api_key/grant).',
	},
	'security.hasPrivileges': {
		riskLevel: 'write',
		description: 'Check user privileges.',
	},
	'security.hasPrivilegesUserProfile': {
		riskLevel: 'read',
		description: 'Check user profile privileges.',
	},
	'security.invalidateApiKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invalidate API keys (DELETE /_security/api_key).',
	},
	'security.invalidateToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invalidate a token (DELETE /_security/oauth2/token).',
	},
	'security.oidcAuthenticate': {
		riskLevel: 'write',
		description: 'Authenticate OpenID Connect.',
	},
	'security.oidcLogout': {
		riskLevel: 'write',
		description: 'Logout of OpenID Connect.',
	},
	'security.oidcPrepareAuthentication': {
		riskLevel: 'write',
		description: 'Prepare OpenID connect authentication.',
	},
	'security.privileges.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete application privileges.',
	},
	'security.privileges.get': {
		riskLevel: 'read',
		description: 'Get application privileges.',
	},
	'security.privileges.replace': {
		riskLevel: 'write',
		description: 'Create or update application privileges.',
	},
	'security.role.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete roles (DELETE /_security/role/{name}).',
	},
	'security.role.get': {
		riskLevel: 'read',
		description: 'Get roles (GET /_security/role/{name}).',
	},
	'security.role.query': {
		riskLevel: 'write',
		description: 'Find roles with a query.',
	},
	'security.role.replace': {
		riskLevel: 'write',
		description: 'Create or update roles.',
	},
	'security.roleMapping.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete role mappings.',
	},
	'security.roleMapping.get': {
		riskLevel: 'read',
		description: 'Get role mappings (GET /_security/role_mapping/{name}).',
	},
	'security.roleMapping.replace': {
		riskLevel: 'write',
		description: 'Create or update role mappings.',
	},
	'security.samlAuthenticate': {
		riskLevel: 'write',
		description: 'Authenticate SAML (POST /_security/saml/authenticate).',
	},
	'security.samlCompleteLogout': {
		riskLevel: 'write',
		description: 'Logout of SAML completely.',
	},
	'security.samlInvalidate': {
		riskLevel: 'destructive',
		description: 'Invalidate SAML (POST /_security/saml/invalidate).',
	},
	'security.samlLogout': {
		riskLevel: 'write',
		description: 'Logout of SAML (POST /_security/saml/logout).',
	},
	'security.samlPrepareAuthentication': {
		riskLevel: 'write',
		description: 'Prepare SAML authentication.',
	},
	'security.samlServiceProviderMetadata': {
		riskLevel: 'read',
		description: 'Create SAML service provider metadata.',
	},
	'security.serviceAccounts.get': {
		riskLevel: 'read',
		description: 'Get service accounts.',
	},
	'security.serviceCredentials.get': {
		riskLevel: 'read',
		description: 'Get service account credentials.',
	},
	'security.serviceToken.create': {
		riskLevel: 'write',
		description: 'Create a service account token.',
	},
	'security.serviceToken.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete service account tokens.',
	},
	'security.settings.get': {
		riskLevel: 'read',
		description: 'Get security index settings.',
	},
	'security.settings.update': {
		riskLevel: 'write',
		description: 'Update security index settings.',
	},
	'security.sslCertificates': {
		riskLevel: 'read',
		description: 'Get SSL certificates.',
	},
	'security.stats.get': {
		riskLevel: 'read',
		description: 'Get security stats (GET /_security/stats).',
	},
	'security.suggestUserProfiles': {
		riskLevel: 'write',
		description: 'Suggest a user profile.',
	},
	'security.token.get': {
		riskLevel: 'write',
		description: 'Get a token (POST /_security/oauth2/token).',
	},
	'security.user.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete users (DELETE /_security/user/{username}).',
	},
	'security.user.disable': {
		riskLevel: 'destructive',
		description: 'Disable users (PUT /_security/user/{username}/_disable).',
	},
	'security.user.enable': {
		riskLevel: 'write',
		description: 'Enable users (PUT /_security/user/{username}/_enable).',
	},
	'security.user.get': {
		riskLevel: 'read',
		description: 'Get users (GET /_security/user/{username}).',
	},
	'security.user.query': {
		riskLevel: 'write',
		description: 'Find users with a query.',
	},
	'security.user.replace': {
		riskLevel: 'write',
		description: 'Create or update users.',
	},
	'security.userPrivileges.get': {
		riskLevel: 'read',
		description: 'Get user privileges (GET /_security/user/_privileges).',
	},
	'security.userProfile.activate': {
		riskLevel: 'read',
		description: 'Activate a user profile.',
	},
	'security.userProfile.disable': {
		riskLevel: 'destructive',
		description: 'Disable a user profile.',
	},
	'security.userProfile.enable': {
		riskLevel: 'write',
		description: 'Enable a user profile.',
	},
	'security.userProfile.get': {
		riskLevel: 'read',
		description: 'Get a user profile (GET /_security/profile/{uid}).',
	},
	'security.userProfileData.update': {
		riskLevel: 'write',
		description: 'Update user profile data.',
	},
	'slm.lifecycle.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a policy (DELETE /_slm/policy/{policy_id}).',
	},
	'slm.lifecycle.execute': {
		riskLevel: 'destructive',
		description: 'Run a policy (PUT /_slm/policy/{policy_id}/_execute).',
	},
	'slm.lifecycle.get': {
		riskLevel: 'read',
		description: 'Get policy information.',
	},
	'slm.lifecycle.replace': {
		riskLevel: 'write',
		description: 'Create or update a policy.',
	},
	'slm.retention.execute': {
		riskLevel: 'destructive',
		description: 'Run a retention policy.',
	},
	'slm.start': {
		riskLevel: 'destructive',
		description: 'Start snapshot lifecycle management.',
	},
	'slm.stats.get': {
		riskLevel: 'read',
		description: 'Get snapshot lifecycle management statistics.',
	},
	'slm.status.get': {
		riskLevel: 'read',
		description: 'Get the snapshot lifecycle management status.',
	},
	'slm.stop': {
		riskLevel: 'destructive',
		description: 'Stop snapshot lifecycle management.',
	},
	'snapshot.cleanupRepository': {
		riskLevel: 'write',
		description: 'Clean up the snapshot repository.',
	},
	'snapshot.clone': {
		riskLevel: 'write',
		description:
			'Clone a snapshot (PUT /_snapshot/{repository}/{snapshot}/_clone/{target_snapshot}).',
	},
	'snapshot.create': {
		riskLevel: 'write',
		description: 'Create a snapshot (PUT /_snapshot/{repository}/{snapshot}).',
	},
	'snapshot.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete snapshots (DELETE /_snapshot/{repository}/{snapshot}).',
	},
	'snapshot.get': {
		riskLevel: 'read',
		description: 'Get snapshot information.',
	},
	'snapshot.repository.create': {
		riskLevel: 'write',
		description: 'Create or update a snapshot repository.',
	},
	'snapshot.repository.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete snapshot repositories.',
	},
	'snapshot.repository.get': {
		riskLevel: 'read',
		description: 'Get snapshot repository information.',
	},
	'snapshot.repositoryAnalyze': {
		riskLevel: 'read',
		description: 'Analyze a snapshot repository.',
	},
	'snapshot.restore': {
		riskLevel: 'destructive',
		description:
			'Restore a snapshot (POST /_snapshot/{repository}/{snapshot}/_restore).',
	},
	'snapshot.status': {
		riskLevel: 'read',
		description: 'Get the snapshot status.',
	},
	'snapshot.verifyRepository': {
		riskLevel: 'write',
		description: 'Verify a snapshot repository.',
	},
	'sql.async.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an async SQL search.',
	},
	'sql.async.get': {
		riskLevel: 'read',
		description: 'Get async SQL search results.',
	},
	'sql.asyncStatus.get': {
		riskLevel: 'read',
		description: 'Get the async SQL search status.',
	},
	'sql.cursor.clear': {
		riskLevel: 'write',
		description: 'Clear an SQL search cursor.',
	},
	'sql.query': {
		riskLevel: 'write',
		description: 'Get SQL search results.',
	},
	'sql.translate': {
		riskLevel: 'write',
		description: 'Translate SQL into Elasticsearch queries.',
	},
	'synonyms.synonym.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a synonym set.',
	},
	'synonyms.synonym.get': {
		riskLevel: 'read',
		description: 'Get a synonym set (GET /_synonyms/{id}).',
	},
	'synonyms.synonym.replace': {
		riskLevel: 'write',
		description: 'Create or update a synonym set.',
	},
	'synonyms.synonymRule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a synonym rule.',
	},
	'synonyms.synonymRule.get': {
		riskLevel: 'read',
		description: 'Get a synonym rule (GET /_synonyms/{set_id}/{rule_id}).',
	},
	'synonyms.synonymRule.replace': {
		riskLevel: 'write',
		description: 'Create or update a synonym rule.',
	},
	'synonyms.synonymsSets.get': {
		riskLevel: 'read',
		description: 'Get all synonym sets.',
	},
	'textStructure.findFieldStructure': {
		riskLevel: 'read',
		description: 'Find the structure of a text field.',
	},
	'textStructure.findMessageStructure': {
		riskLevel: 'write',
		description: 'Find the structure of text messages.',
	},
	'textStructure.findStructure': {
		riskLevel: 'write',
		description: 'Find the structure of a text file.',
	},
	'textStructure.testGrokPattern': {
		riskLevel: 'write',
		description:
			'Test a Grok pattern (POST /_text_structure/test_grok_pattern).',
	},
	'transform.nodeStats.get': {
		riskLevel: 'read',
		description: 'Get node stats (GET /_transform/_node_stats).',
	},
	'transform.previewTransform': {
		riskLevel: 'read',
		description:
			'Preview a transform (POST /_transform/{transform_id}/_preview).',
	},
	'transform.scheduleNowTransform': {
		riskLevel: 'write',
		description: 'Schedule a transform to start now.',
	},
	'transform.transform.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a transform (DELETE /_transform/{transform_id}).',
	},
	'transform.transform.get': {
		riskLevel: 'read',
		description: 'Get transforms (GET /_transform/{transform_id}).',
	},
	'transform.transform.replace': {
		riskLevel: 'write',
		description: 'Create a transform (PUT /_transform/{transform_id}).',
	},
	'transform.transform.reset': {
		riskLevel: 'destructive',
		description: 'Reset a transform (POST /_transform/{transform_id}/_reset).',
	},
	'transform.transform.start': {
		riskLevel: 'destructive',
		description: 'Start a transform (POST /_transform/{transform_id}/_start).',
	},
	'transform.transform.stop': {
		riskLevel: 'destructive',
		description: 'Stop transforms (POST /_transform/{transform_id}/_stop).',
	},
	'transform.transform.update': {
		riskLevel: 'write',
		description:
			'Update a transform (POST /_transform/{transform_id}/_update).',
	},
	'transform.transformStats.get': {
		riskLevel: 'read',
		description: 'Get transform stats (GET /_transform/{transform_id}/_stats).',
	},
	'transform.upgradeMode.set': {
		riskLevel: 'write',
		description: 'Set upgrade_mode for transform indices.',
	},
	'transform.upgradeTransforms': {
		riskLevel: 'write',
		description: 'Upgrade all transforms.',
	},
	'watcher.ackWatch': {
		riskLevel: 'write',
		description: 'Acknowledge a watch (PUT /_watcher/watch/{watch_id}/_ack).',
	},
	'watcher.settings.get': {
		riskLevel: 'read',
		description: 'Get Watcher index settings.',
	},
	'watcher.settings.update': {
		riskLevel: 'write',
		description: 'Update Watcher index settings.',
	},
	'watcher.start': {
		riskLevel: 'destructive',
		description: 'Start the watch service.',
	},
	'watcher.stats': {
		riskLevel: 'read',
		description: 'Get Watcher statistics.',
	},
	'watcher.stop': {
		riskLevel: 'destructive',
		description: 'Stop the watch service.',
	},
	'watcher.watch.activate': {
		riskLevel: 'write',
		description: 'Activate a watch (PUT /_watcher/watch/{watch_id}/_activate).',
	},
	'watcher.watch.deactivate': {
		riskLevel: 'write',
		description:
			'Deactivate a watch (PUT /_watcher/watch/{watch_id}/_deactivate).',
	},
	'watcher.watch.execute': {
		riskLevel: 'destructive',
		description: 'Run a watch (PUT /_watcher/watch/{id}/_execute).',
	},
	'watcher.watches.query': {
		riskLevel: 'write',
		description: 'Query watches (POST /_watcher/_query/watches).',
	},
	'watches.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a watch (DELETE /_watcher/watch/{id}).',
	},
	'watches.get': {
		riskLevel: 'read',
		description: 'Get a watch (GET /_watcher/watch/{id}).',
	},
	'watches.replace': {
		riskLevel: 'destructive',
		description: 'Create or update a watch.',
	},
	'xpack.info': {
		riskLevel: 'read',
		description: 'Get information (GET /_xpack).',
	},
	'xpack.usage': {
		riskLevel: 'read',
		description: 'Get usage information.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof elasticsearchEndpointsNested
>;
