// Generated from Sauce Labs' API reference (https://github.com/saucelabs/sauce-docs/tree/8c1ce0672/docs/dev/api,
// fetched 2026-12-08); saucelabs-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type SauceLabsJsonValue =
	| null
	| boolean
	| number
	| string
	| SauceLabsJsonValue[]
	| { [key: string]: SauceLabsJsonValue | undefined };

export const SAUCELABS_OPERATION_IDS = [
	'activity.getForOrganization',
	'activity.getForTeams',
	'activity.getForUser',
	'activity.listForUsers',
	'aiAuthoring.artifacts.download',
	'aiAuthoring.schedules.create',
	'aiAuthoring.schedules.delete',
	'aiAuthoring.schedules.get',
	'aiAuthoring.schedules.list',
	'aiAuthoring.schedules.update',
	'aiAuthoring.testCases.delete',
	'aiAuthoring.testCases.generate',
	'aiAuthoring.testCases.get',
	'aiAuthoring.testCases.getCode',
	'aiAuthoring.testCases.getGeneration',
	'aiAuthoring.testCases.getRun',
	'aiAuthoring.testCases.list',
	'aiAuthoring.testCases.listCodeTargets',
	'aiAuthoring.testCases.listRuns',
	'aiAuthoring.testCases.listTags',
	'aiAuthoring.testCases.rename',
	'aiAuthoring.testCases.run',
	'aiAuthoring.testSuites.create',
	'aiAuthoring.testSuites.delete',
	'aiAuthoring.testSuites.get',
	'aiAuthoring.testSuites.list',
	'aiAuthoring.testSuites.run',
	'aiAuthoring.testSuites.update',
	'aiAuthoring.variables.create',
	'aiAuthoring.variables.delete',
	'aiAuthoring.variables.get',
	'aiAuthoring.variables.list',
	'aiAuthoring.variables.update',
	'aiInsights.ask',
	'analytics.getBuildsAndTests',
	'analytics.getTestMetrics',
	'analytics.getTestTrends',
	'analytics.listTests',
	'builds.get',
	'builds.getForJob',
	'builds.list',
	'builds.listJobs',
	'deviceAccess.appium.getServer',
	'deviceAccess.appium.listVersions',
	'deviceAccess.appium.startServer',
	'deviceAccess.device.applySettings',
	'deviceAccess.device.getWebDriverAgentStatus',
	'deviceAccess.device.installApp',
	'deviceAccess.device.launchApp',
	'deviceAccess.device.launchWebDriverAgent',
	'deviceAccess.device.listAppInstallations',
	'deviceAccess.device.openUrl',
	'deviceAccess.device.runShellCommand',
	'deviceAccess.device.takeScreenshot',
	'deviceAccess.device.uninstallApp',
	'deviceAccess.devices.list',
	'deviceAccess.devices.listStatus',
	'deviceAccess.files.list',
	'deviceAccess.files.pull',
	'deviceAccess.files.push',
	'deviceAccess.files.remove',
	'deviceAccess.files.stat',
	'deviceAccess.network.listProfiles',
	'deviceAccess.network.resetConditions',
	'deviceAccess.network.setConditions',
	'deviceAccess.network.setProfile',
	'deviceAccess.network.startCapture',
	'deviceAccess.network.stopCapture',
	'deviceAccess.proxy.delete',
	'deviceAccess.proxy.get',
	'deviceAccess.proxy.post',
	'deviceAccess.proxy.put',
	'deviceAccess.sessions.close',
	'deviceAccess.sessions.create',
	'deviceAccess.sessions.endTest',
	'deviceAccess.sessions.get',
	'deviceAccess.sessions.list',
	'deviceAccess.sessions.listTests',
	'deviceAccess.sessions.startTest',
	'identity.get',
	'insights.compareErrors',
	'insights.exportCoverageCsv',
	'insights.exportMaxConcurrencyCsv',
	'insights.exportTestCasesCsv',
	'insights.getBuildTestTrends',
	'insights.getCoverage',
	'insights.getErrorTrends',
	'insights.getFilters',
	'insights.getMaxConcurrency',
	'insights.getStatusTrend',
	'insights.getTestCaseStats',
	'insights.getTestTrends',
	'insights.listErrors',
	'insights.listTestCases',
	'insights.listTests',
	'insightsAll.exportCoverageCsv',
	'insightsAll.getBuildTestTrends',
	'insightsAll.getCoverage',
	'insightsAll.getErrorTrends',
	'insightsAll.getFilters',
	'insightsAll.getTestTrends',
	'insightsAll.listTests',
	'jobs.delete',
	'jobs.deleteAssets',
	'jobs.downloadAsset',
	'jobs.downloadScreenshots',
	'jobs.get',
	'jobs.list',
	'jobs.listAssets',
	'jobs.stop',
	'jobs.update',
	'performance.acknowledgeRegimes',
	'performance.discardOutliers',
	'performance.get',
	'performance.getAssertions',
	'performance.getBaseline',
	'performance.getBaselineResets',
	'performance.getHistory',
	'performance.getRegimes',
	'performance.list',
	'performance.listDiscarded',
	'performance.resetBaseline',
	'platform.getAppiumEol',
	'platform.getStatus',
	'platform.listPlatforms',
	'privateDevices.list',
	'privateDevices.setTeams',
	'privateDevices.updateSettings',
	'realDeviceJobs.delete',
	'realDeviceJobs.downloadAsset',
	'realDeviceJobs.get',
	'realDeviceJobs.list',
	'realDeviceJobs.startNativeTest',
	'realDeviceJobs.stop',
	'realDeviceJobs.update',
	'realDevices.get',
	'realDevices.list',
	'realDevices.listStatus',
	'serviceAccounts.create',
	'serviceAccounts.delete',
	'serviceAccounts.get',
	'serviceAccounts.list',
	'serviceAccounts.resetAccessKey',
	'serviceAccounts.update',
	'storage.deleteFile',
	'storage.deleteGroup',
	'storage.download',
	'storage.getGroupSettings',
	'storage.getIcon',
	'storage.listFiles',
	'storage.listGroups',
	'storage.listProjects',
	'storage.listTags',
	'storage.shareGroup',
	'storage.updateFile',
	'storage.updateGroupSettings',
	'storage.upload',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.listMembers',
	'teams.replace',
	'teams.resetAccessKeys',
	'teams.update',
	'tunnels.countJobs',
	'tunnels.get',
	'tunnels.list',
	'tunnels.listVersions',
	'tunnels.stop',
	'usage.getOrgConcurrency',
	'usage.getOrgVisualUsage',
	'usage.getTeamsConcurrency',
	'usage.getTeamsVisualUsage',
	'users.activate',
	'users.create',
	'users.deactivate',
	'users.get',
	'users.getAccessKey',
	'users.getActiveTeam',
	'users.getConcurrency',
	'users.list',
	'users.listTeams',
	'users.replace',
	'users.resetAccessKey',
	'users.setMember',
	'users.setOrgAdmin',
	'users.setTeamAdmin',
	'users.setTeams',
	'users.update',
	'visual.runGraphql',
] as const;

export type SauceLabsOperationId = (typeof SAUCELABS_OPERATION_IDS)[number];

/** The artifacts to capture for the duration of the test. All toggles are opt-in and default to `false`. */
export type SauceLabsRdaArtifactTogglesInput = {
	/** Record a video of the device screen. */
	video?: boolean;
	/** Capture the device log (logcat on Android, syslog on iOS). */
	deviceLogs?: boolean;
	/** Capture network traffic as a HAR file. */
	networkCapture?: boolean;
	/** Collect the screenshots taken during the test. */
	screenshots?: boolean;
	/** Collect the log of the hosted Appium server, if one is running. */
	appiumLogs?: boolean;
};

/** The iOS app bundle identifier (e.g., `com.example.app`). Required for iOS devices, not needed for Android. On iOS, each app runs in its own **sandbox** — an isolated file system container that restricts access to only that app's data. This means you must specify which app's sandbox to operate on… */
export type SauceLabsRdaBundleIdInput = string;

/** Current device state. Private devices show specific states; public devices show aggregated states. If any device sharing a descriptorId is available, the descriptor is marked as available. */
export type SauceLabsRdaDeviceStatusInput =
	| 'AVAILABLE'
	| 'IN_USE'
	| 'CLEANING'
	| 'REBOOTING'
	| 'MAINTENANCE'
	| 'OFFLINE';

/** Network condition parameters applied to the device. */
export type SauceLabsRdaNetworkConditionsInput = {
	/** Download speed in kbps (0 - 50000). */
	downloadSpeed?: number;
	/** Upload speed in kbps (0 - 50000). */
	uploadSpeed?: number;
	/** Latency in ms (0 - 3000). */
	latency?: number;
	/** Packet loss percentage (0 - 100). */
	loss?: number;
};

export type SauceLabsRdaRebootDeviceInput = boolean;

export type SauceLabsRdaSessionStateInput =
	| 'PENDING'
	| 'CREATING'
	| 'ACTIVE'
	| 'CLOSING'
	| 'CLOSED'
	| 'ERRORED';

/** Optional metadata and artifact toggles for the test. Every field is optional. */
export type SauceLabsRdaStartTestRequestInput = {
	/** The name the test is shown under in the Sauce Labs UI. Defaults to a generated name. */
	testName?: string;
	/** Build identifier used to group this test with other tests of the same build. */
	build?: string;
	/** Tags to attach to the test, for filtering in the Sauce Labs UI. */
	tags?: Array<string>;
	artifacts?: SauceLabsRdaArtifactTogglesInput;
};

export type SauceLabsRdaTunnelConfigurationInput = {
	/** Name of Sauce Connect tunnel to be used in this session */
	name: string;
	/** Owner of Sauce Connect tunnel, if not current user */
	owner?: string;
};

/** Device and app instrumentation settings for this Espresso test — the equivalent of `appSettings` in a `saucectl` configuration (`instrumentation_enabled` is `appSettings.resigningEnabled` there). To use any of the instrumentation features — network capture, image injection, biometrics… */
export type SauceLabsRdcAndroidSettingsOverwriteInput =
	SauceLabsRdcDeviceSettingsOverwriteInput & {
		/** Let Sauce Labs instrument your app so the features under `instrumentation` work. Your APK is re-packaged and re-signed for this; the test runs against the instrumented copy. */
		instrumentation_enabled?: boolean;
		/** The instrumentation features to turn on. Each is off unless set to `true`, and needs `instrumentation_enabled: true`. */
		instrumentation?: {
			/** Let your test provide the image the camera returns, to test QR codes, document scans and similar flows. */
			image_injection?: boolean;
			/** Capture your app's network traffic as a HAR file, downloadable from the test. */
			network_capture?: boolean;
			/** Record device vitals (CPU, memory, network usage) during the test. */
			vitals?: boolean;
			/** Redirect the app's group folder so the test can read and write shared app data. */
			group_folder_redirect?: boolean;
			/** Intercept fingerprint and face authentication so your test can simulate a successful or failed scan. */
			biometrics?: boolean;
			/** Delay system alerts such as permission dialogs so your test can handle them. */
			sys_alerts_delay?: boolean;
			/** Record video and screenshots of screens your app marks as secure (`FLAG_SECURE`). */
			bypass_screenshot_restriction?: boolean;
		};
	};

/** A file in [App Storage](https://docs.saucelabs.com/mobile-apps/app-storage/), referenced in one of these ways: - by file id, as shown in App Storage or returned by the upload: `1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d`, `storage:1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d` or… */
export type SauceLabsRdcAppStorageReferenceInput = string;

/** The device to run on. Either describe the device you want with `DynamicDeviceQuery` and Sauce Labs picks the first available match, or name one exact device with `HardcodedDeviceQuery`. The platform is implied by `test_framework`, so you do not specify Android or iOS here. */
export type SauceLabsRdcDeviceQueryInput =
	| SauceLabsRdcDynamicDeviceQueryInput
	| SauceLabsRdcHardcodedDeviceQueryInput;

/** Device settings for this test. Every field is optional. A field you set applies to this test only and takes precedence over the app's settings in App Storage (**App Management > Settings**); a field you leave out is not changed by this request. */
export type SauceLabsRdcDeviceSettingsOverwriteInput = {
	/** The language and region to set on the device before the test, as `language_REGION`, for example `en_GB` or `de_DE`. */
	lang?: string;
	/** The screen orientation to set before the test. Devices default to portrait on phones and landscape on tablets. */
	orientation?: 'PORTRAIT' | 'LANDSCAPE';
	/** Record the device audio in the test video. Off unless you turn it on here. */
	audio_capture?: boolean;
	/** Send the device's traffic through the HTTP proxy given in `proxy`. Off unless you turn it on here. */
	proxy_enabled?: boolean;
	/** The HTTP proxy to use when `proxy_enabled` is `true`. */
	proxy?: {
		/** Proxy host name or IP address. */
		host: string;
		/** Proxy port. */
		port: number;
	};
};

/** The state of a device. */
export type SauceLabsRdcDeviceStateInput =
	| 'AVAILABLE'
	| 'IN_USE'
	| 'CLEANING'
	| 'REBOOTING'
	| 'MAINTENANCE'
	| 'OFFLINE';

/** Describe the device you want and let Sauce Labs pick the first available match. All filters are optional: `{ "type": "DynamicDeviceQuery" }` alone runs on any available device of the framework's platform. */
export type SauceLabsRdcDynamicDeviceQueryInput = {
	type: 'DynamicDeviceQuery';
	/** The device model, as a regular expression that must match the whole device name shown in the Sauce Labs UI — `Samsung Galaxy S2[0-9].*` matches `Samsung Galaxy S24`, `iPhone 1[5-6].*` matches `iPhone 16 Pro` — or an exact device id such as `Samsung_Galaxy_S24_real`. A pattern that matches… */
	device_name?: string;
	/** The OS version, matched by prefix: `12` matches every 12.x.x version, `12.1` every 12.1.x version, `12.1.1` exactly that version. A regular expression over `MAJOR.MINOR.PATCH` is also accepted, for example `^1[3-4|6].*`. Leave it out for any version; the stricter the filter, the fewer devices… */
	platform_version?: string;
	/** Run on a phone, a tablet, or either. */
	requested_device_type?: 'ANY' | 'PHONE' | 'TABLET';
	/** Use only the private devices of your organization. */
	private_devices_only?: boolean;
	/** Use only devices with a SIM card and mobile network connectivity. */
	carrier_connectivity_requested?: boolean;
};

/** Run on one exact device. */
export type SauceLabsRdcHardcodedDeviceQueryInput = {
	type: 'HardcodedDeviceQuery';
	/** The device id, as listed by [Get Devices](#tag/real-devices/GET/v1/rdc/devices) or shown in the Sauce Labs UI, for example `iPhone_16_real`. */
	device_descriptor_id: string;
	/** Use only the private devices of your organization. */
	private_devices_only?: boolean;
};

/** Device and app resigning settings for this XCUITest or XCTest test — the equivalent of `appSettings` in a `saucectl` configuration (`resigning` here is `appSettings.instrumentation` there). Sauce Labs resigns your app to run it on its devices; the resigning step also enables the features listed… */
export type SauceLabsRdcIosSettingsOverwriteInput =
	SauceLabsRdcDeviceSettingsOverwriteInput & {
		/** Resign the app with the Sauce Labs provisioning profile and inject the Sauce Labs runtime, which the features under `resigning` need. On by default. Set it to `false` only if your app must keep its own signature; it then cannot use any `resigning` feature. */
		resigning_enabled?: boolean;
		/** The features to turn on through resigning. Each is off unless set to `true`, and needs `resigning_enabled: true`. */
		resigning?: {
			/** Let your test provide the image the camera returns, to test QR codes, document scans and similar flows. */
			image_injection?: boolean;
			/** Capture your app's network traffic as a HAR file, downloadable from the test. */
			network_capture?: boolean;
			/** Record device vitals (CPU, memory, network usage) during the test. */
			vitals?: boolean;
			/** Redirect the app's group directory so the test can read and write shared app data. */
			group_directory?: boolean;
			/** Intercept Face ID and Touch ID so your test can simulate a successful or failed scan. */
			biometrics?: boolean;
			/** Delay system alerts such as permission dialogs so your test can handle them. */
			sys_alerts_delay?: boolean;
			/** Record video and screenshots of screens your app marks as secure. */
			bypass_screenshot_restriction?: boolean;
			/** Accepted for backwards compatibility and ignored on iOS. Use `group_directory`. */
			group_folder_redirect?: boolean;
		};
	};

/** The status of a test. - `in progress` — the test is queued or running. - `passed` — the test ran and passed. - `failed` — the test ran and at least one test case failed, or the test was marked as failed. - `error` — the test could not run or was stopped; the reason is in `error`. - `complete` —… */
export type SauceLabsRdcJobStatusInput =
	| 'in progress'
	| 'passed'
	| 'failed'
	| 'error'
	| 'complete';

/** A custom network condition. Every field is optional. */
export type SauceLabsRdcNetworkConditionsInput = {
	/** Download speed in kbps (0 - 50000). */
	download_speed?: number;
	/** Upload speed in kbps (0 - 50000). */
	upload_speed?: number;
	/** Latency in ms (0 - 3000). */
	latency?: number;
	/** Packet loss in percent (0 - 100). */
	loss?: number;
};

/** A predefined network condition, from no throttling to no network at all. Case insensitive. */
export type SauceLabsRdcNetworkProfileInput =
	| 'no-throttling'
	| 'no-network'
	| '2G-packet-loss'
	| '2G'
	| '3G-slow'
	| '3G-fast'
	| '4G-slow'
	| '4G-fast';

/** Status of an ongoing or completed app installation process */
export type SauceLabsRdaAppInstallationStatus = {
	/** Identifier of this app installation process */
	installationId?: string | null;
	/** This should be the location of your app in Sauce Labs App Storage Service or Ephemeral app (e.g., storage:filename=myapp.apk, storage:uuid, https://www.myserver.com/files/myapp.apk) */
	app?: string | null;
	status?: string | null;
};

export type SauceLabsRdaAppiumSession = {
	/** The hosted appium server endpoint associated to this session */
	url?: string | null;
	/** The hosted appium server version */
	version?: string | null;
};

/** A supported Appium version available for Real Devices. */
export type SauceLabsRdaAppiumVersion = {
	/** The Appium version identifier. Pass this value as `appiumVersion` when starting an Appium server. */
	name?: string | null;
	/** End-of-life date for this version (ISO-8601 date). Null if the version has no scheduled EOL. */
	eolDate?: string | null;
};

export type SauceLabsRdaDevice = {
	descriptor?: string | null;
	isPrivateDevice?: boolean | null;
	state?: SauceLabsRdaDeviceStatus | null;
	inUseBy?: Array<{
		username?: string | null;
	}> | null;
};

/** Device descriptor containing hardware and software specifications for a device type in the Sauce Labs device catalog. For public devices there can be multiple physical devices that share one descriptor. */
export type SauceLabsRdaDeviceDescriptor = {
	/** Unique identifier for this device descriptor. */
	id?: string | null;
	/** Human-readable device name. */
	name?: string | null;
	/** Device model number. */
	modelNumber?: string | null;
	/** Device manufacturer(s). */
	manufacturer?: Array<string> | null;
	/** Operating system type. */
	os?: string | null;
	/** Operating system version. */
	osVersion?: string | null;
	/** Android API level. Only relevant for Android devices. */
	apiLevel?: number | null;
	/** CPU architecture/ABI type. */
	abiType?: string | null;
	/** Screen diagonal size in inches. */
	screenSize?: number | null;
	/** Screen width in pixels. */
	resolutionWidth?: number | null;
	/** Screen height in pixels. */
	resolutionHeight?: number | null;
	/** Screen pixel density (dots per inch). */
	dpi?: number | null;
	/** Android DPI bucket name (ldpi, mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi). */
	dpiName?: string | null;
	/** iOS scale factor (pixels per point). */
	pixelsPerPoint?: number | null;
	/** Whether the device is a tablet form factor. */
	isTablet?: boolean | null;
	/** Whether the device has an ARM processor. */
	isArm?: boolean | null;
	/** Whether this is a private device. */
	isPrivate?: boolean | null;
	/** Whether the device has software navigation buttons (Android). */
	hasOnScreenButtons?: boolean | null;
	/** Internal screen orientation. */
	internalOrientation?: string | null;
	/** Default screen orientation. */
	defaultOrientation?: string | null;
	/** RAM size in MB. */
	ramSize?: number | null;
	/** Internal storage size in MB. */
	internalStorageSize?: number | null;
	/** SD card size in MB (Android only). */
	sdCardSize?: number | null;
	/** Number of CPU cores. */
	cpuCores?: number | null;
	/** CPU frequency in MHz. */
	cpuFrequency?: number | null;
	/** CPU architecture type. */
	cpuType?: string | null;
	/** iOS device family. */
	deviceFamily?: string | null;
	/** Whether the device supports mock GPS locations. */
	supportsMockLocations?: boolean | null;
	/** Whether the device supports Appium web testing. */
	supportsAppiumWebAppTesting?: boolean | null;
	/** Whether the device supports global HTTP proxy. */
	supportsGlobalProxy?: boolean | null;
	/** Whether the device supports minicap socket streaming. */
	supportsMinicapSocketConnection?: boolean | null;
	/** Whether the device supports manual web testing. */
	supportsManualWebTesting?: boolean | null;
	/** Whether the device supports multi-touch gestures. */
	supportsMultiTouch?: boolean | null;
	/** Whether the device supports XCUITest (iOS only). */
	supportsXcuiTest?: boolean | null;
	/** Whether the device keyguard/lock screen is disabled. */
	isKeyGuardDisabled?: boolean | null;
	/** Whether the device is rooted/jailbroken. */
	isRooted?: boolean | null;
	/** Whether alternative I/O mode is enabled. */
	isAlternativeIoEnabled?: boolean | null;
};

/** Current device state. Private devices show specific states; public devices show aggregated states. If any device sharing a descriptorId is available, the descriptor is marked as available. */
export type SauceLabsRdaDeviceStatus = string;

export type SauceLabsRdaEndTestResponse = {
	/** The Sauce Labs job id of the test that was ended. */
	jobId?: string | null;
	/** The status stored on the test. */
	status?: string | null;
};

export type SauceLabsRdaFileInfo = {
	/** The absolute path of the file or directory on the device. */
	path?: string | null;
	/** The size of the file in bytes. 0 for directories. */
	size?: number | null;
	/** Whether the path is a directory. */
	isDirectory?: boolean | null;
};

/** Network condition parameters applied to the device. */
export type SauceLabsRdaNetworkConditions = {
	/** Download speed in kbps (0 - 50000). */
	downloadSpeed?: number | null;
	/** Upload speed in kbps (0 - 50000). */
	uploadSpeed?: number | null;
	/** Latency in ms (0 - 3000). */
	latency?: number | null;
	/** Packet loss percentage (0 - 100). */
	loss?: number | null;
};

export type SauceLabsRdaNetworkProfile = {
	/** The profile identifier. */
	id?: string | null;
	/** Human-readable profile name. */
	name?: string | null;
	conditions?: SauceLabsRdaNetworkConditions | null;
};

export type SauceLabsRdaNetworkProfiles = {
	networkProfiles?: Array<SauceLabsRdaNetworkProfile> | null;
};

export type SauceLabsRdaRunningWDA = {
	/** Bundle identifier of the running WDA */
	bundleId?: string | null;
	/** Port of WDA running in the device */
	devicePort?: number | null;
	/** Forwarded WDA for hosted appium use */
	hostPort?: number | null;
	state?: string | null;
	error?: string | null;
};

export type SauceLabsRdaSession = {
	id?: SauceLabsRdaSessionId | null;
	state?: SauceLabsRdaSessionState | null;
	/** UTC timestamp when the active session expires and will be forcefully closed. Set via `sessionDuration` at creation. Mutually exclusive with `retainUntil`. Sessions longer than 6 hours may be closed before this time. When closed, transitions to terminal state and `retainUntil` is set. */
	expiresAt?: string | null;
	/** UTC timestamp until which closed/errored sessions are retained before deletion. Mutually exclusive with `expiresAt`. Typically 5 minutes after closure or error. */
	retainUntil?: string | null;
	device?: {
		descriptor?: string | null;
		deviceName?: string | null;
		os?: string | null;
		osVersion?: string | null;
	} | null;
	appium?: {
		/** The hosted appium server endpoint associated to this session */
		url?: string | null;
		/** The hosted appium server version */
		version?: string | null;
	} | null;
	/** Links to the resources of this session. The low-level device access links — `adbUrl`, `usbmuxdUrl` and `vusbUrl` — are only present on sessions running on a private device. Low-level device access is not supported on public devices, so on a public session the three fields are absent. */
	links?: {
		/** Websocket for the live device screen and device input. See the [Device Control Socket guide](https://docs.saucelabs.com/mobile-apps/real-device-access-api/real-device-access-api-device-control-socket/). */
		ioWebsocketUrl?: string | null;
		/** Websocket for retrieving realtime logs, device events, and some statistics. See the [Companion Socket guide](https://docs.saucelabs.com/mobile-apps/real-device-access-api/real-device-access-api-mastering-companion-socket/). */
		eventsWebsocketUrl?: string | null;
		/** Live test view for the openapi session */
		liveViewUrl?: string | null;
		/** ADB forwarding URL for Android devices. Only set on a private device when the device OS is Android; absent otherwise. */
		adbUrl?: string | null;
		/** usbmuxd URL for iOS devices. Only set on a private device when the device OS is iOS; absent otherwise. */
		usbmuxdUrl?: string | null;
		/** Deprecated: Use adbUrl for Android or usbmuxdUrl for iOS instead. Only set on a private device; absent on a public device. */
		vusbUrl?: string | null;
		/** Link to the device descriptor with more details about the device */
		deviceDescriptorUrl?: string | null;
		self?: string | null;
	} | null;
};

export type SauceLabsRdaSessionCreation = {
	id?: string | null;
	state?: SauceLabsRdaSessionState | null;
};

/** Unique id of device session */
export type SauceLabsRdaSessionId = string;

export type SauceLabsRdaSessionState = string;

export type SauceLabsRdaStartTestResponse = {
	/** The Sauce Labs job id of the test that was started. Use it to fetch the test and its artifacts from the jobs API. */
	jobId?: string | null;
};

export type SauceLabsRdaTest = {
	/** The Sauce Labs job id of the test. */
	jobId?: string | null;
	/** When the test was started. */
	startTime?: string | null;
	/** When the test was ended. Absent while the test is still running. */
	endTime?: string | null;
	links?: {
		/** The test on the jobs API, where the pass/fail result lives. */
		self?: string | null;
		/** The test details page in the Sauce Labs UI. */
		uiViewUrl?: string | null;
	} | null;
};

