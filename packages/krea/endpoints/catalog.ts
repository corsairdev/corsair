// Generated with endpoints/operation-types.ts from Krea's OpenAPI spec:
// one entry per operation in krea-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { kreaSchemaEntry } from './openapi-schema';
import { createKreaOperation as op } from './operations';

export const kreaEndpointsNested = {
	agent: {
		getSession: op('agent.getSession'),
		listCustomAgents: op('agent.listCustomAgents'),
		sendMessage: op('agent.sendMessage'),
		waitForSession: op('agent.waitForSession'),
	},
	assets: {
		delete: op('assets.delete'),
		get: op('assets.get'),
		list: op('assets.list'),
		upload: op('assets.upload'),
	},
	audio: {
		elevenlabsMusic: op('audio.elevenlabsMusic'),
		elevenlabsMusic2: op('audio.elevenlabsMusic2'),
		elevenlabsMusic25: op('audio.elevenlabsMusic25'),
		elevenlabsScribe2: op('audio.elevenlabsScribe2'),
		elevenlabsScribe3: op('audio.elevenlabsScribe3'),
		elevenlabsSoundEffects2: op('audio.elevenlabsSoundEffects2'),
		elevenlabsTts: op('audio.elevenlabsTts'),
		seedAudio10: op('audio.seedAudio10'),
		seedAudio15: op('audio.seedAudio15'),
		seedTts30: op('audio.seedTts30'),
	},
	botChats: {
		addMembers: op('botChats.addMembers'),
		answerQuestion: op('botChats.answerQuestion'),
		delete: op('botChats.delete'),
		get: op('botChats.get'),
		list: op('botChats.list'),
		readMessages: op('botChats.readMessages'),
		removeBot: op('botChats.removeBot'),
		removeMember: op('botChats.removeMember'),
		retry: op('botChats.retry'),
		sendMessage: op('botChats.sendMessage'),
		start: op('botChats.start'),
		stop: op('botChats.stop'),
	},
	bots: {
		get: op('bots.get'),
		list: op('bots.list'),
	},
	image: {
		birefnetRemoveBackground: op('image.birefnetRemoveBackground'),
		flux11Pro: op('image.flux11Pro'),
		flux11ProUltra: op('image.flux11ProUltra'),
		flux1Dev: op('image.flux1Dev'),
		flux1KontextDev: op('image.flux1KontextDev'),
		flux31Image: op('image.flux31Image'),
		flux31ImageFast: op('image.flux31ImageFast'),
		gptImage2: op('image.gptImage2'),
		gptImage25Flare: op('image.gptImage25Flare'),
		gptImage25Sunburst: op('image.gptImage25Sunburst'),
		gptImage26Flare: op('image.gptImage26Flare'),
		gptImage26Sunburst: op('image.gptImage26Sunburst'),
		grokImagine2: op('image.grokImagine2'),
		grokImagine2Edit: op('image.grokImagine2Edit'),
		ideogram3: op('image.ideogram3'),
		ideogram45: op('image.ideogram45'),
		ideogram45Precise: op('image.ideogram45Precise'),
		ideogram46: op('image.ideogram46'),
		ideogram46Precise: op('image.ideogram46Precise'),
		kling4Image: op('image.kling4Image'),
		krea2Large: op('image.krea2Large'),
		krea2Medium: op('image.krea2Medium'),
		krea2MediumTurbo: op('image.krea2MediumTurbo'),
		krea3: op('image.krea3'),
		lumaUni1: op('image.lumaUni1'),
		museImage: op('image.museImage'),
		nanoBanana: op('image.nanoBanana'),
		nanoBanana2: op('image.nanoBanana2'),
		nanoBanana21: op('image.nanoBanana21'),
		nanoBanana3: op('image.nanoBanana3'),
		nanoBananaFlashLite: op('image.nanoBananaFlashLite'),
		nanoBananaPro: op('image.nanoBananaPro'),
		photoroomRemoveBackground: op('image.photoroomRemoveBackground'),
		qwen2512: op('image.qwen2512'),
		qwenImage21: op('image.qwenImage21'),
		qwenImage3: op('image.qwenImage3'),
		recraftV41Flash: op('image.recraftV41Flash'),
		recraftV41Flash2: op('image.recraftV41Flash2'),
		runwayGen4Image: op('image.runwayGen4Image'),
		seededit: op('image.seededit'),
		seedream4: op('image.seedream4'),
		seedream5Lite: op('image.seedream5Lite'),
		seedream5Pro: op('image.seedream5Pro'),
		zImage: op('image.zImage'),
	},
	imageEnhance: {
		krea: op('imageEnhance.krea'),
		kreaLegacy: op('imageEnhance.kreaLegacy'),
		magnificCreative: op('imageEnhance.magnificCreative'),
		magnificPrecise: op('imageEnhance.magnificPrecise'),
		topazBloom: op('imageEnhance.topazBloom'),
		topazBloom2: op('imageEnhance.topazBloom2'),
		topazGenerative: op('imageEnhance.topazGenerative'),
		topazStandard: op('imageEnhance.topazStandard'),
	},
	jobs: {
		delete: op('jobs.delete'),
		get: op('jobs.get'),
		list: op('jobs.list'),
	},
	nodeApps: {
		execute: op('nodeApps.execute'),
		getVersion: op('nodeApps.getVersion'),
		list: op('nodeApps.list'),
		listVersions: op('nodeApps.listVersions'),
	},
	styles: {
		get: op('styles.get'),
		getShareLink: op('styles.getShareLink'),
		list: op('styles.list'),
		shareWithWorkspace: op('styles.shareWithWorkspace'),
		train: op('styles.train'),
		unshareFromWorkspace: op('styles.unshareFromWorkspace'),
		update: op('styles.update'),
	},
	threeD: {
		export: op('threeD.export'),
		hunyuan3d21: op('threeD.hunyuan3d21'),
		hunyuan3d31Pro: op('threeD.hunyuan3d31Pro'),
		hunyuan3d31Rapid: op('threeD.hunyuan3d31Rapid'),
		hunyuan3d36: op('threeD.hunyuan3d36'),
		meshy7: op('threeD.meshy7'),
		meshy71: op('threeD.meshy71'),
		rodin25: op('threeD.rodin25'),
		rodin25Fast: op('threeD.rodin25Fast'),
		trellis: op('threeD.trellis'),
		trellis2: op('threeD.trellis2'),
		tripo: op('threeD.tripo'),
		tripoH31: op('threeD.tripoH31'),
		tripoH35: op('threeD.tripoH35'),
		tripoP2: op('threeD.tripoP2'),
	},
	usage: {
		list: op('usage.list'),
	},
	video: {
		flux3Max: op('video.flux3Max'),
		flux3Video: op('video.flux3Video'),
		fluxVideoEdit: op('video.fluxVideoEdit'),
		geminiOmniFlash: op('video.geminiOmniFlash'),
		geminiOmniFlash11: op('video.geminiOmniFlash11'),
		geminiOmniFlash12: op('video.geminiOmniFlash12'),
		grokVideo: op('video.grokVideo'),
		grokVideo15: op('video.grokVideo15'),
		grokVideo15Lite: op('video.grokVideo15Lite'),
		h3Max: op('video.h3Max'),
		h3MaxCameraControls: op('video.h3MaxCameraControls'),
		h3MaxTurbo: op('video.h3MaxTurbo'),
		hailuo: op('video.hailuo'),
		hailuo02: op('video.hailuo02'),
		hailuo23: op('video.hailuo23'),
		hailuo23Fast: op('video.hailuo23Fast'),
		hailuo3: op('video.hailuo3'),
		happywan: op('video.happywan'),
		happywanPrime: op('video.happywanPrime'),
		kling25: op('video.kling25'),
		kling26: op('video.kling26'),
		kling30: op('video.kling30'),
		kling4: op('video.kling4'),
		kling4Flash: op('video.kling4Flash'),
		klingO1: op('video.klingO1'),
		kreaVideoSwap: op('video.kreaVideoSwap'),
		ltx2: op('video.ltx2'),
		ltx23: op('video.ltx23'),
		ltx25Fast: op('video.ltx25Fast'),
		ltx25Pro: op('video.ltx25Pro'),
		runwayGen45: op('video.runwayGen45'),
		runwayGen4Video: op('video.runwayGen4Video'),
		seedance10Pro: op('video.seedance10Pro'),
		seedance10ProFast: op('video.seedance10ProFast'),
		seedance2: op('video.seedance2'),
		seedance25: op('video.seedance25'),
		seedance25Flash: op('video.seedance25Flash'),
		seedance2Fast: op('video.seedance2Fast'),
		seedance2Mini: op('video.seedance2Mini'),
		veo31: op('video.veo31'),
		veo31Fast: op('video.veo31Fast'),
		veo31Lite: op('video.veo31Lite'),
		viduQ3: op('video.viduQ3'),
		wan22: op('video.wan22'),
		wan25: op('video.wan25'),
		wan30: op('video.wan30'),
		wan30Prime: op('video.wan30Prime'),
	},
	videoEnhance: {
		fluxVideoUpscale: op('videoEnhance.fluxVideoUpscale'),
		runwayRuby: op('videoEnhance.runwayRuby'),
		seedvr2: op('videoEnhance.seedvr2'),
		topazAstra2: op('videoEnhance.topazAstra2'),
		topazHyperion: op('videoEnhance.topazHyperion'),
		topazStarlightFast3: op('videoEnhance.topazStarlightFast3'),
		topazStarlightPrecise25: op('videoEnhance.topazStarlightPrecise25'),
		topazVideoUpscale: op('videoEnhance.topazVideoUpscale'),
	},
} as const;

