// Generated with endpoints/operation-types.ts from Sauce Labs' API reference:
// one entry per operation in saucelabs-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { saucelabsSchemaEntry } from './openapi-schema';
import { createSauceLabsOperation as op } from './operations';

export const saucelabsEndpointsNested = {
	activity: {
		getForOrganization: op('activity.getForOrganization'),
		getForTeams: op('activity.getForTeams'),
		getForUser: op('activity.getForUser'),
		listForUsers: op('activity.listForUsers'),
	},
	aiAuthoring: {
		artifacts: {
			download: op('aiAuthoring.artifacts.download'),
		},
		schedules: {
			create: op('aiAuthoring.schedules.create'),
			delete: op('aiAuthoring.schedules.delete'),
			get: op('aiAuthoring.schedules.get'),
			list: op('aiAuthoring.schedules.list'),
			update: op('aiAuthoring.schedules.update'),
		},
		testCases: {
			delete: op('aiAuthoring.testCases.delete'),
			generate: op('aiAuthoring.testCases.generate'),
			get: op('aiAuthoring.testCases.get'),
			getCode: op('aiAuthoring.testCases.getCode'),
			getGeneration: op('aiAuthoring.testCases.getGeneration'),
			getRun: op('aiAuthoring.testCases.getRun'),
			list: op('aiAuthoring.testCases.list'),
			listCodeTargets: op('aiAuthoring.testCases.listCodeTargets'),
			listRuns: op('aiAuthoring.testCases.listRuns'),
			listTags: op('aiAuthoring.testCases.listTags'),
			rename: op('aiAuthoring.testCases.rename'),
			run: op('aiAuthoring.testCases.run'),
		},
		testSuites: {
			create: op('aiAuthoring.testSuites.create'),
			delete: op('aiAuthoring.testSuites.delete'),
			get: op('aiAuthoring.testSuites.get'),
			list: op('aiAuthoring.testSuites.list'),
			run: op('aiAuthoring.testSuites.run'),
			update: op('aiAuthoring.testSuites.update'),
		},
		variables: {
			create: op('aiAuthoring.variables.create'),
			delete: op('aiAuthoring.variables.delete'),
			get: op('aiAuthoring.variables.get'),
			list: op('aiAuthoring.variables.list'),
			update: op('aiAuthoring.variables.update'),
		},
	},
	aiInsights: {
		ask: op('aiInsights.ask'),
	},
	analytics: {
		getBuildsAndTests: op('analytics.getBuildsAndTests'),
		getTestMetrics: op('analytics.getTestMetrics'),
		getTestTrends: op('analytics.getTestTrends'),
		listTests: op('analytics.listTests'),
	},
	builds: {
		get: op('builds.get'),
		getForJob: op('builds.getForJob'),
		list: op('builds.list'),
		listJobs: op('builds.listJobs'),
	},
	deviceAccess: {
		appium: {
			getServer: op('deviceAccess.appium.getServer'),
			listVersions: op('deviceAccess.appium.listVersions'),
			startServer: op('deviceAccess.appium.startServer'),
		},
		device: {
			applySettings: op('deviceAccess.device.applySettings'),
			getWebDriverAgentStatus: op(
				'deviceAccess.device.getWebDriverAgentStatus',
			),
			installApp: op('deviceAccess.device.installApp'),
			launchApp: op('deviceAccess.device.launchApp'),
			launchWebDriverAgent: op('deviceAccess.device.launchWebDriverAgent'),
			listAppInstallations: op('deviceAccess.device.listAppInstallations'),
			openUrl: op('deviceAccess.device.openUrl'),
			runShellCommand: op('deviceAccess.device.runShellCommand'),
			takeScreenshot: op('deviceAccess.device.takeScreenshot'),
			uninstallApp: op('deviceAccess.device.uninstallApp'),
		},
		devices: {
			list: op('deviceAccess.devices.list'),
			listStatus: op('deviceAccess.devices.listStatus'),
		},
		files: {
			list: op('deviceAccess.files.list'),
			pull: op('deviceAccess.files.pull'),
			push: op('deviceAccess.files.push'),
			remove: op('deviceAccess.files.remove'),
			stat: op('deviceAccess.files.stat'),
		},
		network: {
			listProfiles: op('deviceAccess.network.listProfiles'),
			resetConditions: op('deviceAccess.network.resetConditions'),
			setConditions: op('deviceAccess.network.setConditions'),
			setProfile: op('deviceAccess.network.setProfile'),
			startCapture: op('deviceAccess.network.startCapture'),
			stopCapture: op('deviceAccess.network.stopCapture'),
		},
		proxy: {
			delete: op('deviceAccess.proxy.delete'),
			get: op('deviceAccess.proxy.get'),
			post: op('deviceAccess.proxy.post'),
			put: op('deviceAccess.proxy.put'),
		},
		sessions: {
			close: op('deviceAccess.sessions.close'),
			create: op('deviceAccess.sessions.create'),
			endTest: op('deviceAccess.sessions.endTest'),
			get: op('deviceAccess.sessions.get'),
			list: op('deviceAccess.sessions.list'),
			listTests: op('deviceAccess.sessions.listTests'),
			startTest: op('deviceAccess.sessions.startTest'),
		},
	},
	identity: {
		get: op('identity.get'),
	},
	insights: {
		compareErrors: op('insights.compareErrors'),
		exportCoverageCsv: op('insights.exportCoverageCsv'),
		exportMaxConcurrencyCsv: op('insights.exportMaxConcurrencyCsv'),
		exportTestCasesCsv: op('insights.exportTestCasesCsv'),
		getBuildTestTrends: op('insights.getBuildTestTrends'),
		getCoverage: op('insights.getCoverage'),
		getErrorTrends: op('insights.getErrorTrends'),
		getFilters: op('insights.getFilters'),
		getMaxConcurrency: op('insights.getMaxConcurrency'),
		getStatusTrend: op('insights.getStatusTrend'),
		getTestCaseStats: op('insights.getTestCaseStats'),
		getTestTrends: op('insights.getTestTrends'),
		listErrors: op('insights.listErrors'),
		listTestCases: op('insights.listTestCases'),
		listTests: op('insights.listTests'),
	},
	insightsAll: {
		exportCoverageCsv: op('insightsAll.exportCoverageCsv'),
		getBuildTestTrends: op('insightsAll.getBuildTestTrends'),
		getCoverage: op('insightsAll.getCoverage'),
		getErrorTrends: op('insightsAll.getErrorTrends'),
		getFilters: op('insightsAll.getFilters'),
		getTestTrends: op('insightsAll.getTestTrends'),
		listTests: op('insightsAll.listTests'),
	},
	jobs: {
		delete: op('jobs.delete'),
		deleteAssets: op('jobs.deleteAssets'),
		downloadAsset: op('jobs.downloadAsset'),
		downloadScreenshots: op('jobs.downloadScreenshots'),
		get: op('jobs.get'),
		list: op('jobs.list'),
		listAssets: op('jobs.listAssets'),
		stop: op('jobs.stop'),
		update: op('jobs.update'),
	},
	performance: {
		acknowledgeRegimes: op('performance.acknowledgeRegimes'),
		discardOutliers: op('performance.discardOutliers'),
		get: op('performance.get'),
		getAssertions: op('performance.getAssertions'),
		getBaseline: op('performance.getBaseline'),
		getBaselineResets: op('performance.getBaselineResets'),
		getHistory: op('performance.getHistory'),
		getRegimes: op('performance.getRegimes'),
		list: op('performance.list'),
		listDiscarded: op('performance.listDiscarded'),
		resetBaseline: op('performance.resetBaseline'),
	},
	platform: {
		getAppiumEol: op('platform.getAppiumEol'),
		getStatus: op('platform.getStatus'),
		listPlatforms: op('platform.listPlatforms'),
	},
	privateDevices: {
		list: op('privateDevices.list'),
		setTeams: op('privateDevices.setTeams'),
		updateSettings: op('privateDevices.updateSettings'),
	},
	realDeviceJobs: {
		delete: op('realDeviceJobs.delete'),
		downloadAsset: op('realDeviceJobs.downloadAsset'),
		get: op('realDeviceJobs.get'),
		list: op('realDeviceJobs.list'),
		startNativeTest: op('realDeviceJobs.startNativeTest'),
		stop: op('realDeviceJobs.stop'),
		update: op('realDeviceJobs.update'),
	},
	realDevices: {
		get: op('realDevices.get'),
		list: op('realDevices.list'),
		listStatus: op('realDevices.listStatus'),
	},
	serviceAccounts: {
		create: op('serviceAccounts.create'),
		delete: op('serviceAccounts.delete'),
		get: op('serviceAccounts.get'),
		list: op('serviceAccounts.list'),
		resetAccessKey: op('serviceAccounts.resetAccessKey'),
		update: op('serviceAccounts.update'),
	},
	storage: {
		deleteFile: op('storage.deleteFile'),
		deleteGroup: op('storage.deleteGroup'),
		download: op('storage.download'),
		getGroupSettings: op('storage.getGroupSettings'),
		getIcon: op('storage.getIcon'),
		listFiles: op('storage.listFiles'),
		listGroups: op('storage.listGroups'),
		listProjects: op('storage.listProjects'),
		listTags: op('storage.listTags'),
		shareGroup: op('storage.shareGroup'),
		updateFile: op('storage.updateFile'),
		updateGroupSettings: op('storage.updateGroupSettings'),
		upload: op('storage.upload'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		listMembers: op('teams.listMembers'),
		replace: op('teams.replace'),
		resetAccessKeys: op('teams.resetAccessKeys'),
		update: op('teams.update'),
	},
	tunnels: {
		countJobs: op('tunnels.countJobs'),
		get: op('tunnels.get'),
		list: op('tunnels.list'),
		listVersions: op('tunnels.listVersions'),
		stop: op('tunnels.stop'),
	},
	usage: {
		getOrgConcurrency: op('usage.getOrgConcurrency'),
		getOrgVisualUsage: op('usage.getOrgVisualUsage'),
		getTeamsConcurrency: op('usage.getTeamsConcurrency'),
		getTeamsVisualUsage: op('usage.getTeamsVisualUsage'),
	},
	users: {
		activate: op('users.activate'),
		create: op('users.create'),
		deactivate: op('users.deactivate'),
		get: op('users.get'),
		getAccessKey: op('users.getAccessKey'),
		getActiveTeam: op('users.getActiveTeam'),
		getConcurrency: op('users.getConcurrency'),
		list: op('users.list'),
		listTeams: op('users.listTeams'),
		replace: op('users.replace'),
		resetAccessKey: op('users.resetAccessKey'),
		setMember: op('users.setMember'),
		setOrgAdmin: op('users.setOrgAdmin'),
		setTeamAdmin: op('users.setTeamAdmin'),
		setTeams: op('users.setTeams'),
		update: op('users.update'),
	},
	visual: {
		runGraphql: op('visual.runGraphql'),
	},
} as const;

export const saucelabsEndpointSchemas = {
	'activity.getForOrganization': saucelabsSchemaEntry(
		'activity.getForOrganization',
	),
	'activity.getForTeams': saucelabsSchemaEntry('activity.getForTeams'),
	'activity.getForUser': saucelabsSchemaEntry('activity.getForUser'),
	'activity.listForUsers': saucelabsSchemaEntry('activity.listForUsers'),
	'aiAuthoring.artifacts.download': saucelabsSchemaEntry(
		'aiAuthoring.artifacts.download',
	),
	'aiAuthoring.schedules.create': saucelabsSchemaEntry(
		'aiAuthoring.schedules.create',
	),
	'aiAuthoring.schedules.delete': saucelabsSchemaEntry(
		'aiAuthoring.schedules.delete',
	),
	'aiAuthoring.schedules.get': saucelabsSchemaEntry(
		'aiAuthoring.schedules.get',
	),
	'aiAuthoring.schedules.list': saucelabsSchemaEntry(
		'aiAuthoring.schedules.list',
	),
	'aiAuthoring.schedules.update': saucelabsSchemaEntry(
		'aiAuthoring.schedules.update',
	),
	'aiAuthoring.testCases.delete': saucelabsSchemaEntry(
		'aiAuthoring.testCases.delete',
	),
	'aiAuthoring.testCases.generate': saucelabsSchemaEntry(
		'aiAuthoring.testCases.generate',
	),
	'aiAuthoring.testCases.get': saucelabsSchemaEntry(
		'aiAuthoring.testCases.get',
	),
	'aiAuthoring.testCases.getCode': saucelabsSchemaEntry(
		'aiAuthoring.testCases.getCode',
	),
	'aiAuthoring.testCases.getGeneration': saucelabsSchemaEntry(
		'aiAuthoring.testCases.getGeneration',
	),
	'aiAuthoring.testCases.getRun': saucelabsSchemaEntry(
		'aiAuthoring.testCases.getRun',
	),
	'aiAuthoring.testCases.list': saucelabsSchemaEntry(
		'aiAuthoring.testCases.list',
	),
	'aiAuthoring.testCases.listCodeTargets': saucelabsSchemaEntry(
		'aiAuthoring.testCases.listCodeTargets',
	),
	'aiAuthoring.testCases.listRuns': saucelabsSchemaEntry(
		'aiAuthoring.testCases.listRuns',
	),
	'aiAuthoring.testCases.listTags': saucelabsSchemaEntry(
		'aiAuthoring.testCases.listTags',
	),
	'aiAuthoring.testCases.rename': saucelabsSchemaEntry(
		'aiAuthoring.testCases.rename',
	),
	'aiAuthoring.testCases.run': saucelabsSchemaEntry(
		'aiAuthoring.testCases.run',
	),
	'aiAuthoring.testSuites.create': saucelabsSchemaEntry(
		'aiAuthoring.testSuites.create',
	),
	'aiAuthoring.testSuites.delete': saucelabsSchemaEntry(
		'aiAuthoring.testSuites.delete',
	),
	'aiAuthoring.testSuites.get': saucelabsSchemaEntry(
		'aiAuthoring.testSuites.get',
	),
	'aiAuthoring.testSuites.list': saucelabsSchemaEntry(
		'aiAuthoring.testSuites.list',
	),
	'aiAuthoring.testSuites.run': saucelabsSchemaEntry(
		'aiAuthoring.testSuites.run',
	),
	'aiAuthoring.testSuites.update': saucelabsSchemaEntry(
		'aiAuthoring.testSuites.update',
	),
	'aiAuthoring.variables.create': saucelabsSchemaEntry(
		'aiAuthoring.variables.create',
	),
	'aiAuthoring.variables.delete': saucelabsSchemaEntry(
		'aiAuthoring.variables.delete',
	),
	'aiAuthoring.variables.get': saucelabsSchemaEntry(
		'aiAuthoring.variables.get',
	),
	'aiAuthoring.variables.list': saucelabsSchemaEntry(
		'aiAuthoring.variables.list',
	),
	'aiAuthoring.variables.update': saucelabsSchemaEntry(
		'aiAuthoring.variables.update',
	),
	'aiInsights.ask': saucelabsSchemaEntry('aiInsights.ask'),
	'analytics.getBuildsAndTests': saucelabsSchemaEntry(
		'analytics.getBuildsAndTests',
	),
	'analytics.getTestMetrics': saucelabsSchemaEntry('analytics.getTestMetrics'),
	'analytics.getTestTrends': saucelabsSchemaEntry('analytics.getTestTrends'),
	'analytics.listTests': saucelabsSchemaEntry('analytics.listTests'),
	'builds.get': saucelabsSchemaEntry('builds.get'),
	'builds.getForJob': saucelabsSchemaEntry('builds.getForJob'),
	'builds.list': saucelabsSchemaEntry('builds.list'),
	'builds.listJobs': saucelabsSchemaEntry('builds.listJobs'),
	'deviceAccess.appium.getServer': saucelabsSchemaEntry(
		'deviceAccess.appium.getServer',
	),
	'deviceAccess.appium.listVersions': saucelabsSchemaEntry(
		'deviceAccess.appium.listVersions',
	),
	'deviceAccess.appium.startServer': saucelabsSchemaEntry(
		'deviceAccess.appium.startServer',
	),
	'deviceAccess.device.applySettings': saucelabsSchemaEntry(
		'deviceAccess.device.applySettings',
	),
	'deviceAccess.device.getWebDriverAgentStatus': saucelabsSchemaEntry(
		'deviceAccess.device.getWebDriverAgentStatus',
	),
	'deviceAccess.device.installApp': saucelabsSchemaEntry(
		'deviceAccess.device.installApp',
	),
	'deviceAccess.device.launchApp': saucelabsSchemaEntry(
		'deviceAccess.device.launchApp',
	),
	'deviceAccess.device.launchWebDriverAgent': saucelabsSchemaEntry(
		'deviceAccess.device.launchWebDriverAgent',
	),
	'deviceAccess.device.listAppInstallations': saucelabsSchemaEntry(
		'deviceAccess.device.listAppInstallations',
	),
	'deviceAccess.device.openUrl': saucelabsSchemaEntry(
		'deviceAccess.device.openUrl',
	),
	'deviceAccess.device.runShellCommand': saucelabsSchemaEntry(
		'deviceAccess.device.runShellCommand',
	),
	'deviceAccess.device.takeScreenshot': saucelabsSchemaEntry(
		'deviceAccess.device.takeScreenshot',
	),
	'deviceAccess.device.uninstallApp': saucelabsSchemaEntry(
		'deviceAccess.device.uninstallApp',
	),
	'deviceAccess.devices.list': saucelabsSchemaEntry(
		'deviceAccess.devices.list',
	),
	'deviceAccess.devices.listStatus': saucelabsSchemaEntry(
		'deviceAccess.devices.listStatus',
	),
	'deviceAccess.files.list': saucelabsSchemaEntry('deviceAccess.files.list'),
	'deviceAccess.files.pull': saucelabsSchemaEntry('deviceAccess.files.pull'),
	'deviceAccess.files.push': saucelabsSchemaEntry('deviceAccess.files.push'),
	'deviceAccess.files.remove': saucelabsSchemaEntry(
		'deviceAccess.files.remove',
	),
	'deviceAccess.files.stat': saucelabsSchemaEntry('deviceAccess.files.stat'),
	'deviceAccess.network.listProfiles': saucelabsSchemaEntry(
		'deviceAccess.network.listProfiles',
	),
	'deviceAccess.network.resetConditions': saucelabsSchemaEntry(
		'deviceAccess.network.resetConditions',
	),
	'deviceAccess.network.setConditions': saucelabsSchemaEntry(
		'deviceAccess.network.setConditions',
	),
	'deviceAccess.network.setProfile': saucelabsSchemaEntry(
		'deviceAccess.network.setProfile',
	),
	'deviceAccess.network.startCapture': saucelabsSchemaEntry(
		'deviceAccess.network.startCapture',
	),
	'deviceAccess.network.stopCapture': saucelabsSchemaEntry(
		'deviceAccess.network.stopCapture',
	),
	'deviceAccess.proxy.delete': saucelabsSchemaEntry(
		'deviceAccess.proxy.delete',
	),
	'deviceAccess.proxy.get': saucelabsSchemaEntry('deviceAccess.proxy.get'),
	'deviceAccess.proxy.post': saucelabsSchemaEntry('deviceAccess.proxy.post'),
	'deviceAccess.proxy.put': saucelabsSchemaEntry('deviceAccess.proxy.put'),
	'deviceAccess.sessions.close': saucelabsSchemaEntry(
		'deviceAccess.sessions.close',
	),
	'deviceAccess.sessions.create': saucelabsSchemaEntry(
		'deviceAccess.sessions.create',
	),
	'deviceAccess.sessions.endTest': saucelabsSchemaEntry(
		'deviceAccess.sessions.endTest',
	),
	'deviceAccess.sessions.get': saucelabsSchemaEntry(
		'deviceAccess.sessions.get',
	),
	'deviceAccess.sessions.list': saucelabsSchemaEntry(
		'deviceAccess.sessions.list',
	),
	'deviceAccess.sessions.listTests': saucelabsSchemaEntry(
		'deviceAccess.sessions.listTests',
	),
	'deviceAccess.sessions.startTest': saucelabsSchemaEntry(
		'deviceAccess.sessions.startTest',
	),
	'identity.get': saucelabsSchemaEntry('identity.get'),
	'insights.compareErrors': saucelabsSchemaEntry('insights.compareErrors'),
	'insights.exportCoverageCsv': saucelabsSchemaEntry(
		'insights.exportCoverageCsv',
	),
	'insights.exportMaxConcurrencyCsv': saucelabsSchemaEntry(
		'insights.exportMaxConcurrencyCsv',
	),
	'insights.exportTestCasesCsv': saucelabsSchemaEntry(
		'insights.exportTestCasesCsv',
	),
	'insights.getBuildTestTrends': saucelabsSchemaEntry(
		'insights.getBuildTestTrends',
	),
	'insights.getCoverage': saucelabsSchemaEntry('insights.getCoverage'),
	'insights.getErrorTrends': saucelabsSchemaEntry('insights.getErrorTrends'),
	'insights.getFilters': saucelabsSchemaEntry('insights.getFilters'),
	'insights.getMaxConcurrency': saucelabsSchemaEntry(
		'insights.getMaxConcurrency',
	),
	'insights.getStatusTrend': saucelabsSchemaEntry('insights.getStatusTrend'),
	'insights.getTestCaseStats': saucelabsSchemaEntry(
		'insights.getTestCaseStats',
	),
	'insights.getTestTrends': saucelabsSchemaEntry('insights.getTestTrends'),
	'insights.listErrors': saucelabsSchemaEntry('insights.listErrors'),
	'insights.listTestCases': saucelabsSchemaEntry('insights.listTestCases'),
	'insights.listTests': saucelabsSchemaEntry('insights.listTests'),
	'insightsAll.exportCoverageCsv': saucelabsSchemaEntry(
		'insightsAll.exportCoverageCsv',
	),
	'insightsAll.getBuildTestTrends': saucelabsSchemaEntry(
		'insightsAll.getBuildTestTrends',
	),
	'insightsAll.getCoverage': saucelabsSchemaEntry('insightsAll.getCoverage'),
	'insightsAll.getErrorTrends': saucelabsSchemaEntry(
		'insightsAll.getErrorTrends',
	),
	'insightsAll.getFilters': saucelabsSchemaEntry('insightsAll.getFilters'),
	'insightsAll.getTestTrends': saucelabsSchemaEntry(
		'insightsAll.getTestTrends',
	),
	'insightsAll.listTests': saucelabsSchemaEntry('insightsAll.listTests'),
	'jobs.delete': saucelabsSchemaEntry('jobs.delete'),
	'jobs.deleteAssets': saucelabsSchemaEntry('jobs.deleteAssets'),
	'jobs.downloadAsset': saucelabsSchemaEntry('jobs.downloadAsset'),
	'jobs.downloadScreenshots': saucelabsSchemaEntry('jobs.downloadScreenshots'),
	'jobs.get': saucelabsSchemaEntry('jobs.get'),
	'jobs.list': saucelabsSchemaEntry('jobs.list'),
	'jobs.listAssets': saucelabsSchemaEntry('jobs.listAssets'),
	'jobs.stop': saucelabsSchemaEntry('jobs.stop'),
	'jobs.update': saucelabsSchemaEntry('jobs.update'),
	'performance.acknowledgeRegimes': saucelabsSchemaEntry(
		'performance.acknowledgeRegimes',
	),
	'performance.discardOutliers': saucelabsSchemaEntry(
		'performance.discardOutliers',
	),
	'performance.get': saucelabsSchemaEntry('performance.get'),
	'performance.getAssertions': saucelabsSchemaEntry(
		'performance.getAssertions',
	),
	'performance.getBaseline': saucelabsSchemaEntry('performance.getBaseline'),
	'performance.getBaselineResets': saucelabsSchemaEntry(
		'performance.getBaselineResets',
	),
	'performance.getHistory': saucelabsSchemaEntry('performance.getHistory'),
	'performance.getRegimes': saucelabsSchemaEntry('performance.getRegimes'),
	'performance.list': saucelabsSchemaEntry('performance.list'),
	'performance.listDiscarded': saucelabsSchemaEntry(
		'performance.listDiscarded',
	),
	'performance.resetBaseline': saucelabsSchemaEntry(
		'performance.resetBaseline',
	),
	'platform.getAppiumEol': saucelabsSchemaEntry('platform.getAppiumEol'),
	'platform.getStatus': saucelabsSchemaEntry('platform.getStatus'),
	'platform.listPlatforms': saucelabsSchemaEntry('platform.listPlatforms'),
	'privateDevices.list': saucelabsSchemaEntry('privateDevices.list'),
	'privateDevices.setTeams': saucelabsSchemaEntry('privateDevices.setTeams'),
	'privateDevices.updateSettings': saucelabsSchemaEntry(
		'privateDevices.updateSettings',
	),
	'realDeviceJobs.delete': saucelabsSchemaEntry('realDeviceJobs.delete'),
	'realDeviceJobs.downloadAsset': saucelabsSchemaEntry(
		'realDeviceJobs.downloadAsset',
	),
	'realDeviceJobs.get': saucelabsSchemaEntry('realDeviceJobs.get'),
	'realDeviceJobs.list': saucelabsSchemaEntry('realDeviceJobs.list'),
	'realDeviceJobs.startNativeTest': saucelabsSchemaEntry(
		'realDeviceJobs.startNativeTest',
	),
	'realDeviceJobs.stop': saucelabsSchemaEntry('realDeviceJobs.stop'),
	'realDeviceJobs.update': saucelabsSchemaEntry('realDeviceJobs.update'),
	'realDevices.get': saucelabsSchemaEntry('realDevices.get'),
	'realDevices.list': saucelabsSchemaEntry('realDevices.list'),
	'realDevices.listStatus': saucelabsSchemaEntry('realDevices.listStatus'),
	'serviceAccounts.create': saucelabsSchemaEntry('serviceAccounts.create'),
	'serviceAccounts.delete': saucelabsSchemaEntry('serviceAccounts.delete'),
	'serviceAccounts.get': saucelabsSchemaEntry('serviceAccounts.get'),
	'serviceAccounts.list': saucelabsSchemaEntry('serviceAccounts.list'),
	'serviceAccounts.resetAccessKey': saucelabsSchemaEntry(
		'serviceAccounts.resetAccessKey',
	),
	'serviceAccounts.update': saucelabsSchemaEntry('serviceAccounts.update'),
	'storage.deleteFile': saucelabsSchemaEntry('storage.deleteFile'),
	'storage.deleteGroup': saucelabsSchemaEntry('storage.deleteGroup'),
	'storage.download': saucelabsSchemaEntry('storage.download'),
	'storage.getGroupSettings': saucelabsSchemaEntry('storage.getGroupSettings'),
	'storage.getIcon': saucelabsSchemaEntry('storage.getIcon'),
	'storage.listFiles': saucelabsSchemaEntry('storage.listFiles'),
	'storage.listGroups': saucelabsSchemaEntry('storage.listGroups'),
	'storage.listProjects': saucelabsSchemaEntry('storage.listProjects'),
	'storage.listTags': saucelabsSchemaEntry('storage.listTags'),
	'storage.shareGroup': saucelabsSchemaEntry('storage.shareGroup'),
	'storage.updateFile': saucelabsSchemaEntry('storage.updateFile'),
	'storage.updateGroupSettings': saucelabsSchemaEntry(
		'storage.updateGroupSettings',
	),
	'storage.upload': saucelabsSchemaEntry('storage.upload'),
	'teams.create': saucelabsSchemaEntry('teams.create'),
	'teams.delete': saucelabsSchemaEntry('teams.delete'),
	'teams.get': saucelabsSchemaEntry('teams.get'),
	'teams.list': saucelabsSchemaEntry('teams.list'),
	'teams.listMembers': saucelabsSchemaEntry('teams.listMembers'),
	'teams.replace': saucelabsSchemaEntry('teams.replace'),
	'teams.resetAccessKeys': saucelabsSchemaEntry('teams.resetAccessKeys'),
	'teams.update': saucelabsSchemaEntry('teams.update'),
	'tunnels.countJobs': saucelabsSchemaEntry('tunnels.countJobs'),
	'tunnels.get': saucelabsSchemaEntry('tunnels.get'),
	'tunnels.list': saucelabsSchemaEntry('tunnels.list'),
	'tunnels.listVersions': saucelabsSchemaEntry('tunnels.listVersions'),
	'tunnels.stop': saucelabsSchemaEntry('tunnels.stop'),
	'usage.getOrgConcurrency': saucelabsSchemaEntry('usage.getOrgConcurrency'),
	'usage.getOrgVisualUsage': saucelabsSchemaEntry('usage.getOrgVisualUsage'),
	'usage.getTeamsConcurrency': saucelabsSchemaEntry(
		'usage.getTeamsConcurrency',
	),
	'usage.getTeamsVisualUsage': saucelabsSchemaEntry(
		'usage.getTeamsVisualUsage',
	),
	'users.activate': saucelabsSchemaEntry('users.activate'),
	'users.create': saucelabsSchemaEntry('users.create'),
	'users.deactivate': saucelabsSchemaEntry('users.deactivate'),
	'users.get': saucelabsSchemaEntry('users.get'),
	'users.getAccessKey': saucelabsSchemaEntry('users.getAccessKey'),
	'users.getActiveTeam': saucelabsSchemaEntry('users.getActiveTeam'),
	'users.getConcurrency': saucelabsSchemaEntry('users.getConcurrency'),
	'users.list': saucelabsSchemaEntry('users.list'),
	'users.listTeams': saucelabsSchemaEntry('users.listTeams'),
	'users.replace': saucelabsSchemaEntry('users.replace'),
	'users.resetAccessKey': saucelabsSchemaEntry('users.resetAccessKey'),
	'users.setMember': saucelabsSchemaEntry('users.setMember'),
	'users.setOrgAdmin': saucelabsSchemaEntry('users.setOrgAdmin'),
	'users.setTeamAdmin': saucelabsSchemaEntry('users.setTeamAdmin'),
	'users.setTeams': saucelabsSchemaEntry('users.setTeams'),
	'users.update': saucelabsSchemaEntry('users.update'),
	'visual.runGraphql': saucelabsSchemaEntry('visual.runGraphql'),
} satisfies RequiredPluginEndpointSchemas<typeof saucelabsEndpointsNested>;

export const saucelabsEndpointMeta = {
	'activity.getForOrganization': {
		riskLevel: 'read',
		description:
			'Returns daily statistics for your whole organization: test results (passed, failed, errored, completed) and concurrency used.',
	},
	'activity.getForTeams': {
		riskLevel: 'read',
		description:
			'Returns daily statistics per team: test results (passed, failed, errored, completed) and concurrency used. id narrows it to one team.',
	},
	'activity.getForUser': {
		riskLevel: 'read',
		description:
			'Return daily statistics about test results and concurrency usage for the specified user_id.',
	},
	'activity.listForUsers': {
		riskLevel: 'read',
		description:
			'Returns daily statistics for the users of your organization: test results (passed, failed, errored, completed) and concurrency used. users narrows it to some user ids.',
	},
	'aiAuthoring.artifacts.download': {
		riskLevel: 'read',
		description:
			'Downloads a stored artifact (e.g. screenshot) by its UUID. Supports both dashed and dashless UUID formats.',
	},
	'aiAuthoring.schedules.create': {
		riskLevel: 'destructive',
		description:
			'Creates a schedule that runs test suites of AI-authored tests: name, settings (cron, timezone, the user it runs as, optional start, end and run limit), testSuiteIds and stateName (active or paused). Each run uses test minutes.',
	},
	'aiAuthoring.schedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a test schedule; runs it already started keep going.',
	},
	'aiAuthoring.schedules.get': {
		riskLevel: 'read',
		description:
			'Returns a test schedule: name, cron and timezone, its test suites, state, and who created and last changed it.',
	},
	'aiAuthoring.schedules.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of test schedules. Supports filtering by IDs, search term, date range, user, team, and test suite IDs.',
	},
	'aiAuthoring.schedules.update': {
		riskLevel: 'destructive',
		description:
			'Changes a test schedule: name, settings, its test suites (testSuiteIds replaces them; addTestSuiteIds and removeTestSuiteIds change them) or stateName (active or paused). An active schedule runs tests, which use test minutes.',
	},
	'aiAuthoring.testCases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an AI-authored test case and its revisions.',
	},
	'aiAuthoring.testCases.generate': {
		riskLevel: 'destructive',
		description:
			'Kicks off an asynchronous test case generation task. Use the returned `taskId` to poll for status via `GET /testcases/generate/{taskId}`.',
	},
	'aiAuthoring.testCases.get': {
		riskLevel: 'read',
		description:
			'Returns an AI-authored test case: name, tags, test suite, run settings (target browser or device, test URL, tunnel), its revisions and who created and last changed it.',
	},
	'aiAuthoring.testCases.getCode': {
		riskLevel: 'read',
		description:
			'Returns source code in the requested target language/framework for the latest revision of a saved test case. Idempotent — no database write.',
	},
	'aiAuthoring.testCases.getGeneration': {
		riskLevel: 'read',
		description:
			'Returns the current status of an asynchronous generation task. While in progress, includes the test steps and AI reasoning captured so far (partial; updates as the task runs). On completion, includes the generated test case id (fetch the full test case for its final steps and reasoning). On failure, includes the underlying task error along with the steps and reasoning captured before it failed. Polling: poll every 2-3 seconds while the task is `QUEUED` or `IN_PROGRESS`, and stop once the status is terminal (`COMPLETED` or `FAILED`).',
	},
	'aiAuthoring.testCases.getRun': {
		riskLevel: 'read',
		description:
			'Returns one run of an AI-authored test case: its build, the Sauce Labs jobs it started, who ran it and when.',
	},
	'aiAuthoring.testCases.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of test cases. Supports filtering by search term, date range, user, team, and test suite.',
	},
	'aiAuthoring.testCases.listCodeTargets': {
		riskLevel: 'read',
		description:
			'Returns target name strings valid for the test case platform. Pass one of these to the `target` query parameter on `GET /testcases/{id}/code`.',
	},
	'aiAuthoring.testCases.listRuns': {
		riskLevel: 'read',
		description:
			'Lists the runs of an AI-authored test case, newest first, filtered by period, user or team; pages with skip and limit.',
	},
	'aiAuthoring.testCases.listTags': {
		riskLevel: 'read',
		description:
			'Returns every distinct tag currently assigned to any test case in the caller organization. Use it to populate tag pickers or as autocomplete data for the `tags` filter on `GET /testcases`.',
	},
	'aiAuthoring.testCases.rename': {
		riskLevel: 'write',
		description: 'Renames an AI-authored test case and returns it.',
	},
	'aiAuthoring.testCases.run': {
		riskLevel: 'destructive',
		description:
			'Starts a test case run. Optionally target a specific revision by appending `/{revisionId}` to the path.',
	},
	'aiAuthoring.testSuites.create': {
		riskLevel: 'write',
		description:
			'Creates a test suite for AI-authored test cases: name, tags and the ids of test cases to put in it.',
	},
	'aiAuthoring.testSuites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a test suite; deleteTestCases true deletes its test cases too, otherwise they stay without a suite.',
	},
	'aiAuthoring.testSuites.get': {
		riskLevel: 'read',
		description:
			'Returns a test suite of AI-authored test cases: name, tags, how many test cases it holds, and who created and last changed it.',
	},
	'aiAuthoring.testSuites.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of test suites. Supports filtering by IDs, search term, date range, user, and team.',
	},
	'aiAuthoring.testSuites.run': {
		riskLevel: 'destructive',
		description:
			'Queues a run of every test case in a test suite; buildName names the build the runs go to. Runs use test minutes.',
	},
	'aiAuthoring.testSuites.update': {
		riskLevel: 'write',
		description:
			'Changes a test suite: name, tags, and its test cases (testCases replaces the list; addTestCases and removeTestCases change it).',
	},
	'aiAuthoring.variables.create': {
		riskLevel: 'destructive',
		description:
			'Creates a variable for AI-authored tests at a scope (org, team, testSuite with testSuiteId, or testCase with testCaseId): name, value, description and isSecret. Its value is a credential when isSecret is true, so this is rated destructive.',
	},
	'aiAuthoring.variables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'If the variable is a secret, the secret row is cascaded in the same transaction. Requires `expectedLastUpdate` (echo the value from the prior GET) to detect concurrent edits; returns 412 on mismatch. Deletion is only permitted from the team that owns the variable.',
	},
	'aiAuthoring.variables.get': {
		riskLevel: 'read',
		description:
			'Returns a variable of AI-authored tests: name, scope (org, team, testSuite or testCase), description and value. A secret variable comes back without its value.',
	},
	'aiAuthoring.variables.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of variables. Secret values are masked (the `value` field is absent for secrets).',
	},
	'aiAuthoring.variables.update': {
		riskLevel: 'destructive',
		description:
			"Changes a variable's name, description, value or isSecret. Needs expectedLastUpdate (the lastUpdate value from aiAuthoring.variables.get) and answers 412 when the variable changed since. Values can be credentials, so this is rated destructive.",
	},
	'aiInsights.ask': {
		riskLevel: 'read',
		description:
			'Ask a question about your test data in plain language. Get the AI for Insights answer back in one response, without opening the Sauce Labs UI. Use it to: - Post a root cause summary to your team channel when a pipeline job fails. - Check whether a build is stable enough to ship before a release. - Explain the failing tests on a pull request. - Feed a weekly quality summary into an internal dashboard. This call requires a Sauce AI for Insights entitlement. Each request is one question and one answer. Follow-up questions and conversation history are not supported yet. Answers are returned as text. Charts are not included. Complex questions can take some time to answer. Increase your client timeout if you see issues.',
	},
	'analytics.getBuildsAndTests': {
		riskLevel: 'read',
		description:
			'Return the set of all tests run in the specified period, grouped by whether each test was part of a build or not.',
	},
	'analytics.getTestMetrics': {
		riskLevel: 'read',
		description:
			'Return an aggregate of metric values for runs of a specified test during the specified period.',
	},
	'analytics.getTestTrends': {
		riskLevel: 'read',
		description:
			'Return a set of data "buckets" representing tests that were run in each time interval defined by the request parameters.',
	},
	'analytics.listTests': {
		riskLevel: 'read',
		description:
			'Returns test runs that match the filters (status, build, name, error, owner), newest first unless descending is false. start and end, or time_range, set the period; size sets how many come back.',
	},
	'builds.get': {
		riskLevel: 'read',
		description:
			'Returns a build by id: name, status, owner, start and end times and job counts per status. build_source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices).',
	},
	'builds.getForJob': {
		riskLevel: 'read',
		description:
			'Returns the build a job belongs to, from the job id. build_source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices).',
	},
	'builds.list': {
		riskLevel: 'read',
		description:
			'Queries the requesting account and returns a summary of each build matching the query, including the `ID` value, which may be a required parameter of other API calls related to a specific build. You can narrow the results of your query using any of the optional filtering parameters.',
	},
	'builds.listJobs': {
		riskLevel: 'read',
		description:
			'Returns information about all jobs associated with the specified build. You can limit which jobs are returned using any of the optional filtering parameters.',
	},
	'deviceAccess.appium.getServer': {
		riskLevel: 'read',
		description:
			'Returns the current status of the hosted Appium server for this session, including the server URL and version. Use this to check if the Appium server is running and to retrieve the endpoint URL for connecting your Appium client.',
	},
	'deviceAccess.appium.listVersions': {
		riskLevel: 'read',
		description:
			'Returns all Appium versions currently available for use on Real Devices, sorted by end-of-life date (latest EOL first). Versions with no scheduled EOL appear at the end of the list.',
	},
	'deviceAccess.appium.startServer': {
		riskLevel: 'write',
		description:
			'Starts a hosted Appium server co-located with the device. Once started, the response includes the Appium server URL that you can use with any Appium client. Optionally specify an Appium version — use listAppiumVersions to see available versions. If omitted, the platform default version is used.',
	},
	'deviceAccess.device.applySettings': {
		riskLevel: 'write',
		description:
			'Changes device settings such as orientation, locale, or animations during an active session. The request body must contain at least one of the properties below. Note: Some settings are OS-specific. Please review the parameter descriptions for details.',
	},
	'deviceAccess.device.getWebDriverAgentStatus': {
		riskLevel: 'read',
		description:
			'Returns the current state of WebDriverAgent on the device. The state can be PENDING, LAUNCHING, RUNNING, or ERROR. When RUNNING, the response includes the device port and host port for connecting automation tools. Use this to poll after calling launchWebDriverAgent to confirm WDA is ready.',
	},
	'deviceAccess.device.installApp': {
		riskLevel: 'write',
		description:
			'Install an app on the device. The installation will take place in the background. Use listAppInstallations to query for status.',
	},
	'deviceAccess.device.launchApp': {
		riskLevel: 'write',
		description:
			"Launches an installed app on the device. For iOS, provide the bundleId (e.g., 'com.apple.mobilesafari'). For Android, provide the packageName and optionally the activityName for the main activity. The app must already be installed on the device — use installApp first if needed.",
	},
	'deviceAccess.device.launchWebDriverAgent': {
		riskLevel: 'write',
		description:
			'Launches WebDriverAgent (WDA) on an iOS device. WDA enables Appium-based automation by providing a WebDriver-compatible interface to the device. Please use the installApp endpoint to provide your own WDA binary and use getWebDriverAgentStatus to check if WDA is running. After launching, you can interact with the newly installed WDA using the HTTP Proxy endpoints provided by this API.',
	},
	'deviceAccess.device.listAppInstallations': {
		riskLevel: 'read',
		description:
			'Returns the status of all app installations for this session. Each entry includes an installationId, the app reference, and a status (PENDING, FINISHED, or ERROR). Use this to poll for installation completion after calling installApp, since app installation runs in the background.',
	},
	'deviceAccess.device.openUrl': {
		riskLevel: 'write',
		description:
			'Opens a URL or deeplink based on the URL scheme. iOS supports deeplinking; Android opens all URLs in Chrome.',
	},
	'deviceAccess.device.runShellCommand': {
		riskLevel: 'destructive',
		description:
			"Runs an adb shell command on the device and returns stdout. This command is not available for iOS devices. The adbShellCommand should be the shell command without the 'adb shell' prefix (e.g., 'ls /' not 'adb shell ls /'). Use for checking device properties, listing packages, granting permissions, or any operation available through adb. On a private device any adb shell command runs. On a public device, which is shared infrastructure, commands are restricted to an allowlist and anything outside it comes back as a `400`. The allowlist is published in the mobile FAQ (https://docs.saucelabs.com/mobile-apps/mobile-faq/#im-encountering-errors-when-executing-adb-shell-commands-what-could-be-the-issue).",
	},
	'deviceAccess.device.takeScreenshot': {
		riskLevel: 'read',
		description:
			'Takes a screenshot of a real device in an open Real Device Access session and returns it as a PNG file.',
	},
	'deviceAccess.device.uninstallApp': {
		riskLevel: 'destructive',
		description:
			'Removes an installed app from the device. Requires either a bundleId for iOS or a packageName for Android, but not both. The request body must contain exactly one of these identifiers.',
	},
	'deviceAccess.devices.list': {
		riskLevel: 'read',
		description:
			"List our catalog of devices available for AccessAPI usage. Use this endpoint to retrieve 'device descriptors'.",
	},
	'deviceAccess.devices.listStatus': {
		riskLevel: 'read',
		description:
			'Lists the current status of all devices. For private devices, additional details are available, including the precise state and current user. The delay of this state is < 1s.',
	},
	'deviceAccess.files.list': {
		riskLevel: 'read',
		description:
			'Lists the files and directories at a path on a real device in an open Real Device Access session.',
	},
	'deviceAccess.files.pull': {
		riskLevel: 'read',
		description:
			'Downloads a file from a real device in an open Real Device Access session.',
	},
	'deviceAccess.files.push': {
		riskLevel: 'write',
		description:
			'Uploads a file to the specified destination path on the device storage. Format: Multipart Form Data.',
	},
	'deviceAccess.files.remove': {
		riskLevel: 'destructive',
		description:
			'Deletes a file from a real device in an open Real Device Access session.',
	},
	'deviceAccess.files.stat': {
		riskLevel: 'read',
		description:
			'Returns metadata about a specific file or directory on the device storage, including its path, size, and whether it is a directory.',
	},
	'deviceAccess.network.listProfiles': {
		riskLevel: 'read',
		description:
			'Returns the list of predefined network profiles that can be applied to the device session.',
	},
	'deviceAccess.network.resetConditions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes all network throttling from the device session, restoring normal network connectivity. This resets conditions regardless of whether they were set via a predefined profile or custom conditions, since profiles are mapped to conditions internally.',
	},
	'deviceAccess.network.setConditions': {
		riskLevel: 'write',
		description:
			'Applies custom network conditions to the device session. Only specified parameters will be conditioned. The applied network conditions are returned in the response.',
	},
	'deviceAccess.network.setProfile': {
		riskLevel: 'write',
		description:
			'Applies a predefined network profile (e.g. `2G`, `4G-fast`) to the device session. Profiles are mapped to network conditions internally—the resolved conditions are returned in the response. Use `DELETE /sessions/{sessionId}/network/condition` to reset.',
	},
	'deviceAccess.network.startCapture': {
		riskLevel: 'write',
		description:
			'Starts capturing the network traffic of a real device in an open Real Device Access session; the capture is attached to the test.',
	},
	'deviceAccess.network.stopCapture': {
		riskLevel: 'write',
		description:
			'Stops the ongoing system-wide network traffic capture for the device session. Returns HTTP 204.',
	},
	'deviceAccess.proxy.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sends a DELETE request through the proxy on a real device in an open Real Device Access session, to targetHost:targetPort/targetPath as the device sees them (localhost is the device itself), and returns the answer. targetPath keeps its slashes; a query string in it is sent encoded, so give a path without one.',
	},
	'deviceAccess.proxy.get': {
		riskLevel: 'read',
		description:
			'Sends a GET request through the proxy on a real device in an open Real Device Access session, to targetHost:targetPort/targetPath as the device sees them (localhost is the device itself), and returns the answer. targetPath keeps its slashes; a query string in it is sent encoded, so give a path without one.',
	},
	'deviceAccess.proxy.post': {
		riskLevel: 'destructive',
		description:
			'Sends a POST request without a body through the proxy on a real device in an open Real Device Access session, to targetHost:targetPort/targetPath as the device sees them (localhost is the device itself), and returns the answer. targetPath keeps its slashes; a query string in it is sent encoded, so give a path without one. The target can change anything it serves, so this is rated destructive.',
	},
	'deviceAccess.proxy.put': {
		riskLevel: 'destructive',
		description:
			'Sends a PUT request without a body through the proxy on a real device in an open Real Device Access session, to targetHost:targetPort/targetPath as the device sees them (localhost is the device itself), and returns the answer. targetPath keeps its slashes; a query string in it is sent encoded, so give a path without one. The target can change anything it serves, so this is rated destructive.',
	},
	'deviceAccess.sessions.close': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Closes an active device session and releases the device back to the pool. The session transitions to CLOSING state and then CLOSED. For private devices, set rebootDevice to true to reboot the device after release. Once closed, the session cannot be reused — create a new session to continue testing.',
	},
	'deviceAccess.sessions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new device session. The session runs on a private device or on a public device from the shared Sauce Labs cloud, depending on which devices match your query.',
	},
	'deviceAccess.sessions.endTest': {
		riskLevel: 'write',
		description:
			'Ends the test that is currently active on the session and reports its result. Any artifact recordings started by `startTest` are stopped and collected. Collection happens asynchronously, so the artifacts appear on the test shortly after the call returns. Once the test is ended, the session is free to start the next one. The session itself stays active; closing the session while a test is running ends that test automatically. The request body is optional. Omit it, or omit `status`, and the test is stored without a pass/fail result.',
	},
	'deviceAccess.sessions.get': {
		riskLevel: 'read',
		description:
			'Returns full session metadata including device info (name, OS, version), session state (PENDING, ACTIVE, CLOSING, CLOSED), WebSocket URLs for I/O and companion channels, and the live view URL. Use the session state to determine if the device is ready for interaction. The response includes links to related resources like the device descriptor.',
	},
	'deviceAccess.sessions.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of device sessions, including pending, active and recently closed sessions.',
	},
	'deviceAccess.sessions.listTests': {
		riskLevel: 'read',
		description:
			'Returns every test created on the session, oldest first. Every entry also carries two links: `self` points at the test on the jobs API (where the pass/fail result lives), and `uiViewUrl` opens the test details page in the Sauce Labs UI.',
	},
	'deviceAccess.sessions.startTest': {
		riskLevel: 'write',
		description:
			"Starts a new test on the session. From this point on we start recording what happens on the device. This lets you mark the start of a test that you are executing on the device. Afterwards you define whether the test passed or failed, and you review it on the Test Results page in the Sauce Labs UI, just like any other job you ran on Sauce Labs. The response contains the `jobId`. Use the links returned by `getTests` to fetch the report through the 'jobs' API (https://docs.saucelabs.com/dev/api/rdc/#jobs). Only one test can be active on a session at a time — call `endTest` to finish the current test before starting the next one. If you created the session with `autoStartTest`, a test is already running on it, so end that one first or this call comes back as a `409`. A session can hold at most 500 tests.",
	},
	'identity.get': {
		riskLevel: 'read',
		description:
			'Returns who the credentials belong to: the account id (usr_ for a user, sa_ for a service account), username, organization id and how the call authenticated. Use it to check the stored username and access key.',
	},
	'insights.compareErrors': {
		riskLevel: 'read',
		description:
			'Compares error counts in a period with the period before it, per error message. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.exportCoverageCsv': {
		riskLevel: 'read',
		description:
			'Return information about tests coverage for the specified `coverage_field` in a CSV format.',
	},
	'insights.exportMaxConcurrencyCsv': {
		riskLevel: 'read',
		description:
			'Returns the highest concurrency used per day between start_date and end_date as CSV text. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.exportTestCasesCsv': {
		riskLevel: 'read',
		description:
			'Returns the test case list (runs grouped by test name, with pass, fail and error counts) as CSV text. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.getBuildTestTrends': {
		riskLevel: 'read',
		description:
			'Return information about builds and tests run included in the build. Also, it provides information about tests without build names.',
	},
	'insights.getCoverage': {
		riskLevel: 'read',
		description:
			'Returns how many tests ran per value of coverage_field (browser, os, device, ...) in a period, with pass and fail counts. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.getErrorTrends': {
		riskLevel: 'read',
		description:
			'Returns error statistics for tests run in a period: how often each error occurred per interval. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.getFilters': {
		riskLevel: 'read',
		description:
			'Returns the values the insights filters can take for the tests in a period (browsers, builds, devices, operating systems, tags, users), with how many tests have each. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.getMaxConcurrency': {
		riskLevel: 'read',
		description:
			'Returns the highest concurrency used per day between start_date and end_date. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.getStatusTrend': {
		riskLevel: 'read',
		description:
			'Returns a histogram of test results per period (groupby: day, week or month) between start and end. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.getTestCaseStats': {
		riskLevel: 'read',
		description:
			'Returns totals over all test cases in a period: how many passed, failed, errored and the share of each. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.getTestTrends': {
		riskLevel: 'read',
		description:
			'Return an array of buckets with aggregations, such as number of tests run on a specific browser or device.',
	},
	'insights.listErrors': {
		riskLevel: 'read',
		description:
			'Lists the error messages of tests run in a period, each with how many times it occurred, filtered by build, device, operating system, user or team. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.listTestCases': {
		riskLevel: 'read',
		description:
			'Lists test cases (runs grouped by test name) with pass, fail and error counts, pass rate and average duration; pages with limit and offset. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insights.listTests': {
		riskLevel: 'read',
		description:
			'Lists tests run in a period with their details (name, status, browser or device, build, duration, error), filtered and sorted; pages with limit and offset. source is vdc (virtual devices: desktop and mobile browsers, emulators, simulators) or rdc (real devices). org_id is your organization id (identity.get returns it).',
	},
	'insightsAll.exportCoverageCsv': {
		riskLevel: 'read',
		description:
			'Return information from all sources about test coverage for the specified `coverage_field` in a CSV format.',
	},
	'insightsAll.getBuildTestTrends': {
		riskLevel: 'read',
		description:
			'Return information from all sources about builds and tests run included in the build. Also, it provides information about tests without build names.',
	},
	'insightsAll.getCoverage': {
		riskLevel: 'read',
		description:
			'Returns how many tests of every source ran per value of coverage_field (browser, os, device, ...) in a period, with pass and fail counts. org_id is your organization id (identity.get returns it).',
	},
	'insightsAll.getErrorTrends': {
		riskLevel: 'read',
		description:
			'Return statistics from all sources for errors that occurred on tests run in the specified period.',
	},
	'insightsAll.getFilters': {
		riskLevel: 'read',
		description:
			'Returns the values the insights filters can take for tests of every source in a period (browsers, builds, devices, operating systems, tags, users), with how many tests have each. org_id is your organization id (identity.get returns it).',
	},
	'insightsAll.getTestTrends': {
		riskLevel: 'read',
		description:
			'Return an array of buckets with aggregations, such as the number of tests from all sources run on a specific browser or device.',
	},
	'insightsAll.listTests': {
		riskLevel: 'read',
		description:
			'Lists tests of every source (virtual and real devices) run in a period with their details (name, status, browser or device, build, duration, error), filtered and sorted; pages with limit and offset. org_id is your organization id (identity.get returns it).',
	},
	'jobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a job and all of its assets (logs, video, screenshots) from the test history.',
	},
	'jobs.deleteAssets': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sauce Labs retains job asset files for 30 days, after which, they are purged, but you can delete the asset files for a job before that, if desired. This request deletes all of the asset files associated with a job. Deleting a single asset file is not supported at this time.',
	},
	'jobs.downloadAsset': {
		riskLevel: 'read',
		description:
			'Retrieve one of the asset files associated with a job, such as a log file, video, or screenshot. The response contains the output of the requested file. NOTE To improve performance, some assets can be compressed in transit. This is indicated by the use of `Content-Encoding: gzip` header in the response. In those cases the client needs to decompress the data upon retrieval. For `curl` this is done through the `--compressed` flag.',
	},
	'jobs.downloadScreenshots': {
		riskLevel: 'read',
		description:
			'Retrieves all of the screenshot files for the specified job and downloads them as a single ZIP file. Use the `--output ` cURL flag, as shown in the request samples, to download to a local directory.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Returns a job (a test session on a virtual device): name, status, passed, browser and version, operating system, build, tags, owner, creation, start and end times, and the video URL.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'Lists the recent jobs (test sessions on virtual devices) of a user, newest first: limit sets how many, skip skips that many, from and to (Unix seconds) set the period.',
	},
	'jobs.listAssets': {
		riskLevel: 'read',
		description:
			'Get a list of files associated with a specific test, such as the logs, video, and screenshots.',
	},
	'jobs.stop': {
		riskLevel: 'destructive',
		description:
			'Stops a running job: the test session ends and its device is released. A finished job answers with its current state.',
	},
	'jobs.update': {
		riskLevel: 'destructive',
		description:
			'Edit job attributes based on parameters passed in the request, including setting the status and name of the job. Any parameter for which a new value is provided in the request will replace the existing value. For example, if you provide a set of tags, they will not be added to the current tags; they will replace them, so make sure you pass the entire set you wish to assign. RDC Jobs This call is specific to jobs running in simulation. To update a job for real devices, use the Selenium JavaScript Executor.',
	},
	'performance.acknowledgeRegimes': {
		riskLevel: 'write',
		description:
			'Confirm values in a new regime (point at which a consecutive number of jobs with an unchanged result posts a different result) are acceptable.',
	},
	'performance.discardOutliers': {
		riskLevel: 'write',
		description:
			'Discards the outlier results of a performance test as flaky, so they are left out of future baseline calculations.',
	},
	'performance.get': {
		riskLevel: 'read',
		description:
			'Returns the performance metrics (speed index, first contentful paint, time to interactive, ...) of one performance test; full adds every captured value.',
	},
	'performance.getAssertions': {
		riskLevel: 'read',
		description:
			"Returns, per metric, whether a performance test's values fall outside the baseline range (outliers).",
	},
	'performance.getBaseline': {
		riskLevel: 'read',
		description:
			'Returns acceptable upper and lower border values for specified metrics as determined by the baseline used for the test.',
	},
	'performance.getBaselineResets': {
		riskLevel: 'read',
		description:
			'Indicates whether the baseline has been reset for the specified job (`true`) or not (`false`).',
	},
	'performance.getHistory': {
		riskLevel: 'read',
		description:
			'Returns the history of a performance test: its earlier runs with their metric values; limit sets how many.',
	},
	'performance.getRegimes': {
		riskLevel: 'read',
		description:
			'Returns the starting and ending job counts in the current regime (a set of consecutive tests where the results are unchanged) for each specified metric.',
	},
	'performance.list': {
		riskLevel: 'read',
		description:
			'Retrieves the results of performance tests run by the requesting account and returns the metric values for those tests.',
	},
	'performance.listDiscarded': {
		riskLevel: 'read',
		description:
			'Returns a list of tests that have been discarded from the baseline calculation as outliers.',
	},
	'performance.resetBaseline': {
		riskLevel: 'write',
		description:
			'Resets the point from which the baseline for the specified job is calculated. Any tests prior to the reset point are ignored.',
	},
	'platform.getAppiumEol': {
		riskLevel: 'read',
		description:
			'Returns the expected date (in Unix time) on which Sauce Labs support for each Appium version is to be discontinued.',
	},
	'platform.getStatus': {
		riskLevel: 'read',
		description:
			'Returns whether the Sauce Labs platform is up (cached for 30 seconds): status message, wait time and service operational flag. Needs no credentials.',
	},
	'platform.listPlatforms': {
		riskLevel: 'read',
		description:
			'Returns the set of supported operating system and browser combinations for the specified automation framework.',
	},
	'privateDevices.list': {
		riskLevel: 'read',
		description:
			'Returns the private devices of your organization with their current state, the teams they are assigned to and their persistence settings (apps, accounts and folders kept between sessions). Organization admins only.',
	},
	'privateDevices.setTeams': {
		riskLevel: 'destructive',
		description:
			'Assigns a private device to one or more teams, so only their members can use it. The list you send replaces the current assignment: send every team the device should belong to, or an empty list to make the device available to the whole organization again. Organization admins only. Team ids are the `id` of a team in the Accounts API (https://docs.saucelabs.com/dev/api/accounts/#lookup-teams) or in the Sauce Labs UI under Organization Management > Teams.',
	},
	'privateDevices.updateSettings': {
		riskLevel: 'write',
		description:
			'Sets what persists on a private device between sessions: installed apps and their data, Google and Apple account sign-ins, iOS system apps your tests may use, Apple Pay support and, on Android, folders that are not wiped. The settings you send replace the stored ones, so send all of them every time. Organization admins only. See the available device settings (https://docs.saucelabs.com/basics/acct-team-mgmt/private-device-mgmt/#app-allow-list) for what each setting does. `systemAppAllowlist` and `applePaySupportEnabled` apply to iOS devices only and are ignored on Android. Each list holds at most 100 entries. The response is the full list of your private devices, as returned by Get Private Devices, with the new settings applied.',
	},
	'realDeviceJobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a test and all of its results — video, screenshots, logs — from your test history. This cannot be undone. Only the user who started the test, an admin of that user's team, or an organization admin can delete it.",
	},
	'realDeviceJobs.downloadAsset': {
		riskLevel: 'read',
		description:
			"Downloads one result file of a test: the video, the device log, the framework log, the list of test cases, screenshots, the network capture and so on. Which files exist depends on the test framework and on the features that were on during the test; a test's `*_url` fields point at the files it has.",
	},
	'realDeviceJobs.get': {
		riskLevel: 'read',
		description:
			'Returns everything about one test: its status and result, the device it ran on, the app under test, when it was created, started and finished, and the links to download its video, logs, screenshots and other results. Following a running test. `status` is `in progress` while the test runs and becomes `passed`, `failed`, `error` or `complete` when it ends; `passed` is `null` until there is a result. Poll this endpoint until the status changes, then download the results from the `*_url` links. Links. A `*_url` field is `null` when the test has no such result: Appium tests have `framework_log_url` (the Appium log) and `requests_url`; Espresso and XCUITest tests have `test_cases_url` and `junit_log_url`; `network_log_url`, `testfairy_log_url` (device vitals) and `crash_log_url` are set only when the feature was on for the test. All links are asset downloads of this test.',
	},
	'realDeviceJobs.list': {
		riskLevel: 'read',
		description:
			"Returns your organization's real device tests of the last 60 days, newest first, one page at a time. Each entry is a summary; use Get a Specific Real Device Job with the `id` for the full details and the links to the video and logs. Which tests you see. Tests of your own team. Organization admins, and every user of an organization with cross-team job sharing enabled, see the tests of all teams and can narrow them with `team_id`. Which test types. Without `type`, the list holds the automated tests: Appium, Espresso, XCUITest (XCTest runs are listed as XCUITest) and Real Device Access API sessions. Pass `type` to pick other types, for example `type=LIVE` for Live Testing sessions. Paging. `limit` sets the page size and `offset` the position of the first entry, starting at 1.",
	},
	'realDeviceJobs.startNativeTest': {
		riskLevel: 'destructive',
		description:
			'Runs your Espresso, XCUITest or XCTest tests on a real device — the same test runs you can start with `saucectl` (https://docs.saucelabs.com/dev/cli/saucectl/), from any HTTP client. How it works 1. Upload your app and your test bundle to App Storage (https://docs.saucelabs.com/mobile-apps/app-storage/) (an `.apk` and an `androidTest` `.apk` for Espresso; an `.ipa` and a `-Runner.ipa` for XCUITest; an `.ipa` and an `.xctestrun` file for XCTest). 2. Call this endpoint with the two files, the device you want, and any options — test selection, environment variables, a Sauce Connect tunnel, network throttling, device language and orientation. 3. The response gives you the test id and a link to the test in the Sauce Labs UI, immediately.',
	},
	'realDeviceJobs.stop': {
		riskLevel: 'destructive',
		description:
			'Stops a test that is `in progress`: an Appium, Espresso, XCUITest, XCTest or Live Testing test. The test ends with status `error` and the message `User Abandoned Test -- User terminated` in its `error` field; the video and logs recorded up to that point stay available, and an Espresso or XCUITest test keeps a JUnit report with one cancelled test case. A test that has already ended (`status` is `passed`, `failed`, `error` or `complete`) cannot be stopped: the call returns `400` and the test keeps its result. An Appium test that is still waiting for a device is cancelled before it starts. One that has a device but no Appium session yet cannot be stopped at that moment: retry a little later.',
	},
	'realDeviceJobs.update': {
		riskLevel: 'destructive',
		description:
			'Changes the name, build, tags or pass/fail result of a test, at any time — also while it is running. Only the fields you send are changed; a field you leave out keeps its value. A field you send replaces the old value entirely: to add a tag, send the whole list of tags you want. The response is the updated test, in the same shape as Get a Specific Real Device Job.',
	},
	'realDevices.get': {
		riskLevel: 'read',
		description:
			'Returns the specifications and capabilities of one device model, by its device id. The device id is the `id` field of Get Devices and the `device_descriptor.id` of a job.',
	},
	'realDevices.list': {
		riskLevel: 'read',
		description:
			'Returns every real device model you can test on in this data center — the public devices of the cloud plus the private devices of your organization — with its specifications and capabilities. Each entry describes one device model and OS version (one device id), not one physical device; several identical devices behind an id are listed once. Use this list to find the device id for an exact device, to check an OS version or screen size, and to see whether a model supports what your test needs (`supportsMockLocations`, `supportsGlobalProxy`, …). It does not tell you whether a device is free right now: use Get Devices Status for that.',
	},
	'realDevices.listStatus': {
		riskLevel: 'read',
		description:
			'Returns every device model you can test on with its current state — free, in use, or (private devices only) cleaning, rebooting, in maintenance or offline — and whether it is a private device of your organization. Call it before starting a test to pick a device that is free, or to see what your team is using. A device model with several physical devices behind it gets one entry: it is `AVAILABLE` when at least one of them is free, otherwise `IN_USE` when they are in different busy states. | `state` | Meaning | |---|---| | `AVAILABLE` | At least one device of this model is free and can be allocated to a test. | | `IN_USE` | Every device of this model is running a test or a Live Testing session. | | `CLEANING` | The device is being reset after a session (private devices only). | | `REBOOTING` | The device is rebooting (private devices only).',
	},
	'serviceAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a service account in a team: name and team_uuid. The answer holds its generated username and access key (a credential), so this is rated destructive.',
	},
	'serviceAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a service account; tests and tools that use its username and access key stop working.',
	},
	'serviceAccounts.get': {
		riskLevel: 'read',
		description:
			'Returns a service account: id, name, username, team, creator and creation time. The access key is not returned.',
	},
	'serviceAccounts.list': {
		riskLevel: 'read',
		description:
			'Lists existing service accounts in your organization. You can filter the results using the query parameters below.',
	},
	'serviceAccounts.resetAccessKey': {
		riskLevel: 'destructive',
		description:
			'Resets the access key for the specified service account. A new access key is generated and returned in the response. Regenerating an access key invalidates the previous key. Any tests or configurations using the previous key will fail, so make sure to update all tests and credential environment variables with the new key.',
	},
	'serviceAccounts.update': {
		riskLevel: 'write',
		description:
			'Updates the details of an existing service account. You can only update the name field, which is a user-friendly, editable display name. The username remains immutable.',
	},
	'storage.deleteFile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified file from Sauce Storage. Only team or organization administrators have permission to delete files.',
	},
	'storage.deleteGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified group of files from Sauce Storage. Only team or organization administrators have permission to delete a group of files.',
	},
	'storage.download': {
		riskLevel: 'read',
		description:
			'Downloads a file from App Storage (an .apk, .aab, .ipa, .zip or other uploaded file).',
	},
	'storage.getGroupSettings': {
		riskLevel: 'read',
		description:
			'Returns the settings of an App Storage group (an app and its uploaded versions): instrumentation, resigning and the like.',
	},
	'storage.getIcon': {
		riskLevel: 'read',
		description:
			'Returns the actual payload for the given icon hash. All icons are stored in .png format. This endpoint supports caching.',
	},
	'storage.listFiles': {
		riskLevel: 'read',
		description:
			'Lists the files in App Storage: id, name, kind (android, ios or other), size, upload time, uploader and metadata such as the app identifier and version; filters by name, kind, tag or sha256; pages with page and per_page.',
	},
	'storage.listGroups': {
		riskLevel: 'read',
		description:
			'Returns an array of groups (apps containing multiple files) currently in storage for the authenticated requestor.',
	},
	'storage.listProjects': {
		riskLevel: 'read',
		description:
			'Returns an alphabetically sorted list of projects available for your team. Each project name is only returned if assigned to at least one file (group).',
	},
	'storage.listTags': {
		riskLevel: 'read',
		description:
			'Returns the list of tags available for your team sorted alphabetically. Each tag name is only returned if assigned to at least one file.',
	},
	'storage.shareGroup': {
		riskLevel: 'destructive',
		description:
			'Grants team access to a storage group. This endpoint allows organization administrators to share an app group with one or more teams in the organization. Only organization administrators can share groups. Team administrators and regular users do not have permission to share groups.',
	},
	'storage.updateFile': {
		riskLevel: 'write',
		description: 'Changes the description or tags of a file in App Storage.',
	},
	'storage.updateGroupSettings': {
		riskLevel: 'write',
		description:
			'Changes the settings of an App Storage group: settings holds the values to set, for example {"resigning": {"image_injection": false}}.',
	},
	'storage.upload': {
		riskLevel: 'write',
		description:
			'Uploads an app file to Sauce Storage for the purpose of mobile app testing or generic files to be used as Pre-Run Executables and returns a unique file ID assigned to the uploaded file. Sauce Storage supports mobile app packages in *.apk, *.aab, *.ipa, or *.zip format as well as any other file format. The maximum size of a single file is limited to 4GB.',
	},
	'teams.create': {
		riskLevel: 'write',
		description:
			"Creates a team in your organization: name, settings.virtual_machines (its share of the organization's virtual machine concurrency) and an optional description. Needs an organization admin.",
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a team from your organization. Its members move to the organization's default team.",
	},
	'teams.get': {
		riskLevel: 'read',
		description:
			'Returns the full profile of the specified team. The `ID` of the team is the only valid unique identifier.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Queries the organization of the requesting account and returns the number of teams matching the query and a summary of each team, including the `ID` value, which may be a required parameter of other API calls related to a specific team. You can filter the results of your query using the `name` parameter below.',
	},
	'teams.listMembers': {
		riskLevel: 'read',
		description:
			'Lists the members of a team: user id, username, name, email and role, with the member count.',
	},
	'teams.replace': {
		riskLevel: 'write',
		description:
			'Replaces all values of the specified team with the new set of parameters passed in the request. To update only certain parameters, see Partially Update Team.',
	},
	'teams.resetAccessKeys': {
		riskLevel: 'destructive',
		description:
			'Resets the access key of every member of a team. Each old key stops working at once, so their tests and tools fail until they use the new key; the new keys are not returned here.',
	},
	'teams.update': {
		riskLevel: 'write',
		description:
			'Updates one or more individual editable parameters (such as the concurrency allocation) of the specified team without requiring a full profile update.',
	},
	'tunnels.countJobs': {
		riskLevel: 'read',
		description:
			'Returns how many jobs are running through a Sauce Connect tunnel right now.',
	},
	'tunnels.get': {
		riskLevel: 'read',
		description:
			'Returns a Sauce Connect tunnel: owner, status, tunnel name, host, creation and last connection time, and whether it is shared with the team.',
	},
	'tunnels.list': {
		riskLevel: 'read',
		description:
			'Returns Tunnel IDs or Tunnels Info for any currently running tunnels launched by or shared with the specified user. It also allows to filter tunnels using an optional "filter" parameter that may take the following values: - filter=v2alpha - a response will contain only tunnels that were started with --vm-version v2alpha. - filter=one_per_pool - a response will contain only one (arbitrary) tunnel per tunnel pool.',
	},
	'tunnels.listVersions': {
		riskLevel: 'read',
		description:
			'Returns the Sauce Connect client versions with download links per platform and the latest version. client_version and client_host narrow it to one client. Needs no credentials.',
	},
	'tunnels.stop': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Shuts down a Sauce Connect tunnel. Tests that run through it lose access to the sites behind it.',
	},
	'usage.getOrgConcurrency': {
		riskLevel: 'read',
		description:
			"Return information about concurrency usage for organization: - maximum, minimum concurrency for given granularity (monthly, weekly, daily, hourly), - teams' share for the organization maximum concurrency for given granularity (in percentage), - current limits. Concurrency data is broken down by resource types for: - Virtual Cloud: - virtual machines, - mac virtual machines, - mac arm virtual machines, - total virtial machines, combining all resource types. - Real Device Cloud: - private devices, - public devices, - total virtial machines, combining all resource types.",
	},
	'usage.getOrgVisualUsage': {
		riskLevel: 'read',
		description:
			'Return information about visual snapshot usage for organization: - visual snapshot usage by daily granularity.',
	},
	'usage.getTeamsConcurrency': {
		riskLevel: 'read',
		description:
			'Return information about concurrency usage for teams: - maximum, minimum concurrency for given granularity (monthly, weekly, daily, hourly), - current limits. Concurrency data is broken down by resource types for: - Virtual Cloud: - virtual machines, - mac virtual machines, - mac arm virtual machines, - total virtial machines, combining all resource types. - Real Device Cloud: - private devices, - public devices, - total virtial machines, combining all resource types.',
	},
	'usage.getTeamsVisualUsage': {
		riskLevel: 'read',
		description:
			'Return information about visual snapshot usage for teams: - visual snapshot usage by daily granularity.',
	},
	'users.activate': {
		riskLevel: 'destructive',
		description:
			'Activates a user that was deactivated, giving back their access to Sauce Labs.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Creates a user in your organization: first_name, last_name, email, username, password, role (1 organization admin, 4 member, 5 team admin) and team. Sauce Labs emails the new user.',
	},
	'users.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivates a user: they can no longer sign in, call the API or run tests until activated again.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Returns the full profile of the specified user. The `ID` of the user is the only valid unique identifier.',
	},
	'users.getAccessKey': {
		riskLevel: 'destructive',
		description:
			"Returns a user's access key. The key signs in to the API and runs tests as that user, so this read is rated destructive.",
	},
	'users.getActiveTeam': {
		riskLevel: 'read',
		description:
			"Returns the team your account currently works in (a user in several teams switches between them): team id, name, settings and whether it is the organization's default team.",
	},
	'users.getConcurrency': {
		riskLevel: 'read',
		description:
			'Returns details about the current in-use virtual machines and real devices along with the maximum allowed values. Real Devices At this time, the current usage for real devices is not accurately returned in the response. As a workaround, use the following endpoint:',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Queries the organization of the requesting account and returns the number of users matching the query and a basic profile of each user, including the `ID` value, which may be a required parameter of other API calls related to a specific user. You can narrow the results of your query using any of the following filtering parameters.',
	},
	'users.listTeams': {
		riskLevel: 'read',
		description:
			'Returns the number of teams a user belongs to and provides information about each team, including whether it is the default and its concurrency settings. At this time, users may only belong to a maximum of one team.',
	},
	'users.replace': {
		riskLevel: 'destructive',
		description:
			"Replaces a user's first name, last name and password (password with verify_password). A new password signs the user in from then on.",
	},
	'users.resetAccessKey': {
		riskLevel: 'destructive',
		description:
			'Creates a new access key for a user and returns it. The old key stops working at once, so tests and tools that use it fail until they get the new one.',
	},
	'users.setMember': {
		riskLevel: 'destructive',
		description:
			'Assigns the `member` role to the user. If the user is currently assigned any Admin rights, this call removes those rights.',
	},
	'users.setOrgAdmin': {
		riskLevel: 'destructive',
		description:
			'Assigns administrator rights to the user within their organization. Organization Admins automatically have Team Admin rights in all the teams in the Organization.',
	},
	'users.setTeamAdmin': {
		riskLevel: 'destructive',
		description:
			'Assigns administrator rights to the user within their current team. If the user is currently assigned an Org Admin role, this call would reduce the rights to only those of a Team Admin.',
	},
	'users.setTeams': {
		riskLevel: 'destructive',
		description:
			'Assign user to one or multiple teams. New team assignments will replace the existing ones. User assigned to multiple teams will be able to switch between them.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			"Changes one or more of a user's first name, last name and password (password with verify_password); fields left out keep their value.",
	},
	'visual.runGraphql': {
		riskLevel: 'destructive',
		description:
			'Runs a GraphQL query or mutation against the Sauce Visual API. The request body is JSON and contains the GraphQL operation, and the response is JSON.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof saucelabsEndpointsNested
>;