export type SauceLabsRdaTests = {
	tests?: Array<SauceLabsRdaTest> | null;
};

/** The settings the app ran with (see **App Management > Settings** in the Sauce Labs UI). */
export type SauceLabsRdcAppSettings = {
	/** The HTTP proxy the device's traffic went through. `enabled: false` with an empty `hostname` and `port: -1` when none was used. */
	proxy?: {
		enabled?: boolean | null;
		hostname?: string | null;
		port?: number | null;
		username?: string | null;
		password?: string | null;
	} | null;
	deviceOrientation?: string | null;
	/** The device language and region, for example `en_GB`, or `null` for the device default. */
	locale?: string | null;
	/** Whether the app was re-signed (iOS) or instrumented (Android) by Sauce Labs. */
	resigningEnabled?: boolean | null;
	systemAlertsDelayEnabled?: boolean | null;
	biometricsInterceptionEnabled?: boolean | null;
	groupFolderRedirectEnabled?: boolean | null;
	imageInjectionEnabled?: boolean | null;
	audioInjectionEnabled?: boolean | null;
	networkCaptureEnabled?: boolean | null;
	vitalsEnabled?: boolean | null;
	/** Device vitals (field name kept for compatibility). Same as `vitalsEnabled`. */
	testfairyEnabled?: boolean | null;
	backtraceEnabled?: boolean | null;
	bypassScreenshotRestrictionEnabled?: boolean | null;
	/** Whether the device audio was recorded. */
	audioSupportEnabled?: boolean | null;
	setupDeviceLock?: boolean | null;
};

/** An app file in App Storage. */
export type SauceLabsRdcApplicationSummary = {
	/** The file id in App Storage. */
	appStorageId?: string | null;
	/** The id of the app group in App Storage that the file belongs to. */
	groupId?: number | null;
	filename?: string | null;
	/** The app name read from the file. */
	name?: string | null;
	/** The Android package name or iOS bundle id. */
	packageName?: string | null;
	version?: string | null;
	/** The Android version code. */
	versionCode?: string | null;
	/** The iOS short version. */
	shortVersion?: string | null;
	/** The minimum Android API level. `null` on iOS. */
	minSdkLevel?: number | null;
	/** The target Android API level. `null` on iOS. */
	targetSdkLevel?: number | null;
	/** The minimum iOS version. `null` on Android. */
	minOsVersion?: string | null;
	/** The target iOS version. `null` on Android. */
	targetOsVersion?: string | null;
	/** The tags of the file in App Storage. */
	tags?: Array<string> | null;
} | null;

/** One device model and OS version, with its specifications and capabilities. Responses can contain additional fields that are internal to Sauce Labs; ignore them. */
export type SauceLabsRdcDeviceDescriptor = {
	/** The device id. Use it to refer to this device in other endpoints and in test configurations. */
	id?: string | null;
	/** The device name shown in the Sauce Labs UI. */
	name?: string | null;
	/** The manufacturer(s) of the device. */
	manufacturer?: Array<string> | null;
	/** The manufacturer's model number. */
	modelNumber?: string | null;
	/** The operating system. */
	os?: string | null;
	/** The installed OS version. */
	osVersion?: string | null;
	/** The Android API level. `0` on iOS. */
	apiLevel?: number | null;
	/** The CPU architecture (ABI) apps must be built for, for example `arm64-v8a` on Android or `arm64` on iOS. */
	abiType?: string | null;
	/** The CPU family. */
	cpuType?: string | null;
	/** Whether the CPU is an ARM CPU. */
	isArm?: boolean | null;
	/** The number of CPU cores. */
	cpuCores?: number | null;
	/** The CPU frequency in MHz. */
	cpuFrequency?: number | null;
	/** The RAM size in MB. */
	ramSize?: number | null;
	/** The internal storage size in MB. */
	internalStorageSize?: number | null;
	/** The SD card size in MB. `0` when the device has none. */
	sdCardSize?: number | null;
	/** The screen diagonal in inches. */
	screenSize?: number | null;
	/** The screen width in pixels. */
	resolutionWidth?: number | null;
	/** The screen height in pixels. */
	resolutionHeight?: number | null;
	/** The screen density in dots per inch. */
	dpi?: number | null;
	/** The Android density bucket of the screen (`mdpi`, `hdpi`, `xhdpi`, `xxhdpi`, `xxxhdpi`), or `unknown`. */
	dpiName?: string | null;
	/** The number of pixels per point (iOS scale factor); `1` on Android. */
	pixelsPerPoint?: number | null;
	/** Whether the device is a tablet. */
	isTablet?: boolean | null;
	/** `IPHONE` or `IPAD` for iOS devices, `ANY` for Android devices. */
	deviceFamily?: string | null;
	/** The orientation the device starts a test in. */
	defaultOrientation?: string | null;
	/** Whether the navigation buttons are on screen rather than physical. */
	hasOnScreenButtons?: boolean | null;
	/** `true` for a private device of your organization, `false` for a public device. */
	isPrivate?: boolean | null;
	/** Whether Appium can test web apps in the device's browser. */
	supportsAppiumWebAppTesting?: boolean | null;
	/** Whether the GPS location can be mocked. */
	supportsMockLocations?: boolean | null;
	/** Whether a device-wide HTTP proxy can be set. */
	supportsGlobalProxy?: boolean | null;
};

/** The state of a device. */
export type SauceLabsRdcDeviceState = string;

/** The current state of one device model. */
export type SauceLabsRdcDeviceStatus = {
	/** The device id. */
	descriptor?: string | null;
	state?: SauceLabsRdcDeviceState | null;
	/** Who is using the device: the username, for a private device that is `IN_USE` when you are allowed to see it. Empty otherwise. */
	inUseBy?: Array<{
		username?: string | null;
	}> | null;
	/** `true` for a private device of your organization. */
	isPrivateDevice?: boolean | null;
};

export type SauceLabsRdcDevicesStatusResponse = {
	devices?: Array<SauceLabsRdcDeviceStatus> | null;
};

/** One test in full. Responses can contain additional fields that are internal to Sauce Labs; ignore them. */
export type SauceLabsRdcJob = {
	/** The id of the test. */
	id?: string | null;
	/** The name of the test. */
	name?: string | null;
	status?: SauceLabsRdcJobStatus | null;
	/** Same as `status`. */
	consolidated_status?: SauceLabsRdcJobStatus | null;
	/** `true` or `false` once the test has a result; `null` while it is running or when it has no pass/fail result. */
	passed?: boolean | null;
	/** Why the test ended with status `error`, for example the app could not be installed, no device matched, or the test was stopped. `null` otherwise. */
	error?: string | null;
	/** Warnings raised while the test ran that you should know about. */
	warnings?: Array<{
		value?: string | null;
	}> | null;
	test_report_type?: SauceLabsRdcJobType | null;
	/** The automation framework of an automated test, or `null` for a Live Testing or Virtual USB session. */
	automation_backend?: string | null;
	/** `true` for a Live Testing or Virtual USB session, `false` for an automated test. */
	manual?: boolean | null;
	/** The username of the user who started the test. */
	owner_sauce?: string | null;
	/** The client that started the test, from its `User-Agent`, for example `saucectl/0.215.0`. */
	client?: string | null;
	/** The build the test belongs to, or `null`. */
	build?: string | null;
	/** The tags of the test. */
	tags?: Array<string> | null;
	/** When the test was requested, as Unix time in milliseconds (what `Date.now()` returns in JavaScript). */
	creation_time?: number | null;
	/** When the test started on the device, as Unix time in milliseconds (what `Date.now()` returns in JavaScript). */
	start_time?: number | null;
	/** When the test ended, as Unix time in milliseconds (what `Date.now()` returns in JavaScript). Equal to `start_time` while the test is running. */
	end_time?: number | null;
	/** The name of the device the test ran on, or `null` while no device is assigned. */
	device_name?: string | null;
	/** `Android` or `iOS`, or `null` while no device is assigned. */
	os?: string | null;
	/** The OS version of the device, or `null` while no device is assigned. */
	os_version?: string | null;
	/** The device the test ran on, or `null` while no device is assigned. */
	device_descriptor?: SauceLabsRdcDeviceDescriptor | null;
	/** The app under test, from App Storage. `null` when the test did not use an app from App Storage. */
	application_summary?: SauceLabsRdcApplicationSummary | null;
	/** The settings the app ran with. `null` when `application_summary` is `null`. */
	app_settings?: SauceLabsRdcAppSettings | null;
	/** For an XCTest test, the `.xctestrun` file from App Storage. `null` otherwise. */
	xctestrunfile_info?: SauceLabsRdcApplicationSummary | null;
	/** Download link for the video of the test, or `null` when there is none. */
	video_url?: string | null;
	/** Download link for the device log. */
	device_log_url?: string | null;
	/** Download link for the Appium log (Appium tests, and Access API sessions that requested it) or the XCUITest log (XCUITest and XCTest tests). `null` for Espresso tests and Live Testing sessions. */
	framework_log_url?: string | null;
	/** Download link for the Appium requests of an Appium test. `null` otherwise. */
	requests_url?: string | null;
	/** Download link for the WebDriverAgent log of an Appium test on iOS, when one was captured. `null` otherwise. */
	wda_log_url?: string | null;
	/** Download link for the test cases of an Espresso, XCUITest or XCTest test. `null` otherwise. */
	test_cases_url?: string | null;
	/** Download link for the JUnit report of an Espresso, XCUITest or XCTest test. `null` otherwise. */
	junit_log_url?: string | null;
	/** Download link for the network capture (HAR), when network capture was on. `null` otherwise. */
	network_log_url?: string | null;
	/** Device vitals (field name kept for compatibility): download link, when vitals were on. `null` otherwise. */
	testfairy_log_url?: string | null;
	/** Download link for the crash report, when a crash was captured. `null` otherwise. */
	crash_log_url?: string | null;
	/** Download link for the device events of an Appium test, when captured. `null` otherwise. */
	device_events_url?: string | null;
	/** Link to the crash and error reports of the app in Sauce Labs Error Reporting, when enabled. `null` otherwise. */
	backtrace_url?: string | null;
	/** The screenshots taken during the test, each with its download link. */
	screenshots?: Array<{
		id?: string | null;
		url?: string | null;
	}> | null;
	/** Whether a video was recorded. Always `true` except for Access API sessions that opted out. */
	record_video?: boolean | null;
	/** The name of the Sauce Connect tunnel used by the test, or `null`. */
	assigned_tunnel_id?: string | null;
	/** `true` when the test used a Sauce Connect tunnel. */
	proxied?: boolean | null;
	/** `true` when the test ran with a network profile or custom network conditions. */
	has_network_conditioning?: boolean | null;
	/** The Appium session id of an Appium test. `null` otherwise. */
	appium_session_id?: string | null;
	/** The Appium version of an Appium test, as requested (for example `latest` or `2.11.0`). `null` otherwise. */
	appium_version?: string | null;
	/** The session id of a Real Device Access API session. `null` otherwise. */
	api_session_id?: string | null;
	/** Quote this id when contacting Sauce Labs support about the test. `null` while no device is assigned. */
	device_context_id?: string | null;
	/** The custom data set on an Appium test with the `custom-data` capability. `null` otherwise. */
	'custom-data'?: Record<string, SauceLabsJsonValue> | null;
};

/** One page of tests. */
export type SauceLabsRdcJobList = {
	entities?: Array<SauceLabsRdcJobSummary> | null;
	/** The page you received. */
	metaData?: {
		/** The position of the first test in this page, starting at 1. */
		offset?: number | null;
		/** The page size that was applied. */
		limit?: number | null;
		/** `true` when more tests follow this page. */
		moreAvailable?: boolean | null;
		/** Always `DESCENDING`: newest tests first. */
		sortDirection?: string | null;
	} | null;
};

/** The status of a test. - `in progress` — the test is queued or running. - `passed` — the test ran and passed. - `failed` — the test ran and at least one test case failed, or the test was marked as failed. - `error` — the test could not run or was stopped; the reason is in `error`. - `complete` —… */
export type SauceLabsRdcJobStatus = string;

/** One test in a list. Responses can contain additional fields that are internal to Sauce Labs; ignore them. */
export type SauceLabsRdcJobSummary = {
	/** The id of the test. */
	id?: string | null;
	/** The name of the test. */
	name?: string | null;
	status?: SauceLabsRdcJobStatus | null;
	/** Same as `status`. */
	consolidated_status?: SauceLabsRdcJobStatus | null;
	test_report_type?: SauceLabsRdcJobType | null;
	/** The automation framework of an automated test, or `null` for a Live Testing or Virtual USB session. */
	automation_backend?: string | null;
	/** `true` for a Live Testing or Virtual USB session, `false` for an automated test. */
	manual?: boolean | null;
	/** The username of the user who started the test. */
	owner_sauce?: string | null;
	/** The name of the device the test ran on, or `null` while no device is assigned. */
	device_name?: string | null;
	/** `Android` or `iOS`, or `null` while no device is assigned. */
	os?: string | null;
	/** The OS version of the device, or `null` while no device is assigned. */
	os_version?: string | null;
	/** In a list entry this is the start time, not the request time: the same value as `start_time`. Use Get a Specific Real Device Job for the request time. Unix time in milliseconds (what `Date.now()` returns in JavaScript). */
	creation_time?: number | null;
	/** When the test started on the device, as Unix time in milliseconds (what `Date.now()` returns in JavaScript). */
	start_time?: number | null;
	/** When the test ended, as Unix time in milliseconds (what `Date.now()` returns in JavaScript). Equal to `start_time` while the test is running. */
	end_time?: number | null;
	/** The name of the Sauce Connect tunnel used by the test, or `null`. */
	assigned_tunnel_id?: string | null;
	/** `true` when a crash report was captured for the test. */
	has_crashed?: boolean | null;
};

/** The type of a test. - `APPIUM` — an Appium test. - `ANDROID_INSTRUMENTATION` — an Espresso test. - `XCUITEST` — an XCUITest or XCTest test. - `LIVE` — a Live Testing session. - `API` — a Real Device Access API session. - `VIRTUAL_USB` — a Virtual USB session. */
export type SauceLabsRdcJobType = string;

/** One private device of your organization. */
export type SauceLabsRdcManagedDevice = {
	/** The device id. */
	id?: string | null;
	/** The device name shown in the Sauce Labs UI. */
	name?: string | null;
	os?: {
		name?: string | null;
		version?: string | null;
	} | null;
	/** The screen diagonal in inches. */
	screenSize?: number | null;
	resolutionWidth?: number | null;
	resolutionHeight?: number | null;
	state?: SauceLabsRdcDeviceState | null;
	/** The id of the first team the device is assigned to, or `null`. Kept for compatibility; use `teams`. */
	team?: string | null;
	/** The ids of the teams the device is assigned to. Empty when the whole organization can use it. */
	teams?: Array<string> | null;
	/** Package names (Android) or bundle ids (iOS) of apps that stay installed, with their data, between sessions. */
	appWhitelist?: Array<string> | null;
	/** Emails of the Google accounts or Apple IDs that stay signed in between sessions. */
	accountWhitelist?: Array<string> | null;
	/** Bundle ids of iOS system apps your tests may use. Always empty on Android. */
	systemAppAllowlist?: Array<string> | null;
	/** Whether Apple Pay testing is enabled on this iOS device. `null` on Android. */
	applePaySupportEnabled?: boolean | null;
	/** Folders on an Android device that are not wiped between sessions. */
	skipCleaningFolders?: Array<string> | null;
};

export type SauceLabsRdcTestExecutionResponse = {
	/** The test that was started. */
	test_report?: {
		/** The id of the test. Use it with the other Jobs endpoints (`/v1/rdc/jobs/{job_id}`) to read the status and result and to download the video, logs and other results. */
		id?: string | null;
		/** The test in the Sauce Labs UI — `app.saucelabs.com` for US West, `app.eu-central-1.saucelabs.com` for EU Central, `app.us-east-4.saucelabs.com` for US East, `app.asia-south-2.saucelabs.com` for Asia South. */
		url?: string | null;
	} | null;
};