export const kreaEndpointSchemas = {
	'agent.getSession': kreaSchemaEntry('agent.getSession'),
	'agent.listCustomAgents': kreaSchemaEntry('agent.listCustomAgents'),
	'agent.sendMessage': kreaSchemaEntry('agent.sendMessage'),
	'agent.waitForSession': kreaSchemaEntry('agent.waitForSession'),
	'assets.delete': kreaSchemaEntry('assets.delete'),
	'assets.get': kreaSchemaEntry('assets.get'),
	'assets.list': kreaSchemaEntry('assets.list'),
	'assets.upload': kreaSchemaEntry('assets.upload'),
	'audio.elevenlabsMusic': kreaSchemaEntry('audio.elevenlabsMusic'),
	'audio.elevenlabsMusic2': kreaSchemaEntry('audio.elevenlabsMusic2'),
	'audio.elevenlabsMusic25': kreaSchemaEntry('audio.elevenlabsMusic25'),
	'audio.elevenlabsScribe2': kreaSchemaEntry('audio.elevenlabsScribe2'),
	'audio.elevenlabsScribe3': kreaSchemaEntry('audio.elevenlabsScribe3'),
	'audio.elevenlabsSoundEffects2': kreaSchemaEntry(
		'audio.elevenlabsSoundEffects2',
	),
	'audio.elevenlabsTts': kreaSchemaEntry('audio.elevenlabsTts'),
	'audio.seedAudio10': kreaSchemaEntry('audio.seedAudio10'),
	'audio.seedAudio15': kreaSchemaEntry('audio.seedAudio15'),
	'audio.seedTts30': kreaSchemaEntry('audio.seedTts30'),
	'botChats.addMembers': kreaSchemaEntry('botChats.addMembers'),
	'botChats.answerQuestion': kreaSchemaEntry('botChats.answerQuestion'),
	'botChats.delete': kreaSchemaEntry('botChats.delete'),
	'botChats.get': kreaSchemaEntry('botChats.get'),
	'botChats.list': kreaSchemaEntry('botChats.list'),
	'botChats.readMessages': kreaSchemaEntry('botChats.readMessages'),
	'botChats.removeBot': kreaSchemaEntry('botChats.removeBot'),
	'botChats.removeMember': kreaSchemaEntry('botChats.removeMember'),
	'botChats.retry': kreaSchemaEntry('botChats.retry'),
	'botChats.sendMessage': kreaSchemaEntry('botChats.sendMessage'),
	'botChats.start': kreaSchemaEntry('botChats.start'),
	'botChats.stop': kreaSchemaEntry('botChats.stop'),
	'bots.get': kreaSchemaEntry('bots.get'),
	'bots.list': kreaSchemaEntry('bots.list'),
	'image.birefnetRemoveBackground': kreaSchemaEntry(
		'image.birefnetRemoveBackground',
	),
	'image.flux11Pro': kreaSchemaEntry('image.flux11Pro'),
	'image.flux11ProUltra': kreaSchemaEntry('image.flux11ProUltra'),
	'image.flux1Dev': kreaSchemaEntry('image.flux1Dev'),
	'image.flux1KontextDev': kreaSchemaEntry('image.flux1KontextDev'),
	'image.flux31Image': kreaSchemaEntry('image.flux31Image'),
	'image.flux31ImageFast': kreaSchemaEntry('image.flux31ImageFast'),
	'image.gptImage2': kreaSchemaEntry('image.gptImage2'),
	'image.gptImage25Flare': kreaSchemaEntry('image.gptImage25Flare'),
	'image.gptImage25Sunburst': kreaSchemaEntry('image.gptImage25Sunburst'),
	'image.gptImage26Flare': kreaSchemaEntry('image.gptImage26Flare'),
	'image.gptImage26Sunburst': kreaSchemaEntry('image.gptImage26Sunburst'),
	'image.grokImagine2': kreaSchemaEntry('image.grokImagine2'),
	'image.grokImagine2Edit': kreaSchemaEntry('image.grokImagine2Edit'),
	'image.ideogram3': kreaSchemaEntry('image.ideogram3'),
	'image.ideogram45': kreaSchemaEntry('image.ideogram45'),
	'image.ideogram45Precise': kreaSchemaEntry('image.ideogram45Precise'),
	'image.ideogram46': kreaSchemaEntry('image.ideogram46'),
	'image.ideogram46Precise': kreaSchemaEntry('image.ideogram46Precise'),
	'image.kling4Image': kreaSchemaEntry('image.kling4Image'),
	'image.krea2Large': kreaSchemaEntry('image.krea2Large'),
	'image.krea2Medium': kreaSchemaEntry('image.krea2Medium'),
	'image.krea2MediumTurbo': kreaSchemaEntry('image.krea2MediumTurbo'),
	'image.krea3': kreaSchemaEntry('image.krea3'),
	'image.lumaUni1': kreaSchemaEntry('image.lumaUni1'),
	'image.museImage': kreaSchemaEntry('image.museImage'),
	'image.nanoBanana': kreaSchemaEntry('image.nanoBanana'),
	'image.nanoBanana2': kreaSchemaEntry('image.nanoBanana2'),
	'image.nanoBanana21': kreaSchemaEntry('image.nanoBanana21'),
	'image.nanoBanana3': kreaSchemaEntry('image.nanoBanana3'),
	'image.nanoBananaFlashLite': kreaSchemaEntry('image.nanoBananaFlashLite'),
	'image.nanoBananaPro': kreaSchemaEntry('image.nanoBananaPro'),
	'image.photoroomRemoveBackground': kreaSchemaEntry(
		'image.photoroomRemoveBackground',
	),
	'image.qwen2512': kreaSchemaEntry('image.qwen2512'),
	'image.qwenImage21': kreaSchemaEntry('image.qwenImage21'),
	'image.qwenImage3': kreaSchemaEntry('image.qwenImage3'),
	'image.recraftV41Flash': kreaSchemaEntry('image.recraftV41Flash'),
	'image.recraftV41Flash2': kreaSchemaEntry('image.recraftV41Flash2'),
	'image.runwayGen4Image': kreaSchemaEntry('image.runwayGen4Image'),
	'image.seededit': kreaSchemaEntry('image.seededit'),
	'image.seedream4': kreaSchemaEntry('image.seedream4'),
	'image.seedream5Lite': kreaSchemaEntry('image.seedream5Lite'),
	'image.seedream5Pro': kreaSchemaEntry('image.seedream5Pro'),
	'image.zImage': kreaSchemaEntry('image.zImage'),
	'imageEnhance.krea': kreaSchemaEntry('imageEnhance.krea'),
	'imageEnhance.kreaLegacy': kreaSchemaEntry('imageEnhance.kreaLegacy'),
	'imageEnhance.magnificCreative': kreaSchemaEntry(
		'imageEnhance.magnificCreative',
	),
	'imageEnhance.magnificPrecise': kreaSchemaEntry(
		'imageEnhance.magnificPrecise',
	),
	'imageEnhance.topazBloom': kreaSchemaEntry('imageEnhance.topazBloom'),
	'imageEnhance.topazBloom2': kreaSchemaEntry('imageEnhance.topazBloom2'),
	'imageEnhance.topazGenerative': kreaSchemaEntry(
		'imageEnhance.topazGenerative',
	),
	'imageEnhance.topazStandard': kreaSchemaEntry('imageEnhance.topazStandard'),
	'jobs.delete': kreaSchemaEntry('jobs.delete'),
	'jobs.get': kreaSchemaEntry('jobs.get'),
	'jobs.list': kreaSchemaEntry('jobs.list'),
	'nodeApps.execute': kreaSchemaEntry('nodeApps.execute'),
	'nodeApps.getVersion': kreaSchemaEntry('nodeApps.getVersion'),
	'nodeApps.list': kreaSchemaEntry('nodeApps.list'),
	'nodeApps.listVersions': kreaSchemaEntry('nodeApps.listVersions'),
	'styles.get': kreaSchemaEntry('styles.get'),
	'styles.getShareLink': kreaSchemaEntry('styles.getShareLink'),
	'styles.list': kreaSchemaEntry('styles.list'),
	'styles.shareWithWorkspace': kreaSchemaEntry('styles.shareWithWorkspace'),
	'styles.train': kreaSchemaEntry('styles.train'),
	'styles.unshareFromWorkspace': kreaSchemaEntry('styles.unshareFromWorkspace'),
	'styles.update': kreaSchemaEntry('styles.update'),
	'threeD.export': kreaSchemaEntry('threeD.export'),
	'threeD.hunyuan3d21': kreaSchemaEntry('threeD.hunyuan3d21'),
	'threeD.hunyuan3d31Pro': kreaSchemaEntry('threeD.hunyuan3d31Pro'),
	'threeD.hunyuan3d31Rapid': kreaSchemaEntry('threeD.hunyuan3d31Rapid'),
	'threeD.hunyuan3d36': kreaSchemaEntry('threeD.hunyuan3d36'),
	'threeD.meshy7': kreaSchemaEntry('threeD.meshy7'),
	'threeD.meshy71': kreaSchemaEntry('threeD.meshy71'),
	'threeD.rodin25': kreaSchemaEntry('threeD.rodin25'),
	'threeD.rodin25Fast': kreaSchemaEntry('threeD.rodin25Fast'),
	'threeD.trellis': kreaSchemaEntry('threeD.trellis'),
	'threeD.trellis2': kreaSchemaEntry('threeD.trellis2'),
	'threeD.tripo': kreaSchemaEntry('threeD.tripo'),
	'threeD.tripoH31': kreaSchemaEntry('threeD.tripoH31'),
	'threeD.tripoH35': kreaSchemaEntry('threeD.tripoH35'),
	'threeD.tripoP2': kreaSchemaEntry('threeD.tripoP2'),
	'usage.list': kreaSchemaEntry('usage.list'),
	'video.flux3Max': kreaSchemaEntry('video.flux3Max'),
	'video.flux3Video': kreaSchemaEntry('video.flux3Video'),
	'video.fluxVideoEdit': kreaSchemaEntry('video.fluxVideoEdit'),
	'video.geminiOmniFlash': kreaSchemaEntry('video.geminiOmniFlash'),
	'video.geminiOmniFlash11': kreaSchemaEntry('video.geminiOmniFlash11'),
	'video.geminiOmniFlash12': kreaSchemaEntry('video.geminiOmniFlash12'),
	'video.grokVideo': kreaSchemaEntry('video.grokVideo'),
	'video.grokVideo15': kreaSchemaEntry('video.grokVideo15'),
	'video.grokVideo15Lite': kreaSchemaEntry('video.grokVideo15Lite'),
	'video.h3Max': kreaSchemaEntry('video.h3Max'),
	'video.h3MaxCameraControls': kreaSchemaEntry('video.h3MaxCameraControls'),
	'video.h3MaxTurbo': kreaSchemaEntry('video.h3MaxTurbo'),
	'video.hailuo': kreaSchemaEntry('video.hailuo'),
	'video.hailuo02': kreaSchemaEntry('video.hailuo02'),
	'video.hailuo23': kreaSchemaEntry('video.hailuo23'),
	'video.hailuo23Fast': kreaSchemaEntry('video.hailuo23Fast'),
	'video.hailuo3': kreaSchemaEntry('video.hailuo3'),
	'video.happywan': kreaSchemaEntry('video.happywan'),
	'video.happywanPrime': kreaSchemaEntry('video.happywanPrime'),
	'video.kling25': kreaSchemaEntry('video.kling25'),
	'video.kling26': kreaSchemaEntry('video.kling26'),
	'video.kling30': kreaSchemaEntry('video.kling30'),
	'video.kling4': kreaSchemaEntry('video.kling4'),
	'video.kling4Flash': kreaSchemaEntry('video.kling4Flash'),
	'video.klingO1': kreaSchemaEntry('video.klingO1'),
	'video.kreaVideoSwap': kreaSchemaEntry('video.kreaVideoSwap'),
	'video.ltx2': kreaSchemaEntry('video.ltx2'),
	'video.ltx23': kreaSchemaEntry('video.ltx23'),
	'video.ltx25Fast': kreaSchemaEntry('video.ltx25Fast'),
	'video.ltx25Pro': kreaSchemaEntry('video.ltx25Pro'),
	'video.runwayGen45': kreaSchemaEntry('video.runwayGen45'),
	'video.runwayGen4Video': kreaSchemaEntry('video.runwayGen4Video'),
	'video.seedance10Pro': kreaSchemaEntry('video.seedance10Pro'),
	'video.seedance10ProFast': kreaSchemaEntry('video.seedance10ProFast'),
	'video.seedance2': kreaSchemaEntry('video.seedance2'),
	'video.seedance25': kreaSchemaEntry('video.seedance25'),
	'video.seedance25Flash': kreaSchemaEntry('video.seedance25Flash'),
	'video.seedance2Fast': kreaSchemaEntry('video.seedance2Fast'),
	'video.seedance2Mini': kreaSchemaEntry('video.seedance2Mini'),
	'video.veo31': kreaSchemaEntry('video.veo31'),
	'video.veo31Fast': kreaSchemaEntry('video.veo31Fast'),
	'video.veo31Lite': kreaSchemaEntry('video.veo31Lite'),
	'video.viduQ3': kreaSchemaEntry('video.viduQ3'),
	'video.wan22': kreaSchemaEntry('video.wan22'),
	'video.wan25': kreaSchemaEntry('video.wan25'),
	'video.wan30': kreaSchemaEntry('video.wan30'),
	'video.wan30Prime': kreaSchemaEntry('video.wan30Prime'),
	'videoEnhance.fluxVideoUpscale': kreaSchemaEntry(
		'videoEnhance.fluxVideoUpscale',
	),
	'videoEnhance.runwayRuby': kreaSchemaEntry('videoEnhance.runwayRuby'),
	'videoEnhance.seedvr2': kreaSchemaEntry('videoEnhance.seedvr2'),
	'videoEnhance.topazAstra2': kreaSchemaEntry('videoEnhance.topazAstra2'),
	'videoEnhance.topazHyperion': kreaSchemaEntry('videoEnhance.topazHyperion'),
	'videoEnhance.topazStarlightFast3': kreaSchemaEntry(
		'videoEnhance.topazStarlightFast3',
	),
	'videoEnhance.topazStarlightPrecise25': kreaSchemaEntry(
		'videoEnhance.topazStarlightPrecise25',
	),
	'videoEnhance.topazVideoUpscale': kreaSchemaEntry(
		'videoEnhance.topazVideoUpscale',
	),
} satisfies RequiredPluginEndpointSchemas<typeof kreaEndpointsNested>;

export const kreaEndpointMeta = {
	'agent.getSession': {
		riskLevel: 'read',
		description:
			'Read the current status, latest assistant text, and deliverables of a session owned by the caller in the authenticated workspace. Does not wait for completion.',
	},
	'agent.listCustomAgents': {
		riskLevel: 'read',
		description:
			"List the workspace's custom agents. Pass an `id` as `customAgentId` to `send-message` to start a session with that agent. Custom agents are available on Enterprise workspaces only.",
	},
	'agent.sendMessage': {
		riskLevel: 'destructive',
		description:
			"Start a Krea Agent session or send a follow-up turn by passing `sessionId`. Returns immediately while the Agent works in the background. Sessions are visible at the returned `url` and billed to the workspace's compute unit balance. The Agent does not ask questions, and cost and permission prompts are approved automatically: include all requirements in the prompt. A session runs one turn at a time. Attachments accept `http(s)` URLs and authorized Krea Files URIs (`file:<uuid>`). Model pins must be included in the workspace plan. Pass `customAgentId`, from agent.listCustomAgents, to start a new session with a workspace custom agent.",
	},
	'agent.waitForSession': {
		riskLevel: 'read',
		description:
			'Wait until the Agent turn finishes or `timeoutSeconds` elapses (1-50 seconds here, default 30; Krea itself allows up to 300, but the client times out at 60 seconds). Pass the `runId` returned by `send-message` so an earlier turn is not mistaken for this one. Call again when `timedOut` is `true` until `finished` is `true`. A timeout does not stop the turn.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an uploaded asset by its id. Its URL stops working, including in jobs that still reference it.',
	},
	'assets.get': {
		riskLevel: 'read',
		description: 'Get a single asset by ID.',
	},
	'assets.list': {
		riskLevel: 'read',
		description: 'List assets with pagination.',
	},
	'assets.upload': {
		riskLevel: 'write',
		description:
			'Upload a new asset (image, video, audio, or 3D model). Accepts multipart/form-data with a file and optional description. Maximum file size: 75MB.',
	},
	'audio.elevenlabsMusic': {
		riskLevel: 'destructive',
		description:
			'Generate with ElevenLabs Music through Krea. Generate a song or instrumental track from a text prompt with ElevenLabs Music. Vocals are included by default; set force_instrumental for instrumental-only output. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'audio.elevenlabsMusic2': {
		riskLevel: 'destructive',
		description:
			'Generate with ElevenLabs Music v2 through Krea. Generate a song or instrumental track with ElevenLabs Music v2 — better prompt adherence, composition, and vocal delivery than v1, plus multilingual output. Send a text prompt, or a composition_plan for chunk-by-chunk control of lyrics, styles, and timing. With a prompt, vocals are included by default; set force_instrumental for instrumental-only output. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'audio.elevenlabsMusic25': {
		riskLevel: 'destructive',
		description:
			'Generate with ElevenLabs Music v2.5 through Krea. Generate a song or instrumental track with ElevenLabs Music v2.5, the latest ElevenLabs music model. Send a text prompt, or a composition_plan for chunk-by-chunk control of lyrics, styles, and timing. With a prompt, vocals are included by default; set force_instrumental for instrumental-only output. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'audio.elevenlabsScribe2': {
		riskLevel: 'destructive',
		description:
			'Generate with ElevenLabs Scribe v2 through Krea. Transcribe the speech in a video or audio file with ElevenLabs Scribe v2. The completed job returns `result.transcription`: the text, the detected language, and every word and audio event with its start and end time in seconds. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'audio.elevenlabsScribe3': {
		riskLevel: 'destructive',
		description:
			'Generate with ElevenLabs Scribe v3 through Krea. Transcribe the speech in a video or audio file with ElevenLabs Scribe v3. The completed job returns `result.transcription`: the text, the detected language, and every word and audio event with its start and end time in seconds. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'audio.elevenlabsSoundEffects2': {
		riskLevel: 'destructive',
		description:
			'Generate with ElevenLabs Sound Effects v2 through Krea. Generate a sound effect or ambience from a text description with ElevenLabs Sound Effects v2, up to 22 seconds long. Set duration_seconds for an exact length, prompt_influence for how literally the prompt is followed, and loop for a clip that repeats seamlessly. Billed per second of generated audio. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'audio.elevenlabsTts': {
		riskLevel: 'destructive',
		description:
			"Generate with ElevenLabs TTS through Krea. Convert text to natural-sounding speech with ElevenLabs voices. Defaults to eleven_multilingual_v2; pass model_id: eleven_v4 for ElevenLabs' most expressive model (best voice cloning, 90+ languages) or eleven_v4_turbo for low-latency delivery. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'audio.seedAudio10': {
		riskLevel: 'destructive',
		description:
			'Generate with Seed Audio 1.0 (ByteDance) through Krea. Generate speech, dialogue, and sound design from a text prompt with Seed Audio 1.0. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'audio.seedAudio15': {
		riskLevel: 'destructive',
		description:
			'Generate with Seed Audio 1.5 (ByteDance) through Krea. Generate up to six minutes of speech, dialogue, music, ambience, and sound effects in one mix from a text prompt with Seed Audio 1.5. Time events with windows such as [0.5s:3.0s], cast voices from up to six reference clips (@audio1 to @audio6) or from a character image, and adjust speed, volume, and pitch. Billed per second of generated audio. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'audio.seedTts30': {
		riskLevel: 'destructive',
		description:
			'Generate with Seed TTS 3.0 (ByteDance) through Krea. Convert up to 10,000 characters of text to speech with Seed TTS 3.0: 500+ voices across 20+ languages, automatic or explicit language and dialect selection, inline audio tags for emotion, delivery, and vocal sounds, a natural-language voice instruction, and speed, volume, and pitch controls. Billed per 1,000 input characters. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'botChats.addMembers': {
		riskLevel: 'destructive',
		description:
			'Bring bots and people from the workspace into a chat. Anyone in the chat may add. A direct chat becomes a group. Bots and people already there are left as they are.',
	},
	'botChats.answerQuestion': {
		riskLevel: 'destructive',
		description:
			"Answer the `question` a bot is waiting on. A question takes free text or one of its `options`; an approval takes `Go ahead` or `Not now`; a permission check takes `Allow once`, `Always allow` or `Don't allow`.",
	},
	'botChats.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a chat for everyone in it. Open to the person who started the chat and to workspace admins. Every bot turn and helper working in the chat stops.',
	},
	'botChats.get': {
		riskLevel: 'read',
		description:
			'Read a chat the caller belongs to with a page of its messages, newest page first. Use `before` to page back.',
	},
	'botChats.list': {
		riskLevel: 'read',
		description:
			'List the chats the caller belongs to, newest first, up to 200. Archived chats are left out.',
	},
	'botChats.readMessages': {
		riskLevel: 'read',
		description:
			'Poll a chat: where its bots stand, and the messages, media, files and question posted since `cursor`. Pass `wait` to hold the request until the bots finish or ask something. Call again with the returned `cursor` until `finished` is true.',
	},
	'botChats.removeBot': {
		riskLevel: 'destructive',
		description:
			"Take a bot out of a group chat. Open to the person who started the chat and to the bot's owner. The bot's work in the chat stops. A direct chat's bot cannot be removed.",
	},
	'botChats.removeMember': {
		riskLevel: 'destructive',
		description:
			"Take a person out of a group chat. Only the person who started the chat removes other people. With the caller's own user id the caller leaves; whoever started the chat cannot leave it. Work the bots were doing for that person stops.",
	},
	'botChats.retry': {
		riskLevel: 'destructive',
		description:
			'Resume the bots held in a chat since the workspace ran out of compute units. Does nothing while the balance is still empty.',
	},
	'botChats.sendMessage': {
		riskLevel: 'destructive',
		description:
			"Post a message into a chat as the caller. The bots it reaches start a turn in the background, billed to the workspace's compute units like a turn in the app. Returns at once with a `cursor` to read from.",
	},
	'botChats.start': {
		riskLevel: 'destructive',
		description:
			"Open a chat. One bot, no `title` and no members: the caller's direct chat with the bot, reused when it exists. A `title`, several `bot_ids` or any `member_ids` make a new group chat. A `message` starts the first turn, billed to the workspace's compute units like a turn in the app. In a group it goes to the bots it names as `@Name`, or to the lead when it names none.",
	},
	'botChats.stop': {
		riskLevel: 'write',
		description:
			'Stop the bots working in a chat, or one of them with `bot_id`, and their helpers. Open to a workspace that fell below the plan Bots needs, so running work can always be stopped.',
	},
	'bots.get': {
		riskLevel: 'read',
		description: 'Read one bot the caller can use.',
	},
	'bots.list': {
		riskLevel: 'read',
		description:
			"List the bots the caller can use in the API key's workspace: their own, and the ones shared with the workspace. Bots needs a Max plan or higher.",
	},
	'image.birefnetRemoveBackground': {
		riskLevel: 'destructive',
		description:
			'Remove the background of an image with BiRefNet v2 Remove Background. Remove the background from an image and return a transparent PNG cutout. Fast, low-cost open-source segmentation that keeps the subject pixels unchanged. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.flux11Pro': {
		riskLevel: 'destructive',
		description:
			'Generate with Flux 1.1 Pro (Black Forest Labs) through Krea. Advanced yet efficent model from BFL. Costs $0.04 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.flux11ProUltra': {
		riskLevel: 'destructive',
		description:
			"Generate with Flux 1.1 Pro Ultra (Black Forest Labs) through Krea. BFL's highest quality text to image model. Costs $0.06 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'image.flux1Dev': {
		riskLevel: 'destructive',
		description:
			'Generate with Flux.1 Dev (Black Forest Labs) through Krea. Fast model. Best for LoRAs. Costs $0.007 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.flux1KontextDev': {
		riskLevel: 'destructive',
		description:
			'Generate with Flux Kontext Dev (Black Forest Labs) through Krea. Frontier model designed for image editing, optimized for Krea. Costs $0.02 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.flux31Image': {
		riskLevel: 'destructive',
		description:
			'Generate with Flux 3.1 Image (Black Forest Labs) through Krea. Fast frontier image generation and editing by Black Forest Labs. Costs $0.03 to $0.28 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.flux31ImageFast': {
		riskLevel: 'destructive',
		description:
			'Generate with Flux 3.1 Image Fast (Black Forest Labs) through Krea. Near-real-time image generation and editing by Black Forest Labs. Costs $0.015 to $0.11 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.gptImage2': {
		riskLevel: 'destructive',
		description:
			'Generate with ChatGPT 2 (OpenAI) through Krea. Smart powerful model for editing. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.gptImage25Flare': {
		riskLevel: 'destructive',
		description:
			'Generate with GPT Image 2.5 Flare (OpenAI) through Krea. GPT Image 2.5 with transparent background support. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.gptImage25Sunburst': {
		riskLevel: 'destructive',
		description:
			'Generate with GPT Image 2.5 Sunburst (OpenAI) through Krea. GPT Image 2.5, optimized for speed. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.gptImage26Flare': {
		riskLevel: 'destructive',
		description:
			'Generate with GPT Image 2.6 Flare (OpenAI) through Krea. GPT Image 2.6 with transparent background support. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.gptImage26Sunburst': {
		riskLevel: 'destructive',
		description:
			'Generate with GPT Image 2.6 Sunburst (OpenAI) through Krea. GPT Image 2.6, optimized for speed. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.grokImagine2': {
		riskLevel: 'destructive',
		description:
			"Generate with Grok Imagine 2.0 (xAI) through Krea. xAI's image model with selectable quality and 2K output. Costs $0.04 to $0.11 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'image.grokImagine2Edit': {
		riskLevel: 'destructive',
		description:
			"Generate with Grok Imagine 2.0 (xAI) through Krea. xAI's image editing model with natural language edit instructions. Costs $0.05 to $0.11 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'image.ideogram3': {
		riskLevel: 'destructive',
		description:
			'Generate with Ideogram 3.0 through Krea. Highly aesthetic, general-purpose model. Costs $0.06 to $0.15 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.ideogram45': {
		riskLevel: 'destructive',
		description:
			'Generate with Ideogram 4.5 through Krea. Generate images or edit source images with prompts and up to five image references. Very low quality requires an image. Set preserve_source_size to keep the first source image dimensions; aspect_ratio and resolution are then ignored. Costs $0.008 to $0.22 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.ideogram45Precise': {
		riskLevel: 'destructive',
		description:
			'Generate with Ideogram 4.5 Precise through Krea. Precisely edit an image while preserving its resolution and surrounding details. Supports optional masks and reference images. Use generate_image with this model for both masked and unmasked edits. Costs $0.008 to $0.22 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.ideogram46': {
		riskLevel: 'destructive',
		description:
			'Generate with Ideogram 4.6 through Krea. Generate images at 2K or 4K, or edit source images with prompts and up to five image references. Set preserve_source_size to keep the first source image dimensions; aspect_ratio and resolution are then ignored. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.ideogram46Precise': {
		riskLevel: 'destructive',
		description:
			'Generate with Ideogram 4.6 Precise through Krea. Precisely edit an image up to 4096 × 4096 pixels while preserving its resolution and surrounding details. Supports optional masks and reference images. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.kling4Image': {
		riskLevel: 'destructive',
		description:
			'Generate with Kling Image 4.0 through Krea. Up to 8K images from Kling with image references. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.krea2Large': {
		riskLevel: 'destructive',
		description:
			'Generate with Krea 2 Large through Krea. Best for expressive photorealism. Costs $0.06 to $0.07 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.krea2Medium': {
		riskLevel: 'destructive',
		description:
			'Generate with Krea 2 Medium through Krea. Best for expressive illustrations. Costs $0.03 to $0.04 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.krea2MediumTurbo': {
		riskLevel: 'destructive',
		description:
			'Generate with Krea 2 Turbo through Krea. Fastest medium quality Krea 2 model. Costs $0.015 to $0.02 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.krea3': {
		riskLevel: 'destructive',
		description:
			'Generate with Krea 3 through Krea. Generate and edit images with Krea 3. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.lumaUni1': {
		riskLevel: 'destructive',
		description:
			'Generate with Luma UNI-1 through Krea. Reasoning image model for prompt-faithful text to image. Costs $0.04 to $0.13 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.museImage': {
		riskLevel: 'destructive',
		description:
			'Generate with Muse Image (Meta) through Krea. Meta’s agentic image model — it reasons about the prompt, pulls references from the web, and verifies the render before returning it. Costs $0.01 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.nanoBanana': {
		riskLevel: 'destructive',
		description:
			'Generate with Nano Banana (Google) through Krea. Most versatile intelligent model. Costs $0.043 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.nanoBanana2': {
		riskLevel: 'destructive',
		description:
			'Generate with Nano Banana 2 (Google) through Krea. Cheaper quality version of Nano Banana. Costs $0.08 to $0.16 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.nanoBanana21': {
		riskLevel: 'destructive',
		description:
			"Generate with Nano Banana 2.1 (Google) through Krea. Google's latest image model. Pro-level quality at Flash speed. Costs $0.045 to $0.12 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'image.nanoBanana3': {
		riskLevel: 'destructive',
		description:
			"Generate with Nano Banana 3 (Google) through Krea. Google's most advanced image model, with native output up to 8K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'image.nanoBananaFlashLite': {
		riskLevel: 'destructive',
		description:
			'Generate with Nano Banana 2 Lite (Google) through Krea. Fast Google image model. Costs $0.034 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.nanoBananaPro': {
		riskLevel: 'destructive',
		description:
			"Generate with Nano Banana Pro (Google) through Krea. World's most intelligent model. Costs $0.15 to $0.30 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'image.photoroomRemoveBackground': {
		riskLevel: 'destructive',
		description:
			'Remove the background of an image with Photoroom Remove Background. Remove the background from an image and return a transparent PNG cutout. Higher quality on complex edges such as hair and on photorealistic subjects, at a higher price than BiRefNet. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.qwen2512': {
		riskLevel: 'destructive',
		description:
			'Generate with Qwen Image 2512 through Krea. Affordable medium quality model. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.qwenImage21': {
		riskLevel: 'destructive',
		description:
			'Generate with Qwen Image 2.1 (Alibaba) through Krea. Transparent assets and identity-safe edits. Costs $0.04 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.qwenImage3': {
		riskLevel: 'destructive',
		description:
			'Generate with Qwen Image 3 (Alibaba) through Krea. Dense layouts with small, legible text. Costs $0.04 to $0.075 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.recraftV41Flash': {
		riskLevel: 'destructive',
		description:
			'Generate with Recraft V4.1 Flash through Krea. Recraft’s fast tier for raster art, illustration, and photography. Costs $0.007 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.recraftV41Flash2': {
		riskLevel: 'destructive',
		description:
			'Generate with Recraft V4.1 Flash V2 through Krea. Recraft’s fastest model, with sharper text and fine detail. Costs $0.007 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.runwayGen4Image': {
		riskLevel: 'destructive',
		description:
			'Generate with Runway Gen-4 Image through Krea. Cinematic image model with references. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.seededit': {
		riskLevel: 'destructive',
		description:
			'Generate with SeedEdit (ByteDance) through Krea. New frontier model designed for image editing. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.seedream4': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedream 4 (ByteDance) through Krea. New high quality model for photorealism and text rendering. Costs $0.03 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.seedream5Lite': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedream 5 Lite (ByteDance) through Krea. Medium quality model with reasoning and web search. Costs $0.035 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.seedream5Pro': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedream 5 Pro (ByteDance) through Krea. Highest quality model with precise editing control. Costs $0.045 to $0.12 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'image.zImage': {
		riskLevel: 'destructive',
		description:
			'Generate with Z Image (Z-Image) through Krea. Fastest model. Realistic, low diversity. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'imageEnhance.krea': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Krea Enhance. Cheap creative enhancer for adding new details. Max 8K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'imageEnhance.kreaLegacy': {
		riskLevel: 'destructive',
		description:
			"Enhance or upscale with Krea Enhance Legacy. Krea's generative legacy enhancer. Max 4K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'imageEnhance.magnificCreative': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Magnific Creative. Best creative enhancer. Max 10K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'imageEnhance.magnificPrecise': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Magnific Precise. More faithful variant of Magnific. Max 10K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'imageEnhance.topazBloom': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Topaz Bloom. Creative upscaler that adds new details. Max 10K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'imageEnhance.topazBloom2': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Topaz Bloom 2. Creative upscaler for GenAI images, reimagined. Max 10K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'imageEnhance.topazGenerative': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Topaz Image Upscale. Most powerful creative enhancer. Max 16K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'imageEnhance.topazStandard': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Topaz Standard. Powerful faithful upscaler. Up to 22K resolution. Best for photos. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'jobs.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a job by its id. It disappears from jobs.list and its results can no longer be read through the API.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Get a job by its id: its status, progress and, once it has completed, the result URLs. Generation calls return a pending job; poll this until `status` is `completed`, `failed` or `cancelled`.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'List jobs with pagination and filtering. Returns jobs belonging to the authenticated user.',
	},
	'nodeApps.execute': {
		riskLevel: 'destructive',
		description:
			"Execute a node app by version ID. The request body should contain the input data as a JSON object matching the node app's input schema. Returns a job that can be tracked using jobs.get.",
	},
	'nodeApps.getVersion': {
		riskLevel: 'read',
		description:
			"Get one runnable version of a node app by its version id (`node_app_version_id` in nodeApps.list and nodeApps.listVersions, not the app's `id`): its name, inputs and outputs as JSON Schema. Run it with nodeApps.execute.",
	},
	'nodeApps.list': {
		riskLevel: 'read',
		description:
			'List node apps visible to the authenticated user that can be executed through the public API.',
	},
	'nodeApps.listVersions': {
		riskLevel: 'read',
		description:
			'List versions of a node app visible to the authenticated user that can be executed through the public API.',
	},
	'styles.get': {
		riskLevel: 'read',
		description:
			'Get a single style by ID. Returns public styles or your own private styles.',
	},
	'styles.getShareLink': {
		riskLevel: 'destructive',
		description:
			'Generate or retrieve a shareable link for a style you own. The link allows others to access the style.',
	},
	'styles.list': {
		riskLevel: 'read',
		description:
			'List styles with pagination and filtering. Returns public styles, user-created styles, or shared styles based on the filter parameter.',
	},
	'styles.shareWithWorkspace': {
		riskLevel: 'destructive',
		description:
			'Share a style you own with your API workspace. All members of the workspace will be able to use the style.',
	},
	'styles.train': {
		riskLevel: 'destructive',
		description:
			'Train a custom style (LoRA) with simplified parameters. Uses intelligent defaults based on the training type (Default/Style/Object/Character).',
	},
	'styles.unshareFromWorkspace': {
		riskLevel: 'destructive',
		description:
			'Remove a style you own from your API workspace. Workspace members will no longer have access to the style.',
	},
	'styles.update': {
		riskLevel: 'destructive',
		description:
			'Update style properties. Currently supports updating the public visibility of a style you own.',
	},
	'threeD.export': {
		riskLevel: 'destructive',
		description:
			"Export a completed 3D generation job's model to OBJ, FBX, STL, or PLY. Pass the job id and target format. The exported model is returned as a ZIP file.",
	},
	'threeD.hunyuan3d21': {
		riskLevel: 'destructive',
		description:
			'Generate with Hunyuan3D-2.1 (Tencent) through Krea. High quality 3D model generator. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.hunyuan3d31Pro': {
		riskLevel: 'destructive',
		description:
			'Generate with Hunyuan3D 3.1 Pro (Tencent) through Krea. High‑fidelity text or image‑to‑3D with optional PBR materials, multi‑view inputs, and adjustable face count for cleaner meshes. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.hunyuan3d31Rapid': {
		riskLevel: 'destructive',
		description:
			'Generate with Hunyuan3D 3.1 Rapid (Tencent) through Krea. Fast, inexpensive tier of Hunyuan3D 3.1 for text or image-to-3D. Costs $0.23 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.hunyuan3d36': {
		riskLevel: 'destructive',
		description:
			'Generate with Hunyuan3D 3.6 (Tencent) through Krea. Dense, detailed meshes up to 2M faces with 4K PBR textures, from text, one image, or up to four views. Costs $0.60 to $2.00 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.meshy7': {
		riskLevel: 'destructive',
		description:
			'Generate with Meshy V7 through Krea. Production-ready meshes from text or image, with clean topology and PBR-quality textures. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.meshy71': {
		riskLevel: 'destructive',
		description:
			'Generate with Meshy 7.1 through Krea. Production-ready meshes from text, one image, or up to four views of the same object. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.rodin25': {
		riskLevel: 'destructive',
		description:
			'Generate with Rodin V2.5 (Hyper3D) through Krea. Detailed, well-structured meshes with PBR materials from text or image. Costs $0.40 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.rodin25Fast': {
		riskLevel: 'destructive',
		description:
			'Generate with Rodin V2.5 Fast (Hyper3D) through Krea. Rodin V2.5 tuned for speed and cost, for quick iteration on shapes. Costs $0.10 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.trellis': {
		riskLevel: 'destructive',
		description:
			'Generate with TRELLIS (Microsoft) through Krea. High quality 3D model generator. Costs $0.02 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.trellis2': {
		riskLevel: 'destructive',
		description:
			'Generate with TRELLIS 2 (Microsoft) through Krea. Native 3D generative model for high-quality 3D asset creation. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.tripo': {
		riskLevel: 'destructive',
		description:
			'Generate with Tripo through Krea. High quality 3D model generator. Costs $0.30 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.tripoH31': {
		riskLevel: 'destructive',
		description:
			"Generate with Tripo H3.1 through Krea. Tripo's flagship generator: sharp geometry from text or image at low cost. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'threeD.tripoH35': {
		riskLevel: 'destructive',
		description:
			'Generate with Tripo H3.5 through Krea. Crisp edges and clean surfaces that stay true to the reference, from text, one image, or up to four views. Costs $0.30 to $0.75 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'threeD.tripoP2': {
		riskLevel: 'destructive',
		description:
			'Generate with Tripo P2 Smart Mesh through Krea. Clean, low-poly quad meshes ready to rig and animate, from text or one image. Quads download as FBX. Costs $1.00 to $1.30 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'usage.list': {
		riskLevel: 'read',
		description:
			"The workspace's completed metered jobs in a window, newest first, each with the compute units it used. It aggregates nothing: group and sum `compute_units` in your own pipeline. Needs a workspace service API key, which the dashboard mints against a single workspace. That key names the workspace, so no parameter can widen the scope. Personal API keys and browser sessions are refused. The plan must carry the usage API entitlement, which only enterprise plans do. Inside an organization each key still returns only its own workspace: an organization-wide view is the union of one pull per workspace, so summing one workspace does not reconcile with the organization invoice. `compute_units` is the amount charged against the compute meter after any promo discount, the same quantity the in-app usage page shows. Queued, running and failed jobs never appear. Direct-API jobs are not included: they bill in dollars against the API credit balance, so they carry no compute units. Unmetered open-source license jobs are also left out. A completed job with no billing record does not appear at all — it is absent, not zero. The window is held inside the reporting coverage the backend has: `start_date` is clamped up to the earliest covered date and `end_date` down to now. Always read the window back off `start_date`/`end_date` in the response rather than assuming the one you asked for. A window holding more than 30,000 jobs is refused with a 400 — ask for a shorter window and concatenate the results. The tail of a window is not final. Jobs reach the usage store by ingestion shortly after they complete, so a window ending at or near the request time can be missing its last minutes. An incremental pipeline should start each pull a few minutes before the previous `end_date` and de-duplicate on `job_id`, rather than resuming exactly where the last response ended.",
	},
	'video.flux3Max': {
		riskLevel: 'destructive',
		description:
			'Generate with FLUX 3 Max (Black Forest Labs) through Krea. FLUX 3 with stronger prompt adherence. Costs $0.85 to $5.80 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.flux3Video': {
		riskLevel: 'destructive',
		description:
			'Generate with Flux 3 Video (Black Forest Labs) through Krea. Up to 20s with synchronized sound. Costs $0.85 to $19.00 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.fluxVideoEdit': {
		riskLevel: 'destructive',
		description:
			'Generate with Flux Video Edit (Black Forest Labs) through Krea. Edit any clip with a text prompt. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.geminiOmniFlash': {
		riskLevel: 'destructive',
		description:
			'Generate with Gemini Omni Flash (Google) through Krea. Multimodal video with native audio. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.geminiOmniFlash11': {
		riskLevel: 'destructive',
		description:
			'Generate with Gemini Omni Flash 1.1 (Google) through Krea. Multimodal video with native audio. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.geminiOmniFlash12': {
		riskLevel: 'destructive',
		description:
			'Generate with Gemini Omni Flash 1.2 (Google) through Krea. Multimodal video with native audio, up to 4K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.grokVideo': {
		riskLevel: 'destructive',
		description:
			'Generate with Grok Imagine (xAI) through Krea. Fast, high-quality video generation by xAI. Costs $0.05 to $1.05 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.grokVideo15': {
		riskLevel: 'destructive',
		description:
			'Generate with Grok Imagine 1.5 (xAI) through Krea. Text and image-to-video with native audio by xAI. Costs $0.08 to $3.75 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.grokVideo15Lite': {
		riskLevel: 'destructive',
		description:
			'Generate with Grok Imagine 1.5 Lite (xAI) through Krea. Low-cost text and image-to-video with lip-synced speech by xAI. Costs $0.02 to $2.10 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.h3Max': {
		riskLevel: 'destructive',
		description:
			'Generate with MiniMax H3 Max through Krea. Post-trained H3 variant with stronger prompt adherence, better aesthetics, and image/video/audio references. Costs $0.19 to $4.80 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.h3MaxCameraControls': {
		riskLevel: 'destructive',
		description:
			'Generate with minimax_h3max_camera through Krea. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.h3MaxTurbo': {
		riskLevel: 'destructive',
		description:
			'Generate with MiniMax H3 Max Turbo through Krea. Faster, cheaper H3 Max tier with the same prompt adherence, at 480p, 768p, or native 1080p up to 15 seconds. Costs $0.094 to $0.90 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.hailuo': {
		riskLevel: 'destructive',
		description:
			'Generate with Hailuo (MiniMax) through Krea. High-quality model with camera control. Costs $0.43 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.hailuo02': {
		riskLevel: 'destructive',
		description:
			'Generate with Hailuo 02 (MiniMax) through Krea. Frontier model with dynamic motion. Costs $0.10 to $0.90 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.hailuo23': {
		riskLevel: 'destructive',
		description:
			'Generate with Hailuo 2.3 (MiniMax) through Krea. Frontier model with dynamic motion. Costs $0.28 to $0.56 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.hailuo23Fast': {
		riskLevel: 'destructive',
		description:
			'Generate with Hailuo 2.3 Fast (MiniMax) through Krea. Cheapest medium-quality model. Costs $0.19 to $0.33 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.hailuo3': {
		riskLevel: 'destructive',
		description:
			'Generate with MiniMax H3 through Krea. Frontier 2K model with references and frame animation. Costs $0.65 to $4.06 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.happywan': {
		riskLevel: 'destructive',
		description:
			"Generate with HappyWan (Alibaba) through Krea. Alibaba's all-in-one Wan with 45s clips, native audio, and image, video, and audio references. Costs $0.10 to $9.00 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'video.happywanPrime': {
		riskLevel: 'destructive',
		description:
			'Generate with HappyWan Prime (Alibaba) through Krea. Faster HappyWan with 45s clips, native audio, and image, video, and audio references. Costs $0.14 to $12.60 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.kling25': {
		riskLevel: 'destructive',
		description:
			'Generate with Kling 2.5 through Krea. Improved dynamics and style adaptation. Costs $0.35 to $0.70 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.kling26': {
		riskLevel: 'destructive',
		description:
			'Generate with Kling 2.6 through Krea. Frontier model with native audio. Costs $0.35 to $1.40 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.kling30': {
		riskLevel: 'destructive',
		description:
			'Generate with Kling 3.0 through Krea. Frontier model with audio and up to 15s. Costs $0.25 to $6.30 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.kling4': {
		riskLevel: 'destructive',
		description:
			'Generate with Kling 4.0 through Krea. Kling’s newest frontier model, up to 30s in native 4K with 10-bit HDR. Costs $0.47 to $18.81 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.kling4Flash': {
		riskLevel: 'destructive',
		description:
			'Generate with Kling 4.0 Flash through Krea. Faster Kling 4.0 tier with up to 20s outputs at 720p. Costs $0.28 to $1.88 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.klingO1': {
		riskLevel: 'destructive',
		description:
			'Generate with Kling o1 through Krea. Intelligent model that thinks before generating. Costs $0.34 to $1.68 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.kreaVideoSwap': {
		riskLevel: 'destructive',
		description:
			'Generate with Video Swap (Krea) through Krea. Replace people, outfits, objects, or the setting in an existing video with up to four reference images, keeping its motion, timing, camera, and sound. Krea works out what each reference replaces; use the prompt only to state your own mapping, such as "@Image2 replaces the man on the left". The source video must be 4 to 29 seconds long with `seedance-2-5` (Standard) and 4 to 15 seconds with `wan30` (Lite). `minimax_h3max_recast` (Recast) swaps people only, one reference photo per new person from left to right, takes a 5 to 30 second source with no single shot over 15 seconds, and renders at 768p or 1080p. The price is the chosen model\'s price for the source\'s length, plus a per-second swap fee for Standard and Lite. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.ltx2': {
		riskLevel: 'destructive',
		description:
			'Generate with LTX-2 19B (Lightricks) through Krea. Affordable audio-video model from Lightricks. Costs $0.046 to $0.20 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.ltx23': {
		riskLevel: 'destructive',
		description:
			'Generate with LTX-2.3 22B (Lightricks) through Krea. High-quality audio-video model from Lightricks. Costs $0.18 to $0.80 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.ltx25Fast': {
		riskLevel: 'destructive',
		description:
			'Generate with LTX-2.5 Fast (Lightricks) through Krea. Speed-optimized Lightricks model with 20s clips up to 4K. Costs $0.54 to $6.00 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.ltx25Pro': {
		riskLevel: 'destructive',
		description:
			'Generate with LTX-2.5 Pro (Lightricks) through Krea. Quality-optimized audio-video model from Lightricks. Costs $0.72 to $1.70 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.runwayGen45': {
		riskLevel: 'destructive',
		description:
			'Generate with Runway Gen-4.5 through Krea. Frontier model with native text-to-video. Costs $0.24 to $1.20 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.runwayGen4Video': {
		riskLevel: 'destructive',
		description:
			'Generate with Runway Gen-4 Video through Krea. Cinematic visuals, weaker structure. Costs $0.25 to $0.50 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.seedance10Pro': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedance 1.0 Pro (ByteDance) through Krea. Fast, high-quality model from ByteDance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.seedance10ProFast': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedance 1.0 Pro Fast (ByteDance) through Krea. Fast and cheap model. Up to 12 seconds. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.seedance2': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedance 2.0 (ByteDance) through Krea. Flagship video model with native audio, references, and frame animation. This API endpoint includes additional Krea functionality beyond the base Seedance 2 model, including prompt enhancement and upscaling support. Costs $0.083 to $5.83 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.seedance25': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedance 2.5 (ByteDance) through Krea. Most advanced Seedance with 30s clips, native audio, and up to 50 references. Default choice for most video generations — quality is head and shoulders above other models, it supports durations up to 30 seconds, and it outputs up to 4k. Reach for this first unless the user asks for a specific model or cost is the priority. This API endpoint includes Krea prompt enhancement in addition to the base model. When a request carries reference_videos and the prompt reads as an edit of that video, Seedance derives the output ratio and length from the input: Krea sends the adaptive ratio and the -1 duration that task type requires, so aspect_ratio and duration are ignored for those requests rather than rejected. Send them as usual; they do not need to be omitted. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.seedance25Flash': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedance 2.5 Flash (ByteDance) through Krea. Faster, cheaper Seedance 2.5 with 30s clips and native audio. This API endpoint includes Krea prompt enhancement in addition to the base model. When a request carries reference_videos and the prompt reads as an edit of that video, Seedance derives the output ratio and length from the input: Krea sends the adaptive ratio and the -1 duration that task type requires, so aspect_ratio and duration are ignored for those requests rather than rejected. Send them as usual; they do not need to be omitted. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.seedance2Fast': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedance 2.0 Fast (ByteDance) through Krea. Faster Seedance 2 with native audio, references, and frame animation. This API endpoint includes additional Krea functionality beyond the base Seedance 2 model, including prompt enhancement and upscaling support. Costs $0.063 to $0.91 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.seedance2Mini': {
		riskLevel: 'destructive',
		description:
			'Generate with Seedance 2.0 Mini (ByteDance) through Krea. Cost-efficient Seedance 2 model for scalable video production. Costs $0.032 to $0.45 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.veo31': {
		riskLevel: 'destructive',
		description:
			'Generate with Veo 3.1 (Google) through Krea. Best video model. Highest quality with audio. Costs $0.80 to $4.80 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.veo31Fast': {
		riskLevel: 'destructive',
		description:
			'Generate with Veo 3.1 Fast (Google) through Krea. Faster, affordable Veo 3.1 with audio. Costs $0.32 to $2.40 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.veo31Lite': {
		riskLevel: 'destructive',
		description:
			'Generate with Veo 3.1 Lite (Google) through Krea. Faster, affordable Veo 3.1. Costs $0.12 to $0.40 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.viduQ3': {
		riskLevel: 'destructive',
		description:
			'Generate with Vidu Q3 through Krea. New model excelling at anime. Costs $0.07 to $2.46 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.wan22': {
		riskLevel: 'destructive',
		description:
			'Generate with Wan 2.2 (Alibaba) through Krea. Fast, lower-quality model from Alibaba. Costs $0.30 per generation, from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.wan25': {
		riskLevel: 'destructive',
		description:
			'Generate with Wan 2.5 (Alibaba) through Krea. Latest medium quality model from Alibaba. Costs $0.25 to $1.50 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.wan30': {
		riskLevel: 'destructive',
		description:
			'Generate with Wan 3.0 (Alibaba) through Krea. Latest Wan with 30s clips, native audio, and image, video, and audio references. Costs $0.15 to $9.00 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'video.wan30Prime': {
		riskLevel: 'destructive',
		description:
			'Generate with Wan 3.0 Prime (Alibaba) through Krea. Faster Wan 3.0 with 30s clips, native audio, and image, video, and audio references. Costs $0.14 to $8.40 per generation (depending on the options), from the workspace API balance. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'videoEnhance.fluxVideoUpscale': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Flux Video Upscale (Black Forest Labs). Super-resolution with precise or creative modes. Sources up to 2560px and 20s; output up to 3x and 4K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'videoEnhance.runwayRuby': {
		riskLevel: 'destructive',
		description:
			"Enhance or upscale with Runway Ruby. Runway's SDR→HDR converter. True HDR from any clip up to 30s — resolution, pixels, and audio untouched. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'videoEnhance.seedvr2': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with SeedVR 2 (ByteDance). Fast video upscaler. Max 4K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'videoEnhance.topazAstra2': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Topaz Astra 2. Creative diffusion-based video upscaler with prompt guidance, creativity, and sharpness controls. Max 4K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'videoEnhance.topazHyperion': {
		riskLevel: 'destructive',
		description:
			"Enhance or upscale with Topaz Hyperion 2.5. Topaz's SDR to HDR conversion model. Expands SDR footage to HDR (BT.2100 PQ) with 10-bit output. Max 4K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
	'videoEnhance.topazStarlightFast3': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Topaz Starlight Fast 3. Fast diffusion-based AI upscaler from Topaz that restores low-resolution and degraded video. Max 4K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'videoEnhance.topazStarlightPrecise25': {
		riskLevel: 'destructive',
		description:
			'Enhance or upscale with Topaz Starlight Precise 2.5. The latest diffusion-based AI upscaler from Topaz. Sharper results with fewer artifacts than the original Starlight. Max 4K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.',
	},
	'videoEnhance.topazVideoUpscale': {
		riskLevel: 'destructive',
		description:
			"Enhance or upscale with Topaz Video Upscale. Topaz's powerful AI upscaler. Add frames and grain, fix focus, and more. Max 8K. Returns a pending job: poll jobs.get with its `job_id`, or set `webhookUrl` to receive the finished job.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof kreaEndpointsNested>;