export type SauceLabsOperationInputs = {
	'activity.getForOrganization': {
		/** Return only jobs ran from the provided Unix timestamp on. */
		since?: string;
		/** Return only jobs ran until the provided Unix timestamp. */
		until?: string;
	};
	'activity.getForTeams': {
		/** Return results for the specified team id. */
		id?: Array<string>;
		/** Return only jobs ran from the provided Unix timestamp on. */
		since?: string;
		/** Return only jobs ran until the provided Unix timestamp. */
		until?: string;
	};
	'activity.getForUser': {
		/** Return only jobs that belongs to the specified user_id */
		user_id: string;
		/** Return only jobs ran from the provided Unix timestamp on. */
		since?: string;
		/** Return only jobs ran until the provided Unix timestamp. */
		until?: string;
		/** Specifies the ownership level. Supported values are: - user - organization */
		level?: string;
	};
	'activity.listForUsers': {
		/** Limit results to specific users. */
		users?: Array<string>;
		/** Return only jobs ran from the provided Unix timestamp on. */
		since?: string;
		/** Return only jobs ran until the provided Unix timestamp. */
		until?: string;
	};
	'aiAuthoring.artifacts.download': {
		/** Artifact UUID (accepts both dashed and dashless formats) */
		id: string;
	};
	'aiAuthoring.schedules.create': {
		/** Human-readable schedule name (1–255 characters) */
		name: string;
		settings: {
			/** Standard 5-field cron expression (minute hour day month weekday) */
			cron: string;
			/** IANA timezone identifier (e.g. "America/New_York", "Europe/London") */
			timezone: string;
			/** UUID of the user whose credentials are used to run the tests */
			runningUserId: string;
			/** ISO 8601 date after which the schedule becomes active. Runs will not trigger before this date. */
			startDate?: string;
			/** ISO 8601 date after which the schedule stops. No runs will trigger after this date. */
			endDate?: string;
			/** Maximum total number of runs the schedule may trigger. The schedule is disabled once reached. */
			maxRuns?: number;
			/** Name of an active Sauce Connect tunnel to route traffic through */
			scTunnelName?: string;
			/** Sauce Labs build name to group all scheduled runs under */
			buildName?: string;
		};
		/** UUIDs of the test suites to run on each trigger */
		testSuiteIds: Array<string>;
		/** Initial schedule state. Use ENABLED to start triggering immediately. */
		stateName: 'ENABLED' | 'DISABLED';
	};
	'aiAuthoring.schedules.delete': {
		/** Test schedule UUID */
		id: string;
	};
	'aiAuthoring.schedules.get': {
		/** Test schedule UUID */
		id: string;
	};
	'aiAuthoring.schedules.list': {
		/** Filter by specific schedule UUID(s). Accepts a single value or an array. */
		ids?: Array<string>;
		/** Case-insensitive search term matched against the schedule name */
		search?: string;
		/** ISO 8601 start date filter — only return schedules created on or after this date */
		startDate?: string;
		/** ISO 8601 end date filter — only return schedules created on or before this date */
		endDate?: string;
		/** Filter by creator user UUID */
		userId?: string;
		/** Filter by team UUID */
		teamId?: string;
		/** Number of results to skip (for offset-based pagination). Defaults to 0. */
		skip?: number;
		/** Maximum number of results to return */
		limit?: number;
		/** Filter schedules that contain any of these test suite UUID(s). Accepts a single value or an array. */
		testSuiteIds?: Array<string>;
	};
	'aiAuthoring.schedules.update': {
		/** Test schedule UUID */
		id: string;
		/** New schedule name (1–255 characters) */
		name?: string;
		settings?: {
			/** ISO 8601 start date. Set to null to remove the constraint. */
			startDate?: string;
			/** ISO 8601 end date. Set to null to remove the constraint. */
			endDate?: string;
			/** Maximum total number of runs. Set to null to remove the limit. */
			maxRuns?: number;
			/** Standard 5-field cron expression (minute hour day month weekday) */
			cron?: string;
			/** IANA timezone identifier (e.g. "America/New_York", "Europe/London") */
			timezone?: string;
			/** Name of an active Sauce Connect tunnel. Set to null to remove. */
			scTunnelName?: string | null;
			/** Sauce Labs build name. Set to null to remove. */
			buildName?: string | null;
			/** UUID of the user whose credentials are used to run the tests */
			runningUserId?: string;
		};
		/** Replace all test suites with these UUIDs. Mutually exclusive with addTestSuiteIds/removeTestSuiteIds. */
		testSuiteIds?: Array<string>;
		/** Test suite UUIDs to append to the schedule */
		addTestSuiteIds?: Array<string>;
		/** Test suite UUIDs to remove from the schedule */
		removeTestSuiteIds?: Array<string>;
		/** Set to ENABLED to activate or DISABLED to pause the schedule */
		stateName?: 'ENABLED' | 'DISABLED';
	};
	'aiAuthoring.testCases.delete': {
		/** Test case ObjectId (24-character hex string) */
		id: string;
	};
	'aiAuthoring.testCases.generate': {
		/** Human-readable test case name (1–255 characters) */
		name: string;
		/** UUID (dashed or dashless). Dashes are stripped automatically. */
		testSuiteId?: string;
		/** User-defined tags to assign to the generated test case. Up to 20 tags, each at most 60 characters. */
		tags?: Array<string>;
		runSettings: {
			target: {
				/** W3C WebDriver capabilities object (e.g. browserName, platformName, browserVersion) */
				capabilities: Record<string, SauceLabsJsonValue>;
			};
			/** Fully qualified URL to test against (max 2048 characters) */
			testUrl?: string;
			/** Name of an active Sauce Connect tunnel to route traffic through */
			scTunnelName?: string;
		};
		promptSettings: {
			/** Natural language test prompt describing what the test should do (1–20 000 characters) */
			intent: string;
			/** Maximum number of AI actions during generation (1–200). */
			maxSteps?: number;
		};
		/** Generation timeout in milliseconds (from 1 minute to 1 hour). */
		timeout?: number;
	};
	'aiAuthoring.testCases.get': {
		/** Test case ObjectId (24-character hex string) */
		id: string;
	};
	'aiAuthoring.testCases.getCode': {
		/** Test case ObjectId (24-character hex string) */
		id: string;
		/** Code generation target name (e.g. javascript_webdriverio). Call `GET /testcases/{id}/code/targets` first to discover valid values for this test case. */
		target: string;
	};
	'aiAuthoring.testCases.getGeneration': {
		/** Task ID */
		taskId: string;
	};
	'aiAuthoring.testCases.getRun': {
		/** Test case ObjectId (24-character hex string) */
		id: string;
		/** Test case run UUID */
		runId: string;
	};
	'aiAuthoring.testCases.list': {
		/** Case-insensitive search term matched against the test case name */
		search?: string;
		/** ISO 8601 start date filter — only return test cases created on or after this date */
		startDate?: string;
		/** ISO 8601 end date filter — only return test cases created on or before this date */
		endDate?: string;
		/** Filter by creator user UUID */
		userId?: string;
		/** Filter by team UUID */
		teamId?: string;
		/** Filter by test suite UUID(s). Pass "null" to find unassigned test cases. Accepts a single value or an array. */
		testSuiteId?: Array<string | null>;
		/** Filter by tag(s). Returns test cases that have at least one of the specified tags. Accepts a single value or an array. */
		tags?: Array<string>;
		/** Number of results to skip (for offset-based pagination). Defaults to 0. */
		skip?: number;
		/** Maximum number of results to return. Set to 0 to only retrieve the total count. */
		limit?: number;
	};
	'aiAuthoring.testCases.listCodeTargets': {
		/** Test case ObjectId (24-character hex string) */
		id: string;
	};
	'aiAuthoring.testCases.listRuns': {
		/** Test case ObjectId (24-character hex string) */
		id: string;
		/** ISO 8601 start date filter — only return runs created on or after this date */
		startDate?: string;
		/** ISO 8601 end date filter — only return runs created on or before this date */
		endDate?: string;
		/** Filter runs by the UUID of the user who initiated them */
		userId?: string;
		/** Filter runs by team UUID */
		teamId?: string;
		/** Filter runs by test case ObjectId */
		testCaseId?: string;
		/** Number of results to skip (for offset-based pagination). Defaults to 0. */
		skip?: number;
		/** Maximum number of results to return */
		limit?: number;
	};
	'aiAuthoring.testCases.listTags': Record<string, never>;
	'aiAuthoring.testCases.rename': {
		/** Test case ObjectId (24-character hex string) */
		id: string;
		/** Human-readable test case name (1–255 characters) */
		name: string;
	};
	'aiAuthoring.testCases.run': {
		/** Test case ObjectId (24-character hex string) */
		id: string;
		/** Sauce Labs build name to group the run under (max 100 characters) */
		buildName?: string | null;
		/** Name of an active Sauce Connect tunnel to route traffic through */
		scTunnelName?: string | null;
		/** List of browser/device targets to run the test against. Each entry specifies a capabilities object. */
		targets?: Array<{
			/** W3C WebDriver capabilities object (e.g. browserName, platformName, browserVersion) */
			capabilities: Record<string, SauceLabsJsonValue>;
		}>;
	};
	'aiAuthoring.testSuites.create': {
		/** Human-readable suite name (1–255 characters) */
		name: string;
		/** Free-form tags for categorization (each tag 1–100 characters) */
		tags?: Array<string>;
		/** Test case ObjectIds to include in the suite */
		testCases?: Array<string>;
	};
	'aiAuthoring.testSuites.delete': {
		/** Test suite UUID */
		id: string;
		/** When true, permanently deletes all test cases belonging to this suite as well */
		deleteTestCases?: boolean;
	};
	'aiAuthoring.testSuites.get': {
		/** Test suite UUID */
		id: string;
	};
	'aiAuthoring.testSuites.list': {
		/** Filter by specific test suite UUID(s). Accepts a single value or an array. */
		ids?: Array<string>;
		/** Case-insensitive search term matched against the suite name */
		search?: string;
		/** ISO 8601 start date filter — only return suites created on or after this date */
		startDate?: string;
		/** ISO 8601 end date filter — only return suites created on or before this date */
		endDate?: string;
		/** Filter by creator user UUID */
		userId?: string;
		/** Filter by team UUID */
		teamId?: string;
		/** Number of results to skip (for offset-based pagination). Defaults to 0. */
		skip?: number;
		/** Maximum number of results to return */
		limit?: number;
	};
	'aiAuthoring.testSuites.run': {
		/** Test suite UUID */
		id: string;
		/** Sauce Labs build name to group all suite runs under (max 255 characters) */
		buildName?: string | null;
	};
	'aiAuthoring.testSuites.update': {
		/** Test suite UUID */
		id: string;
		/** New suite name (1–255 characters) */
		name?: string;
		/** Replace all tags with this list (each tag 1–100 characters) */
		tags?: Array<string>;
		/** Replace all test cases in the suite with these ObjectIds. Mutually exclusive with addTestCases/removeTestCases. */
		testCases?: Array<string>;
		/** Test case ObjectIds to append to the suite */
		addTestCases?: Array<string>;
		/** Test case ObjectIds to remove from the suite */
		removeTestCases?: Array<string>;
	};
	'aiAuthoring.variables.create': {
		/** Scope at which the variable is defined. The variable inherits the caller team via the auth context. */
		scope: 'org' | 'team' | 'testSuite' | 'testCase';
		/** Required when scope=testSuite. Must be omitted for other scopes. */
		testSuiteId?: string;
		/** Required when scope=testCase. Must be omitted for other scopes. */
		testCaseId?: string;
		/** Variable name (1–255 characters; letters, digits, and underscores only) */
		name: string;
		/** Optional human-readable description of the variable (max 1000 characters). */
		description?: string;
		/** When true, the value is stored separately in variableSecrets and never returned in GET /variables responses. */
		isSecret: boolean;
		/** Plaintext value (1+ characters). For secrets, the value is stored separately and never returned in GET /variables responses. */
		value: string;
	};
	'aiAuthoring.variables.delete': {
		/** Variable UUID */
		id: string;
		/** The `lastUpdate` value from the prior GET response (ISO 8601). Used for optimistic concurrency control — the request returns 412 if the variable has been modified since. */
		expectedLastUpdate: string;
	};
	'aiAuthoring.variables.get': {
		/** Variable UUID */
		id: string;
	};
	'aiAuthoring.variables.list': {
		/** Number of results to skip (for offset-based pagination). Defaults to 0. */
		skip?: number;
		/** Maximum number of results to return (1–200). */
		limit?: number;
		/** Filter by scope: org, team, testSuite, or testCase. Org-scoped variables are visible to every team in the org; other scopes are restricted to the caller`s team. */
		scope?: 'org' | 'team' | 'testSuite' | 'testCase';
		/** Filter by test suite UUID (required when scope=testSuite) */
		testSuiteId?: string;
		/** Filter by test case ObjectId (required when scope=testCase) */
		testCaseId?: string;
		/** Case-insensitive search term matched against the variable name */
		search?: string;
	};
	'aiAuthoring.variables.update': {
		/** Variable UUID */
		id: string;
		/** New variable name (1–255 characters; letters, digits, and underscores only) */
		name?: string;
		/** New description (max 1000 characters). Send an empty string to clear it; omit to leave it unchanged. */
		description?: string;
		/** New value (plaintext, 1+ characters) */
		value?: string;
		/** Toggle the secret flag. A new `value` is optional in either direction: when omitted, the existing value is moved across the variable/secret boundary so a UI toggle flip works without re-supplying it. */
		isSecret?: boolean;
		/** The `lastUpdate` value from the prior GET response (ISO 8601). Used for optimistic concurrency control — the request returns 412 if the variable has been modified since. */
		expectedLastUpdate: string;
	};
	'aiInsights.ask': {
		/** Your question, in plain language. For more precise answers, include a time range, build name, or job ID. Example: "Why did build <build> fail?" */
		prompt: string;
	};
	'analytics.getBuildsAndTests': {
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end: string;
		/** The amount of time backward from the current time that represents the period during which the test runs are executed. Acceptable units include d (day); h (hour); m (minute); s (second). */
		time_range: string;
		/** Specifies the scope of the owner parameter. Supported values are: - me - owner is the logged-in requestor. - organization - owner is all users the logged-in requestor's organization. - single - owner is one or more users in the logged-in requestor's organization. Setting this value makes the… */
		scope?: string;
		/** The name of one or more users in the requestor's organization who executed the requested tests. This parameter is required if the scope parameter is set to single. */
		owner?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - passed - errored - failed - complete */
		status?: string;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
	};
	'analytics.getTestMetrics': {
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end: string;
		/** The amount of time backward from the current time that represents the period during which the test runs are executed. Acceptable units include d (day); h (hour); m (minute); s (second). */
		time_range: string;
		/** The name of the test for which results are requested. */
		query: string;
		/** Specifies the scope of the owner parameter. Supported values are: - me - owner is the logged-in requestor. - organization - owner is all users the logged-in requestor's organization. - single - owner is one or more users in the logged-in requestor's organization. Setting this value makes the… */
		scope?: string;
		/** The name of one or more users in the requestor's organization who executed the requested tests. This parameter is required if the scope parameter is set to single. */
		owner?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - passed - errored - failed - complete */
		status?: string;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
	};
	'analytics.getTestTrends': {
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end: string;
		/** The amount of time backward from the current time that represents the period during which the test runs are executed. Acceptable units include d (day); h (hour); m (minute); s (second). */
		time_range: string;
		/** Specifies the scope of the owner parameter. Supported values are: - me - owner is the logged-in requestor. - organization - owner is all users the logged-in requestor's organization. - single - owner is one or more users in the logged-in requestor's organization. Setting this value makes the… */
		scope?: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - passed - errored - failed - complete */
		status?: string;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - orDefault value is or. */
		tag_filter_mode?: string;
	};
	'analytics.listTests': {
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end: string;
		/** The amount of time backward from the current time that represents the period during which the test runs are executed. Acceptable units include d (day); h (hour); m (minute); s (second). */
		time_range: string;
		/** Limit results to those grouped by this build name. */
		build?: string;
		/** Limit results to those without the build name provided. Default value is false. */
		build_missing?: boolean;
		/** Sort results by test creation time. Default value is true. */
		descending?: boolean;
		/** Limit results to only those that threw the specified error message. */
		error?: string;
		/** Limit results to only those with the specified name. */
		name?: string;
		/** Begin results list from this record number. Default value is 0 */
		from?: number;
		/** Limit results to the provided owner (username). */
		owner?: string;
		/** Specifies the scope of the owner parameter. Supported values are: - me - owner is the logged-in requestor. - organization - owner is all users the logged-in requestor's organization. - single - owner is one or more users in the logged-in requestor's organization. Setting this value makes the… */
		scope?: string;
		/** The maximum number of results to return. Default value is 10 */
		size?: number;
		/** Limit results to only those with a specified status. Supported values are: - passed - errored - failed - complete */
		status?: Array<string>;
	};
	'builds.get': {
		/** The type of test device associated with the build. Valid values are: - rdc - Real Device Builds - vdc - Emulator or Simulator Builds */
		build_source: string;
		/** The unique identifier of the build to retrieve. You can look up build IDs in your organization using the Lookup Builds endpoint. */
		build_id: string;
	};
	'builds.getForJob': {
		/** The type of test device associated with the job and build. Valid values are: - rdc - Real Device Builds - vdc - Emulator or Simulator Builds */
		build_source: string;
		/** The unique identifier of the job whose build you are looking up. You can look up job IDs in your organization using the Get Jobs endpoint. */
		job_id: string;
	};
	'builds.list': {
		/** The type of device for which you are getting builds. Valid values are: - rdc - Real Device Builds - vdc - Emulator or Simulator Builds */
		build_source: string;
		/** Returns any builds owned by the specified user that the authenticated user is authorized to view. You can look up the IDs of users in your organization using the Lookup Users endpoint. */
		user_id?: string;
		/** Returns all builds in the specified organization that the authenticated user is authorized to view. */
		org_id?: string;
		/** Returns all builds associated with the specified group that the authenticated user is authorized to view. */
		group_id?: string;
		/** Returns all builds for the specified team that the authenticated user is authorized to view. */
		team_id?: string;
		/** Returns only builds where the status matches the list of values specified. Valid values are: - running - Any job in the build has a state of running, new, or queued. - error - The build is not running and at least one job in the build has a state of errored. - failed - The build is not running… */
		status?: Array<string>;
		/** Returns only builds where the earliest job ran on or after this Unix timestamp. */
		start?: string;
		/** Returns only builds where the latest job ran on or before this Unix timestamp. */
		end?: string;
		/** The maximum number of builds to return in the response. */
		limit?: number;
		/** Returns builds with a matching build name. */
		name?: string;
		/** Begins the set of results at this index number. */
		offset?: number;
		/** Sorts the results in alphabetically ascending or descending order. Valid values are: - asc - Ascending - desc - Descending */
		sort?: string;
	};
	'builds.listJobs': {
		/** The type of test device associated with the build and its jobs. Valid values are: - rdc - Real Device Builds - vdc - Emulator or Simulator Builds */
		build_source: string;
		/** The unique identifier of the build whose jobs you are looking up. You can look up build IDs in your organization using the Lookup Builds endpoint. */
		build_id: string;
		/** Returns only jobs that have been modified after this unicode timestamp. */
		modified_since?: string;
		/** Returns jobs based on whether they completed, meaning the tests ran uninterrupted to completion: - true - Return jobs that have a completed state of true. - false - Return jobs that have a completed state of false. */
		completed?: boolean;
		/** Returns jobs based on their errored state: - true - Return jobs that have an errored state of true. - false - Return jobs that have an errored state of false. */
		errored?: boolean;
		/** Returns jobs based on their failed state: - true - Return jobs that have a failed state of true. - false - Return jobs that have a failed state of false. */
		failed?: boolean;
		/** Returns jobs based on whether they have finished, meaning they are no longer running, but may not have run to completion: - true - Return jobs that have a finished state of true. - false - Return jobs that have a finished state of false. */
		finished?: boolean;
		/** Returns jobs based on their new state: - true - Return jobs that have a new state of true. - false - Return jobs that have a new state of false. */
		new?: boolean;
		/** Returns jobs based on their passed state: - true - Return jobs that have a passed state of true. - false - Return jobs that have a passed state of false. */
		passed?: boolean;
		/** Returns jobs based on whether they were run on public devices: - true - Return jobs that have a public state of true. - false - Return jobs that have a public state of false. */
		public?: boolean;
		/** Returns jobs based on whether their current state is queued: - true - Return jobs that have a queued state of true. - false - Return jobs that have a queued state of false. */
		queued?: boolean;
		/** Returns jobs based on whether they are currently in a running state: - true - Return jobs that are currently running. - false - Return jobs that are not currently running. */
		running?: boolean;
		/** Returns jobs based on whether they are identified as faulty, meaning either errored or failed state is true. - true - Return jobs that have a faulty state of true. - false - Return jobs that have a faulty state of false. */
		faulty?: boolean;
	};
	'deviceAccess.appium.getServer': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.appium.listVersions': Record<string, never>;
	'deviceAccess.appium.startServer': {
		/** The id of the device session */
		sessionId: string;
		/** The Appium version to use. If omitted, the platform default version is used. Use `GET /appium/versions` to list available versions. See https://docs.saucelabs.com/mobile-apps/automated-testing/appium/appium-versions/#real-devices */
		appiumVersion?: string;
	};
	'deviceAccess.device.applySettings': {
		/** The id of the device session */
		sessionId: string;
		/** The desired screen orientation. Supported on both **Android** and **iOS**. */
		orientation?: 'PORTRAIT' | 'LANDSCAPE';
		/** **Android only.** Sets the system-wide language and country (IETF BCP 47 format, e.g., 'en-US', 'fr-CA'). Not supported on iOS because changing locale requires a device reboot, which is not supported during an active session. */
		locale?: string;
		/** **Android only.** Enable or disable system animations to improve test stability and speed. */
		animations?: boolean;
	};
	'deviceAccess.device.getWebDriverAgentStatus': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.device.installApp': {
		/** The id of the device session */
		sessionId: string;
		/** This should be the location of your app in Sauce Labs App Storage Service (e.g., storage:filename=myapp.apk or storage:uuid) */
		app: string;
		/** Enable app instrumentation (includes app re-signing for iOS). Required for iOS app installation on cloud devices. Unlocks advanced features on both platforms. Automatically set to `true` if iOS app uses ad-hoc signing or advanced features are enabled. Setting to `false` may cause iOS… */
		enableInstrumentation?: boolean;
		/** If set to `true`, the app will automatically launch after a successful installation. */
		launchAfterInstall?: boolean;
		features?: {
			/** Enable system-wide network capture. */
			networkCapture?: boolean;
			/** Collect vitals from device while app is running. */
			deviceVitals?: boolean;
			/** Enable image injection through camera API. */
			imageInjection?: boolean;
			/** Enable interception of biometrics checks. */
			biometricsInterception?: boolean;
			bypassScreenshotRestriction?: boolean;
			errorReporting?: boolean;
		};
	};
	'deviceAccess.device.launchApp': {
		/** The id of the device session */
		sessionId: string;
		/** Bundle identifier (iOS) */
		bundleId?: string;
		/** Package Name of app to launch (Android) */
		packageName?: string;
		/** Main Activity Name of app to launch (Android) */
		activityName?: string;
	};
	'deviceAccess.device.launchWebDriverAgent': {
		/** The id of the device session */
		sessionId: string;
		/** Bundle identifier of the installed WDA */
		bundleId?: string;
	};
	'deviceAccess.device.listAppInstallations': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.device.openUrl': {
		/** The id of the device session */
		sessionId: string;
		url: string;
	};
	'deviceAccess.device.runShellCommand': {
		/** The id of the device session */
		sessionId: string;
		/** The shell command to execute on the device. Note: you do not need to prefix your command with 'adb shell' to run. */
		adbShellCommand: string;
	};
	'deviceAccess.device.takeScreenshot': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.device.uninstallApp': {
		/** The id of the device session */
		sessionId: string;
		/** The bundle identifier of the iOS app to uninstall. */
		bundleId?: string;
		/** The package name of the Android app to uninstall. */
		packageName?: string;
	};
	'deviceAccess.devices.list': {
		/** Filter by device identifier (supports regex). Matches the descriptor ID or device name. */
		deviceName?: string;
		/** Filter by device OS. Accepted values are ANDROID or IOS. */
		os?: string;
		/** Filter by device OS version. Will match major version or Regex. */
		osVersion?: string;
		/** Filter by device type. Accepted values are TABLET or PHONE. */
		deviceType?: string;
	};
	'deviceAccess.devices.listStatus': {
		/** Filter by device state */
		state?: SauceLabsRdaDeviceStatusInput;
		/** Show only private devices for the authenticated customer */
		privateOnly?: boolean;
		/** Filter by device identifier (supports regex). Matches both descriptor and deviceName fields. */
		deviceName?: string;
	};
	'deviceAccess.files.list': {
		/** The id of the device session */
		sessionId: string;
		/** The path to the directory to list files from. */
		path: string;
		bundleId?: SauceLabsRdaBundleIdInput;
	};
	'deviceAccess.files.pull': {
		/** The id of the device session */
		sessionId: string;
		/** The absolute path of the file on the device to retrieve. */
		path: string;
		bundleId?: SauceLabsRdaBundleIdInput;
	};
	'deviceAccess.files.push': {
		/** The id of the device session */
		sessionId: string;
		/** The absolute path on the device where the file should be saved (e.g., /Download/image.png). */
		destinationPath: string;
		bundleId?: SauceLabsRdaBundleIdInput;
		/** The binary content of the file to upload. */
		file: FileInput;
	};
	'deviceAccess.files.remove': {
		/** The id of the device session */
		sessionId: string;
		/** The path of the file to remove. */
		path: string;
		bundleId?: SauceLabsRdaBundleIdInput;
	};
	'deviceAccess.files.stat': {
		/** The id of the device session */
		sessionId: string;
		/** The absolute path of the file or directory on the device to get information about. */
		path: string;
		bundleId?: SauceLabsRdaBundleIdInput;
	};
	'deviceAccess.network.listProfiles': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.network.resetConditions': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.network.setConditions': {
		/** The id of the device session */
		sessionId: string;
		networkConditions: SauceLabsRdaNetworkConditionsInput;
	};
	'deviceAccess.network.setProfile': {
		/** The id of the device session */
		sessionId: string;
		/** The ID of the predefined network profile to apply. */
		networkProfile: string;
	};
	'deviceAccess.network.startCapture': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.network.stopCapture': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.proxy.delete': {
		/** The id of the device session */
		sessionId: string;
		/** The target host to make the request to */
		targetHost: string;
		/** The port the target host is listening on */
		targetPort: string;
		/** The path to make the request to. Can contain query parameters, which will be forwarded too. */
		targetPath: string;
	};
	'deviceAccess.proxy.get': {
		/** The id of the device session */
		sessionId: string;
		/** The target host to make the request to */
		targetHost: string;
		/** The port the target host is listening on */
		targetPort: string;
		/** The path to make the request to. Can contain query parameters, which will be forwarded too. */
		targetPath: string;
	};
	'deviceAccess.proxy.post': {
		/** The id of the device session */
		sessionId: string;
		/** The target host to make the request to */
		targetHost: string;
		/** The port the target host is listening on */
		targetPort: string;
		/** The path to make the request to. Can contain query parameters, which will be forwarded too. */
		targetPath: string;
	};
	'deviceAccess.proxy.put': {
		/** The id of the device session */
		sessionId: string;
		/** The target host to make the request to */
		targetHost: string;
		/** The port the target host is listening on */
		targetPort: string;
		/** The path to make the request to. Can contain query parameters, which will be forwarded too. */
		targetPath: string;
	};
	'deviceAccess.sessions.close': {
		/** The id of the device session */
		sessionId: string;
		/** Perform a device reboot after session release. Only applicable for private devices. */
		rebootDevice?: SauceLabsRdaRebootDeviceInput;
	};
	'deviceAccess.sessions.create': {
		device?: {
			/** Device identifier (supports regex). If omitted, any device will be selected. Matches both descriptor and deviceName fields. */
			deviceName?: string;
			/** Filter by operating system (Android or iOS). The enum is case insensitive. */
			os?: 'android' | 'ios';
		};
		configuration?: {
			tunnel?: SauceLabsRdaTunnelConfigurationInput;
			/** Session duration in ISO-8601 format. Sets the expiresAt timestamp; sessions will be forcefully closed after that time. Default: 6 hours. Max: 24 hours on private devices, 1 hour on public devices. A duration above the maximum your session qualifies for is capped rather than rejected, so read… */
			sessionDuration?: string;
		};
		/** Opens a test as soon as the device is ready, so you don't have to call [`startTest`](#operation/startTest) yourself. Takes the same fields as that endpoint; send `{}` for a test with a generated name, no build, no tags, and no artifacts. Needs `configuration.sessionDuration` set to 30 minutes… */
		autoStartTest?: SauceLabsRdaStartTestRequestInput;
	};
	'deviceAccess.sessions.endTest': {
		/** The id of the device session */
		sessionId: string;
		/** The test result. Case insensitive. Omit to leave the result undefined. */
		status?: 'passed' | 'failed';
	};
	'deviceAccess.sessions.get': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.sessions.list': {
		/** Filter out sessions returned based on state */
		state?: SauceLabsRdaSessionStateInput;
		/** Filter by device identifier (supports regex). Matches both descriptor and deviceName fields. */
		deviceName?: string;
	};
	'deviceAccess.sessions.listTests': {
		/** The id of the device session */
		sessionId: string;
	};
	'deviceAccess.sessions.startTest': {
		/** The id of the device session */
		sessionId: string;
		/** The name the test is shown under in the Sauce Labs UI. Defaults to a generated name. */
		testName?: string;
		/** Build identifier used to group this test with other tests of the same build. */
		build?: string;
		/** Tags to attach to the test, for filtering in the Sauce Labs UI. */
		tags?: Array<string>;
		artifacts?: SauceLabsRdaArtifactTogglesInput;
	};
	'identity.get': Record<string, never>;
	'insights.compareErrors': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Specified the time zone. Default value is +00:00. */
		time_zone?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
	};
	'insights.exportCoverageCsv': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Available values are:device, browser, os. */
		coverage_field: string;
		/** Return results only for the specified framework used to run the test. */
		automation_backend?: Array<string>;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
	};
	'insights.exportMaxConcurrencyCsv': {
		/** Return results only for tests run in virtual device cloud. Supported values are: - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start_date?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end_date?: string;
	};
	'insights.exportTestCasesCsv': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - complete - error - passed - failed */
		status?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - orDefault value is or. */
		tag_filter_mode?: string;
		/** Sort the dataset by the specified value. Available values are: - total_runs - name - complete_count - error_count - fail_count - pass_count - complete_rate - error_rate - failure_rate - pass_rate - avg_duration - median_duration - total_durationDefault value is total_runs. */
		sort_by?: string;
		/** Sort the dataset in ascending or descending order. Available values are: - asc - descDefault value is desc. */
		sort?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** If source is rdc, return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
	};
	'insights.getBuildTestTrends': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - complete - error - passed - failed */
		status?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - orDefault value is or. */
		tag_filter_mode?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** If source is rdc, return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
	};
	'insights.getCoverage': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Available values are: - device - browser - os */
		coverage_field: string;
		/** Return results only for the specified framework used to run the test. */
		automation_backend?: Array<string>;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
		/** Sort the dataset by the specified value. Available values are: - name - count - total_durationDefault value is count. */
		sort_by?: string;
		/** Sort the dataset in ascending or descending order. Available values are: - asc - descDefault value is desc. */
		sort?: string;
	};
	'insights.getErrorTrends': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - complete - error - passed - failed */
		status?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - orDefault value is or. */
		tag_filter_mode?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** If source is rdc, return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
	};
	'insights.getFilters': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Limit results to only those with a specified status. Supported values are: - passed - error - failed - completeDefault value is: ["error", "failed", "passed", "complete"] */
		status?: Array<string>;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: string;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - or Default value is or. */
		tag_filter_mode?: string;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** Return only jobs that belongs to the specified user_id */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** It supports error as a value. When you set must_have=error, jobs took to calculate the response must have ended with an error. */
		must_have?: string;
		/** Limit results to only those with the specified name. */
		name?: string;
	};
	'insights.getMaxConcurrency': {
		/** Return results only for tests run in virtual device cloud. Supported values are: - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start_date?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end_date?: string;
	};
	'insights.getStatusTrend': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Time period for grouping. Available values are: - 1h - 1d - 7d */
		groupby: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end: string;
		/** Specified the time zone. Default value is +00:00. */
		time_zone?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - orDefault value is or. */
		tag_filter_mode?: string;
		/** Limit results to only those with the specified name. */
		name?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** If source is rdc, return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
	};
	'insights.getTestCaseStats': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - complete - error - passed - failed */
		status?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - orDefault value is or. */
		tag_filter_mode?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** If source is rdc, return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
	};
	'insights.getTestTrends': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** Specified the time zone. Default value is +00:00. */
		time_zone?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - complete - error - passed - failed */
		status?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - or Default value is or. */
		tag_filter_mode?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** If source is rdc, return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
	};
	'insights.listErrors': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days) Default value is 1d */
		interval?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Identifies the number of records to return. Default value is 50. */
		limit?: number;
		/** Specifies the number of items to be skipped from the beginning of the list. Default value is 0. */
		offset?: number;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
	};
	'insights.listTestCases': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - complete - error - passed - failed */
		status?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - orDefault value is or. */
		tag_filter_mode?: string;
		/** Identifies the number of records to return. Default value is 50. */
		limit?: number;
		/** Specifies the number of items to be skipped from the beginning of the list. Default value is 0. */
		offset?: number;
		/** Sort the dataset by the specified value. Available values are: - total_runs - name - complete_count - error_count - fail_count - pass_count - complete_rate - error_rate - failure_rate - pass_rate - avg_duration - median_duration - total_durationDefault value is total_runs. */
		sort_by?: string;
		/** Sort the dataset in ascending or descending order. Available values are: - asc - descDefault value is desc. */
		sort?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** If source is rdc, return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
	};
	'insights.listTests': {
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud */
		source: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - orDefault value is or. */
		tag_filter_mode?: string;
		/** Limit results to only those that threw the specified error message. */
		error?: Array<string>;
		/** Limit results to only those with the specified name. */
		name?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Identifies the number of records to return. Default value is 50. */
		limit?: number;
		/** Specifies the number of items to be skipped from the beginning of the list. Default value is 0. */
		offset?: number;
		/** Sort the dataset by the specified value. Available values are: - duration - creation_timeDefault value is creation_time. */
		sort_by?: string;
		/** Sort the dataset in ascending or descending order. Available values are: - asc - descDefault value is desc. */
		sort?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** If source is rdc, return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
	};
	'insightsAll.exportCoverageCsv': {
		/** Available values are: - device - browser - os */
		coverage_field: string;
		/** Return results only for the specified framework used to run the test. */
		automation_backend?: Array<string>;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device CloudDefault value is: ["vdc", "rdc"] */
		source?: Array<string>;
	};
	'insightsAll.getBuildTestTrends': {
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device CloudDefault value is: ["vdc", "rdc"] */
		source?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - passed - error - failed - completeDefault value is: ["error", "failed", "passed", "complete"] */
		status?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - or Default value is or. */
		tag_filter_mode?: string;
	};
	'insightsAll.getCoverage': {
		/** Available values are: - device - browser - os */
		coverage_field: string;
		/** Return results only for the specified framework used to run the test. */
		automation_backend?: Array<string>;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
		/** Sort the dataset by the specified value. Available values are: - name - count - total_duration Default value is count. */
		sort_by?: string;
		/** Sort the dataset in ascending or descending order. Available values are: - asc - desc Default value is desc. */
		sort?: string;
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device CloudDefault value is: ["vdc", "rdc"] */
		source?: Array<string>;
	};
	'insightsAll.getErrorTrends': {
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device CloudDefault value is: ["vdc", "rdc"] */
		source?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - passed - error - failed - completeDefault value is: ["error", "failed", "passed", "complete"] */
		status?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - or Default value is or. */
		tag_filter_mode?: string;
	};
	'insightsAll.getFilters': {
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Limit results to only those with a specified status. Supported values are: - passed - error - failed - completeDefault value is: ["error", "failed", "passed", "complete"] */
		status?: Array<string>;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: string;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - or Default value is or. */
		tag_filter_mode?: string;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** Return only jobs that belongs to the specified user_id */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** It supports error as a value. When you set must_have=error, jobs took to calculate the response must have ended with an error. */
		must_have?: string;
		/** Limit results to only those with the specified name. */
		name?: string;
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device CloudDefault value is: ["vdc", "rdc"] */
		source?: Array<string>;
	};
	'insightsAll.getTestTrends': {
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Relative date filter. Available values are: - 1m (1 minute) - 15m (15 minutes) - 1h (1 hour) - 6h (6 hours) - 12h (12 hours) - 1d (1 day) - 7d (7 days) - 30d (30 days)Default value is 1d */
		interval?: string;
		/** Specified the time zone. Default value is +00:00. */
		time_zone?: string;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device CloudDefault value is: ["vdc", "rdc"] */
		source?: Array<string>;
		/** Limit results to only those with a specified status. Supported values are: - passed - error - failed - completeDefault value is: ["error", "failed", "passed", "complete"] */
		status?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - or Default value is or. */
		tag_filter_mode?: string;
	};
	'insightsAll.listTests': {
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device CloudDefault value is: ["vdc", "rdc"] */
		source?: Array<string>;
		/** Return only jobs that belongs to the specified user_id. */
		user_id?: string;
		/** Return results only for the specified group_id. */
		group_id?: string;
		/** Return results only for the specified team_id. */
		team_id?: string;
		/** Limit results to only those run on the specified framework. */
		automation_backend?: Array<string>;
		/** Limit results to those grouped by this build name. */
		build?: Array<string>;
		/** Limit results to only those run on the specified operating systems. */
		os?: Array<string>;
		/** Limit results to only those run on the specified device. */
		device?: Array<string>;
		/** Return results only for the specified device group. Available values are: - private - public */
		device_group?: string;
		/** Limit results to only those run on the specified browsers. */
		browser?: Array<string>;
		/** Limit results to only those run on the specified tag. */
		tag?: Array<string>;
		/** It changes the default behavior of tag filters: when you add multiple tag filters, the default behavior is or. When you add tag_filter_mode=and, the results are limited to only those with all tags provided. Available values are: - and - or Default value is or. */
		tag_filter_mode?: string;
		/** Limit results to only those that threw the specified error message. */
		error?: Array<string>;
		/** Limit results to only those with the specified name. */
		name?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end?: string;
		/** Identifies the number of records to return. Default value is 50. */
		limit?: number;
		/** Specifies the number of items to be skipped from the beginning of the list. Default value is 0. */
		offset?: number;
		/** Sort the dataset by the specified value. Available values are: - duration - creation_time Default value is creation_time. */
		sort_by?: string;
		/** Sort the dataset in ascending or descending order. Available values are: - asc - desc Default value is desc. */
		sort?: string;
		/** Limit results to only those with a specified status. Supported values are: - complete - error - passed - failed */
		status?: Array<string>;
		/** Limit results to those without the build name provided. Default value is false. */
		build_missing?: boolean;
	};
	'jobs.delete': {
		/** The Sauce Labs identifier of the job to delete. You can look up job IDs using the Get Jobs endpoint. */
		job_id: string;
		/** The username. */
		username: string;
	};
	'jobs.deleteAssets': {
		/** The username of the owner of the job. You can look up Sauce Labs users in your organization using the Lookup Users endpoint. */
		username: string;
		/** The Sauce Labs identifier of the job for which you are retrieving the asset list. You can look up job IDs using the Get Jobs endpoint. */
		job_id: string;
	};
	'jobs.downloadAsset': {
		/** The username of the owner of the job. You can look up Sauce Labs users in your organization using the Lookup Users endpoint. */
		username: string;
		/** The Sauce Labs identifier of the job for which you are retrieving the asset list. You can look up job IDs using the Get Jobs endpoint. */
		job_id: string;
		/** The name of the asset file you wish to download. You can look up file names using the List Job Assets endpoint. */
		file_name: string;
	};
	'jobs.downloadScreenshots': {
		/** The username of the owner of the job. You can look up Sauce Labs users in your organization using the Lookup Users endpoint. */
		username: string;
		/** The Sauce Labs identifier of the job for which you are retrieving the asset list. You can look up job IDs using the Get Jobs endpoint. */
		job_id: string;
	};
	'jobs.get': {
		/** The username of the Sauce Labs user whose jobs you are looking up. You can look up Sauce Labs users in your organization using the Lookup Users endpoint. */
		username: string;
		/** The Sauce Labs identifier of the job you are looking up. You can look up job IDs using the Get Jobs endpoint. */
		job_id: string;
	};
	'jobs.list': {
		/** The username of the Sauce Labs user whose jobs you are looking up. You can look up Sauce Labs users in your organization using the Lookup Users endpoint. */
		username: string;
		/** The maximum number of jobs to return. */
		limit?: number;
		/** Returns only the jobs beginning after this index number. */
		skip?: number;
		/** Return only jobs that ran on or after this Unix timestamp. */
		from?: string;
		/** Return only jobs that ran on or before this Unix timestamp. */
		to?: string;
		/** The format in which you want the results. Valid values are json or csv. */
		format?: string;
	};
	'jobs.listAssets': {
		/** The username of the owner of the job. You can look up Sauce Labs users in your organization using the Lookup Users endpoint. */
		username: string;
		/** The Sauce Labs identifier of the job for which you are retrieving the asset list. You can look up job IDs using the Get Jobs endpoint. */
		job_id: string;
	};
	'jobs.stop': {
		/** The username of the owner of the job to stop. You can look up Sauce Labs users in your organization using the Lookup Users endpoint. */
		username: string;
		/** The Sauce Labs identifier of the job to stop. You can look up job IDs using the Get Jobs endpoint. */
		job_id: string;
	};
	'jobs.update': {
		/** The username of the owner of the job you are updating. You can look up Sauce Labs users in your organization using the Lookup Users endpoint. */
		username: string;
		/** The Sauce Labs identifier of the job to be updated. You can look up job IDs using the Get Jobs endpoint. */
		job_id: string;
		/** A new name for the job. */
		name?: string;
		/** The set of distinguishing tags to apply to the job. */
		tags?: Array<string>;
		/** Specifies the level of visibility permitted for the job. Valid values are: - public - Visibility is unrestricted and available to anyone on the internet. - public restricted - Visibility is limited to the results page and video/screenshot assets. Logs and other metadata are hidden from… */
		public?: string;
		/** Asserts whether the job passed (true) or not (false). */
		passed?: boolean;
		/** Assign the job to a build. You can specify an existing build name or create a new one. */
		build?: string;
		/** Any relevant attributes you wish to add to the job details. */
		'custom-data'?: Record<string, SauceLabsJsonValue>;
	};
	'performance.acknowledgeRegimes': {
		/** The unique identifier of the relevant test. */
		job_id: string;
		/** Limit results to those beginning with this record number. */
		order_index: number;
	};
	'performance.discardOutliers': {
		/** Identifies the test for which outliers will be discarded. */
		job_id: string;
		/** Discard outlier tests beginning with this record number. */
		order_index: number;
	};
	'performance.get': {
		/** The unique identifier of the requested test results. */
		job_id: string;
		/** Set to false to return only basic job data, excluding metric values. Defaults to true. */
		full?: boolean;
	};
	'performance.getAssertions': {
		/** The unique identifier of the relevant test. */
		job_id: string;
		/** Provide a list of specific metric values to return. See Performance Metric Values for a list of supported metrics. */
		metric_names: Array<string>;
		/** Return results beginning with this record number. */
		order_index: number;
	};
	'performance.getBaseline': {
		/** The unique identifier of the relevant test. */
		job_id: string;
		/** Provide a list of specific metric values to return. If omitted, the result includes all metrics. See Performance Metric Values for a list of supported metrics. */
		metric_names: Array<string>;
		/** Return results beginning with this record number. */
		order_index: number;
		/** Filter results to those occurring on or after this regime. */
		regime_start?: number;
		/** Filter results to those occurring on or before this regime. */
		regime_end?: number;
	};
	'performance.getBaselineResets': {
		/** The unique identifier of the relevant test. */
		job_id: string;
	};
	'performance.getHistory': {
		/** Identifies the test for which outliers will be discarded. */
		job_id: string;
		/** Discard outlier tests beginning with this record number. */
		order_index: number;
		/** The maximum number of results to return. */
		limit?: number;
	};
	'performance.getRegimes': {
		/** The unique identifier of the relevant test. */
		job_id: string;
		/** A list of specific metrics values for which you want regime info. See Performance Metric Values for a list of supported metrics. */
		metric_names: Array<string>;
		/** Limit results to those beginning with this record number. */
		order_index: number;
		/** Specifies whether the regime should include baseline values. Default value is false. */
		include_baseline?: boolean;
	};
	'performance.list': {
		/** Filter results to return only tests run on a specific URL. */
		page_url?: string;
		/** Provide a list of specific metric values to return. If omitted, the result includes all metrics. See Performance Metric Values for a list of supported metrics. */
		metric_names?: Array<string>;
		/** Filter results based on tests run on or after this date. */
		start_date?: string;
		/** Filter results based on tests run on or before this date. */
		end_date?: string;
	};
	'performance.listDiscarded': {
		/** The unique identifier of the relevant test. */
		job_id: string;
		/** Return results beginning with this record number. */
		order_index: number;
	};
	'performance.resetBaseline': {
		/** The unique identifier of the relevant test. */
		job_id: string;
	};
	'platform.getAppiumEol': Record<string, never>;
	'platform.getStatus': Record<string, never>;
	'platform.listPlatforms': {
		/** The framework for which you are requesting supported platforms. Valid values are: - all - appium - webdriver */
		automation_api: string;
	};
	'privateDevices.list': Record<string, never>;
	'privateDevices.setTeams': {
		/** The id of one of your private devices, as listed by [Get Private Devices](#tag/private-real-device-management/GET/v1/rdc/device-management/devices). */
		device_id: string;
		/** The ids of the teams the device belongs to. An empty list removes every assignment. */
		ids: Array<string>;
	};
	'privateDevices.updateSettings': {
		/** The id of one of your private devices, as listed by [Get Private Devices](#tag/private-real-device-management/GET/v1/rdc/device-management/devices). */
		device_id: string;
		/** The device id. Optional; the id in the path is used. */
		id?: string;
		/** [Persist installed apps](https://docs.saucelabs.com/basics/acct-team-mgmt/private-device-mgmt/#app-allow-list) and their data between sessions: package names (Android) or bundle ids (iOS). At most 100 entries. */
		appWhitelist: Array<string>;
		/** Preserve [store and payment account sign-ins](https://docs.saucelabs.com/basics/acct-team-mgmt/private-device-mgmt/#account-allow-list) between sessions: the email of each Google account or Apple ID. At most 100 entries. */
		accountWhitelist: Array<string>;
		/** Allow access to [iOS preinstalled apps](https://docs.saucelabs.com/basics/acct-team-mgmt/private-device-mgmt/#system-app-allow-list-ios): their bundle ids. iOS only; ignored on Android. At most 100 entries. */
		systemAppAllowlist: Array<string>;
		/** Enable [Apple Pay testing](https://docs.saucelabs.com/basics/acct-team-mgmt/private-device-mgmt/#enable-apple-pay). iOS only; ignored on Android. Contact your Sauce Labs representative or Support for the additional configuration. */
		applePaySupportEnabled: boolean;
		/** [Retain folders](https://docs.saucelabs.com/basics/acct-team-mgmt/private-device-mgmt/#retain-foldersfilepath-android) on an Android device between sessions: absolute paths. At most 100 entries. */
		skipCleaningFolders: Array<string>;
	};
	'realDeviceJobs.delete': {
		/** The id of the test, as listed by [Get Real Device Jobs](#tag/jobs/GET/v1/rdc/jobs) or shown in the test's URL in the Sauce Labs UI. */
		job_id: string;
	};
	'realDeviceJobs.downloadAsset': {
		/** The id of the test, as listed by [Get Real Device Jobs](#tag/jobs/GET/v1/rdc/jobs) or shown in the test's URL in the Sauce Labs UI. */
		job_id: string;
		/** The file to download, from the table above. */
		asset:
			| 'deviceLogs'
			| 'appiumLogs'
			| 'appiumRequests'
			| 'wdaLogs'
			| 'xcuitestLogs'
			| 'testCases'
			| 'junit.xml'
			| 'video.mp4'
			| 'screenshots.zip'
			| 'network.har'
			| 'insights.json'
			| 'crash.json'
			| 'deviceEvents.json';
		/** Any value (for example `true`) returns a log as plain text even when the request asks for `application/json`. Has no effect on other assets. */
		download?: boolean;
	};
	'realDeviceJobs.get': {
		/** The id of the test, as listed by [Get Real Device Jobs](#tag/jobs/GET/v1/rdc/jobs) or shown in the test's URL in the Sauce Labs UI. */
		job_id: string;
	};
	'realDeviceJobs.list': {
		/** The number of tests per page, from 1 to 1000. A larger value is reduced to 1000; a value below 1 returns `400`. */
		limit?: number;
		/** The position of the first test to return, starting at 1. `0` is treated as `1`; a negative value returns `400`. */
		offset?: number;
		/** Return only tests of these types. Repeat the parameter for several types (`?type=ESPRESSO&type=XCUITEST`). Values must be upper case exactly as listed; any other value returns `404` with an empty body. Without `type`, the list holds `APPIUM`, `ESPRESSO`, `XCUITEST` and `API` tests. */
		type?: Array<
			'APPIUM' | 'ESPRESSO' | 'XCUITEST' | 'LIVE' | 'VIRTUAL_USB' | 'API'
		>;
		/** Return only tests with these statuses (see the `status` field of a test). Repeat the parameter for several statuses; a value that is not a status is ignored. `in progress` must be URL-encoded (`in%20progress`). */
		status?: Array<SauceLabsRdcJobStatusInput>;
		/** Return only the tests started by this Sauce Labs username. */
		owner?: string;
		/** Return only the tests of this team, by team id. Honoured for organization admins and in organizations with cross-team job sharing; other users always get their own team's tests. */
		team_id?: string;
	};
	'realDeviceJobs.startNativeTest': {
		test_framework: 'ANDROID_INSTRUMENTATION' | 'XCUITEST' | 'XCTEST';
		/** Your app under test in App Storage: an `.apk` for Espresso, an `.ipa` built for real devices for XCUITest and XCTest. */
		app_id: SauceLabsRdcAppStorageReferenceInput;
		device_query: SauceLabsRdcDeviceQueryInput;
		/** The name shown for this test in the Sauce Labs UI. Defaults to `<test_framework>-test`, for example `XCUITEST-test`. */
		test_name?: string;
		/** Groups this test with other tests of the same build in the Sauce Labs UI. Use an existing build name or create a new one. */
		build?: string;
		/** Tags for finding and filtering this test in the Sauce Labs UI. */
		tags?: Array<string>;
		/** Up to seven additional apps to install on the device before your test runs, for example a companion app your test opens. Same reference format as `app_id`; each app must be built for the same platform as `app_id`. */
		other_apps?: Array<SauceLabsRdcAppStorageReferenceInput>;
		/** Name of an active [Sauce Connect](https://docs.saucelabs.com/secure-connections/sauce-connect-5/) tunnel, to let the device reach servers behind your firewall. */
		tunnel_name?: string;
		/** Former name of `tunnel_name`. Still accepted; used only when `tunnel_name` is not set. */
		tunnel_identifier?: string;
		/** Username of the user who started the tunnel, when it is not you (a teammate's shared tunnel). */
		tunnel_owner?: string;
		/** Simulate a network condition for the whole test with one of the predefined profiles. Case insensitive. Ignored when `network_conditions` is also set. */
		network_profile?: SauceLabsRdcNetworkProfileInput;
		/** Simulate a custom network condition for the whole test. Takes precedence over `network_profile`. */
		network_conditions?: SauceLabsRdcNetworkConditionsInput;
		test_app_id?: SauceLabsRdcAppStorageReferenceInput;
		/** Run each test in its own `Instrumentation` instance with [Android Test Orchestrator](https://docs.saucelabs.com/mobile-apps/automated-testing/espresso-xcuitest/espresso/#usetestorchestrator), so shared state and crashes do not leak between tests. Combine with `test_options.clearPackageData` to… */
		use_test_orchestrator?: boolean;
		/** Which tests to run and how, as string key/value pairs — the same options as [`testOptions`](https://docs.saucelabs.com/mobile-apps/automated-testing/espresso-xcuitest/espresso/#testoptions) in `saucectl`: `class`, `notClass`, `package`, `notPackage`, `size`, `annotation`, `notAnnotation`,… */
		test_options?: { [key: string]: string };
		settings_overwrite?:
			| SauceLabsRdcAndroidSettingsOverwriteInput
			| SauceLabsRdcIosSettingsOverwriteInput;
		/** Run only these tests. Each entry is a test class, `TestTarget.TestClass`, or a single test, `TestTarget.TestClass/testMethod`. Leave the field out to run every test; an empty list runs none. */
		tests_to_run?: Array<string>;
		/** Run every test except these. Same entry format as `tests_to_run`. */
		tests_to_skip?: Array<string>;
		/** Environment variables passed to the test runner process, which your tests can read with `ProcessInfo.processInfo.environment`, as string key/value pairs. */
		env?: { [key: string]: string };
		/** Your `.xctestrun` file in App Storage, produced by `xcodebuild build-for-testing`. It defines which tests run and with which settings. Reference it by file id — `<id>`, `storage:<id>` or `storage://<id>`; the `storage:filename=` form is only available for `.apk` and `.ipa` files. */
		xc_test_run_file?: string;
	};
	'realDeviceJobs.stop': {
		/** The id of the test, as listed by [Get Real Device Jobs](#tag/jobs/GET/v1/rdc/jobs) or shown in the test's URL in the Sauce Labs UI. */
		job_id: string;
	};
	'realDeviceJobs.update': {
		/** The id of the test, as listed by [Get Real Device Jobs](#tag/jobs/GET/v1/rdc/jobs) or shown in the test's URL in the Sauce Labs UI. */
		job_id: string;
		/** A new name for the test: 1 to 255 characters, not blank, no emojis. Leading and trailing spaces are removed. */
		name?: string;
		/** The build to assign the test to; an existing build name or a new one. 1 to 255 characters: letters, digits, underscores and punctuation, no spaces. */
		build?: string;
		/** `true` marks the test as passed, `false` as failed. This sets the test's status and result as you see them in the UI and in the Jobs API. */
		passed?: boolean;
		/** The complete set of tags for the test; at most 10. Each tag is 1 to 255 characters: letters, digits, underscores and punctuation, no spaces. */
		tags?: Array<string>;
	};
	'realDevices.get': {
		/** The device id, as listed by [Get Devices](#tag/real-devices/GET/v1/rdc/devices). */
		device_id: string;
	};
	'realDevices.list': {
		/** Return only the devices whose id is exactly this value, or whose display name matches this pattern (a regular expression that must match the full name: `Samsung Galaxy S2[0-9].*`, `iPhone 1[5-6].*`). Leave it out to get all devices. */
		deviceId?: string;
	};
	'realDevices.listStatus': {
		/** Return only devices in these states. Repeat the parameter for several states (`?state=AVAILABLE&state=IN_USE`). Values are matched regardless of case. A value that is not one of the six states returns `400`. */
		state?: Array<SauceLabsRdcDeviceStateInput>;
		/** `true` returns only the private devices of your organization. */
		privateOnly?: boolean;
		/** Return only the devices whose id is exactly this value, or whose display name matches this pattern (a regular expression that must match the full name: `Samsung Galaxy S2[0-9].*`, `iPhone 1[5-6].*`). */
		deviceName?: string;
	};
	'serviceAccounts.create': {
		/** A user-friendly display name for the service account. The name must be between 1 and 128 characters and may include: - letters - digits - the following special characters: ', . - _ ~ ! @ # $ % ^ & * ( ) = + | / ? : ; [ ] { } */
		name: string;
		/** The unique identifier of the team to which the service account will be assigned. You can look up team IDs using the Lookup Teams endpoint. Note: Team admins can only create accounts in their active team. */
		team_uuid: string;
	};
	'serviceAccounts.delete': {
		/** The unique identifier of the service account. You can find the uuid in the URL of the service account details view in the Sauce Labs UI. You can also look up the uuid using the Lookup Service Accounts endpoint. */
		uuid: string;
	};
	'serviceAccounts.get': {
		/** The unique identifier of the service account. You can find the uuid in the URL of the service account details view in the Sauce Labs UI. You can also look up the uuid using the Lookup Service Accounts endpoint. */
		uuid: string;
	};
	'serviceAccounts.list': {
		/** Comma-separated service account IDs. */
		id?: string;
		/** Substring username search phrase. */
		username?: string;
		/** Comma-separated team IDs. */
		teams?: string;
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'serviceAccounts.resetAccessKey': {
		/** The unique identifier of the service account. You can find the uuid in the URL of the service account details view in the Sauce Labs UI. You can also look up the uuid using the Lookup Service Accounts endpoint. */
		uuid: string;
	};
	'serviceAccounts.update': {
		/** The unique identifier of the service account. You can find the uuid in the URL of the service account details view in the Sauce Labs UI. You can also look up the uuid using the Lookup Service Accounts endpoint. */
		uuid: string;
		/** A user-friendly display name for the service account. The name must be between 1 and 128 characters and may include: - letters - digits - the following special characters: ', . - _ ~ ! @ # $ % ^ & * ( ) = + | / ? : ; [ ] { } */
		name: string;
	};
	'storage.deleteFile': {
		/** The Sauce Labs identifier of the stored file. You can look up file IDs using the Get App Storage Files endpoint. */
		file_id: string;
	};
	'storage.deleteGroup': {
		/** The Sauce Labs identifier of the group of files. You can look up file IDs using the Get App Storage Groups endpoint. */
		group_id: string;
	};
	'storage.download': {
		/** The Sauce Labs identifier of the stored file. You can look up file IDs using the Get App Storage Files endpoint. */
		file_id: string;
	};
	'storage.getGroupSettings': {
		/** The unique identifier of the app group. You can look up group IDs using the Get App Storage Groups endpoint. */
		group_id: number;
	};
	'storage.getIcon': {
		/** Hash string of the particular icon. You can look up icon hashes using the Get App Storage Files endpoint. */
		icon_hash: string;
	};
	'storage.listFiles': {
		/** Any search term (such as app name, file name, description, build number or version) by which you want to filter results. */
		q?: string;
		/** The file name (case-insensitive) by which you want to search files. */
		name?: string;
		/** The app type associated with the file, such as android or ios. */
		kind?: Array<string>;
		/** One or more specific IDs of the files to return. */
		file_id?: Array<string>;
		/** SHA-256 hexadecimal (64 chars) hash of the file to look for. */
		sha256?: string;
		/** Available values are: - base64 - hash. The default value is base64. If set to hash, then only the icon_hash field will be populated in the file metadata, while the icon field will always be null. This helps to reduce the overall size of the JSON response significantly. */
		icon_repr?: string;
		/** One or more tags to include only files with these tags assigned into the resulting JSON. AND condition is applied if more than one tag is provided */
		tag?: Array<string>;
		/** One or more IDs of teams with which the files are shared. */
		team_id?: Array<string>;
		/** One or more IDs of organizations with which the files are shared. */
		org_id?: Array<string>;
		/** Return results beginning with a specific page. Default is 1. */
		page?: number;
		/** The number of results (max. 100) to be shown per page. */
		per_page?: string;
	};
	'storage.listGroups': {
		/** Any search term (such as build number or file name) by which you want to filter results. */
		q?: string;
		/** The app type associated with the group, such as android or ios. */
		kind?: string;
		/** One or more specific IDs of the groups to return. */
		group_id?: Array<string>;
		/** The project name of the groups to return. If no project_name is provided, only groups with no projects assigned are provided. You can look up projects by using the GET /v1/storage/projects endpoint. */
		project_name?: string;
		/** Available values are: - base64 - hash. The default value is base64. If set to hash, then only the icon_hash field will be populated in the file metadata, while the icon field will always be null. This helps to reduce the overall size of the JSON response significantly. */
		icon_repr?: string;
		/** Return results beginning with a specific page. Default is 1. */
		page?: number;
		/** The number of results (max. 100) to be shown per page. */
		per_page?: string;
	};
	'storage.listProjects': {
		/** The app type associated with the project(s), such as - android, - ios or - other. */
		kind?: string;
		/** Return results beginning with a specific page. Default is 1. */
		page?: number;
		/** The number of results (max 100) to be shown per page. */
		per_page?: string;
	};
	'storage.listTags': {
		/** Return results beginning with a specific page. Default is 1. */
		page?: number;
		/** The number of results (max. 100) to be shown per page. */
		per_page?: string;
	};
	'storage.shareGroup': {
		/** The unique identifier of the app group. You can look up group IDs using the Get App Storage Groups endpoint. */
		group_id: number;
		/** A list of team IDs to grant access to the group. The group's owner team is automatically included in the access list. */
		teams: Array<string>;
	};
	'storage.updateFile': {
		/** The Sauce Labs identifier of the stored file. You can look up file IDs using the Get App Storage Files endpoint. */
		file_id: string;
		/** The fields to change, sent inside "item". */
		item: {
			/** A description to more clearly distinguish the stored file in the Sauce Labs system. */
			description?: string;
			/** An optional list of comma-separated tag names assigned to the uploaded file. Each tag name length must be between 1 and 16 characters. Tag names must only consist of uppercase (A-Z), lowercase (a-z), digits (0-9), underscore ("_"), hyphen ("-"), and dot (".") characters. Tag names are… */
			tags?: string;
		};
	};
	'storage.updateGroupSettings': {
		/** The unique identifier of the app group. You can look up group IDs using the Get App Storage Groups endpoint. */
		group_id: number;
		/** The app group's settings. See the sample response below for the available settings. */
		settings: Record<string, SauceLabsJsonValue>;
	};
	'storage.upload': {
		/** The app file to upload: an .apk, .aab, .ipa or .zip. */
		payload: FileInput;
		/** The file name to store, with its extension (checkout-app.apk). */
		name: string;
		/** A description to distinguish your app. */
		description?: string;
		/** An optional list of comma-separated tag names assigned to the uploaded file. Each tag name length must be between 1 and 16 characters. Tag names must only consist of uppercase (A-Z), lowercase (a-z), digits (0-9), underscore ("_"), hyphen ("-"), and dot (".") characters. Tag names are… */
		tags?: string;
		/** An optional name for the project you want the file (group) to be assigned to. If the project doesn't exist, it will be created. Project names can only consist of alphanumeric (uppercase and lowercase) characters, along with underscores ("_"), hyphens ("-"), periods ("."), and spaces (" ").… */
		project_name?: string;
	};
	'teams.create': {
		/** A name for the new team. */
		name: string;
		/** The settings object specifies the concurrency allocations for the team within the organization. The available attributes are: - virtual_machines - INTEGERThe settings parameter is required, but you only need to include the applicable concurrency attribute(s) for the team. */
		settings: Record<string, SauceLabsJsonValue>;
		/** A description to distinguish the team in the organization. */
		description?: string;
	};
	'teams.delete': {
		/** The unique identifier of the team. You can look up the IDs of teams in your organization using the Lookup Teams endpoint. */
		team_id: string;
	};
	'teams.get': {
		/** The unique identifier of the team. You can look up the IDs of teams in your organization using the Lookup Teams endpoint. */
		team_id: string;
	};
	'teams.list': {
		/** Comma-separated team IDs. Allows to receive details of multiple teams at once. For example, id=3d60780314724ab8ac688b50aadd9ff9,f9acc7c5b1da4fd0902b184c4f0b6324 would return details of teams with IDs included in the provided list. */
		id?: string;
		/** Returns the set of teams that begin with the specified name value. For example, name=sauce would return all teams in the organization with names beginning with "sauce". */
		name?: string;
	};
	'teams.listMembers': {
		/** Identifies the team for which you are requesting the list of members. */
		team_id: string;
	};
	'teams.replace': {
		/** The unique identifier of the team. You can look up the IDs of teams in your organization using the Lookup Teams endpoint. */
		team_id: string;
		/** The name of the team as it will be after the update. Pass the current value to keep the name unchanged. */
		name: string;
		/** The updated concurrency allocations for the team. The available attributes are: - virtual_machines - INTEGERThe settings parameter is required, but you only need to include the applicable concurrency attribute(s) for the team. */
		settings: Record<string, SauceLabsJsonValue>;
		/** A description to distinguish the team in the organization. If the previous team definition included a description, omitting the parameter in the update will delete it from the team record. */
		description?: string;
	};
	'teams.resetAccessKeys': {
		/** Identifies the team for which you are resetting member access keys. */
		team_id: string;
	};
	'teams.update': {
		/** The unique identifier of the team. You can look up the ID of teams in your organization using the Lookup Teams endpoint. */
		team_id: string;
		/** An updated name for the team. */
		name?: string;
		/** The updated concurrency allocations for the team. The available attributes are: - virtual_machines - INTEGER */
		settings?: Record<string, SauceLabsJsonValue>;
		/** An updated description. */
		description?: string;
	};
	'tunnels.countJobs': {
		/** The authentication username of the user whose tunnels you are requesting. */
		username: string;
		/** The unique identifier of the requested tunnel. */
		tunnel_id: string;
	};
	'tunnels.get': {
		/** The authentication username of the owner of the requested tunnel. */
		username: string;
		/** The unique identifier of the requested tunnel. */
		tunnel_id: string;
	};
	'tunnels.list': {
		/** The authentication username of the user whose tunnels you are requesting. */
		username: string;
		/** Set to true to return all the tunnels info and not just IDs. Defaults to false. */
		full?: boolean;
		/** Set to true to return the tunnels IDs/info for all the tunnels shared with the specified user. If this option is set, the response type would be a dictionary mapping user name to a list of tunnels. Defaults to false. */
		all?: boolean;
		/** Predefined filter name that can be used to filter out the tunnels. Currently the following filters are supported: one_per_pool, v2alpha. */
		filter?: string;
	};
	'tunnels.listVersions': {
		/** Returns download information for the specified Sauce Connect client version (For example, 4.7.1). */
		client_version?: string;
		/** Returns download information for the Sauce Connect Proxy version with the specified host OS and CPU Architecture (For example, darwin-amd64). */
		client_host?: string;
		/** Set to `true` to return download information for all available Sauce Connect Proxy versions. Defaults to `false`. */
		all?: boolean;
	};
	'tunnels.stop': {
		/** The authentication username of the user whose tunnels you are requesting. */
		username: string;
		/** The unique identifier of the tunnel to stop. */
		tunnel_id: string;
	};
	'usage.getOrgConcurrency': {
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud Default value is: vdc */
		source?: Array<string>;
		/** Return results grouped by given granularity: - hourly - weekly - daily - monthly Default value is: daily */
		granularity?: string;
		/** Return results only for given resource type For Virtual Cloud tests: - virtual_machine - mac_virtual_machine - mac_arm_virtual_machine - android_arm_virtual_machine - total_virtual_machine For Real Device Cloud tests: - private_real_device - public_real_device - total_real_device */
		resource_type?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start_date?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end_date?: string;
	};
	'usage.getOrgVisualUsage': {
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return results grouped by given granularity: - daily Default value is: daily */
		granularity?: string;
	};
	'usage.getTeamsConcurrency': {
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return results only for the specified team_id. */
		team_id: string;
		/** Return results only for tests run in virtual device cloud or real device cloud. Supported values are: - rdc - Real Device Cloud - vdc - Virtual Device Cloud Default value is: vdc */
		source?: Array<string>;
		/** Return results grouped by given granularity: - hourly - weekly - daily - monthly Default value is: daily */
		granularity?: string;
		/** Return results only for given resource type For Virtual Cloud tests: - virtual_machine - mac_virtual_machine - mac_arm_virtual_machine - android_arm_virtual_machine - total_virtual_machine For Real Device Cloud tests: - private_real_device - public_real_device - total_real_device */
		resource_type?: string;
		/** The starting date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		start_date?: string;
		/** The ending date of the period during which the test runs executed, in YYYY-MM-DDTHH:mm:ssZ (UTC) format. */
		end_date?: string;
	};
	'usage.getTeamsVisualUsage': {
		/** Return results only for the specified org_id. */
		org_id: string;
		/** Return results only for the specified team_id. */
		team_id: string;
		/** Return results grouped by given granularity: - daily Default value is: daily */
		granularity?: string;
	};
	'users.activate': {
		/** The unique identifier of the user. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
	};
	'users.create': {
		/** The new user's first name. */
		first_name: string;
		/** The new user's last name. */
		last_name: string;
		/** The user's contact email address. */
		email: string;
		/** A login username for the new user. */
		username: string;
		/** A login password for the new user. The password requirements are: - 1 lowercase letter - 1 uppercase letter - 1 digit - 1 special character - 8 characters minimum - No blank spaces */
		password: string;
		/** New user's permission role. Valid values are: - 1 - Organization Admin - 4 - Team Admin - 3 - Member (default) */
		role?: number;
		/** ID of the team to assign the new user to. Must be the UUID of a team that exists in your organization. You can look up team IDs using the Lookup Teams endpoint. - If omitted: the user is created in the default team - Example: b3de7078b79841b59d2e54127269afe3 */
		team?: string;
	};
	'users.deactivate': {
		/** The unique identifier of the user. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
	};
	'users.get': {
		/** The user's unique identifier. You can look up the IDs of users in your organization using the Lookup Users endpoint. */
		user_id: string;
	};
	'users.getAccessKey': {
		/** The unique identifier of the user. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
	};
	'users.getActiveTeam': Record<string, never>;
	'users.getConcurrency': {
		/** The username of the user whose concurrency you are looking up. You can look up a user's name using a variety of filtering parameters with the Lookup Users endpoint. */
		username: string;
	};
	'users.list': {
		/** Comma-separated user IDs. Allows to receive details of multiple user at once. For example, id=3d60780314724ab8ac688b50aadd9ff9,f9acc7c5b1da4fd0902b184c4f0b6324 would return details of users with IDs included in the provided list. */
		id?: string;
		/** Limits the results to usernames that begin with the specified value. For example, username=an would return all users in the organization with usernames beginning with "an". */
		username?: string;
		/** Limit results to users who belong to the specified team_ids. Specify multiple teams as comma-separated values. */
		teams?: string;
		/** Limit results to users who are assigned certain roles. Valid values are: - 1 - Organization Admin - 4 - Team Admin - 3 - MemberSpecify multiple roles as comma-separated values. */
		roles?: number;
		/** Limit results to users whose first name, last name, or email address begins with the specified value. */
		phrase?: string;
		/** Limit results to users of the specifid status. Valid values are: - active - pending - inactive */
		status?: string;
		/** Limit results to a maximum number per page. Default value is 20. */
		limit?: number;
		/** The starting record number from which to return results. */
		offset?: number;
	};
	'users.listTeams': {
		/** The unique identifier of the user. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
	};
	'users.replace': {
		/** The unique identifier of the user. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
		/** The user's first name. */
		first_name: string;
		/** The user's last name. */
		last_name: string;
		/** A login password for the new user. The password requirements are: - 1 lowercase letter - 1 uppercase letter - 1 digit - 1 special character - 8 characters minimum - No blank spaces */
		password: string;
		/** A confirmation of the password. This value must match the password value in the request. */
		verify_password: string;
		/** The user's email address. */
		email?: string;
	};
	'users.resetAccessKey': {
		/** The unique identifier of the user. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
	};
	'users.setMember': {
		/** The unique identifier of the user. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
	};
	'users.setOrgAdmin': {
		/** The unique identifier of the user. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
	};
	'users.setTeamAdmin': {
		/** The unique identifier of the user. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
	};
	'users.setTeams': {
		/** The unique identifier of the Sauce Labs user. You can look up the ID of a user in your organization using the Lookup Users endpoint. */
		user_id: string;
		/** List of unique team identifiers. You can look up the ID of teams in your organization using the Lookup Teams endpoint. */
		teams: Array<string>;
	};
	'users.update': {
		/** The unique identifier of the user to update. You can look up a user's ID using the Lookup Users endpoint. */
		user_id: string;
		/** The user's first name. */
		first_name?: string;
		/** The user's last name. */
		last_name?: string;
		/** A login password for the new user. The password requirements are: - 1 lowercase letter - 1 uppercase letter - 1 digit - 1 special character - 8 characters minimum - No blank spaces */
		password?: string;
		/** A confirmation of the password. If the password parameter is included in the call, this parameter is required and the values for both must match. */
		verify_password?: string;
	};
	'visual.runGraphql': {
		/** The GraphQL query or mutation to run. */
		query: string;
		/** Values for the variables used in the query or mutation. */
		variables?: Record<string, SauceLabsJsonValue>;
		/** The name of the operation to run, if the query contains more than one. */
		operationName?: string;
	};
};

export type SauceLabsOperationOutputs = {
	'activity.getForOrganization': {
		additionalProp1?: {
			ccy_exec_mean?: Array<number> | null;
			ccy_exec_peak?: Array<number> | null;
			datestamp?: Array<string> | null;
			jobs?: Array<number> | null;
			minutes?: Array<number> | null;
		} | null;
		additionalProp2?: {
			ccy_exec_mean?: Array<number> | null;
			ccy_exec_peak?: Array<number> | null;
			datestamp?: Array<string> | null;
			jobs?: Array<number> | null;
			minutes?: Array<number> | null;
		} | null;
		additionalProp3?: {
			ccy_exec_mean?: Array<number> | null;
			ccy_exec_peak?: Array<number> | null;
			datestamp?: Array<string> | null;
			jobs?: Array<number> | null;
			minutes?: Array<number> | null;
		} | null;
	};
	'activity.getForTeams': {
		additionalProp1?: {
			ccy_exec_mean?: Array<number> | null;
			ccy_exec_peak?: Array<number> | null;
			datestamp?: Array<string> | null;
			jobs?: Array<number> | null;
			minutes?: Array<number> | null;
		} | null;
		additionalProp2?: {
			ccy_exec_mean?: Array<number> | null;
			ccy_exec_peak?: Array<number> | null;
			datestamp?: Array<string> | null;
			jobs?: Array<number> | null;
			minutes?: Array<number> | null;
		} | null;
		additionalProp3?: {
			ccy_exec_mean?: Array<number> | null;
			ccy_exec_peak?: Array<number> | null;
			datestamp?: Array<string> | null;
			jobs?: Array<number> | null;
			minutes?: Array<number> | null;
		} | null;
	};
	'activity.getForUser': {
		ccy_exec_mean?: Array<number> | null;
		ccy_exec_peak?: Array<number> | null;
		datestamp?: Array<string> | null;
		jobs?: Array<number> | null;
		minutes?: Array<number> | null;
	};
	'activity.listForUsers': {
		additionalProp1?: {
			ccy_exec_mean?: Array<number> | null;
			ccy_exec_peak?: Array<number> | null;
			datestamp?: Array<string> | null;
			jobs?: Array<number> | null;
			minutes?: Array<number> | null;
		} | null;
		additionalProp2?: {
			ccy_exec_mean?: Array<number> | null;
			ccy_exec_peak?: Array<number> | null;
			datestamp?: Array<string> | null;
			jobs?: Array<number> | null;
			minutes?: Array<number> | null;
		} | null;
		additionalProp3?: {
			ccy_exec_mean?: Array<number> | null;
			ccy_exec_peak?: Array<number> | null;
			datestamp?: Array<string> | null;
			jobs?: Array<number> | null;
			minutes?: Array<number> | null;
		} | null;
	};
	'aiAuthoring.artifacts.download': FileOutput;
	'aiAuthoring.schedules.create': {
		data?: {
			/** Test schedule UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID that owns the schedule */
			teamId?: string | null;
			/** UUID of the user who created the schedule */
			creatorUserId?: string | null;
			/** Display name of the creator */
			creatorUserName?: string | null;
			/** ISO 8601 timestamp when the schedule was created */
			creationDate?: string | null;
			/** UUID of the user who last modified the schedule */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdateDate?: string | null;
			/** Human-readable schedule name */
			name?: string | null;
			settings?: {
				/** ISO 8601 date after which the schedule is active */
				startDate?: string | null;
				/** ISO 8601 date after which the schedule stops triggering */
				endDate?: string | null;
				/** Maximum total number of runs allowed. Schedule is disabled once reached. */
				maxRuns?: number | null;
				/** Standard 5-field cron expression defining the trigger frequency */
				cron?: string | null;
				/** IANA timezone used to evaluate the cron expression (e.g. "America/New_York") */
				timezone?: string | null;
				/** Sauce Connect tunnel name for accessing private sites */
				scTunnelName?: string | null;
				/** Sauce Labs build name applied to each scheduled run */
				buildName?: string | null;
				/** UUID of the user whose credentials are used for scheduled runs */
				runningUserId?: string | null;
			} | null;
			state?: {
				/** Current schedule state: ENABLED (active), DISABLED (paused), ERRORED (stopped due to failure), RUNNING (executing right now) */
				stateName?: string | null;
				/** Error message from the most recent failed run */
				lastRunError?: string | null;
				/** ISO 8601 timestamp of the most recent run */
				lastRunDate?: string | null;
				/** ISO 8601 timestamp of the next scheduled trigger */
				nextRunDate?: string | null;
				/** Number of runs remaining before maxRuns is reached. Absent when maxRuns is not set. */
				remainingRuns?: number | null;
			} | null;
			/** UUIDs of the test suites executed on each trigger */
			testSuiteIds?: Array<string> | null;
		} | null;
	};
	'aiAuthoring.schedules.delete': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'aiAuthoring.schedules.get': {
		data?: {
			/** Test schedule UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID that owns the schedule */
			teamId?: string | null;
			/** UUID of the user who created the schedule */
			creatorUserId?: string | null;
			/** Display name of the creator */
			creatorUserName?: string | null;
			/** ISO 8601 timestamp when the schedule was created */
			creationDate?: string | null;
			/** UUID of the user who last modified the schedule */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdateDate?: string | null;
			/** Human-readable schedule name */
			name?: string | null;
			settings?: {
				/** ISO 8601 date after which the schedule is active */
				startDate?: string | null;
				/** ISO 8601 date after which the schedule stops triggering */
				endDate?: string | null;
				/** Maximum total number of runs allowed. Schedule is disabled once reached. */
				maxRuns?: number | null;
				/** Standard 5-field cron expression defining the trigger frequency */
				cron?: string | null;
				/** IANA timezone used to evaluate the cron expression (e.g. "America/New_York") */
				timezone?: string | null;
				/** Sauce Connect tunnel name for accessing private sites */
				scTunnelName?: string | null;
				/** Sauce Labs build name applied to each scheduled run */
				buildName?: string | null;
				/** UUID of the user whose credentials are used for scheduled runs */
				runningUserId?: string | null;
			} | null;
			state?: {
				/** Current schedule state: ENABLED (active), DISABLED (paused), ERRORED (stopped due to failure), RUNNING (executing right now) */
				stateName?: string | null;
				/** Error message from the most recent failed run */
				lastRunError?: string | null;
				/** ISO 8601 timestamp of the most recent run */
				lastRunDate?: string | null;
				/** ISO 8601 timestamp of the next scheduled trigger */
				nextRunDate?: string | null;
				/** Number of runs remaining before maxRuns is reached. Absent when maxRuns is not set. */
				remainingRuns?: number | null;
			} | null;
			/** UUIDs of the test suites executed on each trigger */
			testSuiteIds?: Array<string> | null;
		} | null;
	};
	'aiAuthoring.schedules.list': {
		data?: {
			/** Result items for the current page */
			items?: Array<{
				/** Test schedule UUID */
				id?: string | null;
				/** Sauce Labs organization ID */
				orgId?: string | null;
				/** Team UUID that owns the schedule */
				teamId?: string | null;
				/** UUID of the user who created the schedule */
				creatorUserId?: string | null;
				/** Display name of the creator */
				creatorUserName?: string | null;
				/** ISO 8601 timestamp when the schedule was created */
				creationDate?: string | null;
				/** UUID of the user who last modified the schedule */
				lastModifierUserId?: string | null;
				/** Display name of the last modifier */
				lastModifierUserName?: string | null;
				/** ISO 8601 timestamp of the most recent modification */
				lastUpdateDate?: string | null;
				/** Human-readable schedule name */
				name?: string | null;
				settings?: {
					/** ISO 8601 date after which the schedule is active */
					startDate?: string | null;
					/** ISO 8601 date after which the schedule stops triggering */
					endDate?: string | null;
					/** Maximum total number of runs allowed. Schedule is disabled once reached. */
					maxRuns?: number | null;
					/** Standard 5-field cron expression defining the trigger frequency */
					cron?: string | null;
					/** IANA timezone used to evaluate the cron expression (e.g. "America/New_York") */
					timezone?: string | null;
					/** Sauce Connect tunnel name for accessing private sites */
					scTunnelName?: string | null;
					/** Sauce Labs build name applied to each scheduled run */
					buildName?: string | null;
					/** UUID of the user whose credentials are used for scheduled runs */
					runningUserId?: string | null;
				} | null;
				state?: {
					/** Current schedule state: ENABLED (active), DISABLED (paused), ERRORED (stopped due to failure), RUNNING (executing right now) */
					stateName?: string | null;
					/** Error message from the most recent failed run */
					lastRunError?: string | null;
					/** ISO 8601 timestamp of the most recent run */
					lastRunDate?: string | null;
					/** ISO 8601 timestamp of the next scheduled trigger */
					nextRunDate?: string | null;
					/** Number of runs remaining before maxRuns is reached. Absent when maxRuns is not set. */
					remainingRuns?: number | null;
				} | null;
				/** UUIDs of the test suites executed on each trigger */
				testSuiteIds?: Array<string> | null;
			}> | null;
			/** Total number of matching items across all pages (independent of skip/limit) */
			total?: number | null;
		} | null;
	};
	'aiAuthoring.schedules.update': {
		data?: {
			/** Test schedule UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID that owns the schedule */
			teamId?: string | null;
			/** UUID of the user who created the schedule */
			creatorUserId?: string | null;
			/** Display name of the creator */
			creatorUserName?: string | null;
			/** ISO 8601 timestamp when the schedule was created */
			creationDate?: string | null;
			/** UUID of the user who last modified the schedule */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdateDate?: string | null;
			/** Human-readable schedule name */
			name?: string | null;
			settings?: {
				/** ISO 8601 date after which the schedule is active */
				startDate?: string | null;
				/** ISO 8601 date after which the schedule stops triggering */
				endDate?: string | null;
				/** Maximum total number of runs allowed. Schedule is disabled once reached. */
				maxRuns?: number | null;
				/** Standard 5-field cron expression defining the trigger frequency */
				cron?: string | null;
				/** IANA timezone used to evaluate the cron expression (e.g. "America/New_York") */
				timezone?: string | null;
				/** Sauce Connect tunnel name for accessing private sites */
				scTunnelName?: string | null;
				/** Sauce Labs build name applied to each scheduled run */
				buildName?: string | null;
				/** UUID of the user whose credentials are used for scheduled runs */
				runningUserId?: string | null;
			} | null;
			state?: {
				/** Current schedule state: ENABLED (active), DISABLED (paused), ERRORED (stopped due to failure), RUNNING (executing right now) */
				stateName?: string | null;
				/** Error message from the most recent failed run */
				lastRunError?: string | null;
				/** ISO 8601 timestamp of the most recent run */
				lastRunDate?: string | null;
				/** ISO 8601 timestamp of the next scheduled trigger */
				nextRunDate?: string | null;
				/** Number of runs remaining before maxRuns is reached. Absent when maxRuns is not set. */
				remainingRuns?: number | null;
			} | null;
			/** UUIDs of the test suites executed on each trigger */
			testSuiteIds?: Array<string> | null;
		} | null;
	};
	'aiAuthoring.testCases.delete': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'aiAuthoring.testCases.generate': {
		/** Result of accepting a generation request. `sauceJobId` (UUID) is the Sauce Labs job ID of the WebDriver session driven during generation, for correlating with Sauce Labs. Applies to both VDC and real device (RDC) sessions. */
		data?: {
			taskId?: string | null;
			/** Pre-generated Sauce Labs job ID (UUID) of the WebDriver session driven during generation. Can be used to correlate with the Sauce Labs dashboard or job APIs. Matches the actual Sauce Labs job ID on both VDC (virtual devices and browsers) and RDC (real devices). */
			sauceJobId?: string | null;
		} | null;
	};
	'aiAuthoring.testCases.get': {
		data?: {
			/** Test case ObjectId (24-character hex string) */
			id?: string | null;
			/** Sauce Labs organization ID that owns this test case */
			orgId?: string | null;
			/** UUID of the user who originally created the test case */
			creatorUserId?: string | null;
			/** Display name of the creator at the time of creation */
			creatorUserName?: string | null;
			/** UUID of the user who last modified the test case */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** Human-readable test case name */
			name?: string | null;
			/** Chronological list of test case revisions (latest last) */
			revisions?: Array<{
				/** Revision UUID */
				id?: string | null;
				/** Original natural language intent provided by the user */
				intent?: string | null;
				/** Ordered sequence of test steps that make up this revision */
				steps?: Array<{
					/** Unique step identifier within the revision */
					id?: string | null;
					/** A single tool invocation within a test step */
					tool?:
						| (
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** Target URL to navigate to */
											url?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** Window title or URL matcher */
											matcher?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** Pause duration in milliseconds */
											time?: number | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											/** Text to type into the element */
											text?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											direction?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											direction?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											/** Negate the assertion */
											not?: boolean | null;
											matcher?: {
												/** Matcher function name (e.g. "toBeVisible", "toHaveText") */
												name?: string | null;
												/** Matcher arguments (JSON values) */
												args?: Array<SauceLabsJsonValue> | null;
											} | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											/** Value of the option to select */
											optionValue?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											/** Nested tool invocation within shadow DOM */
											tool?: Record<string, SauceLabsJsonValue> | null;
										} | null;
								  }
						  )
						| null;
					result?: {
						/** Whether the tool action completed without error */
						success?: boolean | null;
						/** Detailed result message or error description */
						message?: string | null;
					} | null;
					/** URL to the screenshot captured after executing this step */
					screenshotUrl?: string | null;
				}> | null;
				/** AI-refined intent derived from the actual test execution */
				discoveredIntent?: string | null;
				/** Auto-generated human-readable summary of what the revision tests */
				description?: string | null;
				/** AI reasoning produced while generating this revision */
				reasoning?: Array<{
					/** Short summary of the AI reasoning step */
					title?: string | null;
					/** Detailed AI reasoning for this step */
					description?: string | null;
				}> | null;
			}> | null;
			/** ISO 8601 timestamp when the test case was created */
			creationDate?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdateDate?: string | null;
			runSettings?: {
				/** Base URL the test navigates to */
				testUrl?: string | null;
				/** Sauce Connect tunnel name for accessing private sites */
				scTunnelName?: string | null;
				primaryTarget?: {
					/** W3C WebDriver capabilities (e.g. browserName, platformName, browserVersion) */
					capabilities?: { [key: string]: string | number } | null;
					/** Whether this target runs on a real device (true) or an emulator/VM (false) */
					isRdc?: boolean | null;
				} | null;
				/** All configured browser/device targets for parallel execution */
				runTargets?: Array<{
					/** W3C WebDriver capabilities (e.g. browserName, platformName, browserVersion) */
					capabilities?: { [key: string]: string | number } | null;
					/** Whether this target runs on a real device (true) or an emulator/VM (false) */
					isRdc?: boolean | null;
				}> | null;
				/** Most recently used Sauce Labs build name */
				lastBuildName?: string | null;
			} | null;
			/** UUID of the test suite this test case belongs to, if any */
			testSuiteId?: string | null;
			/** User-defined tags for filtering and organization */
			tags?: Array<string> | null;
		} | null;
	};
	'aiAuthoring.testCases.getCode': {
		/** Generated source code wrapper */
		data?: {
			/** Generated source code for the test case */
			code?: string | null;
		} | null;
	};
	'aiAuthoring.testCases.getGeneration': {
		data?:
			| (
					| {
							status?: string | null;
					  }
					| {
							status?: string | null;
							/** Steps generated so far */
							steps?: Array<{
								/** A single tool invocation within a test step */
								action?:
									| (
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** Target URL to navigate to */
														url?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** Window title or URL matcher */
														matcher?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** Pause duration in milliseconds */
														time?: number | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														/** Text to type into the element */
														text?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														direction?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														direction?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														/** Negate the assertion */
														not?: boolean | null;
														matcher?: {
															/** Matcher function name (e.g. "toBeVisible", "toHaveText") */
															name?: string | null;
															/** Matcher arguments (JSON values) */
															args?: Array<SauceLabsJsonValue> | null;
														} | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														/** Value of the option to select */
														optionValue?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														/** Nested tool invocation within shadow DOM */
														tool?: Record<string, SauceLabsJsonValue> | null;
													} | null;
											  }
									  )
									| null;
								result?: {
									/** Whether the tool action completed without error */
									success?: boolean | null;
									/** Detailed result message or error description */
									message?: string | null;
								} | null;
							}> | null;
							/** AI reasoning produced so far */
							reasoning?: Array<{
								/** Short summary of the AI reasoning step */
								title?: string | null;
								/** Detailed AI reasoning for this step */
								description?: string | null;
							}> | null;
					  }
					| {
							status?: string | null;
							testCaseId?: string | null;
					  }
					| {
							status?: string | null;
							error?: {
								/** Machine-readable error code */
								code?: string | null;
								/** Human-readable error description with actionable context */
								detail?: string | null;
							} | null;
							/** Steps generated so far */
							steps?: Array<{
								/** A single tool invocation within a test step */
								action?:
									| (
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** Target URL to navigate to */
														url?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** Window title or URL matcher */
														matcher?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** Pause duration in milliseconds */
														time?: number | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														/** Text to type into the element */
														text?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														direction?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														direction?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														/** Negate the assertion */
														not?: boolean | null;
														matcher?: {
															/** Matcher function name (e.g. "toBeVisible", "toHaveText") */
															name?: string | null;
															/** Matcher arguments (JSON values) */
															args?: Array<SauceLabsJsonValue> | null;
														} | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														/** Value of the option to select */
														optionValue?: string | null;
													} | null;
											  }
											| {
													type?: string | null;
													args?: {
														/** AI reasoning for performing this action */
														reasoning?: string | null;
														/** XPath selector (deprecated, use selector) */
														xpath?: string | null;
														/** Element selector (CSS or XPath) */
														selector?: {
															type?: string | null;
															value?: string | null;
															index?: number | null;
														} | null;
														/** Nested tool invocation within shadow DOM */
														tool?: Record<string, SauceLabsJsonValue> | null;
													} | null;
											  }
									  )
									| null;
								result?: {
									/** Whether the tool action completed without error */
									success?: boolean | null;
									/** Detailed result message or error description */
									message?: string | null;
								} | null;
							}> | null;
							/** AI reasoning produced so far */
							reasoning?: Array<{
								/** Short summary of the AI reasoning step */
								title?: string | null;
								/** Detailed AI reasoning for this step */
								description?: string | null;
							}> | null;
					  }
			  )
			| null;
	};
	'aiAuthoring.testCases.getRun': {
		data?: {
			/** Test case run UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID that the run belongs to */
			teamId?: string | null;
			/** UUID of the user who initiated the run */
			userId?: string | null;
			/** ObjectId of the test case that was run */
			testCaseId?: string | null;
			/** Sauce Labs build name grouping this run */
			build?: string | null;
			/** Individual Sauce Labs job results (one per target) */
			jobs?: Array<{
				/** Internal AI Authoring job ID for this run job */
				id?: string | null;
				/** Pre-generated Sauce Labs job ID (UUID) used to create a test case run. Use it to correlate with Sauce Labs Dashboard, job APIs or for live preview. Matches the actual Sauce Labs job ID. */
				sauceJobId?: string | null;
				target?: {
					/** W3C WebDriver capabilities (e.g. browserName, platformName, browserVersion) */
					capabilities?: { [key: string]: string | number } | null;
					/** Whether this target runs on a real device (true) or an emulator/VM (false) */
					isRdc?: boolean | null;
				} | null;
				/** Job name displayed in the Sauce Labs dashboard */
				name?: string | null;
				/** Direct URL to the job in the Sauce Labs dashboard */
				url?: string | null;
				/** Whether the job ran on a real device */
				isRdc?: boolean | null;
				/** Whether all assertions in the job passed */
				success?: boolean | null;
				/** Error message if the job failed or encountered an infrastructure issue */
				error?: string | null;
			}> | null;
			/** ISO 8601 timestamp when the run was created */
			creationDate?: string | null;
			/** Base URL the test navigated to */
			testUrl?: string | null;
		} | null;
	};
	'aiAuthoring.testCases.list': {
		data?: {
			/** Result items for the current page */
			items?: Array<{
				/** Test case ObjectId (24-character hex string) */
				id?: string | null;
				/** Sauce Labs organization ID that owns this test case */
				orgId?: string | null;
				/** UUID of the user who originally created the test case */
				creatorUserId?: string | null;
				/** Display name of the creator at the time of creation */
				creatorUserName?: string | null;
				/** UUID of the user who last modified the test case */
				lastModifierUserId?: string | null;
				/** Display name of the last modifier */
				lastModifierUserName?: string | null;
				/** Human-readable test case name */
				name?: string | null;
				/** Chronological list of test case revisions (latest last) */
				revisions?: Array<{
					/** Revision UUID */
					id?: string | null;
					/** Original natural language intent provided by the user */
					intent?: string | null;
					/** Ordered sequence of test steps that make up this revision */
					steps?: Array<{
						/** Unique step identifier within the revision */
						id?: string | null;
						/** A single tool invocation within a test step */
						tool?:
							| (
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												/** Target URL to navigate to */
												url?: string | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												/** Window title or URL matcher */
												matcher?: string | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												/** Pause duration in milliseconds */
												time?: number | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												/** XPath selector (deprecated, use selector) */
												xpath?: string | null;
												/** Element selector (CSS or XPath) */
												selector?: {
													type?: string | null;
													value?: string | null;
													index?: number | null;
												} | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												/** XPath selector (deprecated, use selector) */
												xpath?: string | null;
												/** Element selector (CSS or XPath) */
												selector?: {
													type?: string | null;
													value?: string | null;
													index?: number | null;
												} | null;
												/** Text to type into the element */
												text?: string | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												direction?: string | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												/** XPath selector (deprecated, use selector) */
												xpath?: string | null;
												/** Element selector (CSS or XPath) */
												selector?: {
													type?: string | null;
													value?: string | null;
													index?: number | null;
												} | null;
												direction?: string | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												/** XPath selector (deprecated, use selector) */
												xpath?: string | null;
												/** Element selector (CSS or XPath) */
												selector?: {
													type?: string | null;
													value?: string | null;
													index?: number | null;
												} | null;
												/** Negate the assertion */
												not?: boolean | null;
												matcher?: {
													/** Matcher function name (e.g. "toBeVisible", "toHaveText") */
													name?: string | null;
													/** Matcher arguments (JSON values) */
													args?: Array<SauceLabsJsonValue> | null;
												} | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												/** XPath selector (deprecated, use selector) */
												xpath?: string | null;
												/** Element selector (CSS or XPath) */
												selector?: {
													type?: string | null;
													value?: string | null;
													index?: number | null;
												} | null;
												/** Value of the option to select */
												optionValue?: string | null;
											} | null;
									  }
									| {
											type?: string | null;
											args?: {
												/** AI reasoning for performing this action */
												reasoning?: string | null;
												/** XPath selector (deprecated, use selector) */
												xpath?: string | null;
												/** Element selector (CSS or XPath) */
												selector?: {
													type?: string | null;
													value?: string | null;
													index?: number | null;
												} | null;
												/** Nested tool invocation within shadow DOM */
												tool?: Record<string, SauceLabsJsonValue> | null;
											} | null;
									  }
							  )
							| null;
						result?: {
							/** Whether the tool action completed without error */
							success?: boolean | null;
							/** Detailed result message or error description */
							message?: string | null;
						} | null;
						/** URL to the screenshot captured after executing this step */
						screenshotUrl?: string | null;
					}> | null;
					/** AI-refined intent derived from the actual test execution */
					discoveredIntent?: string | null;
					/** Auto-generated human-readable summary of what the revision tests */
					description?: string | null;
					/** AI reasoning produced while generating this revision */
					reasoning?: Array<{
						/** Short summary of the AI reasoning step */
						title?: string | null;
						/** Detailed AI reasoning for this step */
						description?: string | null;
					}> | null;
				}> | null;
				/** ISO 8601 timestamp when the test case was created */
				creationDate?: string | null;
				/** ISO 8601 timestamp of the most recent modification */
				lastUpdateDate?: string | null;
				runSettings?: {
					/** Base URL the test navigates to */
					testUrl?: string | null;
					/** Sauce Connect tunnel name for accessing private sites */
					scTunnelName?: string | null;
					primaryTarget?: {
						/** W3C WebDriver capabilities (e.g. browserName, platformName, browserVersion) */
						capabilities?: { [key: string]: string | number } | null;
						/** Whether this target runs on a real device (true) or an emulator/VM (false) */
						isRdc?: boolean | null;
					} | null;
					/** All configured browser/device targets for parallel execution */
					runTargets?: Array<{
						/** W3C WebDriver capabilities (e.g. browserName, platformName, browserVersion) */
						capabilities?: { [key: string]: string | number } | null;
						/** Whether this target runs on a real device (true) or an emulator/VM (false) */
						isRdc?: boolean | null;
					}> | null;
					/** Most recently used Sauce Labs build name */
					lastBuildName?: string | null;
				} | null;
				/** UUID of the test suite this test case belongs to, if any */
				testSuiteId?: string | null;
				/** User-defined tags for filtering and organization */
				tags?: Array<string> | null;
			}> | null;
			/** Total number of matching items across all pages (independent of skip/limit) */
			total?: number | null;
		} | null;
	};
	'aiAuthoring.testCases.listCodeTargets': {
		/** Valid code generation targets for a saved test case */
		data?: {
			/** Valid code generation target names for the test case platform */
			targets?: Array<string> | null;
		} | null;
	};
	'aiAuthoring.testCases.listRuns': {
		data?: {
			/** Result items for the current page */
			items?: Array<{
				/** Test case run UUID */
				id?: string | null;
				/** Sauce Labs organization ID */
				orgId?: string | null;
				/** Team UUID that the run belongs to */
				teamId?: string | null;
				/** UUID of the user who initiated the run */
				userId?: string | null;
				/** ObjectId of the test case that was run */
				testCaseId?: string | null;
				/** Sauce Labs build name grouping this run */
				build?: string | null;
				/** Individual Sauce Labs job results (one per target) */
				jobs?: Array<{
					/** Internal AI Authoring job ID for this run job */
					id?: string | null;
					/** Pre-generated Sauce Labs job ID (UUID) used to create a test case run. Use it to correlate with Sauce Labs Dashboard, job APIs or for live preview. Matches the actual Sauce Labs job ID. */
					sauceJobId?: string | null;
					target?: {
						/** W3C WebDriver capabilities (e.g. browserName, platformName, browserVersion) */
						capabilities?: { [key: string]: string | number } | null;
						/** Whether this target runs on a real device (true) or an emulator/VM (false) */
						isRdc?: boolean | null;
					} | null;
					/** Job name displayed in the Sauce Labs dashboard */
					name?: string | null;
					/** Direct URL to the job in the Sauce Labs dashboard */
					url?: string | null;
					/** Whether the job ran on a real device */
					isRdc?: boolean | null;
					/** Whether all assertions in the job passed */
					success?: boolean | null;
					/** Error message if the job failed or encountered an infrastructure issue */
					error?: string | null;
				}> | null;
				/** ISO 8601 timestamp when the run was created */
				creationDate?: string | null;
				/** Base URL the test navigated to */
				testUrl?: string | null;
			}> | null;
			/** Total number of matching items across all pages (independent of skip/limit) */
			total?: number | null;
		} | null;
	};
	'aiAuthoring.testCases.listTags': {
		data?: Array<string> | null;
	};
	'aiAuthoring.testCases.rename': {
		data?: {
			/** Test case ObjectId (24-character hex string) */
			id?: string | null;
			/** Sauce Labs organization ID that owns this test case */
			orgId?: string | null;
			/** UUID of the user who originally created the test case */
			creatorUserId?: string | null;
			/** Display name of the creator at the time of creation */
			creatorUserName?: string | null;
			/** UUID of the user who last modified the test case */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** Human-readable test case name */
			name?: string | null;
			/** Chronological list of test case revisions (latest last) */
			revisions?: Array<{
				/** Revision UUID */
				id?: string | null;
				/** Original natural language intent provided by the user */
				intent?: string | null;
				/** Ordered sequence of test steps that make up this revision */
				steps?: Array<{
					/** Unique step identifier within the revision */
					id?: string | null;
					/** A single tool invocation within a test step */
					tool?:
						| (
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** Target URL to navigate to */
											url?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** Window title or URL matcher */
											matcher?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** Pause duration in milliseconds */
											time?: number | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											/** Text to type into the element */
											text?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											direction?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											direction?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											/** Negate the assertion */
											not?: boolean | null;
											matcher?: {
												/** Matcher function name (e.g. "toBeVisible", "toHaveText") */
												name?: string | null;
												/** Matcher arguments (JSON values) */
												args?: Array<SauceLabsJsonValue> | null;
											} | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											/** Value of the option to select */
											optionValue?: string | null;
										} | null;
								  }
								| {
										type?: string | null;
										args?: {
											/** AI reasoning for performing this action */
											reasoning?: string | null;
											/** XPath selector (deprecated, use selector) */
											xpath?: string | null;
											/** Element selector (CSS or XPath) */
											selector?: {
												type?: string | null;
												value?: string | null;
												index?: number | null;
											} | null;
											/** Nested tool invocation within shadow DOM */
											tool?: Record<string, SauceLabsJsonValue> | null;
										} | null;
								  }
						  )
						| null;
					result?: {
						/** Whether the tool action completed without error */
						success?: boolean | null;
						/** Detailed result message or error description */
						message?: string | null;
					} | null;
					/** URL to the screenshot captured after executing this step */
					screenshotUrl?: string | null;
				}> | null;
				/** AI-refined intent derived from the actual test execution */
				discoveredIntent?: string | null;
				/** Auto-generated human-readable summary of what the revision tests */
				description?: string | null;
				/** AI reasoning produced while generating this revision */
				reasoning?: Array<{
					/** Short summary of the AI reasoning step */
					title?: string | null;
					/** Detailed AI reasoning for this step */
					description?: string | null;
				}> | null;
			}> | null;
			/** ISO 8601 timestamp when the test case was created */
			creationDate?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdateDate?: string | null;
			runSettings?: {
				/** Base URL the test navigates to */
				testUrl?: string | null;
				/** Sauce Connect tunnel name for accessing private sites */
				scTunnelName?: string | null;
				primaryTarget?: {
					/** W3C WebDriver capabilities (e.g. browserName, platformName, browserVersion) */
					capabilities?: { [key: string]: string | number } | null;
					/** Whether this target runs on a real device (true) or an emulator/VM (false) */
					isRdc?: boolean | null;
				} | null;
				/** All configured browser/device targets for parallel execution */
				runTargets?: Array<{
					/** W3C WebDriver capabilities (e.g. browserName, platformName, browserVersion) */
					capabilities?: { [key: string]: string | number } | null;
					/** Whether this target runs on a real device (true) or an emulator/VM (false) */
					isRdc?: boolean | null;
				}> | null;
				/** Most recently used Sauce Labs build name */
				lastBuildName?: string | null;
			} | null;
			/** UUID of the test suite this test case belongs to, if any */
			testSuiteId?: string | null;
			/** User-defined tags for filtering and organization */
			tags?: Array<string> | null;
		} | null;
	};
	'aiAuthoring.testCases.run': {
		data?: {
			/** Test case run UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID that the run belongs to */
			teamId?: string | null;
			/** UUID of the user who initiated the run */
			userId?: string | null;
			/** ObjectId of the test case that was run */
			testCaseId?: string | null;
			/** Sauce Labs build name grouping this run */
			build?: string | null;
			/** Individual Sauce Labs job results (one per target) */
			jobs?: Array<{
				/** Internal AI Authoring job ID for this run job */
				id?: string | null;
				/** Pre-generated Sauce Labs job ID (UUID) used to create a test case run. Use it to correlate with Sauce Labs Dashboard, job APIs or for live preview. Matches the actual Sauce Labs job ID. */
				sauceJobId?: string | null;
				target?: {
					/** W3C WebDriver capabilities (e.g. browserName, platformName, browserVersion) */
					capabilities?: { [key: string]: string | number } | null;
					/** Whether this target runs on a real device (true) or an emulator/VM (false) */
					isRdc?: boolean | null;
				} | null;
				/** Job name displayed in the Sauce Labs dashboard */
				name?: string | null;
				/** Direct URL to the job in the Sauce Labs dashboard */
				url?: string | null;
				/** Whether the job ran on a real device */
				isRdc?: boolean | null;
				/** Whether all assertions in the job passed */
				success?: boolean | null;
				/** Error message if the job failed or encountered an infrastructure issue */
				error?: string | null;
			}> | null;
			/** ISO 8601 timestamp when the run was created */
			creationDate?: string | null;
			/** Base URL the test navigated to */
			testUrl?: string | null;
		} | null;
	};
	'aiAuthoring.testSuites.create': {
		data?: {
			/** Test suite UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID that owns the suite */
			teamId?: string | null;
			/** Human-readable suite name */
			name?: string | null;
			/** Free-form tags for categorization and filtering */
			tags?: Array<string> | null;
			/** ISO 8601 timestamp when the suite was created */
			creationDate?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdate?: string | null;
			/** UUID of the user who created the suite */
			creatorUserId?: string | null;
			/** Display name of the creator */
			creatorUserName?: string | null;
			/** UUID of the user who last modified the suite */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** Number of test cases currently in the suite */
			testCaseCount?: number | null;
		} | null;
	};
	'aiAuthoring.testSuites.delete': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'aiAuthoring.testSuites.get': {
		data?: {
			/** Test suite UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID that owns the suite */
			teamId?: string | null;
			/** Human-readable suite name */
			name?: string | null;
			/** Free-form tags for categorization and filtering */
			tags?: Array<string> | null;
			/** ISO 8601 timestamp when the suite was created */
			creationDate?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdate?: string | null;
			/** UUID of the user who created the suite */
			creatorUserId?: string | null;
			/** Display name of the creator */
			creatorUserName?: string | null;
			/** UUID of the user who last modified the suite */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** Number of test cases currently in the suite */
			testCaseCount?: number | null;
		} | null;
	};
	'aiAuthoring.testSuites.list': {
		data?: {
			/** Result items for the current page */
			items?: Array<{
				/** Test suite UUID */
				id?: string | null;
				/** Sauce Labs organization ID */
				orgId?: string | null;
				/** Team UUID that owns the suite */
				teamId?: string | null;
				/** Human-readable suite name */
				name?: string | null;
				/** Free-form tags for categorization and filtering */
				tags?: Array<string> | null;
				/** ISO 8601 timestamp when the suite was created */
				creationDate?: string | null;
				/** ISO 8601 timestamp of the most recent modification */
				lastUpdate?: string | null;
				/** UUID of the user who created the suite */
				creatorUserId?: string | null;
				/** Display name of the creator */
				creatorUserName?: string | null;
				/** UUID of the user who last modified the suite */
				lastModifierUserId?: string | null;
				/** Display name of the last modifier */
				lastModifierUserName?: string | null;
				/** Number of test cases currently in the suite */
				testCaseCount?: number | null;
			}> | null;
			/** Total number of matching items across all pages (independent of skip/limit) */
			total?: number | null;
		} | null;
	};
	'aiAuthoring.testSuites.run': {
		data?: {
			/** Suite run UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID */
			teamId?: string | null;
			/** UUID of the user who initiated the suite run */
			userId?: string | null;
			/** Number of individual test case runs that were queued */
			runCount?: number | null;
			/** Sauce Labs build name grouping all runs in this suite execution */
			buildName?: string | null;
		} | null;
	};
	'aiAuthoring.testSuites.update': {
		data?: {
			/** Test suite UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID that owns the suite */
			teamId?: string | null;
			/** Human-readable suite name */
			name?: string | null;
			/** Free-form tags for categorization and filtering */
			tags?: Array<string> | null;
			/** ISO 8601 timestamp when the suite was created */
			creationDate?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdate?: string | null;
			/** UUID of the user who created the suite */
			creatorUserId?: string | null;
			/** Display name of the creator */
			creatorUserName?: string | null;
			/** UUID of the user who last modified the suite */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** Number of test cases currently in the suite */
			testCaseCount?: number | null;
		} | null;
	};
	'aiAuthoring.variables.create': {
		data?: {
			/** Variable UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID */
			teamId?: string | null;
			/** Test suite UUID (set when scope=testSuite) */
			testSuiteId?: string | null;
			/** Test case ObjectId (set when scope=testCase) */
			testCaseId?: string | null;
			/** Scope at which the variable is defined */
			scope?: string | null;
			/** Variable name */
			name?: string | null;
			/** Optional human-readable description of the variable. */
			description?: string | null;
			/** Whether the value is a secret */
			isSecret?: boolean | null;
			/** Plaintext value. Absent (not null) when isSecret is true. */
			value?: string | null;
			/** UUID of the user who created the variable */
			creatorUserId?: string | null;
			/** Display name of the creator */
			creatorUserName?: string | null;
			/** UUID of the user who last modified the variable */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** ISO 8601 timestamp when the variable was created */
			creationDate?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdate?: string | null;
		} | null;
	};
	'aiAuthoring.variables.delete': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'aiAuthoring.variables.get': {
		data?: {
			/** Variable UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID */
			teamId?: string | null;
			/** Test suite UUID (set when scope=testSuite) */
			testSuiteId?: string | null;
			/** Test case ObjectId (set when scope=testCase) */
			testCaseId?: string | null;
			/** Scope at which the variable is defined */
			scope?: string | null;
			/** Variable name */
			name?: string | null;
			/** Optional human-readable description of the variable. */
			description?: string | null;
			/** Whether the value is a secret */
			isSecret?: boolean | null;
			/** Plaintext value. Absent (not null) when isSecret is true. */
			value?: string | null;
			/** UUID of the user who created the variable */
			creatorUserId?: string | null;
			/** Display name of the creator */
			creatorUserName?: string | null;
			/** UUID of the user who last modified the variable */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** ISO 8601 timestamp when the variable was created */
			creationDate?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdate?: string | null;
		} | null;
	};
	'aiAuthoring.variables.list': {
		data?: {
			/** Result items for the current page */
			items?: Array<{
				/** Variable UUID */
				id?: string | null;
				/** Sauce Labs organization ID */
				orgId?: string | null;
				/** Team UUID */
				teamId?: string | null;
				/** Test suite UUID (set when scope=testSuite) */
				testSuiteId?: string | null;
				/** Test case ObjectId (set when scope=testCase) */
				testCaseId?: string | null;
				/** Scope at which the variable is defined */
				scope?: string | null;
				/** Variable name */
				name?: string | null;
				/** Optional human-readable description of the variable. */
				description?: string | null;
				/** Whether the value is a secret */
				isSecret?: boolean | null;
				/** Plaintext value. Absent (not null) when isSecret is true. */
				value?: string | null;
				/** UUID of the user who created the variable */
				creatorUserId?: string | null;
				/** Display name of the creator */
				creatorUserName?: string | null;
				/** UUID of the user who last modified the variable */
				lastModifierUserId?: string | null;
				/** Display name of the last modifier */
				lastModifierUserName?: string | null;
				/** ISO 8601 timestamp when the variable was created */
				creationDate?: string | null;
				/** ISO 8601 timestamp of the most recent modification */
				lastUpdate?: string | null;
			}> | null;
			/** Total number of matching items across all pages (independent of skip/limit) */
			total?: number | null;
		} | null;
	};
	'aiAuthoring.variables.update': {
		data?: {
			/** Variable UUID */
			id?: string | null;
			/** Sauce Labs organization ID */
			orgId?: string | null;
			/** Team UUID */
			teamId?: string | null;
			/** Test suite UUID (set when scope=testSuite) */
			testSuiteId?: string | null;
			/** Test case ObjectId (set when scope=testCase) */
			testCaseId?: string | null;
			/** Scope at which the variable is defined */
			scope?: string | null;
			/** Variable name */
			name?: string | null;
			/** Optional human-readable description of the variable. */
			description?: string | null;
			/** Whether the value is a secret */
			isSecret?: boolean | null;
			/** Plaintext value. Absent (not null) when isSecret is true. */
			value?: string | null;
			/** UUID of the user who created the variable */
			creatorUserId?: string | null;
			/** Display name of the creator */
			creatorUserName?: string | null;
			/** UUID of the user who last modified the variable */
			lastModifierUserId?: string | null;
			/** Display name of the last modifier */
			lastModifierUserName?: string | null;
			/** ISO 8601 timestamp when the variable was created */
			creationDate?: string | null;
			/** ISO 8601 timestamp of the most recent modification */
			lastUpdate?: string | null;
		} | null;
	};
	'aiInsights.ask': {
		answer?: string | null;
	};
	'analytics.getBuildsAndTests': {
		meta?: {
			status?: number | null;
		} | null;
		builds?: {
			items?: Array<{
				name?: string | null;
				tests_count?: number | null;
				duration?: number | null;
				start_time?: string | null;
				end_time?: string | null;
				tests?: Array<{
					id?: string | null;
					owner?: string | null;
					ancestor?: string | null;
					name?: string | null;
					creation_time?: string | null;
					end_time?: string | null;
					status?: string | null;
					error?: string | null;
					os?: string | null;
					browser?: string | null;
					details_url?: string | null;
				}> | null;
				has_more?: boolean | null;
				aggs?: {
					status?: Array<{
						name?: string | null;
						count?: number | null;
					}> | null;
				} | null;
			}> | null;
			has_more?: boolean | null;
		} | null;
		tests_missing_build?: {
			items?: Array<SauceLabsJsonValue> | null;
			has_more?: boolean | null;
		} | null;
	};
	'analytics.getTestMetrics': {
		meta?: {
			status?: number | null;
		} | null;
		aggs?: {
			count?: number | null;
			fastestRun?: {
				id?: string | null;
				owner?: string | null;
				ancestor?: string | null;
				name?: string | null;
				build?: string | null;
				creation_time?: string | null;
				start_time?: string | null;
				end_time?: string | null;
				duration?: number | null;
				status?: string | null;
				error?: string | null;
				os?: string | null;
				os_normalized?: string | null;
				browser?: string | null;
				browser_normalized?: string | null;
				details_url?: string | null;
			} | null;
			slowestRun?: {
				id?: string | null;
				owner?: string | null;
				ancestor?: string | null;
				name?: string | null;
				build?: string | null;
				creation_time?: string | null;
				start_time?: string | null;
				end_time?: string | null;
				duration?: number | null;
				status?: string | null;
				error?: string | null;
				os?: string | null;
				os_normalized?: string | null;
				browser?: string | null;
				browser_normalized?: string | null;
				details_url?: string | null;
			} | null;
			statuses?: {
				errored?: number | null;
				failed?: number | null;
				passed?: number | null;
			} | null;
			totalQueueTime?: number | null;
			totalRunTime?: number | null;
		} | null;
	};
	'analytics.getTestTrends': {
		meta?: {
			status?: string | null;
		} | null;
		buckets?: Array<{
			timestamp?: number | null;
			datetime?: string | null;
			count?: number | null;
			aggs?: {
				browser?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				browserError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				browserFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				device?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				deviceError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				deviceFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				errorMessage?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				framework?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				frameworkError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				frameworkFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				os?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				osError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				osFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				owner?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				status?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
			} | null;
		}> | null;
		metrics?: {
			additionalProp1?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
			additionalProp2?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
			additionalProp3?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
		} | null;
	};
	'analytics.listTests': {
		has_more?: boolean | null;
		items?: Array<{
			ancestor?: string | null;
			browser?: string | null;
			browser_normalized?: string | null;
			build?: string | null;
			creation_time?: string | null;
			details_url?: string | null;
			duration?: number | null;
			end_time?: string | null;
			error?: string | null;
			id?: string | null;
			name?: string | null;
			os?: string | null;
			os_normalized?: string | null;
			owner?: string | null;
			start_time?: string | null;
			status?: string | null;
		}> | null;
		meta?: {
			status?: number | null;
		} | null;
	};
	'builds.get': {
		creation_time?: number | null;
		deletion_time?: SauceLabsJsonValue | null;
		end_time?: number | null;
		group_id?: string | null;
		id?: string | null;
		jobs?: {
			completed?: number | null;
			errored?: number | null;
			failed?: number | null;
			finished?: number | null;
			passed?: number | null;
			public?: number | null;
			queued?: number | null;
			running?: number | null;
		} | null;
		modification_time?: number | null;
		name?: string | null;
		org_id?: string | null;
		owner_id?: string | null;
		passed?: SauceLabsJsonValue | null;
		public?: boolean | null;
		run?: number | null;
		start_time?: number | null;
		status?: string | null;
		team_id?: string | null;
	};
	'builds.getForJob': {
		creation_time?: number | null;
		deletion_time?: SauceLabsJsonValue | null;
		end_time?: number | null;
		group_id?: string | null;
		id?: string | null;
		jobs?: {
			completed?: number | null;
			errored?: number | null;
			failed?: number | null;
			finished?: number | null;
			passed?: number | null;
			public?: number | null;
			queued?: number | null;
			running?: number | null;
		} | null;
		modification_time?: number | null;
		name?: string | null;
		org_id?: string | null;
		owner_id?: string | null;
		passed?: SauceLabsJsonValue | null;
		public?: boolean | null;
		run?: number | null;
		start_time?: number | null;
		status?: string | null;
		team_id?: string | null;
	};
	'builds.list': {
		builds?: Array<{
			creation_time?: number | null;
			deletion_time?: SauceLabsJsonValue | null;
			end_time?: number | null;
			group_id?: string | null;
			id?: string | null;
			jobs?: {
				completed?: number | null;
				errored?: number | null;
				failed?: number | null;
				finished?: number | null;
				passed?: number | null;
				public?: number | null;
				queued?: number | null;
				running?: number | null;
			} | null;
			modification_time?: number | null;
			name?: string | null;
			org_id?: string | null;
			owner_id?: string | null;
			passed?: SauceLabsJsonValue | null;
			public?: boolean | null;
			run?: number | null;
			start_time?: number | null;
			status?: string | null;
			team_id?: string | null;
		}> | null;
	};
	'builds.listJobs': {
		jobs?: Array<{
			creation_time?: number | null;
			deletion_time?: SauceLabsJsonValue | null;
			id?: string | null;
			modification_time?: number | null;
			state?: {
				completed?: boolean | null;
				errored?: boolean | null;
				failed?: boolean | null;
				finished?: boolean | null;
				new?: boolean | null;
				passed?: boolean | null;
				public?: boolean | null;
				queued?: boolean | null;
				running?: boolean | null;
			} | null;
		}> | null;
	};
	'deviceAccess.appium.getServer': SauceLabsRdaAppiumSession;
	'deviceAccess.appium.listVersions': {
		versions?: Array<SauceLabsRdaAppiumVersion> | null;
	};
	'deviceAccess.appium.startServer': SauceLabsRdaAppiumSession;
	'deviceAccess.device.applySettings': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAccess.device.getWebDriverAgentStatus': SauceLabsRdaRunningWDA;
	'deviceAccess.device.installApp': SauceLabsRdaAppInstallationStatus;
	'deviceAccess.device.launchApp': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAccess.device.launchWebDriverAgent': SauceLabsRdaRunningWDA;
	'deviceAccess.device.listAppInstallations': {
		appInstallations?: Array<SauceLabsRdaAppInstallationStatus> | null;
	};
	'deviceAccess.device.openUrl': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAccess.device.runShellCommand': {
		/** The stdout of your shell command. */
		stdout?: string | null;
	};
	'deviceAccess.device.takeScreenshot': FileOutput;
	'deviceAccess.device.uninstallApp': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAccess.devices.list': Array<SauceLabsRdaDeviceDescriptor>;
	'deviceAccess.devices.listStatus': {
		devices?: Array<SauceLabsRdaDevice> | null;
	};
	'deviceAccess.files.list': Array<string>;
	'deviceAccess.files.pull': FileOutput;
	'deviceAccess.files.push': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAccess.files.remove': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAccess.files.stat': SauceLabsRdaFileInfo;
	'deviceAccess.network.listProfiles': SauceLabsRdaNetworkProfiles;
	'deviceAccess.network.resetConditions': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAccess.network.setConditions': SauceLabsRdaNetworkConditions;
	'deviceAccess.network.setProfile': SauceLabsRdaNetworkConditions;
	'deviceAccess.network.startCapture': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAccess.network.stopCapture': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'deviceAccess.proxy.delete': Record<string, SauceLabsJsonValue>;
	'deviceAccess.proxy.get': Record<string, SauceLabsJsonValue>;
	'deviceAccess.proxy.post': Record<string, SauceLabsJsonValue>;
	'deviceAccess.proxy.put': Record<string, SauceLabsJsonValue>;
	'deviceAccess.sessions.close': {
		sessionId?: SauceLabsRdaSessionId | null;
		state?: SauceLabsRdaSessionState | null;
	};
	'deviceAccess.sessions.create': SauceLabsRdaSessionCreation;
	'deviceAccess.sessions.endTest': SauceLabsRdaEndTestResponse;
	'deviceAccess.sessions.get': SauceLabsRdaSession;
	'deviceAccess.sessions.list': {
		sessions?: Array<SauceLabsRdaSession> | null;
	};
	'deviceAccess.sessions.listTests': SauceLabsRdaTests;
	'deviceAccess.sessions.startTest': SauceLabsRdaStartTestResponse;
	'identity.get': {
		/** The ID of the account. It starts with usr_ for a user and sa_ for a service account. */
		sub?: string | null;
		/** The username of the account. */
		username?: string | null;
		/** The ID of the organization of the account. */
		organization?: string | null;
		/** How the request authenticated: oauth_token for an access token, basic for Basic Auth. */
		auth_method?: string | null;
		/** The ID of the access key the request used, directly or through an access token. */
		credential_id?: string | null;
		/** When the access token expires, in UTC. Only returned for an access token. */
		expires_at?: string | null;
	};
	'insights.compareErrors': {
		histogram?: Array<{
			count?: number | null;
			datetime?: string | null;
		}> | null;
		trend?: {
			current?: number | null;
			past?: number | null;
			tests_count?: number | null;
		} | null;
	};
	'insights.exportCoverageCsv': FileOutput;
	'insights.exportMaxConcurrencyCsv': FileOutput;
	'insights.exportTestCasesCsv': FileOutput;
	'insights.getBuildTestTrends': {
		meta?: {
			status?: string | null;
		} | null;
		builds?: {
			items?: Array<{
				name?: string | null;
				tests_count?: number | null;
				owner?: string | null;
				duration?: number | null;
				duration_absolute?: number | null;
				duration_test_max?: number | null;
				start_time?: string | null;
				end_time?: string | null;
				tests?: Array<{
					id?: string | null;
					owner?: string | null;
					ancestor?: string | null;
					name?: string | null;
					build?: string | null;
					creation_time?: string | null;
					start_time?: string | null;
					end_time?: string | null;
					duration?: number | null;
					status?: string | null;
					error?: string | null;
					os?: string | null;
					os_normalized?: string | null;
					browser?: string | null;
					browser_normalized?: string | null;
					details_url?: string | null;
					is_expired?: boolean | null;
				}> | null;
				aggs?: {
					status?: Array<{
						name?: string | null;
						count?: number | null;
					}> | null;
				} | null;
			}> | null;
			has_more?: boolean | null;
			total?: number | null;
		} | null;
		tests_missing_build?: {
			items?: Array<{
				id?: string | null;
				owner?: string | null;
				ancestor?: string | null;
				name?: string | null;
				build?: string | null;
				creation_time?: string | null;
				start_time?: string | null;
				end_time?: string | null;
				duration?: number | null;
				status?: string | null;
				error?: string | null;
				os?: string | null;
				os_normalized?: string | null;
				browser?: string | null;
				browser_normalized?: string | null;
				details_url?: string | null;
				is_expired?: boolean | null;
			}> | null;
			has_more?: boolean | null;
			total?: number | null;
		} | null;
	};
	'insights.getCoverage': {
		coverage?: Array<{
			name?: string | null;
			count?: number | null;
			total_duration?: number | null;
		}> | null;
		max_count?: number | null;
	};
	'insights.getErrorTrends': {
		meta?: {
			status?: string | null;
		} | null;
		buckets?: Array<{
			name?: string | null;
			count?: number | null;
			items?: Array<{
				id?: string | null;
				owner?: string | null;
				ancestor?: string | null;
				name?: string | null;
				build?: string | null;
				creation_time?: string | null;
				start_time?: string | null;
				end_time?: string | null;
				duration?: number | null;
				status?: string | null;
				error?: string | null;
				os?: string | null;
				os_normalized?: string | null;
				browser?: string | null;
				browser_normalized?: string | null;
				details_url?: string | null;
			}> | null;
			has_more?: boolean | null;
		}> | null;
		all_items_count?: number | null;
	};
	'insights.getFilters': {
		automation_backend?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		browser?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		build?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		os?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		device?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		tag?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
	};
	'insights.getMaxConcurrency': Record<string, SauceLabsJsonValue>;
	'insights.getStatusTrend': {
		histogram?: Array<{
			timestamp_s?: number | null;
			timestamp_ms?: number | null;
			complete?: number | null;
			error?: number | null;
			failed?: number | null;
			passed?: number | null;
		}> | null;
	};
	'insights.getTestCaseStats': {
		consistently_complete?: number | null;
		consistently_error?: number | null;
		consistently_failing?: number | null;
		consistently_passing?: number | null;
		total_test_cases?: number | null;
		total_test_cases_limited?: number | null;
	};
	'insights.getTestTrends': {
		meta?: {
			status?: string | null;
		} | null;
		buckets?: Array<{
			timestamp?: number | null;
			datetime?: string | null;
			count?: number | null;
			aggs?: {
				browser?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				browserError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				browserFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				device?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				deviceError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				deviceFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				errorMessage?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				framework?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				frameworkError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				frameworkFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				os?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				osError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				osFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				owner?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				status?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
			} | null;
		}> | null;
		metrics?: {
			additionalProp1?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
			additionalProp2?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
			additionalProp3?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
		} | null;
	};
	'insights.listErrors': {
		buckets?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		all_items_count?: number | null;
		total?: number | null;
	};
	'insights.listTestCases': {
		test_cases?: Array<{
			name?: string | null;
			statuses?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
			total_runs?: number | null;
			complete_rate?: number | null;
			error_rate?: number | null;
			fail_rate?: number | null;
			pass_rate?: number | null;
			avg_duration?: number | null;
			median_duration?: number | null;
			total_duration?: number | null;
		}> | null;
		total?: number | null;
		statuses?: {
			additionalProp1?: number | null;
			additionalProp2?: number | null;
			additionalProp3?: number | null;
		} | null;
		avg_runtime?: number | null;
	};
	'insights.listTests': {
		items?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
			creation_time?: string | null;
			modification_time?: string | null;
			error?: string | null;
			passed?: boolean | null;
			browser_normalized?: string | null;
			os_normalized?: string | null;
			device_name?: string | null;
			device_group?: string | null;
			build?: string | null;
			automation_backend?: string | null;
			duration?: number | null;
			tags?: Array<string> | null;
			owner?: string | null;
			ancestor?: string | null;
			user_id?: string | null;
			team_id?: string | null;
			group_id?: string | null;
			org_id?: string | null;
			start_time?: string | null;
			end_time?: string | null;
			deletion_time?: string | null;
			is_expired?: boolean | null;
		}> | null;
		total?: number | null;
		statuses?: {
			additionalProp1?: number | null;
			additionalProp2?: number | null;
			additionalProp3?: number | null;
		} | null;
		max_duration?: number | null;
	};
	'insightsAll.exportCoverageCsv': FileOutput;
	'insightsAll.getBuildTestTrends': {
		meta?: {
			status?: string | null;
		} | null;
		builds?: {
			items?: Array<{
				name?: string | null;
				tests_count?: number | null;
				owner?: string | null;
				duration?: number | null;
				duration_absolute?: number | null;
				duration_test_max?: number | null;
				start_time?: string | null;
				end_time?: string | null;
				tests?: Array<{
					id?: string | null;
					owner?: string | null;
					ancestor?: string | null;
					name?: string | null;
					build?: string | null;
					creation_time?: string | null;
					start_time?: string | null;
					end_time?: string | null;
					duration?: number | null;
					status?: string | null;
					error?: string | null;
					os?: string | null;
					os_normalized?: string | null;
					browser?: string | null;
					browser_normalized?: string | null;
					details_url?: string | null;
					is_expired?: boolean | null;
				}> | null;
				aggs?: {
					status?: Array<{
						name?: string | null;
						count?: number | null;
					}> | null;
				} | null;
			}> | null;
			has_more?: boolean | null;
			total?: number | null;
		} | null;
		tests_missing_build?: {
			items?: Array<{
				id?: string | null;
				owner?: string | null;
				ancestor?: string | null;
				name?: string | null;
				build?: string | null;
				creation_time?: string | null;
				start_time?: string | null;
				end_time?: string | null;
				duration?: number | null;
				status?: string | null;
				error?: string | null;
				os?: string | null;
				os_normalized?: string | null;
				browser?: string | null;
				browser_normalized?: string | null;
				details_url?: string | null;
				is_expired?: boolean | null;
			}> | null;
			has_more?: boolean | null;
			total?: number | null;
		} | null;
	};
	'insightsAll.getCoverage': {
		coverage?: Array<{
			name?: string | null;
			count?: number | null;
			total_duration?: number | null;
		}> | null;
		max_count?: number | null;
	};
	'insightsAll.getErrorTrends': {
		meta?: {
			status?: string | null;
		} | null;
		buckets?: Array<{
			name?: string | null;
			count?: number | null;
			items?: Array<{
				id?: string | null;
				owner?: string | null;
				ancestor?: string | null;
				name?: string | null;
				build?: string | null;
				creation_time?: string | null;
				start_time?: string | null;
				end_time?: string | null;
				duration?: number | null;
				status?: string | null;
				error?: string | null;
				os?: string | null;
				os_normalized?: string | null;
				browser?: string | null;
				browser_normalized?: string | null;
				details_url?: string | null;
			}> | null;
			has_more?: boolean | null;
		}> | null;
		all_items_count?: number | null;
	};
	'insightsAll.getFilters': {
		automation_backend?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		browser?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		build?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		os?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		device?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
		tag?: Array<{
			name?: string | null;
			count?: number | null;
		}> | null;
	};
	'insightsAll.getTestTrends': {
		meta?: {
			status?: string | null;
		} | null;
		buckets?: Array<{
			timestamp?: number | null;
			datetime?: string | null;
			count?: number | null;
			aggs?: {
				browser?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				browserError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				browserFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				device?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				deviceError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				deviceFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				errorMessage?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				framework?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				frameworkError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				frameworkFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				os?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				osError?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				osFail?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				owner?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				status?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
			} | null;
		}> | null;
		metrics?: {
			additionalProp1?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
			additionalProp2?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
			additionalProp3?: {
				additionalProp1?: number | null;
				additionalProp2?: number | null;
				additionalProp3?: number | null;
			} | null;
		} | null;
	};
	'insightsAll.listTests': {
		items?: Array<{
			id?: string | null;
			name?: string | null;
			source?: string | null;
			status?: string | null;
			creation_time?: string | null;
			modification_time?: string | null;
			error?: string | null;
			passed?: boolean | null;
			browser_normalized?: string | null;
			os_normalized?: string | null;
			device_name?: string | null;
			device_group?: string | null;
			build?: string | null;
			automation_backend?: string | null;
			duration?: number | null;
			org_id?: string | null;
			user_id?: string | null;
			team_id?: string | null;
			group_id?: string | null;
			tags?: Array<string> | null;
			owner?: string | null;
			ancestor?: string | null;
			start_time?: string | null;
			end_time?: string | null;
			deletion_time?: string | null;
			is_expired?: boolean | null;
		}> | null;
		total?: number | null;
		statuses?: {
			additionalProp1?: number | null;
			additionalProp2?: number | null;
			additionalProp3?: number | null;
		} | null;
		max_duration?: number | null;
	};
	'jobs.delete': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.deleteAssets': Array<Array<SauceLabsJsonValue>>;
	'jobs.downloadAsset': FileOutput;
	'jobs.downloadScreenshots': FileOutput;
	'jobs.get': {
		browser_short_version?: string | null;
		video_url?: string | null;
		creation_time?: number | null;
		'custom-data'?: SauceLabsJsonValue | null;
		browser_version?: string | null;
		owner?: string | null;
		automation_backend?: string | null;
		id?: string | null;
		collects_automator_log?: boolean | null;
		record_screenshots?: boolean | null;
		record_video?: boolean | null;
		build?: string | null;
		passed?: boolean | null;
		public?: string | null;
		assigned_tunnel_id?: string | null;
		status?: string | null;
		log_url?: string | null;
		start_time?: number | null;
		proxied?: boolean | null;
		modification_time?: number | null;
		tags?: Array<string> | null;
		name?: string | null;
		commands_not_successful?: number | null;
		consolidated_status?: string | null;
		selenium_version?: SauceLabsJsonValue | null;
		manual?: boolean | null;
		end_time?: number | null;
		error?: SauceLabsJsonValue | null;
		os?: string | null;
		breakpointed?: SauceLabsJsonValue | null;
		browser?: string | null;
	};
	'jobs.list': Array<{
		status?: string | null;
		base_config?: {
			username?: string | null;
			name?: string | null;
			accesskey?: string | null;
			platform?: string | null;
			browserName?: string | null;
			version?: string | null;
			extendedDebugging?: boolean | null;
			capturePerformance?: boolean | null;
		} | null;
		command_counts?: {
			All?: number | null;
			Error?: number | null;
		} | null;
		deletion_time?: SauceLabsJsonValue | null;
		url?: SauceLabsJsonValue | null;
		org_id?: string | null;
		creation_time?: number | null;
		id?: string | null;
		team_id?: string | null;
		performance_enabled?: boolean | null;
		assigned_tunnel_id?: SauceLabsJsonValue | null;
		container?: boolean | null;
		group_id?: string | null;
		public?: string | null;
		breakpointed?: SauceLabsJsonValue | null;
	}>;
	'jobs.listAssets': {
		'automator.log'?: string | null;
		'network.har'?: string | null;
		'video.mp4'?: string | null;
		'selenium-log'?: string | null;
		'performance.json'?: string | null;
		'sauce-log'?: string | null;
		video?: string | null;
		screenshots?: Array<string> | null;
	};
	'jobs.stop': {
		browser_short_version?: string | null;
		video_url?: string | null;
		creation_time?: number | null;
		'custom-data'?: SauceLabsJsonValue | null;
		browser_version?: string | null;
		owner?: string | null;
		id?: string | null;
		record_screenshots?: boolean | null;
		record_video?: boolean | null;
		build?: SauceLabsJsonValue | null;
		passed?: SauceLabsJsonValue | null;
		public?: string | null;
		assigned_tunnel_id?: SauceLabsJsonValue | null;
		status?: string | null;
		log_url?: string | null;
		start_time?: number | null;
		proxied?: boolean | null;
		modification_time?: number | null;
		tags?: Array<SauceLabsJsonValue> | null;
		name?: string | null;
		commands_not_successful?: number | null;
		consolidated_status?: string | null;
		end_time?: number | null;
		error?: SauceLabsJsonValue | null;
		os?: string | null;
		breakpointed?: SauceLabsJsonValue | null;
		browser?: string | null;
	};
	'jobs.update': {
		browser_short_version?: string | null;
		video_url?: string | null;
		creation_time?: number | null;
		'custom-data'?: {
			tcd?: string | null;
			editor?: string | null;
		} | null;
		browser_version?: string | null;
		owner?: string | null;
		id?: string | null;
		record_screenshots?: boolean | null;
		record_video?: boolean | null;
		build?: string | null;
		passed?: boolean | null;
		public?: string | null;
		assigned_tunnel_id?: SauceLabsJsonValue | null;
		status?: string | null;
		log_url?: string | null;
		start_time?: number | null;
		proxied?: boolean | null;
		modification_time?: number | null;
		tags?: Array<string> | null;
		name?: string | null;
		commands_not_successful?: number | null;
		consolidated_status?: string | null;
		end_time?: number | null;
		error?: string | null;
		os?: string | null;
		breakpointed?: SauceLabsJsonValue | null;
		browser?: string | null;
	};
	'performance.acknowledgeRegimes': Record<string, SauceLabsJsonValue>;
	'performance.discardOutliers': Record<string, SauceLabsJsonValue>;
	'performance.get': {
		items?: Array<{
			job_id?: string | null;
			job_owner?: string | null;
			job_name_hash?: string | null;
			metric_data?: {
				rtt?: number | null;
				load?: number | null;
				score?: number | null;
				maxRtt?: number | null;
				numFonts?: number | null;
				numTasks?: number | null;
				xhr_size?: number | null;
				font_size?: number | null;
				xhr_count?: number | null;
				firstPaint?: number | null;
				font_count?: number | null;
				image_size?: number | null;
				numScripts?: number | null;
				other_size?: number | null;
				speedIndex?: number | null;
				throughput?: number | null;
				image_count?: number | null;
				numRequests?: number | null;
				other_count?: number | null;
				script_size?: number | null;
				firstCPUIdle?: number | null;
				requestsSize?: number | null;
				script_count?: number | null;
				document_size?: number | null;
				requestsCount?: number | null;
				totalTaskTime?: number | null;
				document_count?: number | null;
				numStylesheets?: number | null;
				stylesheet_size?: number | null;
				timeToFirstByte?: number | null;
				totalByteWeight?: number | null;
				domContentLoaded?: number | null;
				firstInteractive?: number | null;
				lastVisualChange?: number | null;
				maxServerLatency?: number | null;
				numTasksOver10ms?: number | null;
				numTasksOver25ms?: number | null;
				numTasksOver50ms?: number | null;
				stylesheet_count?: number | null;
				firstVisualChange?: number | null;
				numTasksOver100ms?: number | null;
				numTasksOver500ms?: number | null;
				totalBlockingTime?: number | null;
				serverResponseTime?: number | null;
				firstContentfulPaint?: number | null;
				firstMeaningfulPaint?: number | null;
				cumulativeLayoutShift?: number | null;
				estimatedInputLatency?: number | null;
				largestContentfulPaint?: number | null;
				mainDocumentTransferSize?: number | null;
			} | null;
			page_url?: string | null;
			order_index?: number | null;
			job_creation_time?: string | null;
			load_id?: string | null;
			loader_id?: string | null;
			error?: SauceLabsJsonValue | null;
			links?: Record<string, SauceLabsJsonValue> | null;
		}> | null;
	};
	'performance.getAssertions': {
		speedIndex?: {
			baseline?: number | null;
			lower_boundary?: number | null;
			upper_boundary?: number | null;
			real_value?: number | null;
			job_id?: string | null;
			datetime?: string | null;
			order_index?: number | null;
			outlier?: {
				status?: boolean | null;
				reason?: SauceLabsJsonValue | null;
			} | null;
		} | null;
	};
	'performance.getBaseline': {
		speedIndex?: {
			upper_boundary?: number | null;
			lower_boundary?: number | null;
			baseline?: number | null;
			values?: Array<{
				real_value?: number | null;
				datetime?: string | null;
				job_id?: string | null;
			}> | null;
		} | null;
	};
	'performance.getBaselineResets': {
		result?: boolean | null;
	};
	'performance.getHistory': {
		items?: Array<{
			job_id?: string | null;
			job_owner?: string | null;
			job_name_hash?: string | null;
			metric_data?: {
				rtt?: number | null;
				load?: number | null;
				score?: number | null;
				maxRtt?: number | null;
				numFonts?: number | null;
				numTasks?: number | null;
				xhr_size?: number | null;
				font_size?: number | null;
				xhr_count?: number | null;
				firstPaint?: number | null;
				font_count?: number | null;
				image_size?: number | null;
				numScripts?: number | null;
				other_size?: number | null;
				speedIndex?: number | null;
				throughput?: number | null;
				image_count?: number | null;
				numRequests?: number | null;
				other_count?: number | null;
				script_size?: number | null;
				firstCPUIdle?: number | null;
				requestsSize?: number | null;
				script_count?: number | null;
				document_size?: number | null;
				requestsCount?: number | null;
				totalTaskTime?: number | null;
				document_count?: number | null;
				numStylesheets?: number | null;
				stylesheet_size?: number | null;
				timeToFirstByte?: number | null;
				totalByteWeight?: number | null;
				domContentLoaded?: number | null;
				firstInteractive?: number | null;
				lastVisualChange?: number | null;
				maxServerLatency?: number | null;
				numTasksOver10ms?: number | null;
				numTasksOver25ms?: number | null;
				numTasksOver50ms?: number | null;
				stylesheet_count?: number | null;
				firstVisualChange?: number | null;
				numTasksOver100ms?: number | null;
				numTasksOver500ms?: number | null;
				totalBlockingTime?: number | null;
				serverResponseTime?: number | null;
				firstContentfulPaint?: number | null;
				firstMeaningfulPaint?: number | null;
				cumulativeLayoutShift?: number | null;
				estimatedInputLatency?: number | null;
				largestContentfulPaint?: number | null;
				mainDocumentTransferSize?: number | null;
			} | null;
			page_url?: string | null;
			order_index?: number | null;
			job_creation_time?: string | null;
			load_id?: string | null;
			loader_id?: string | null;
			error?: SauceLabsJsonValue | null;
		}> | null;
	};
	'performance.getRegimes': {
		speedIndex?: Array<{
			regime_start?: number | null;
			regime_end?: number | null;
			baseline_url?: string | null;
			active?: boolean | null;
		}> | null;
		domContentLoaded?: Array<{
			regime_start?: number | null;
			regime_end?: number | null;
			baseline_url?: string | null;
			active?: boolean | null;
		}> | null;
		lastVisualChange?: Array<{
			regime_start?: number | null;
			regime_end?: number | null;
			baseline_url?: string | null;
			active?: boolean | null;
		}> | null;
	};
	'performance.list': {
		items?: Array<{
			job_id?: string | null;
			job_owner?: string | null;
			job_name_hash?: string | null;
			metric_data?: {
				speedIndex?: number | null;
			} | null;
			page_url?: string | null;
			order_index?: number | null;
			job_creation_time?: string | null;
			load_id?: string | null;
			loader_id?: string | null;
			error?: SauceLabsJsonValue | null;
		}> | null;
		links?: {
			next?: SauceLabsJsonValue | null;
			previous?: SauceLabsJsonValue | null;
		} | null;
	};
	'performance.listDiscarded': {
		job_ids?: Array<SauceLabsJsonValue> | null;
	};
	'performance.resetBaseline': Record<string, SauceLabsJsonValue>;
	'platform.getAppiumEol': {
		'1.20.2'?: SauceLabsJsonValue | null;
		'1.15.0'?: SauceLabsJsonValue | null;
		'1.4.7'?: number | null;
		'1.6.2'?: number | null;
		'1.6.3'?: number | null;
		'1.6.0'?: number | null;
		'1.6.1'?: number | null;
		'1.6.4'?: number | null;
		'1.6.5'?: number | null;
		'1.9.1'?: SauceLabsJsonValue | null;
		'1.19.2'?: SauceLabsJsonValue | null;
		'1.19.1'?: SauceLabsJsonValue | null;
		'1.8.0'?: SauceLabsJsonValue | null;
		'1.7.2'?: number | null;
		'1.7.1'?: number | null;
		'1.4.0'?: number | null;
		'1.4.3'?: number | null;
		'1.18.3'?: SauceLabsJsonValue | null;
		'1.18.1'?: SauceLabsJsonValue | null;
		'1.5.1'?: number | null;
		'1.5.0'?: number | null;
		'1.20.1'?: SauceLabsJsonValue | null;
		'1.5.2'?: number | null;
		'1.13.0'?: SauceLabsJsonValue | null;
		'1.3.7'?: number | null;
		'1.5.3'?: number | null;
		'1.20.0'?: SauceLabsJsonValue | null;
		'1.12.1'?: SauceLabsJsonValue | null;
		'1.11.1'?: SauceLabsJsonValue | null;
		'1.8.1'?: SauceLabsJsonValue | null;
		'1.16.0'?: SauceLabsJsonValue | null;
		'1.17.1'?: SauceLabsJsonValue | null;
		'1.3.6'?: number | null;
		'1.4.13'?: number | null;
		'1.4.10'?: number | null;
		'1.4.11'?: number | null;
		'1.4.16'?: number | null;
		'1.4.14'?: number | null;
		'1.4.15'?: number | null;
	};
	'platform.getStatus': {
		wait_time?: number | null;
		service_operational?: boolean | null;
		status_message?: string | null;
	};
	'platform.listPlatforms': Array<{
		short_version?: string | null;
		long_name?: string | null;
		api_name?: string | null;
		long_version?: string | null;
		device?: string | null;
		latest_stable_version?: string | null;
		automation_backend?: string | null;
		os?: string | null;
		deprecated_backend_versions?: Array<SauceLabsJsonValue> | null;
		recommended_backend_version?: string | null;
		supported_backend_versions?: Array<string> | null;
	}>;
	'privateDevices.list': Array<SauceLabsRdcManagedDevice>;
	'privateDevices.setTeams': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'privateDevices.updateSettings': Array<SauceLabsRdcManagedDevice>;
	'realDeviceJobs.delete': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'realDeviceJobs.downloadAsset': SauceLabsJsonValue;
	'realDeviceJobs.get': SauceLabsRdcJob;
	'realDeviceJobs.list': SauceLabsRdcJobList;
	'realDeviceJobs.startNativeTest': SauceLabsRdcTestExecutionResponse;
	'realDeviceJobs.stop': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'realDeviceJobs.update': SauceLabsRdcJob;
	'realDevices.get': SauceLabsRdcDeviceDescriptor;
	'realDevices.list': Array<SauceLabsRdcDeviceDescriptor>;
	'realDevices.listStatus': SauceLabsRdcDevicesStatusResponse;
	'serviceAccounts.create': {
		id?: string | null;
		access_key?: string | null;
		username?: string | null;
	};
	'serviceAccounts.delete': Record<string, SauceLabsJsonValue>;
	'serviceAccounts.get': {
		id?: string | null;
		username?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		last_activity_time?: string | null;
		creator?: {
			id?: string | null;
			username?: string | null;
			email?: string | null;
		} | null;
		team?: {
			id?: string | null;
			name?: string | null;
		} | null;
	};
	'serviceAccounts.list': {
		count?: number | null;
		links?: {
			first?: string | null;
			last?: string | null;
			next?: SauceLabsJsonValue | null;
			previous?: SauceLabsJsonValue | null;
		} | null;
		results?: Array<{
			id?: string | null;
			username?: string | null;
			name?: string | null;
			team?: {
				id?: string | null;
				name?: string | null;
			} | null;
			creator?: {
				id?: string | null;
				username?: string | null;
				email?: string | null;
			} | null;
		}> | null;
	};
	'serviceAccounts.resetAccessKey': {
		access_key?: string | null;
	};
	'serviceAccounts.update': {
		id?: string | null;
		username?: string | null;
		name?: string | null;
	};
	'storage.deleteFile': {
		item?: {
			id?: string | null;
			owner?: {
				id?: string | null;
				org_id?: string | null;
			} | null;
			name?: string | null;
			upload_timestamp?: number | null;
			etag?: string | null;
			kind?: string | null;
			group_id?: number | null;
			description?: string | null;
			tags?: Array<SauceLabsJsonValue> | null;
			metadata?: {
				identifier?: string | null;
				name?: string | null;
				version?: string | null;
				is_test_runner?: boolean | null;
				icon?: string | null;
				icon_hash?: string | null;
				short_version?: string | null;
				is_simulator?: boolean | null;
				min_os?: string | null;
				target_os?: string | null;
				test_runner_plugin_path?: SauceLabsJsonValue | null;
			} | null;
			access?: Record<string, SauceLabsJsonValue> | null;
		} | null;
	};
	'storage.deleteGroup': {
		code?: number | null;
		title?: string | null;
		detail?: string | null;
	};
	'storage.download': FileOutput;
	'storage.getGroupSettings': {
		settings?: {
			proxy?: {
				host?: string | null;
				port?: number | null;
			} | null;
			audio_capture?: boolean | null;
			proxy_enabled?: boolean | null;
			lang?: string | null;
			orientation?: SauceLabsJsonValue | null;
			resigning_enabled?: boolean | null;
			resigning?: {
				image_injection?: boolean | null;
				group_directory?: boolean | null;
				biometrics?: boolean | null;
				sys_alerts_delay?: boolean | null;
				network_capture?: boolean | null;
			} | null;
		} | null;
		kind?: string | null;
		identifier?: string | null;
	};
	'storage.getIcon': FileOutput;
	'storage.listFiles': {
		items?: Array<{
			id?: string | null;
			owner?: {
				id?: string | null;
				org_id?: string | null;
			} | null;
			name?: string | null;
			upload_timestamp?: number | null;
			etag?: string | null;
			kind?: string | null;
			group_id?: number | null;
			size?: number | null;
			description?: SauceLabsJsonValue | null;
			tags?: Array<SauceLabsJsonValue> | null;
			metadata?: {
				identifier?: string | null;
				name?: string | null;
				version?: string | null;
				is_test_runner?: boolean | null;
				icon?: string | null;
				icon_hash?: string | null;
				short_version?: string | null;
				is_simulator?: boolean | null;
				min_os?: string | null;
				target_os?: string | null;
				test_runner_plugin_path?: SauceLabsJsonValue | null;
				device_family?: Array<string> | null;
			} | null;
			access?: {
				team_ids?: Array<string> | null;
				org_ids?: Array<SauceLabsJsonValue> | null;
			} | null;
			sha256?: string | null;
		}> | null;
		links?: {
			prev?: SauceLabsJsonValue | null;
			next?: SauceLabsJsonValue | null;
			self?: string | null;
		} | null;
		page?: number | null;
		per_page?: number | null;
		total_items?: number | null;
	};
	'storage.listGroups': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			project_path?: string | null;
			recent?: {
				id?: string | null;
				owner?: {
					id?: string | null;
					org_id?: string | null;
				} | null;
				name?: string | null;
				upload_timestamp?: number | null;
				etag?: string | null;
				kind?: string | null;
				group_id?: number | null;
				description?: SauceLabsJsonValue | null;
				tags?: Array<SauceLabsJsonValue> | null;
				metadata?: {
					identifier?: string | null;
					name?: string | null;
					version?: string | null;
					is_test_runner?: boolean | null;
					icon?: string | null;
					icon_hash?: string | null;
					short_version?: string | null;
					is_simulator?: boolean | null;
					min_os?: string | null;
					target_os?: string | null;
					test_runner_plugin_path?: SauceLabsJsonValue | null;
				} | null;
			} | null;
			access?: Record<string, SauceLabsJsonValue> | null;
			count?: number | null;
			settings?: {
				proxy?: {
					host?: string | null;
					port?: number | null;
				} | null;
				proxy_enabled?: boolean | null;
				lang?: string | null;
				orientation?: SauceLabsJsonValue | null;
				resigning_enabled?: boolean | null;
				resigning?: {
					image_injection?: boolean | null;
					group_directory?: boolean | null;
					biometrics?: boolean | null;
					sys_alerts_delay?: boolean | null;
				} | null;
			} | null;
		}> | null;
		links?: Record<string, SauceLabsJsonValue> | null;
		page?: number | null;
		per_page?: number | null;
		total_items?: number | null;
	};
	'storage.listProjects': {
		items?: Array<string> | null;
		links?: {
			prev?: SauceLabsJsonValue | null;
			next?: SauceLabsJsonValue | null;
			self?: string | null;
		} | null;
		page?: number | null;
		per_page?: number | null;
		total_items?: number | null;
	};
	'storage.listTags': {
		items?: Array<string> | null;
		links?: {
			prev?: SauceLabsJsonValue | null;
			next?: SauceLabsJsonValue | null;
			self?: string | null;
		} | null;
		page?: number | null;
		per_page?: number | null;
		total_items?: number | null;
	};
	'storage.shareGroup': {
		item?: {
			id?: number | null;
			name?: string | null;
			project_path?: string | null;
			recent?: {
				id?: string | null;
				owner?: {
					id?: string | null;
					org_id?: string | null;
				} | null;
				name?: string | null;
				upload_timestamp?: number | null;
				etag?: string | null;
				kind?: string | null;
				group_id?: number | null;
				description?: SauceLabsJsonValue | null;
				tags?: Array<SauceLabsJsonValue> | null;
				metadata?: {
					identifier?: string | null;
					name?: string | null;
					version?: string | null;
					is_test_runner?: boolean | null;
					icon?: string | null;
					icon_hash?: string | null;
					short_version?: string | null;
					is_simulator?: boolean | null;
					min_os?: string | null;
					target_os?: string | null;
					test_runner_plugin_path?: SauceLabsJsonValue | null;
				} | null;
			} | null;
			access?: {
				team_ids?: Array<string> | null;
				org_ids?: Array<SauceLabsJsonValue> | null;
			} | null;
			count?: number | null;
			settings?: {
				proxy?: {
					host?: string | null;
					port?: number | null;
				} | null;
				proxy_enabled?: boolean | null;
				lang?: string | null;
				orientation?: SauceLabsJsonValue | null;
				resigning_enabled?: boolean | null;
				resigning?: {
					image_injection?: boolean | null;
					group_directory?: boolean | null;
					biometrics?: boolean | null;
					sys_alerts_delay?: boolean | null;
				} | null;
			} | null;
		} | null;
	};
	'storage.updateFile': {
		item?: {
			id?: string | null;
			owner?: {
				id?: string | null;
				org_id?: string | null;
			} | null;
			name?: string | null;
			upload_timestamp?: number | null;
			etag?: string | null;
			kind?: string | null;
			group_id?: number | null;
			description?: string | null;
			tags?: Array<string> | null;
			metadata?: {
				identifier?: string | null;
				name?: string | null;
				version?: string | null;
				is_test_runner?: boolean | null;
				icon?: string | null;
				icon_hash?: string | null;
				short_version?: string | null;
				is_simulator?: boolean | null;
				min_os?: string | null;
				target_os?: string | null;
				test_runner_plugin_path?: SauceLabsJsonValue | null;
			} | null;
			access?: Record<string, SauceLabsJsonValue> | null;
			changed?: boolean | null;
		} | null;
	};
	'storage.updateGroupSettings': {
		settings?: {
			proxy?: {
				host?: string | null;
				port?: number | null;
			} | null;
			audio_capture?: boolean | null;
			proxy_enabled?: boolean | null;
			lang?: string | null;
			orientation?: SauceLabsJsonValue | null;
			resigning_enabled?: boolean | null;
			resigning?: {
				image_injection?: boolean | null;
				group_directory?: boolean | null;
				biometrics?: boolean | null;
				sys_alerts_delay?: boolean | null;
				network_capture?: boolean | null;
			} | null;
		} | null;
		kind?: string | null;
		identifier?: string | null;
	};
	'storage.upload': {
		item?: {
			id?: string | null;
			owner?: {
				id?: string | null;
				org_id?: string | null;
			} | null;
			name?: string | null;
			upload_timestamp?: number | null;
			etag?: string | null;
			kind?: string | null;
			group_id?: number | null;
			description?: SauceLabsJsonValue | null;
			tags?: Array<SauceLabsJsonValue> | null;
			metadata?: {
				identifier?: string | null;
				name?: string | null;
				version?: string | null;
				is_test_runner?: boolean | null;
				icon?: string | null;
				icon_hash?: string | null;
				short_version?: string | null;
				is_simulator?: boolean | null;
				min_os?: string | null;
				target_os?: string | null;
				test_runner_plugin_path?: SauceLabsJsonValue | null;
			} | null;
			access?: Record<string, SauceLabsJsonValue> | null;
		} | null;
	};
	'teams.create': {
		id?: string | null;
		name?: string | null;
		org_uuid?: string | null;
		group?: Record<string, SauceLabsJsonValue> | null;
		created_at?: string | null;
		updated_at?: string | null;
		settings?: {
			virtual_machines?: number | null;
			real_devices?: number | null;
			live_only?: boolean | null;
		} | null;
		description?: string | null;
		is_default?: boolean | null;
	};
	'teams.delete': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': {
		id?: string | null;
		name?: string | null;
		org_uuid?: {
			id?: string | null;
			name?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			total_vm_concurrency?: number | null;
			settings?: {
				virtual_machines?: number | null;
				real_devices?: number | null;
				live_only?: boolean | null;
			} | null;
			group?: Record<string, SauceLabsJsonValue> | null;
			description?: string | null;
			is_default?: boolean | null;
			links?: Record<string, SauceLabsJsonValue> | null;
		} | null;
	};
	'teams.list': {
		links?: Record<string, SauceLabsJsonValue> | null;
		count?: number | null;
		results?: Array<{
			id?: string | null;
			name?: string | null;
			settings?: {
				virtual_machines?: number | null;
				real_devices?: number | null;
				live_only?: boolean | null;
			} | null;
			group?: Record<string, SauceLabsJsonValue> | null;
			is_default?: boolean | null;
			org_uuid?: string | null;
			user_count?: number | null;
		}> | null;
	};
	'teams.listMembers': {
		links?: Record<string, SauceLabsJsonValue> | null;
		count?: number | null;
		results?: Array<SauceLabsJsonValue> | null;
	};
	'teams.replace': {
		id?: string | null;
		name?: string | null;
		org_uuid?: string | null;
		group?: Record<string, SauceLabsJsonValue> | null;
		created_at?: string | null;
		updated_at?: string | null;
		settings?: {
			virtual_machines?: number | null;
			real_devices?: number | null;
			live_only?: boolean | null;
		} | null;
		description?: string | null;
		is_default?: boolean | null;
	};
	'teams.resetAccessKeys': Array<SauceLabsJsonValue>;
	'teams.update': {
		id?: string | null;
		name?: string | null;
		org_uuid?: string | null;
		group?: Record<string, SauceLabsJsonValue> | null;
		created_at?: string | null;
		updated_at?: string | null;
		settings?: {
			virtual_machines?: number | null;
			real_devices?: number | null;
			live_only?: boolean | null;
		} | null;
		description?: string | null;
		is_default?: boolean | null;
	};
	'tunnels.countJobs': {
		id?: string | null;
		jobs_running?: number | null;
	};
	'tunnels.get': {
		owner?: string | null;
		team_ids?: Array<SauceLabsJsonValue> | null;
		creation_time?: number | null;
		domain_names?: SauceLabsJsonValue | null;
		id?: string | null;
		extra_info?: string | null;
		direct_domains?: SauceLabsJsonValue | null;
		vm_version?: string | null;
		no_ssl_bump_domains?: SauceLabsJsonValue | null;
		shared_tunnel?: boolean | null;
		metadata?: Record<string, SauceLabsJsonValue> | null;
		status?: string | null;
		is_ready?: boolean | null;
		shutdown_reason?: SauceLabsJsonValue | null;
		shutdown_time?: SauceLabsJsonValue | null;
		user_shutdown?: SauceLabsJsonValue | null;
		host?: string | null;
		ip_address?: SauceLabsJsonValue | null;
		last_connected?: number | null;
		launch_time?: number | null;
		tunnel_identifier?: string | null;
	};
	'tunnels.list': Array<SauceLabsJsonValue> | { [key: string]: Array<string> };
	'tunnels.listVersions': {
		downloads?: {
			linux?: {
				download_url?: string | null;
				sha1?: string | null;
			} | null;
			'linux-arm64'?: {
				download_url?: string | null;
				sha1?: string | null;
			} | null;
			osx?: {
				download_url?: string | null;
				sha1?: string | null;
			} | null;
			win32?: {
				download_url?: string | null;
				sha1?: string | null;
			} | null;
		} | null;
		info_url?: string | null;
		latest_version?: string | null;
		warning?: Array<string> | null;
		all_downloads?: {
			'4.7.0'?: {
				linux?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				osx?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
			} | null;
			'4.7.1'?: {
				linux?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				'linux-arm64'?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				osx?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				win32?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
			} | null;
			'4.8.0'?: {
				linux?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				'linux-arm64'?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				osx?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				win32?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
			} | null;
			'4.8.1'?: {
				linux?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				'linux-arm64'?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				osx?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				win32?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
			} | null;
			'4.8.2'?: {
				linux?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				'linux-arm64'?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				osx?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				win32?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
			} | null;
			'4.9.0'?: {
				linux?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				'linux-arm64'?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				osx?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				win32?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
			} | null;
			'4.9.1'?: {
				linux?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				'linux-arm64'?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				osx?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				win32?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
			} | null;
			'4.9.2'?: {
				linux?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				'linux-arm64'?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
				win32?: {
					download_url?: string | null;
					sha1?: string | null;
				} | null;
			} | null;
		} | null;
		download_url?: string | null;
		sha1?: string | null;
		client_version?: string | null;
		status?: string | null;
	};
	'tunnels.stop': {
		result?: boolean | null;
		id?: string | null;
		jobs_running?: number | null;
	};
	'usage.getOrgConcurrency': {
		by_org?: {
			org_id?: string | null;
			data?: Array<{
				time?: string | null;
				values?: Array<{
					resource_type?: string | null;
					concurrency?: {
						max?: number | null;
						min?: number | null;
						max_org_concurrency_team_share?: Array<{
							team_id?: string | null;
							pct?: number | null;
							avg_concurrency?: number | null;
						}> | null;
					} | null;
					limits?: {
						total?: number | null;
						resource?: number | null;
						total_original?: number | null;
						resource_original?: number | null;
					} | null;
				}> | null;
			}> | null;
		} | null;
	};
	'usage.getOrgVisualUsage': {
		by_org?: {
			org_id?: string | null;
			data?: Array<{
				time?: string | null;
				usage?: number | null;
			}> | null;
		} | null;
		by_team?: Array<{
			team_id?: string | null;
			data?: Array<{
				time?: string | null;
				usage?: number | null;
			}> | null;
		}> | null;
	};
	'usage.getTeamsConcurrency': {
		by_team?: Array<{
			team_id?: string | null;
			data?: Array<{
				time?: string | null;
				values?: Array<{
					resource_type?: string | null;
					concurrency?: {
						max?: number | null;
						min?: number | null;
						max_org_concurrency_team_share?: Array<{
							team_id?: string | null;
							pct?: number | null;
							avg_concurrency?: number | null;
						}> | null;
					} | null;
					limits?: {
						total?: number | null;
						resource?: number | null;
						total_original?: number | null;
						resource_original?: number | null;
					} | null;
				}> | null;
			}> | null;
		}> | null;
	};
	'usage.getTeamsVisualUsage': {
		by_team?: Array<{
			team_id?: string | null;
			data?: Array<{
				time?: string | null;
				usage?: number | null;
			}> | null;
		}> | null;
	};
	'users.activate': {
		id?: string | null;
		username?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		teams?: Array<SauceLabsJsonValue> | null;
		roles?: Array<SauceLabsJsonValue> | null;
		is_staff?: boolean | null;
		is_superuser?: boolean | null;
		user_type?: string | null;
		groups?: Array<SauceLabsJsonValue> | null;
		organization?: Record<string, SauceLabsJsonValue> | null;
		is_organization_admin?: boolean | null;
		is_team_admin?: boolean | null;
	};
	'users.create': {
		id?: string | null;
		username?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		teams?: Array<{
			id?: string | null;
			name?: string | null;
			settings?: {
				virtual_machines?: number | null;
				real_devices?: number | null;
				live_only?: boolean | null;
			} | null;
			group?: Record<string, SauceLabsJsonValue> | null;
			is_default?: boolean | null;
			org_uuid?: string | null;
		}> | null;
		roles?: Array<{
			name?: string | null;
			role?: number | null;
		}> | null;
		is_staff?: boolean | null;
		is_superuser?: boolean | null;
		user_type?: string | null;
		groups?: Array<SauceLabsJsonValue> | null;
		organization?: Record<string, SauceLabsJsonValue> | null;
		is_organization_admin?: boolean | null;
		is_team_admin?: boolean | null;
	};
	'users.deactivate': {
		id?: string | null;
		username?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		teams?: Array<SauceLabsJsonValue> | null;
		roles?: Array<SauceLabsJsonValue> | null;
		is_staff?: boolean | null;
		is_superuser?: boolean | null;
		user_type?: string | null;
		groups?: Array<SauceLabsJsonValue> | null;
		organization?: Record<string, SauceLabsJsonValue> | null;
		is_organization_admin?: boolean | null;
		is_team_admin?: boolean | null;
	};
	'users.get': {
		id?: string | null;
		username?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		teams?: Array<SauceLabsJsonValue> | null;
		roles?: Array<SauceLabsJsonValue> | null;
		is_staff?: boolean | null;
		is_superuser?: boolean | null;
		user_type?: string | null;
		groups?: Array<SauceLabsJsonValue> | null;
		organization?: Record<string, SauceLabsJsonValue> | null;
		is_organization_admin?: boolean | null;
		is_team_admin?: boolean | null;
	};
	'users.getAccessKey': {
		id?: string | null;
		username?: string | null;
		access_key?: string | null;
	};
	'users.getActiveTeam': {
		id?: string | null;
		name?: string | null;
	};
	'users.getConcurrency': {
		concurrency?: {
			organization?: {
				allowed?: {
					mac_vms?: number | null;
					rds?: number | null;
					vms?: number | null;
				} | null;
				current?: {
					mac_vms?: number | null;
					rds?: number | null;
					vms?: number | null;
				} | null;
				id?: string | null;
			} | null;
			team?: {
				allowed?: {
					mac_vms?: number | null;
					rds?: number | null;
					vms?: number | null;
				} | null;
				current?: {
					mac_vms?: number | null;
					rds?: number | null;
					vms?: number | null;
				} | null;
				id?: string | null;
			} | null;
		} | null;
		timestamp?: number | null;
	};
	'users.list': {
		links?: Record<string, SauceLabsJsonValue> | null;
		count?: number | null;
		results?: Array<{
			id?: string | null;
			name?: string | null;
			settings?: Record<string, SauceLabsJsonValue> | null;
			group?: Record<string, SauceLabsJsonValue> | null;
			is_default?: boolean | null;
			org_uuid?: string | null;
			user_count?: number | null;
		}> | null;
	};
	'users.listTeams': {
		links?: Record<string, SauceLabsJsonValue> | null;
		count?: number | null;
		results?: Array<{
			id?: string | null;
			name?: string | null;
			settings?: {
				virtual_machines?: number | null;
				real_devices?: number | null;
				live_only?: boolean | null;
			} | null;
			group?: Record<string, SauceLabsJsonValue> | null;
			is_default?: boolean | null;
			org_uuid?: string | null;
		}> | null;
	};
	'users.replace': Record<string, SauceLabsJsonValue>;
	'users.resetAccessKey': {
		id?: string | null;
		username?: string | null;
		access_key?: string | null;
	};
	'users.setMember': {
		id?: string | null;
		username?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		teams?: Array<SauceLabsJsonValue> | null;
		roles?: Array<{
			name?: string | null;
			role?: number | null;
		}> | null;
		is_staff?: boolean | null;
		is_superuser?: boolean | null;
		user_type?: string | null;
		groups?: Array<SauceLabsJsonValue> | null;
		organization?: Record<string, SauceLabsJsonValue> | null;
		is_organization_admin?: boolean | null;
		is_team_admin?: boolean | null;
	};
	'users.setOrgAdmin': {
		id?: string | null;
		username?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		teams?: Array<SauceLabsJsonValue> | null;
		roles?: Array<{
			name?: string | null;
			role?: number | null;
		}> | null;
		is_staff?: boolean | null;
		is_superuser?: boolean | null;
		user_type?: string | null;
		groups?: Array<SauceLabsJsonValue> | null;
		organization?: Record<string, SauceLabsJsonValue> | null;
		is_organization_admin?: boolean | null;
		is_team_admin?: boolean | null;
	};
	'users.setTeamAdmin': {
		id?: string | null;
		username?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		teams?: Array<SauceLabsJsonValue> | null;
		roles?: Array<{
			name?: string | null;
			role?: number | null;
		}> | null;
		is_staff?: boolean | null;
		is_superuser?: boolean | null;
		user_type?: string | null;
		groups?: Array<SauceLabsJsonValue> | null;
		organization?: Record<string, SauceLabsJsonValue> | null;
		is_organization_admin?: boolean | null;
		is_team_admin?: boolean | null;
	};
	'users.setTeams': {
		/** Sauce Labs accepted the call; it answered with no body. */
		success: true;
	};
	'users.update': {
		id?: string | null;
		username?: string | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		teams?: Array<SauceLabsJsonValue> | null;
		roles?: Array<SauceLabsJsonValue> | null;
		organization?: Record<string, SauceLabsJsonValue> | null;
		is_organization_admin?: boolean | null;
		is_team_admin?: boolean | null;
	};
	'visual.runGraphql': Record<string, SauceLabsJsonValue>;
};
