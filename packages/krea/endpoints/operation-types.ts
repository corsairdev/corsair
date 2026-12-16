// Generated from Krea's OpenAPI spec (https://api.krea.ai/openapi.json,
// fetched 2026-12-08); krea-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type KreaJsonValue =
	| null
	| boolean
	| number
	| string
	| KreaJsonValue[]
	| { [key: string]: KreaJsonValue | undefined };

export const KREA_OPERATION_IDS = [
	'agent.getSession',
	'agent.listCustomAgents',
	'agent.sendMessage',
	'agent.waitForSession',
	'assets.delete',
	'assets.get',
	'assets.list',
	'assets.upload',
	'audio.elevenlabsMusic',
	'audio.elevenlabsMusic2',
	'audio.elevenlabsMusic25',
	'audio.elevenlabsScribe2',
	'audio.elevenlabsScribe3',
	'audio.elevenlabsSoundEffects2',
	'audio.elevenlabsTts',
	'audio.seedAudio10',
	'audio.seedAudio15',
	'audio.seedTts30',
	'botChats.addMembers',
	'botChats.answerQuestion',
	'botChats.delete',
	'botChats.get',
	'botChats.list',
	'botChats.readMessages',
	'botChats.removeBot',
	'botChats.removeMember',
	'botChats.retry',
	'botChats.sendMessage',
	'botChats.start',
	'botChats.stop',
	'bots.get',
	'bots.list',
	'image.birefnetRemoveBackground',
	'image.flux11Pro',
	'image.flux11ProUltra',
	'image.flux1Dev',
	'image.flux1KontextDev',
	'image.flux31Image',
	'image.flux31ImageFast',
	'image.gptImage2',
	'image.gptImage25Flare',
	'image.gptImage25Sunburst',
	'image.gptImage26Flare',
	'image.gptImage26Sunburst',
	'image.grokImagine2',
	'image.grokImagine2Edit',
	'image.ideogram3',
	'image.ideogram45',
	'image.ideogram45Precise',
	'image.ideogram46',
	'image.ideogram46Precise',
	'image.kling4Image',
	'image.krea2Large',
	'image.krea2Medium',
	'image.krea2MediumTurbo',
	'image.krea3',
	'image.lumaUni1',
	'image.museImage',
	'image.nanoBanana',
	'image.nanoBanana2',
	'image.nanoBanana21',
	'image.nanoBanana3',
	'image.nanoBananaFlashLite',
	'image.nanoBananaPro',
	'image.photoroomRemoveBackground',
	'image.qwen2512',
	'image.qwenImage21',
	'image.qwenImage3',
	'image.recraftV41Flash',
	'image.recraftV41Flash2',
	'image.runwayGen4Image',
	'image.seededit',
	'image.seedream4',
	'image.seedream5Lite',
	'image.seedream5Pro',
	'image.zImage',
	'imageEnhance.krea',
	'imageEnhance.kreaLegacy',
	'imageEnhance.magnificCreative',
	'imageEnhance.magnificPrecise',
	'imageEnhance.topazBloom',
	'imageEnhance.topazBloom2',
	'imageEnhance.topazGenerative',
	'imageEnhance.topazStandard',
	'jobs.delete',
	'jobs.get',
	'jobs.list',
	'nodeApps.execute',
	'nodeApps.getVersion',
	'nodeApps.list',
	'nodeApps.listVersions',
	'styles.get',
	'styles.getShareLink',
	'styles.list',
	'styles.shareWithWorkspace',
	'styles.train',
	'styles.unshareFromWorkspace',
	'styles.update',
	'threeD.export',
	'threeD.hunyuan3d21',
	'threeD.hunyuan3d31Pro',
	'threeD.hunyuan3d31Rapid',
	'threeD.hunyuan3d36',
	'threeD.meshy7',
	'threeD.meshy71',
	'threeD.rodin25',
	'threeD.rodin25Fast',
	'threeD.trellis',
	'threeD.trellis2',
	'threeD.tripo',
	'threeD.tripoH31',
	'threeD.tripoH35',
	'threeD.tripoP2',
	'usage.list',
	'video.flux3Max',
	'video.flux3Video',
	'video.fluxVideoEdit',
	'video.geminiOmniFlash',
	'video.geminiOmniFlash11',
	'video.geminiOmniFlash12',
	'video.grokVideo',
	'video.grokVideo15',
	'video.grokVideo15Lite',
	'video.h3Max',
	'video.h3MaxCameraControls',
	'video.h3MaxTurbo',
	'video.hailuo',
	'video.hailuo02',
	'video.hailuo23',
	'video.hailuo23Fast',
	'video.hailuo3',
	'video.happywan',
	'video.happywanPrime',
	'video.kling25',
	'video.kling26',
	'video.kling30',
	'video.kling4',
	'video.kling4Flash',
	'video.klingO1',
	'video.kreaVideoSwap',
	'video.ltx2',
	'video.ltx23',
	'video.ltx25Fast',
	'video.ltx25Pro',
	'video.runwayGen45',
	'video.runwayGen4Video',
	'video.seedance10Pro',
	'video.seedance10ProFast',
	'video.seedance2',
	'video.seedance25',
	'video.seedance25Flash',
	'video.seedance2Fast',
	'video.seedance2Mini',
	'video.veo31',
	'video.veo31Fast',
	'video.veo31Lite',
	'video.viduQ3',
	'video.wan22',
	'video.wan25',
	'video.wan30',
	'video.wan30Prime',
	'videoEnhance.fluxVideoUpscale',
	'videoEnhance.runwayRuby',
	'videoEnhance.seedvr2',
	'videoEnhance.topazAstra2',
	'videoEnhance.topazHyperion',
	'videoEnhance.topazStarlightFast3',
	'videoEnhance.topazStarlightPrecise25',
	'videoEnhance.topazVideoUpscale',
] as const;

export type KreaOperationId = (typeof KREA_OPERATION_IDS)[number];

export type KreaOperationInputs = {
	'agent.getSession': {
		/** Session id returned by agent.sendMessage */
		sessionId: string;
	};
	'agent.listCustomAgents': Record<string, never>;
	'agent.sendMessage': {
		/** Omit to start a new session; pass an existing id to continue it */
		sessionId?: string;
		prompt?: string;
		/** Transfer reference files that are not otherwise accessible to the Agent here. Usable URLs in the prompt, existing Krea context, and prior session files need not be repeated in attachments. The Agent does not inherit your conversation or attachments. Mentioning OpenAI file_ IDs in prompt text… */
		attachments?: Array<{
			/** An accessible http(s) URL, or an authorized Krea Files URI "file:<uuid>" from list_files or write_files. OpenAI file_ IDs and caller-local paths are not supported; transfer the actual file first. */
			url: string;
			name?: string;
			contentType?: string;
		}>;
		/** The LLM for this turn. Omit it for Auto, and send it on every turn that should use a specific model. Must be included in the workspace plan. */
		model?:
			| 'openai/gpt-6.2-astra'
			| 'openai/gpt-6-astra'
			| 'openai/gpt-6.2-sol'
			| 'openai/gpt-6.1-sol'
			| 'openai/gpt-6.1-terra'
			| 'openai/gpt-6-sol'
			| 'openai/gpt-6-luna'
			| 'openai/gpt-5.6-sol'
			| 'openai/gpt-5.6-terra'
			| 'openai/gpt-5.6-luna'
			| 'openai/gpt-5.5'
			| 'anthropic/claude-opus-5.5'
			| 'anthropic/claude-opus-5'
			| 'anthropic/claude-fable-5.2'
			| 'anthropic/claude-fable-5.1'
			| 'anthropic/claude-fable-5'
			| 'anthropic/claude-opus-4.8'
			| 'anthropic/claude-sonnet-5'
			| 'anthropic/claude-sonnet-4.5'
			| 'google/gemini-4-carbon'
			| 'google/gemini-4-neon'
			| 'google/gemini-4-argon'
			| 'google/gemini-3.8-flash'
			| 'google/gemini-3.5-flash'
			| 'google/gemini-3.5-flash-lite'
			| 'google/gemini-3.1-pro-preview'
			| 'google/gemini-3.1-flash-lite'
			| 'google/gemini-2.5-flash-lite'
			| 'xai/grok-4.5'
			| 'zai/glm-5.2'
			| 'moonshotai/kimi-k3';
		/** The effort for this turn. Omit it for default, and send it on every turn that should use another effort. */
		effort?: 'fast' | 'default' | 'high' | 'xhigh';
		/** Session name, new sessions only */
		name?: string;
		/** Start the new session with a custom agent from the workspace. New sessions only; a session keeps the custom agent it started with. Custom agents are available on Enterprise workspaces only. */
		customAgentId?: string;
		/** An `appId` of one of the workspace's desktop apps (Krea's MCP tool `list_desktop_apps` lists them; the REST API has no route for it). The Agent then works inside that desktop app for this turn. */
		desktopAppId?: string;
	};
	'agent.waitForSession': {
		/** Session id returned by agent.sendMessage */
		sessionId: string;
		/** Seconds to wait, 1-50 (default 30, sent when omitted). Krea allows up to 300 with a 60-second default, but the client times out at 60 seconds, so a larger value is refused before the call. Call again while `timedOut` is true. */
		timeoutSeconds?: number;
		/** runId from agent.sendMessage, so a previous turn's finished status is not mistaken for this one */
		runId?: string;
	};
	'assets.delete': {
		/** Asset ID */
		id: string;
	};
	'assets.get': {
		/** Asset ID */
		id: string;
	};
	'assets.list': {
		/** Number of items to return (1-1000, default: 100) */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string;
	};
	'assets.upload': {
		/** The file to upload (JPEG, PNG, WebP, HEIC, MP4, MOV, WebM, GLB, WAV, MP3). Maximum size: 75MB. */
		file: FileInput;
		/** Optional description for the asset */
		description?: string;
	};
	'audio.elevenlabsMusic': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Text prompt describing the music to generate, e.g. genre, mood, instruments, and lyrics style. */
		prompt: string;
		/** Length of the track in milliseconds (3s to 600s). Omit to let the model choose. */
		music_length_ms?: number;
		/** When true, generate instrumental music without vocals. */
		force_instrumental?: boolean;
	};
	'audio.elevenlabsMusic2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Text prompt describing the music to generate, e.g. genre, mood, instruments, and lyrics style. Send either prompt or composition_plan. */
		prompt?: string;
		/** Up to 30 chunks played in order, each with its own text, length, and styles, totalling 3s to 10 minutes. Send either prompt or composition_plan. */
		composition_plan?: {
			chunks: Array<{
				/** An optional section name in square brackets such as [Verse 1], then lyric lines and inline directions in braces such as {scratching}. */
				text: string;
				/** Chunk length, 3s to 120s. */
				duration_ms: number;
				/** Styles and directions to include. The first chunk sets the tone for the song. */
				positive_styles: Array<string>;
				/** Styles and directions to avoid in this chunk. */
				negative_styles?: Array<string>;
				/** How closely this chunk follows the chunks around it. Defaults to high; low allows more variation. */
				context_adherence?: 'low' | 'medium' | 'high';
			}>;
		};
		/** Seed for more consistent results with the same composition_plan. Only applies to a composition_plan. */
		seed?: number;
		/** Length of the track in milliseconds (3s to 600s). Omit to let the model choose. Only applies to a prompt. */
		music_length_ms?: number;
		/** When true, generate instrumental music without vocals. Only applies to a prompt. */
		force_instrumental?: boolean;
	};
	'audio.elevenlabsMusic25': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Text prompt describing the music to generate, e.g. genre, mood, instruments, and lyrics style. Send either prompt or composition_plan. */
		prompt?: string;
		/** Up to 30 chunks played in order, each with its own text, length, and styles, totalling 3s to 10 minutes. Send either prompt or composition_plan. */
		composition_plan?: {
			chunks: Array<{
				/** An optional section name in square brackets such as [Verse 1], then lyric lines and inline directions in braces such as {scratching}. */
				text: string;
				/** Chunk length, 3s to 120s. */
				duration_ms: number;
				/** Styles and directions to include. The first chunk sets the tone for the song. */
				positive_styles: Array<string>;
				/** Styles and directions to avoid in this chunk. */
				negative_styles?: Array<string>;
				/** How closely this chunk follows the chunks around it. Defaults to high; low allows more variation. */
				context_adherence?: 'low' | 'medium' | 'high';
			}>;
		};
		/** Seed for more consistent results with the same composition_plan. Only applies to a composition_plan. */
		seed?: number;
		/** Length of the track in milliseconds (3s to 600s). Omit to let the model choose. Only applies to a prompt. */
		music_length_ms?: number;
		/** When true, generate instrumental music without vocals. Only applies to a prompt. */
		force_instrumental?: boolean;
	};
	'audio.elevenlabsScribe2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		media_url: string;
		/** Whether `media_url` is a video or audio. */
		media_type: 'video' | 'audio';
		/** ISO 639-1 or 639-3 code of the spoken language; detected when omitted. */
		language_code?: string;
		/** Label which speaker says each word. */
		diarize?: boolean;
		/** Transcribe sounds such as (laughter) as their own entries. On by default. */
		tag_audio_events?: boolean;
		/** Names and terms to recognize more accurately, up to 100. Adds a surcharge. */
		keyterms?: Array<string>;
	};
	'audio.elevenlabsScribe3': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		media_url: string;
		/** Whether `media_url` is a video or audio. */
		media_type: 'video' | 'audio';
		/** ISO 639-1 or 639-3 code of the spoken language; detected when omitted. */
		language_code?: string;
		/** Label which speaker says each word. */
		diarize?: boolean;
		/** Transcribe sounds such as (laughter) as their own entries. On by default. */
		tag_audio_events?: boolean;
		/** Names and terms to recognize more accurately, up to 100. Adds a surcharge. */
		keyterms?: Array<string>;
	};
	'audio.elevenlabsSoundEffects2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Description of the sound to generate, up to 1000 characters, e.g. "an old wooden door creaks open slowly" or "heavy rain on a window, distant thunder". */
		prompt: string;
		/** Length of the clip in seconds, from 0.5 to 22. Omit to let the model pick a length that fits the prompt. */
		duration_seconds?: number;
		/** How closely the sound follows the prompt, from 0 to 1. Higher values follow it more literally with less variation. Defaults to 0.3. */
		prompt_influence?: number;
		/** When true, generate a clip that loops seamlessly, for ambience and background beds. */
		loop?: boolean;
	};
	'audio.elevenlabsTts': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** The text to convert to speech. */
		prompt: string;
		/** ElevenLabs voice ID. Available voices: Bella (hpp4J3VqNfWAUOO0d1Us), Roger (CwhRBWXzGAHq8TQ4Fs17), Sarah (EXAVITQu4vr4xnSDxMaL), Laura (FGY2WhTYpPnrIDTdsKH5), Charlie (IKne3meq5aSn9XLyUdCD), George (JBFqnCBsd6RMkjVDRZzb), Callum (N2lVS1w4EtoT3dr4eOWO), River (SAz9YHcvj6GT2YYXdXww), Harry… */
		voice_id?: string;
		/** ElevenLabs model ID. Defaults to eleven_multilingual_v2. Use eleven_v4 for ElevenLabs' most expressive, highest-quality model (best voice cloning, 90+ languages), or eleven_v4_turbo for low-latency generation. */
		model_id?: string;
	};
	'audio.seedAudio10': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Text prompt describing the speech, dialogue, or sound to generate, e.g. "A calm female narrator says: ...". */
		prompt: string;
	};
	'audio.seedAudio15': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Every line to perform, written out in full inside double quotes, plus the speaker, language, emotion, pace, music, sound effects, and timing (e.g. 'A calm narrator says: "Welcome back." [0.5s:3.0s] door creaks'). The model rejects a prompt that does not quote the complete spoken text, so it… */
		prompt: string;
		/** Up to 6 reference audio URLs (WAV or MP3, 2-30 seconds each) that set the voices or performance. */
		audio_urls?: Array<string>;
		/** A character image to derive the voice from. Cannot be combined with audio_urls. */
		image_url?: string;
		/** Speech speed, 0.5 to 2. Defaults to 1. */
		speed?: number;
		/** Volume, 0.5 to 2. Defaults to 1. */
		volume?: number;
		/** Pitch shift in semitones, -12 to 12. Defaults to 0. */
		pitch?: number;
	};
	'audio.seedTts30': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** The text to speak. Square-bracket audio tags written in English set emotion, delivery, and vocal sounds from where they stand until the next tag, e.g. "[sad] I thought we had lost. [excited] We made the cut! [laughs]". Supported tags include [happy], [excited], [sad], [angry], [nervous],… */
		prompt: string;
		/** Seed TTS voice. The suffix is the voice's primary language, e.g. stokie_en, kenta_ja, jiwoo_ko, mateo_es, camille_fr, lin_xiao_zh. */
		voice_id?:
			| 'owen_en'
			| 'mason_en'
			| 'dylan_en'
			| 'kayla_en'
			| 'megan_en'
			| 'valentino_en'
			| 'skye_en'
			| 'sharron_en'
			| 'ryan_en'
			| 'blair_en'
			| 'sunny_en'
			| 'myra_en'
			| 'rory_en'
			| 'marcus_en'
			| 'elliot_en'
			| 'stokie_en'
			| 'nora_en'
			| 'clark_en'
			| 'tom_en'
			| 'tim_en'
			| 'scarlet_en'
			| 'sarah_en'
			| 'russell_en'
			| 'ronald_en'
			| 'rachel_en'
			| 'elaine_en'
			| 'gavin_en'
			| 'colin_en'
			| 'natasha_en'
			| 'michael_kevin_en'
			| 'chip_en'
			| 'hank_en'
			| 'mel_en'
			| 'ivy_en'
			| 'lynn_en'
			| 'knightley_en'
			| 'kevin_en'
			| 'kate_en'
			| 'josiah_en'
			| 'josh_en'
			| 'joanne_en'
			| 'jimmy_en'
			| 'blaze_en'
			| 'jenny_en'
			| 'jane_en'
			| 'jamie_en'
			| 'jama_en'
			| 'wesley_en'
			| 'hayley_en'
			| 'beau_en'
			| 'theo_en'
			| 'levi_en'
			| 'desmond_en'
			| 'felix_en'
			| 'holly_en'
			| 'alfred_en'
			| 'jasper_en'
			| 'harrison_en'
			| 'lisa_en'
			| 'grace_en'
			| 'roman_en'
			| 'simon_en'
			| 'dean_en'
			| 'peter_en'
			| 'grant_en'
			| 'spencer_en'
			| 'doris_en'
			| 'julian_en'
			| 'orion_en'
			| 'david_en'
			| 'dacey_en'
			| 'alfie_en'
			| 'callum_en'
			| 'john_en'
			| 'bob_en'
			| 'leo_en'
			| 'adrian_en'
			| 'zoe_en'
			| 'brittney_en'
			| 'bill_en'
			| 'jones_en'
			| 'margaret_en'
			| 'charlotte_en'
			| 'reagan_en'
			| 'mpho_en'
			| 'naomi_en'
			| 'allison_en'
			| 'alex_en'
			| 'alberto_en'
			| 'rowan_en'
			| 'alice_en'
			| 'shannon_en'
			| 'daphne_en'
			| 'imogen_en'
			| 'rupert_en'
			| 'nigel_en'
			| 'wayne_en'
			| 'selina_en'
			| 'barnaby_en'
			| 'tobias_en'
			| 'harriet_en'
			| 'elspeth_en'
			| 'alistair_en'
			| 'declan_en'
			| 'pigsy_zh'
			| 'zhuang_zhou_zh'
			| 'lin_zhiya_zh'
			| 'tina_zh'
			| 'xiao_xue_zh'
			| 'he_xiaoyu_zh'
			| 'wu_zetian_zh'
			| 'xiao_ya_zh'
			| 'chen_wen_zh'
			| 'su_wan_zh'
			| 'chen_rou_zh'
			| 'ah_hu_zh'
			| 'maomao_zh'
			| 'vivi_xi_zh'
			| 'chan_ka_zh'
			| 'tuanzi_zh'
			| 'lin_zhixin_zh'
			| 'yueyue_zh'
			| 'xiao_yuan_zh'
			| 'taozi_zh'
			| 'gu_tian_zh'
			| 'xiao_tian_zh'
			| 'tang_sanzang_zh'
			| 'sun_wukong_zh'
			| 'sophie_zh'
			| 'shi_lang_zh'
			| 'sisi_zh'
			| 'ye_an_zh'
			| 'zi_xin_zh'
			| 'lin_tong_zh'
			| 'lin_jiaojiao_zh'
			| 'yi_chen_zh'
			| 'wen_yu_zh'
			| 'su_rou_zh'
			| 'chen_qing_zh'
			| 'lin_qingxin_zh'
			| 'nan_da_zh'
			| 'zizi_zh'
			| 'qing_cang_zh'
			| 'qiao_ling_zh'
			| 'granny_chen_zh'
			| 'meng_bao_zh'
			| 'mizai_zh'
			| 'meng_ya_zh'
			| 'mei_lin_zh'
			| 'yun_zhou_zh'
			| 'liu_fei_zh'
			| 'liu_chang_zh'
			| 'lin_xiao_zh'
			| 'lin_xiaomei_zh'
			| 'lin_xiaojun_zh'
			| 'lingling_zh'
			| 'liang_zai_zh'
			| 'mianbao_zh'
			| 'xiao_dong_zh'
			| 'nuan_yang_zh'
			| 'kai_yang_zh'
			| 'kai_xin_zh'
			| 'kai_le_zh'
			| 'ji_xin_zh'
			| 'ji_mei_zh'
			| 'xiao_ming_zh'
			| 'jiao_yin_zh'
			| 'li_huo_zh'
			| 'gu_jie_zh'
			| 'su_yu_zh'
			| 'gu_yan_zh'
			| 'gao_leng_zh'
			| 'chen_jing_zh'
			| 'yin_jie_zh'
			| 'da_yi_zh'
			| 'cancan_zh'
			| 'xiao_man_zh'
			| 'ling_ling_zh'
			| 'wan_jun_zh'
			| 'xiao_nan_zh'
			| 'ayu_id'
			| 'bayu_id'
			| 'citra_id'
			| 'dewi_id'
			| 'rizky_id'
			| 'prisma_id'
			| 'phulia_id'
			| 'kyle_id'
			| 'adi_id'
			| 'arif_id'
			| 'ikbal_id'
			| 'han_id'
			| 'chloe_id'
			| 'lestari_id'
			| 'bima_id'
			| 'gita_id'
			| 'nabila_id'
			| 'fajar_id'
			| 'hendra_id'
			| 'kirana_id'
			| 'yudi_id'
			| 'sri_id'
			| 'sabila_id'
			| 'melati_id'
			| 'siti_id'
			| 'stefani_id'
			| 'ratna_id'
			| 'mega_id'
			| 'annisa_id'
			| 'bella_id'
			| 'sari_id'
			| 'indah_id'
			| 'dhara_id'
			| 'aditya_id'
			| 'hindun_id'
			| 'putri_id'
			| 'riris_id'
			| 'rini_id'
			| 'umar_id'
			| 'safina_id'
			| 'shabrina_id'
			| 'shindy_id'
			| 'sigit_id'
			| 'oca_id'
			| 'nia_id'
			| 'cesna_id'
			| 'ronan_id'
			| 'elian_id'
			| 'crew_id'
			| 'celeste_id'
			| 'sylvia_id'
			| 'clara_id'
			| 'hugo_id'
			| 'jude_id'
			| 'rocco_id'
			| 'tita_id'
			| 'vina_id'
			| 'vio_id'
			| 'yuni_id'
			| 'zahra_id'
			| 'ilham_id'
			| 'andre_id'
			| 'lia_id'
			| 'farida_id'
			| 'wulan_id'
			| 'yuli_id'
			| 'rosida_id'
			| 'fera_id'
			| 'krisna_id'
			| 'cahaya_id'
			| 'wahyuni_id'
			| 'kezia_id'
			| 'etta_id'
			| 'wahyu_id'
			| 'kenta_ja'
			| 'yusuke_ja'
			| 'takumi_ja'
			| 'oka_ja'
			| 'saki_ja'
			| 'keikotagawa_ja'
			| 'maika_ja'
			| 'erikoh_ja'
			| 'nanase_ja'
			| 'maeda_ja'
			| 'nao_ja'
			| 'hiro_ja'
			| 'emi_ja'
			| 'mana_ja'
			| 'keita_ja'
			| 'haruka_ja'
			| 'shota_ja'
			| 'kaori_ja'
			| 'mayu_ja'
			| 'natsuki_ja'
			| 'rina_ja'
			| 'yuto_ja'
			| 'chiaki_ja'
			| 'nana_ja'
			| 'moe_ja'
			| 'kanon_ja'
			| 'yuka_ja'
			| 'ryota_ja'
			| 'kaito_ja'
			| 'yosuke_ja'
			| 'sakura_ja'
			| 'ami_ja'
			| 'hinata_ja'
			| 'mei_ja'
			| 'nanami_ja'
			| 'tomomi_ja'
			| 'yuko_ja'
			| 'reiko_ja'
			| 'miharu_ja'
			| 'shirou_ja'
			| 'minimi_ja'
			| 'ken_ja'
			| 'lily_ja'
			| 'hana_ja'
			| 'aoi_ja'
			| 'poppy_ja'
			| 'bonnie_ja'
			| 'ayumi_ja'
			| 'nanri_ja'
			| 'jiwoo_ko'
			| 'soyeon_ko'
			| 'eunji_ko'
			| 'minji_ko'
			| 'shane_ko'
			| 'hyunwoo_ko'
			| 'jaeho_ko'
			| 'minho_ko'
			| 'lim_ko'
			| 'kyoung_ko'
			| 'kangyoo_ko'
			| 'seojin_ko'
			| 'jinwoo_ko'
			| 'momo_ko'
			| 'jay_ko'
			| 'in_hwan_ko'
			| 'haneul_ko'
			| 'nari_ko'
			| 'yeonhee_ko'
			| 'miae_ko'
			| 'amir_ms'
			| 'qis_ms'
			| 'haziq_ms'
			| 'naim_ms'
			| 'farah_ms'
			| 'nurul_ms'
			| 'izzah_ms'
			| 'aisyah_ms'
			| 'hazeem_ms'
			| 'hashim_ms'
			| 'ham_ms'
			| 'syahira_ms'
			| 'aiman_ms'
			| 'suraya_ms'
			| 'syafiq_ms'
			| 'nadia_ms'
			| 'imran_ms'
			| 'wani_ms'
			| 'asira_ms'
			| 'shiilla_ms'
			| 'hasrul_ms'
			| 'malay_ms'
			| 'chatri_th'
			| 'tess_th'
			| 'paran_th'
			| 'nopparat_th'
			| 'natcha_th'
			| 'misa_th'
			| 'pim_th'
			| 'kanya_th'
			| 'elle_th'
			| 'duang_th'
			| 'csbusaba_th'
			| 'cake_th'
			| 'phoebe_th'
			| 'lydia_th'
			| 'mildred_th'
			| 'valentina_th'
			| 'zara_th'
			| 'iris_th'
			| 'valeria_th'
			| 'angpao_th'
			| 'jonathan_fil'
			| 'hervie_fil'
			| 'ed_fil'
			| 'jeamafely_fil'
			| 'annika_fil'
			| 'wumg_vi'
			| 'wu_vi'
			| 'ruan_vi'
			| 'phuong_vi'
			| 'partner_vi'
			| 'huy_vi'
			| 'linh_vi'
			| 'ling_vi'
			| 'khanh_vi'
			| 'hong_vi'
			| 'trang_vi'
			| 'ngoc_vi'
			| 'duc_vi'
			| 'khoa_vi'
			| 'sana_ur'
			| 'yilmaz_tr'
			| 'ananya_te'
			| 'kiran_te'
			| 'aditi_mr'
			| 'hetal_gu'
			| 'meera_gu'
			| 'sven_de'
			| 'sammy_de'
			| 'stella_de'
			| 'anke_de'
			| 'ingrid_de'
			| 'annie_de'
			| 'jessica_de'
			| 'alvaro_es'
			| 'romina_es'
			| 'nico_es'
			| 'mateo_es'
			| 'javier_es'
			| 'rafa_es'
			| 'lucia_es'
			| 'mariano_es'
			| 'paula_es'
			| 'marisol_es'
			| 'guillem_es'
			| 'francisc_es'
			| 'emilio_es'
			| 'andres_es'
			| 'dani_es'
			| 'tomas_es'
			| 'gracie_es'
			| 'pablo_es'
			| 'ignacio_es'
			| 'angel_es'
			| 'carmen_es'
			| 'beatriz_es'
			| 'gabriel_es'
			| 'rocio_es'
			| 'pilar_es'
			| 'usseau_fr'
			| 'mathieu_fr'
			| 'elodie_fr'
			| 'antoine_fr'
			| 'julien_fr'
			| 'maurice_fr'
			| 'camille_fr'
			| 'simone_fr'
			| 'laurent_fr'
			| 'remi_fr'
			| 'cedric_fr'
			| 'luca_it'
			| 'matteo_it'
			| 'enzo_it'
			| 'lorenzo_it'
			| 'ksenia_ru'
			| 'silas_ru'
			| 'pavel_ru'
			| 'dmitri_ru'
			| 'irinae_ru'
			| 'oksana_ru'
			| 'yuri_ru'
			| 'alina_ru'
			| 'irina_ru'
			| 'ben_ru'
			| 'tamer_ru'
			| 'svetlana_ru'
			| 'amelia_ru'
			| 'grigori_ru'
			| 'vadim_ru'
			| 'vera_ru'
			| 'anton_ru'
			| 'amani_sw'
			| 'zuri_sw'
			| 'neema_sw'
			| 'zawadi_sw'
			| 'migu_es_mx'
			| 'marcelo_es_mx'
			| 'leslie_es_mx'
			| 'derek_es_mx'
			| 'gomez_es_mx'
			| 'felipe_es_mx'
			| 'renata_es_mx'
			| 'freya_es_mx'
			| 'rosa_es_mx'
			| 'lucy_es_mx'
			| 'marcos_es_mx'
			| 'diego_es_mx'
			| 'irene_es_mx'
			| 'cstania_es_mx'
			| 'leon_es_mx'
			| 'mariana_es_mx'
			| 'gustavo_es_mx'
			| 'cesar_es_mx'
			| 'joaquin_es_mx'
			| 'itzel_es_mx'
			| 'rosario_es_mx'
			| 'samuel_es_mx'
			| 'karen_es_mx'
			| 'kimberly_es_mx'
			| 'mary_es_mx'
			| 'nancy_es_mx'
			| 'rael_pt_br'
			| 'toby_pt_br'
			| 'camila_pt_br'
			| 'mari_pt_br'
			| 'arthur_pt_br'
			| 'sofia_pt_br'
			| 'emma_pt_br'
			| 'lola_pt_br'
			| 'elena_pt_br'
			| 'diana_pt_br'
			| 'miles_pt_br'
			| 'vincent_pt_br'
			| 'walter_pt_br'
			| 'sam_pt_br'
			| 'ana_pt_br'
			| 'bruna_pt_br'
			| 'rafael_pt_br'
			| 'thiago_pt_br'
			| 'malena_es_ar'
			| 'youssef_ar'
			| 'rmya_ar'
			| 'fatma_ar'
			| 'dina_ar'
			| 'karim_ar'
			| 'yasmin_ar'
			| 'rania_ar';
		/** Language or dialect to read the text in, e.g. en, en-GB, ja, pt-BR, or zh-CN-x-sichuan. A dialect code also sets the accent. Detected from the text when omitted. */
		language_code?:
			| 'af'
			| 'am'
			| 'ar'
			| 'as'
			| 'ast'
			| 'az'
			| 'be'
			| 'bg'
			| 'bn'
			| 'bs'
			| 'ca'
			| 'ceb'
			| 'ckb'
			| 'cs'
			| 'cy'
			| 'da'
			| 'de'
			| 'el'
			| 'en'
			| 'en-GB'
			| 'es'
			| 'es-MX'
			| 'et'
			| 'fa'
			| 'fi'
			| 'fil'
			| 'fr'
			| 'fuv'
			| 'gl'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'ig'
			| 'is'
			| 'it'
			| 'ja'
			| 'jv'
			| 'ka'
			| 'kam'
			| 'kea'
			| 'kk'
			| 'km'
			| 'kn'
			| 'ko'
			| 'ky'
			| 'lb'
			| 'lg'
			| 'ln'
			| 'lo'
			| 'lt'
			| 'luo'
			| 'lv'
			| 'mi'
			| 'mk'
			| 'ml'
			| 'mn'
			| 'mr'
			| 'ms'
			| 'mt'
			| 'my'
			| 'ne'
			| 'nl'
			| 'no'
			| 'nso'
			| 'ny'
			| 'oc'
			| 'ory'
			| 'pa'
			| 'pl'
			| 'ps'
			| 'pt'
			| 'pt-BR'
			| 'ro'
			| 'ru'
			| 'sd'
			| 'sk'
			| 'sl'
			| 'sn'
			| 'sq'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'ta'
			| 'te'
			| 'tg'
			| 'th'
			| 'tr'
			| 'uk'
			| 'umb'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'wo'
			| 'xh'
			| 'yo'
			| 'yue'
			| 'zh'
			| 'zh-CN-x-beijing'
			| 'zh-CN-x-changsha'
			| 'zh-CN-x-dongbei'
			| 'zh-CN-x-henan'
			| 'zh-CN-x-hubei'
			| 'zh-CN-x-kejia'
			| 'zh-CN-x-minnan'
			| 'zh-CN-x-nanchang'
			| 'zh-CN-x-nanjing'
			| 'zh-CN-x-shaanxi'
			| 'zh-CN-x-shandong'
			| 'zh-CN-x-shanghai'
			| 'zh-CN-x-sichuan'
			| 'zh-CN-x-taiwan'
			| 'zh-CN-x-tangshan'
			| 'zh-CN-x-tianjin'
			| 'zu';
		/** Natural-language direction for the delivery of the whole text, e.g. 'Warm and natural' or 'A tired detective, low and gravelly'. It is not spoken. Use audio tags in prompt for changes within the text. */
		voice_instruction?: string;
		/** Speech speed multiplier, 0.5 to 2. Defaults to 1. */
		speed?: number;
		/** Volume multiplier, 0.5 to 2. Defaults to 1. */
		volume?: number;
		/** Pitch shift in semitones, -12 to 12. Defaults to 0. */
		pitch?: number;
	};
	'botChats.addMembers': {
		chat_id: string;
		bot_ids?: Array<string>;
		member_ids?: Array<string>;
	};
	'botChats.answerQuestion': {
		chat_id: string;
		question_id: string;
		/** The answer in words. For a question with `options`, send one of them exactly. */
		answer?: string;
		/** When the bot asked several questions at once: one answer each, in order. */
		answers?: Array<string>;
	};
	'botChats.delete': {
		chat_id: string;
	};
	'botChats.get': {
		chat_id: string;
		limit?: number;
		/** The `before` value of the previous page, for older messages. */
		before?: number;
	};
	'botChats.list': Record<string, never>;
	'botChats.readMessages': {
		chat_id: string;
		/** The `cursor` of the previous response, so only what happened since is returned. Without one, the read starts after your own newest message. */
		cursor?: string;
		/** Seconds to wait for the bots to finish or ask something before answering. 0 answers at once; the most is 30. */
		wait?: number;
	};
	'botChats.removeBot': {
		chat_id: string;
		bot_id: string;
	};
	'botChats.removeMember': {
		chat_id: string;
		member_id: string;
	};
	'botChats.retry': {
		chat_id: string;
	};
	'botChats.sendMessage': {
		chat_id: string;
		text?: string;
		attachments?: Array<{
			/** An `http(s)` URL, such as an asset URL from assets.upload, or a Krea Files URI `file:<uuid>`. */
			url: string;
			name?: string;
			content_type?: string;
		}>;
		/** A key of your choosing that names this request. Repeating the request with the same key, for example after a timeout, sends nothing again: it answers with the same chat, message and cursor as the first. A start without a message sends nothing either way, and its cursor always follows your newest… */
		idempotency_key?: string;
	};
	'botChats.start': {
		/** A bot from bots.list. */
		bot_id?: string;
		/** Several bots, for a group chat. The first leads: it answers a message that names no bot. Pass this, `bot_id`, or both. */
		bot_ids?: Array<string>;
		/** People in the workspace to bring into the chat, by user id. Every bot in the chat has to be shared with the workspace, or owned by the one person it is not shared with. */
		member_ids?: Array<string>;
		/** The first message. Without one, a new chat opens with the bot saying hi. */
		message?: string;
		/** Opens a new chat with this name. Without a title, one bot and no members, the request opens the caller's one direct chat with the bot, which is reused when it already exists. */
		title?: string;
		attachments?: Array<{
			/** An `http(s)` URL, such as an asset URL from assets.upload, or a Krea Files URI `file:<uuid>`. */
			url: string;
			name?: string;
			content_type?: string;
		}>;
		/** A key of your choosing that names this request. Repeating the request with the same key, for example after a timeout, sends nothing again: it answers with the same chat, message and cursor as the first. A start without a message sends nothing either way, and its cursor always follows your newest… */
		idempotency_key?: string;
	};
	'botChats.stop': {
		chat_id: string;
		/** Stop only this bot. Without it, every bot working in the chat stops. */
		bot_id?: string;
		/** The `cursor` of the previous response, so only what happened since is returned. Without one, the read starts after your own newest message. */
		cursor?: string;
	};
	'bots.get': {
		bot_id: string;
	};
	'bots.list': Record<string, never>;
	'image.birefnetRemoveBackground': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
	};
	'image.flux11Pro': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		width: number;
		height: number;
		seed?: number;
	};
	'image.flux11ProUltra': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		width?: number;
		height?: number;
		seed?: number;
		raw?: boolean;
	};
	'image.flux1Dev': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		seed?: number;
		steps?: number;
		width?: number;
		height?: number;
		image_url?: string | null;
		/** Styles (typically LoRAs) to use for the generation */
		styles?: Array<{
			id: string;
			strength: number;
		}>;
		/** Denoising strength when an input image is provided. 0 keeps the input image, 1 fully replaces it. */
		strength?: number;
		/** Classifier-free guidance scale. Higher values follow the prompt more strictly. Default 3.0. */
		guidance_scale?: number;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
		/** Style references to use for the generation */
		image_style_references?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'image.flux1KontextDev': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		seed?: number;
		steps?: number;
		width?: number;
		height?: number;
		image_url?: string | null;
		/** Classifier-free guidance scale. Higher values follow the prompt more strictly. Default 3.0. */
		guidance_scale?: number;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
		/** Denoising strength when an input image is provided. 0 keeps the input image, 1 fully replaces it. */
		strength?: number;
	};
	'image.flux31Image': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Images to edit or use as references, referred to as image 1, image 2, ... in the prompt. */
		image_urls?: Array<string>;
		/** Mask for a local edit of the first image: white may change, black is kept. */
		mask_url?: string;
		aspect_ratio?:
			| '21:9'
			| '2:1'
			| '16:9'
			| '3:2'
			| '7:5'
			| '4:3'
			| '5:4'
			| '1:1'
			| '4:5'
			| '3:4'
			| '5:7'
			| '2:3'
			| '9:16'
			| '1:2'
			| '9:21'
			| 'match_first_image'
			| 'auto';
		resolution?: '1MP' | '2MP' | '4MP' | '8MP' | '12MP' | '16MP';
		grounding?: 'off' | 'auto' | 'force';
	};
	'image.flux31ImageFast': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Images to edit or use as references, referred to as image 1, image 2, ... in the prompt. */
		image_urls?: Array<string>;
		/** Mask for a local edit of the first image: white may change, black is kept. */
		mask_url?: string;
		aspect_ratio?:
			| '21:9'
			| '2:1'
			| '16:9'
			| '3:2'
			| '7:5'
			| '4:3'
			| '5:4'
			| '1:1'
			| '4:5'
			| '3:4'
			| '5:7'
			| '2:3'
			| '9:16'
			| '1:2'
			| '9:21'
			| 'match_first_image'
			| 'auto';
		resolution?: '1MP' | '2MP' | '4MP' | '8MP' | '12MP' | '16MP';
		grounding?: 'off' | 'auto' | 'force';
	};
	'image.gptImage2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		quality?: 'low' | 'medium' | 'high' | 'auto';
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		/** Width of the generated image in pixels. */
		width?: number;
		/** Height of the generated image in pixels. */
		height?: number;
		/** Aspect ratio. One of: 16:9, 2:1, 3:2, 4:3, 1:1, 3:4, 2:3, 1:2, 9:16. */
		aspect_ratio?:
			| '16:9'
			| '2:1'
			| '3:2'
			| '4:3'
			| '1:1'
			| '3:4'
			| '2:3'
			| '1:2'
			| '9:16';
		/** Resolution scale. One of: 1K, 2K, 4K. */
		resolution?: '1K' | '2K' | '4K';
	};
	'image.gptImage25Flare': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		quality?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		/** Aspect ratio. One of: 16:9, 2:1, 3:2, 4:3, 1:1, 3:4, 2:3, 1:2, 9:16. */
		aspect_ratio:
			| '16:9'
			| '2:1'
			| '3:2'
			| '4:3'
			| '1:1'
			| '3:4'
			| '2:3'
			| '1:2'
			| '9:16';
		/** Resolution scale. One of: 1K, 2K, 4K. */
		resolution: '1K' | '2K' | '4K';
		/** Background of the generated image. `transparent` returns a cutout and requires PNG output. */
		background?: 'transparent' | 'opaque' | 'auto';
	};
	'image.gptImage25Sunburst': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		quality?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		/** Aspect ratio. One of: 16:9, 2:1, 3:2, 4:3, 1:1, 3:4, 2:3, 1:2, 9:16. */
		aspect_ratio:
			| '16:9'
			| '2:1'
			| '3:2'
			| '4:3'
			| '1:1'
			| '3:4'
			| '2:3'
			| '1:2'
			| '9:16';
		/** Resolution scale. One of: 1K, 2K, 4K. */
		resolution: '1K' | '2K' | '4K';
	};
	'image.gptImage26Flare': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		quality?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		/** Aspect ratio. One of: 16:9, 2:1, 3:2, 4:3, 1:1, 3:4, 2:3, 1:2, 9:16. */
		aspect_ratio:
			| '16:9'
			| '2:1'
			| '3:2'
			| '4:3'
			| '1:1'
			| '3:4'
			| '2:3'
			| '1:2'
			| '9:16';
		/** Resolution scale. One of: 1K, 2K, 4K. */
		resolution: '1K' | '2K' | '4K';
		/** Background of the generated image. `transparent` returns a cutout and requires PNG output. */
		background?: 'transparent' | 'opaque' | 'auto';
		/** File format of the result: `png` (default), `svg` for a sanitized vector document, or `gif` for a looping animation. SVG and GIF support text-to-image only, so they cannot be combined with `image_urls`. */
		output_format?: 'png' | 'svg' | 'gif';
		/** GIF only: number of frames, 2–16 (default 9). The aspect ratio sets each frame's shape; frames are scaled to at most 960 px on the longest edge so the animation fits the model's size limits, and `resolution` does not apply. */
		frame_count?: number;
		/** GIF only: milliseconds each frame shows, 20–2000, rounded to 10 (default 200). */
		frame_duration_ms?: number;
	};
	'image.gptImage26Sunburst': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		quality?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		/** Aspect ratio. One of: 16:9, 2:1, 3:2, 4:3, 1:1, 3:4, 2:3, 1:2, 9:16. */
		aspect_ratio:
			| '16:9'
			| '2:1'
			| '3:2'
			| '4:3'
			| '1:1'
			| '3:4'
			| '2:3'
			| '1:2'
			| '9:16';
		/** Resolution scale. One of: 1K, 2K, 4K. */
		resolution: '1K' | '2K' | '4K';
		/** File format of the result: `png` (default), `svg` for a sanitized vector document, or `gif` for a looping animation. SVG and GIF support text-to-image only, so they cannot be combined with `image_urls`. */
		output_format?: 'png' | 'svg' | 'gif';
		/** GIF only: number of frames, 2–16 (default 9). The aspect ratio sets each frame's shape; frames are scaled to at most 960 px on the longest edge so the animation fits the model's size limits, and `resolution` does not apply. */
		frame_count?: number;
		/** GIF only: milliseconds each frame shows, 20–2000, rounded to 10 (default 200). */
		frame_duration_ms?: number;
	};
	'image.grokImagine2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		quality?: 'low' | 'medium';
		/** Aspect ratio. One of: 2:1, 20:9, 19.5:9, 16:9, 3:2, 4:3, 1:1, 3:4, 2:3, 9:16, 9:19.5, 9:20, 1:2. */
		aspect_ratio:
			| '2:1'
			| '20:9'
			| '19.5:9'
			| '16:9'
			| '3:2'
			| '4:3'
			| '1:1'
			| '3:4'
			| '2:3'
			| '9:16'
			| '9:19.5'
			| '9:20'
			| '1:2';
		/** Resolution scale. One of: 1K, 2K. */
		resolution: '1K' | '2K';
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'image.grokImagine2Edit': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		quality?: 'low' | 'medium';
		resolution?: '1K' | '2K';
		image_urls: Array<string>;
	};
	'image.ideogram3': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		width?: number;
		height?: number;
		seed?: number;
		character_reference_images?: Array<string>;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'image.ideogram45': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		seed?: number;
		quality?: 'very_low' | 'low' | 'medium' | 'high';
		preserve_source_size?: boolean;
		skip_prompt_expansion?: boolean;
		/** Aspect ratio. One of: 1:1, 4:3, 3:2, 16:9, 2.4:1, 4:5, 2:3, 9:16. */
		aspect_ratio?:
			| '1:1'
			| '4:3'
			| '3:2'
			| '16:9'
			| '2.4:1'
			| '4:5'
			| '2:3'
			| '9:16';
		/** Resolution scale. One of: 2K. */
		resolution?: '2K';
		/** Up to five source or reference images for prompt-based editing. Omit for text-to-image generation. */
		image_urls?: Array<string>;
	};
	'image.ideogram45Precise': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		seed?: number;
		quality?: 'very_low' | 'low' | 'medium' | 'high';
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		/** Optional mask matching the source dimensions: white selects the region to edit, black preserves it. Leave part of the image unselected. */
		mask_url?: string;
		/** Up to four reference images without a mask, or three when mask_url is supplied. The source image is passed separately as image_url. */
		reference_images?: Array<string>;
	};
	'image.ideogram46': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		seed?: number;
		quality?: 'very_low' | 'low' | 'medium' | 'high';
		preserve_source_size?: boolean;
		skip_prompt_expansion?: boolean;
		/** Aspect ratio. One of: 1:1, 4:3, 3:2, 16:9, 2.4:1, 4:5, 2:3, 9:16. */
		aspect_ratio?:
			| '1:1'
			| '4:3'
			| '3:2'
			| '16:9'
			| '2.4:1'
			| '4:5'
			| '2:3'
			| '9:16';
		/** Resolution scale. One of: 2K, 4K. */
		resolution?: '2K' | '4K';
		/** Up to five source or reference images for prompt-based editing. Omit for text-to-image generation. */
		image_urls?: Array<string>;
	};
	'image.ideogram46Precise': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		seed?: number;
		quality?: 'very_low' | 'low' | 'medium' | 'high';
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		/** Optional mask matching the source dimensions: white selects the region to edit, black preserves it. Leave part of the image unselected. */
		mask_url?: string;
		/** Up to four reference images without a mask, or three when mask_url is supplied. The source image is passed separately as image_url. */
		reference_images?: Array<string>;
	};
	'image.kling4Image': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		aspect_ratio?:
			| '21:9'
			| '16:9'
			| '3:2'
			| '4:3'
			| '1:1'
			| '3:4'
			| '2:3'
			| '9:16'
			| 'auto';
		resolution?: '2k' | '4k' | '8k';
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
	};
	'image.krea2Large': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Enable Zero Data Retention for this request. Refer to the [documentation](/developers/zdr). */
		zeroDataRetention?: '1';
		prompt: string;
		seed?: number | null;
		/** Styles (typically LoRAs) to use for the generation */
		styles?: Array<{
			id: string;
			strength: number;
		}>;
		/** Image style references. (0 = no style influence, 1 = maximum). Default 0.5. */
		image_style_references?: Array<{
			strength?: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url: string;
		}>;
		/** Aspect ratio. One of: 1:1, 4:3, 3:2, 16:9, 2.35:1, 4:5, 3:4, 2:3, 9:16. */
		aspect_ratio:
			| '1:1'
			| '4:3'
			| '3:2'
			| '16:9'
			| '2.35:1'
			| '4:5'
			| '3:4'
			| '2:3'
			| '9:16';
		/** Resolution scale. One of: 1K. */
		resolution: '1K';
		/** Prompt expansion mode. `raw` disables prompt expansion; `low`, `medium`, and `high` control expansion strength. This does not affect the K2 Intensity, Complexity, or Movement slider LoRAs. */
		creativity?: 'raw' | 'low' | 'medium' | 'high';
		/** K2 Intensity slider value from -100 to 100. Use 0 for neutral/no slider LoRA. */
		intensity?: number;
		/** K2 Complexity slider value from -100 to 100. Use 0 for neutral/no slider LoRA. */
		complexity?: number;
		/** K2 Movement slider value from -100 to 100. Use 0 for neutral/no slider LoRA. */
		movement?: number;
		/** Moodboards to use for generation. Currently limited to one moodboard. */
		moodboards?: Array<{
			id: string;
			strength?: number;
		}>;
		/** Optional source image for image-to-image generation. When provided, generation starts from this image instead of pure noise. Control how much it changes with `strength`. */
		image_url?: string | null;
		/** Denoising strength when `image_url` is provided. 0 keeps the input image, 1 fully replaces it (the input image is ignored). Has no effect without `image_url`. Default 0.99. */
		strength?: number;
	};
	'image.krea2Medium': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Enable Zero Data Retention for this request. Refer to the [documentation](/developers/zdr). */
		zeroDataRetention?: '1';
		prompt: string;
		seed?: number | null;
		/** Styles (typically LoRAs) to use for the generation */
		styles?: Array<{
			id: string;
			strength: number;
		}>;
		/** Image style references. (0 = no style influence, 1 = maximum). Default 0.5. */
		image_style_references?: Array<{
			strength?: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url: string;
		}>;
		/** Aspect ratio. One of: 1:1, 4:3, 3:2, 16:9, 2.35:1, 4:5, 3:4, 2:3, 9:16. */
		aspect_ratio:
			| '1:1'
			| '4:3'
			| '3:2'
			| '16:9'
			| '2.35:1'
			| '4:5'
			| '3:4'
			| '2:3'
			| '9:16';
		/** Resolution scale. One of: 1K. */
		resolution: '1K';
		/** Prompt expansion mode. `raw` disables prompt expansion; `low`, `medium`, and `high` control expansion strength. This does not affect the K2 Intensity, Complexity, or Movement slider LoRAs. */
		creativity?: 'raw' | 'low' | 'medium' | 'high';
		/** K2 Intensity slider value from -100 to 100. Use 0 for neutral/no slider LoRA. */
		intensity?: number;
		/** K2 Complexity slider value from -100 to 100. Use 0 for neutral/no slider LoRA. */
		complexity?: number;
		/** K2 Movement slider value from -100 to 100. Use 0 for neutral/no slider LoRA. */
		movement?: number;
		/** Moodboards to use for generation. Currently limited to one moodboard. */
		moodboards?: Array<{
			id: string;
			strength?: number;
		}>;
		/** Optional source image for image-to-image generation. When provided, generation starts from this image instead of pure noise. Control how much it changes with `strength`. */
		image_url?: string | null;
		/** Denoising strength when `image_url` is provided. 0 keeps the input image, 1 fully replaces it (the input image is ignored). Has no effect without `image_url`. Default 0.99. */
		strength?: number;
	};
	'image.krea2MediumTurbo': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Enable Zero Data Retention for this request. Refer to the [documentation](/developers/zdr). */
		zeroDataRetention?: '1';
		prompt: string;
		seed?: number | null;
		/** Styles (typically LoRAs) to use for the generation */
		styles?: Array<{
			id: string;
			strength: number;
		}>;
		/** Image style references. (0 = no style influence, 1 = maximum). Default 0.5. */
		image_style_references?: Array<{
			strength?: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url: string;
		}>;
		/** Aspect ratio. One of: 1:1, 4:3, 3:2, 16:9, 2.35:1, 4:5, 3:4, 2:3, 9:16. */
		aspect_ratio:
			| '1:1'
			| '4:3'
			| '3:2'
			| '16:9'
			| '2.35:1'
			| '4:5'
			| '3:4'
			| '2:3'
			| '9:16';
		/** Resolution scale. One of: 1K. */
		resolution: '1K';
		/** Prompt expansion mode. `raw` disables prompt expansion; `low`, `medium`, and `high` control expansion strength. This does not affect the K2 Intensity, Complexity, or Movement slider LoRAs. */
		creativity?: 'raw' | 'low' | 'medium' | 'high';
		/** K2 Intensity slider value from -100 to 100. Use 0 for neutral/no slider LoRA. */
		intensity?: number;
		/** K2 Complexity slider value from -100 to 100. Use 0 for neutral/no slider LoRA. */
		complexity?: number;
		/** K2 Movement slider value from -100 to 100. Use 0 for neutral/no slider LoRA. */
		movement?: number;
		/** Moodboards to use for generation. Currently limited to one moodboard. */
		moodboards?: Array<{
			id: string;
			strength?: number;
		}>;
		/** Optional source image for image-to-image generation. When provided, generation starts from this image instead of pure noise. Control how much it changes with `strength`. */
		image_url?: string | null;
		/** Denoising strength when `image_url` is provided. 0 keeps the input image, 1 fully replaces it (the input image is ignored). Has no effect without `image_url`. Default 0.99. */
		strength?: number;
	};
	'image.krea3': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Enable Zero Data Retention for this request. Refer to the [documentation](/developers/zdr). */
		zeroDataRetention?: '1';
		prompt?: string;
		thinking_mode?: 'fast' | 'high';
		/** Reference image URLs to use for the generation */
		image_urls?: Array<string>;
		/** Regions to edit, marked as boxes on the image_urls references. Boxes on the first image mark where edits happen; boxes on the other images mark source objects to draw from. Refer to a region as @label (or @1, @2, … by position) in the prompt or in another region note. */
		regions?: Array<{
			/** Name used to refer to the region as @label in the prompt and region notes. It replaces the region's number: without a label, refer to the region by its 1-based position (@1, @2, …). */
			label?: string;
			/** Left edge of the box, normalized to [0, 1]. */
			x: number;
			/** Top edge of the box, normalized to [0, 1]. */
			y: number;
			/** Box width, normalized to [0, 1]. */
			width: number;
			/** Box height, normalized to [0, 1]. */
			height: number;
			/** What to do with this region. Takes precedence over the prompt for its box. */
			note?: string;
			/** 0-based index of the image_urls entry this box is marked on. */
			image_idx: number;
		}>;
		resolution?: '1K' | '2K' | '4K';
		width?: number;
		height?: number;
		aspect_ratio?:
			| '1:1'
			| '4:5'
			| '3:4'
			| '2:3'
			| '9:16'
			| '5:4'
			| '4:3'
			| '3:2'
			| '16:9'
			| '21:9';
		seed?: number;
		regional_edit?: boolean;
	};
	'image.lumaUni1': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		width?: number;
		height?: number;
		mode?: 'standard' | 'max';
		style?: 'auto' | 'manga';
		output_format?: 'png' | 'jpeg' | null;
		web_search?: boolean;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'image.museImage': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		aspect_ratio?:
			| '21:9'
			| '16:9'
			| '4:3'
			| '3:2'
			| '1:1'
			| '2:3'
			| '3:4'
			| '9:16'
			| '9:21';
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'image.nanoBanana': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Width of the generated image. */
		width?: number;
		/** Height of the generated image. */
		height?: number;
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		aspect_ratio?:
			| '21:9'
			| '1:1'
			| '4:3'
			| '3:2'
			| '2:3'
			| '5:4'
			| '4:5'
			| '3:4'
			| '16:9'
			| '9:16';
	};
	'image.nanoBanana2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Width of the generated image. */
		width?: number;
		/** Height of the generated image. */
		height?: number;
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		aspect_ratio?:
			| '4:1'
			| '21:9'
			| '1:1'
			| '4:3'
			| '3:2'
			| '2:3'
			| '5:4'
			| '4:5'
			| '3:4'
			| '16:9'
			| '9:16'
			| '1:4'
			| '1:8';
		resolution?: '1K' | '2K' | '4K';
	};
	'image.nanoBanana21': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Width of the generated image. */
		width?: number;
		/** Height of the generated image. */
		height?: number;
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		aspect_ratio?:
			| '4:1'
			| '21:9'
			| '1:1'
			| '4:3'
			| '3:2'
			| '2:3'
			| '5:4'
			| '4:5'
			| '3:4'
			| '16:9'
			| '9:16'
			| '1:4'
			| '1:8';
		resolution?: '1K' | '2K' | '4K';
		thinking_level?: 'minimal' | 'medium' | 'high';
	};
	'image.nanoBanana3': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Width of the generated image. */
		width?: number;
		/** Height of the generated image. */
		height?: number;
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		aspect_ratio?:
			| '4:1'
			| '21:9'
			| '1:1'
			| '4:3'
			| '3:2'
			| '2:3'
			| '5:4'
			| '4:5'
			| '3:4'
			| '16:9'
			| '9:16'
			| '1:4'
			| '1:8';
		resolution?: '1K' | '2K' | '4K' | '8K';
		thinking_level?: 'minimal' | 'medium' | 'high';
	};
	'image.nanoBananaFlashLite': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Width of the generated image. */
		width?: number;
		/** Height of the generated image. */
		height?: number;
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		aspect_ratio?:
			| '21:9'
			| '1:1'
			| '4:3'
			| '3:2'
			| '2:3'
			| '5:4'
			| '4:5'
			| '3:4'
			| '16:9'
			| '9:16';
	};
	'image.nanoBananaPro': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Width of the generated image. */
		width?: number;
		/** Height of the generated image. */
		height?: number;
		/** Image prompts to use for the generation. */
		image_urls?: Array<string>;
		aspect_ratio?:
			| '21:9'
			| '1:1'
			| '4:3'
			| '3:2'
			| '2:3'
			| '5:4'
			| '4:5'
			| '3:4'
			| '16:9'
			| '9:16';
		resolution?: '1K' | '2K' | '4K';
	};
	'image.photoroomRemoveBackground': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
	};
	'image.qwen2512': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		negative_prompt?: string;
		width?: number;
		height?: number;
		num_inference_steps?: number;
		cfg_scale?: number;
		seed?: number;
		styles?: Array<{
			id: string;
			strength: number;
		}>;
	};
	'image.qwenImage21': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		width?: number;
		height?: number;
		seed?: number;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
		/** Background of the generated image. `transparent` returns a cutout. */
		background?: 'transparent' | 'opaque' | 'auto';
	};
	'image.qwenImage3': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		width?: number;
		height?: number;
		seed?: number;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'image.recraftV41Flash': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Aspect ratio. One of: 1:1, 4:3, 3:2, 16:9, 3:4, 2:3, 9:16. */
		aspect_ratio: '1:1' | '4:3' | '3:2' | '16:9' | '3:4' | '2:3' | '9:16';
		/** Resolution scale. One of: 1K. */
		resolution: '1K';
	};
	'image.recraftV41Flash2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Aspect ratio. One of: 1:1, 4:3, 3:2, 16:9, 3:4, 2:3, 9:16. */
		aspect_ratio: '1:1' | '4:3' | '3:2' | '16:9' | '3:4' | '2:3' | '9:16';
		/** Resolution scale. One of: 1K. */
		resolution: '1K';
	};
	'image.runwayGen4Image': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		width?: number;
		height?: number;
		seed?: number;
		reference_images: Array<{
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url: string;
			tag: string;
		}>;
	};
	'image.seededit': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		seed?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
	};
	'image.seedream4': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		width: number;
		height: number;
		seed?: number;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'image.seedream5Lite': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		width: number;
		height: number;
		seed?: number;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'image.seedream5Pro': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Width of the generated image. width × height must not exceed 4,194,304 total pixels (2048×2048). */
		width: number;
		/** Height of the generated image. width × height must not exceed 4,194,304 total pixels (2048×2048). */
		height: number;
		seed?: number;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'image.zImage': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		seed?: number;
		denoising_strength?: number;
		styles?: Array<{
			id: string;
			strength: number;
		}>;
		skip_prompt_expansion?: boolean;
		/** Aspect ratio. One of: 1:1, 4:3, 2:3, 16:9, 9:16. */
		aspect_ratio: '1:1' | '4:3' | '2:3' | '16:9' | '9:16';
		/** Resolution scale. One of: 1K. */
		resolution: '1K';
		image_url?: string | null;
		/** Image prompts to use for the generation */
		style_images?: Array<{
			strength: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url?: string;
		}>;
	};
	'imageEnhance.krea': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Text prompt describing the desired result. */
		prompt?: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		/** Factor to scale the image resolution by (e.g. 2 means 2x; use 1 to skip upscaling). */
		image_scaling_factor?: number;
		/** Match the original image color palette. */
		rescale_color?: boolean;
		/** Seed for reproducible results. */
		seed?: number;
		/** AI strength — how much new detail the model generates. Higher values enhance more aggressively. */
		ai_strength?: number;
		/** Clarity — how strongly the result follows the prompt. */
		clarity_strength?: number;
		/** Resemblance — how faithfully the result preserves the original image structure. */
		resemblance_strength?: number;
		/** Sharpness applied to fine detail. Does not affect generation of new detail. */
		sharpness?: number;
	};
	'imageEnhance.kreaLegacy': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Text prompt describing the desired result. */
		prompt?: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		/** Factor to scale the image resolution by (e.g. 2 means 2x; use 1 to skip upscaling). */
		image_scaling_factor?: number;
		/** Match the original image color palette. */
		rescale_color?: boolean;
		/** Whether to upscale the image. */
		upscaling_activated?: boolean;
		/** AI strength — how much new detail the model generates. Higher values enhance more aggressively. */
		ai_strength?: number;
		/** Clarity — how strongly the result follows the prompt. */
		clarity_strength?: number;
		/** Resemblance — how faithfully the result preserves the original image structure. */
		resemblance_strength?: number;
		/** Scene Transfer — relight the image using a reference scene. */
		scene_transfer?: boolean;
		/** Reference scene image URL. Required when scene_transfer is true. */
		scene_image_url?: string | '';
		/** Prompt describing the target scene and lighting. */
		scene_prompt?: string;
		/** Scene Transfer strength. */
		scene_strength?: number;
		/** Replace the background with the reference scene. */
		switch_background?: boolean;
	};
	'imageEnhance.magnificCreative': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		width: number;
		height: number;
		seed?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		output_format?: 'png' | 'jpg' | 'webp';
		optimized_for?:
			| 'standard'
			| 'soft_portraits'
			| 'hard_portraits'
			| 'art_n_illustration'
			| 'videogame_assets'
			| 'nature_n_landscapes'
			| 'films_n_photography'
			| '3d_renders'
			| 'science_fiction_n_horror';
		creativity?: number;
		hdr?: number;
		resemblance?: number;
		fractality?: number;
		engine?:
			| 'automatic'
			| 'magnific_illusio'
			| 'magnific_sharpy'
			| 'magnific_sparkle';
		upscaling_activated?: boolean;
		image_scaling_factor?: number;
	};
	'imageEnhance.magnificPrecise': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		width: number;
		height: number;
		seed?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		output_format?: 'png' | 'jpg' | 'webp';
		sharpen?: number;
		smart_grain?: number;
		ultra_detail?: number;
		flavor?: 'sublime' | 'photo' | 'photo_denoiser';
		upscaling_activated?: boolean;
		image_scaling_factor?: number;
	};
	'imageEnhance.topazBloom': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		width: number;
		height: number;
		seed?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		output_format?: 'png' | 'jpg' | 'webp';
		crop_to_fill?: boolean;
		creativity?: number;
		face_preservation?: boolean;
		color_preservation?: boolean;
		upscaling_activated?: boolean;
		image_scaling_factor?: number;
	};
	'imageEnhance.topazBloom2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		width: number;
		height: number;
		seed?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		output_format?: 'png' | 'jpg' | 'webp';
		crop_to_fill?: boolean;
		creativity?: number;
		autoprompt?: boolean;
		face_preservation?: boolean;
		color_preservation?: boolean;
		grain?: boolean;
		grain_model?: 'silver' | 'gaussian' | 'grey';
		grain_density?: number;
		grain_strength?: number;
		grain_size?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		reference_uri?: string;
		upscaling_activated?: boolean;
		image_scaling_factor?: number;
	};
	'imageEnhance.topazGenerative': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		width: number;
		height: number;
		seed?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		model?:
			| 'Redefine'
			| 'Recovery'
			| 'Recovery V2'
			| 'Reimagine'
			| 'Wonder 3'
			| 'Standard MAX'
			| 'Recover 3'
			| 'Detail';
		output_format?: 'png' | 'jpg' | 'webp';
		subject_detection?: 'All' | 'Foreground' | 'Background';
		face_enhancement?: boolean;
		face_enhancement_creativity?: number;
		face_enhancement_strength?: number;
		crop_to_fill?: boolean;
		upscaling_activated?: boolean;
		image_scaling_factor?: number;
		creativity?: number;
		texture?: number;
		sharpen?: number;
		denoise?: number;
		detail?: number;
	};
	'imageEnhance.topazStandard': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		width: number;
		height: number;
		seed?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		image_url: string;
		model:
			| 'Standard V2'
			| 'Low Resolution V2'
			| 'CGI'
			| 'High Fidelity V2'
			| 'Upscale High Fidelity V3'
			| 'Text Refine';
		output_format?: 'png' | 'jpg' | 'webp';
		subject_detection?: 'All' | 'Foreground' | 'Background';
		face_enhancement?: boolean;
		face_enhancement_creativity?: number;
		face_enhancement_strength?: number;
		crop_to_fill?: boolean;
		upscaling_activated?: boolean;
		image_scaling_factor?: number;
		sharpen?: number;
		denoise?: number;
		fix_compression?: number;
		strength?: number;
	};
	'jobs.delete': {
		/** A unique identifier for a job */
		id: string;
	};
	'jobs.get': {
		/** A unique identifier for a job */
		id: string;
	};
	'jobs.list': {
		/** ISO 8601 timestamp cursor for pagination (jobs created before this time) */
		cursor?: string;
		/** Number of items to return (1-1000, default: 100) */
		limit?: number;
		/** Comma-separated list of job types to filter (e.g., "flux,k1,externalImage") */
		types?: string;
		/** Filter by job status */
		status?:
			| 'backlogged'
			| 'queued'
			| 'scheduled'
			| 'processing'
			| 'sampling'
			| 'intermediate-complete'
			| 'finalizing'
			| 'completed'
			| 'failed'
			| 'cancelled';
	};
	'nodeApps.execute': {
		/** Node app version id: `node_app_version_id` in nodeApps.list or nodeApps.listVersions (not the app's `id`). */
		id: string;
		/** The version's inputs, keyed by the names in its input schema (nodeApps.getVersion), sent as the request body. */
		inputs?: Record<string, KreaJsonValue>;
	};
	'nodeApps.getVersion': {
		/** Node app version id: `node_app_version_id` in nodeApps.list or nodeApps.listVersions (not the app's `id`). */
		id: string;
	};
	'nodeApps.list': {
		/** Number of items to return (1-1000, default: 100) */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string;
		/** Filter node apps by owner. Use "workspace" to return only node apps shared with the current workspace. */
		owner?: 'all' | 'workspace';
	};
	'nodeApps.listVersions': {
		/** Node app ID */
		node_app_id: string;
		/** Number of items to return (1-1000, default: 100) */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string;
	};
	'styles.get': {
		/** A unique identifier for a style */
		id: string;
	};
	'styles.getShareLink': {
		/** A unique identifier for a style */
		id: string;
	};
	'styles.list': {
		cursor?: string;
		limit?: number;
		ids?: string;
		liked?: boolean;
		user?: string;
		model?: string;
		filter?:
			| 'all'
			| 'user'
			| 'community'
			| 'krea'
			| 'shared'
			| 'unapproved'
			| 'editor'
			| 'gallery'
			| 'public';
	};
	'styles.shareWithWorkspace': {
		/** A unique identifier for a style */
		id: string;
	};
	'styles.train': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		model?: 'flux_dev' | 'wan22' | 'qwen' | 'z-image' | 'k2' | 'k2-large';
		type?: 'Style' | 'Object' | 'Character' | 'Default';
		name: string;
		urls: Array<string>;
		trigger_word?: string;
		learning_rate?: number;
		max_train_steps?: number;
		batch_size?: number;
	};
	'styles.unshareFromWorkspace': {
		/** A unique identifier for a style */
		id: string;
	};
	'styles.update': {
		/** A unique identifier for a style */
		id: string;
		public?: boolean;
		urls?: Array<string>;
		title?: string;
		cover_url?: string;
	};
	'threeD.export': {
		/** A unique identifier for a job */
		job_id: string;
		/** Target format for the export. The model is returned as a ZIP file. */
		file_format: 'obj' | 'fbx' | 'stl' | 'ply';
		/** When the job is a node app, the output key of the 3D model to export (the key under `result.urls`). */
		node_app_key?: string;
	};
	'threeD.hunyuan3d21': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.hunyuan3d31Pro': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		enable_pbr?: boolean;
		face_count?: number;
		/** Optional back-view image URL. */
		back_image_url?: string;
		/** Optional left-view image URL. */
		left_image_url?: string;
		/** Optional right-view image URL. */
		right_image_url?: string;
		/** Optional top-view image URL. */
		top_image_url?: string;
		/** Optional bottom-view image URL. */
		bottom_image_url?: string;
		/** Optional left-front-view image URL. */
		left_front_image_url?: string;
		/** Optional right-front-view image URL. */
		right_front_image_url?: string;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. The first image is the front view. Up to three more are the back, left, and right views, in that order; a matching `*_image_url` field overrides its view. */
		image_urls?: Array<string>;
	};
	'threeD.hunyuan3d31Rapid': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.hunyuan3d36': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		face_count?: number;
		enable_pbr?: boolean;
		texture_resolution?: '2k' | '4k' | '8k';
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. The first image is the front view. Up to three more are the back, left, and right views, in that order. */
		image_urls?: Array<string>;
	};
	'threeD.meshy7': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		target_polycount?: number;
		enable_pbr?: boolean;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.meshy71': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		target_polycount?: number;
		enable_pbr?: boolean;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. Pass two to four images showing the same object from different angles for multi-image-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.rodin25': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.rodin25Fast': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.trellis': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		texture_size?: number;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.trellis2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		resolution?: '512' | '1024' | '1536';
		texture_size?: '1024' | '2048' | '4096';
		decimation_target?: number;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.tripo': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.tripoH31': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		face_limit?: number;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'threeD.tripoH35': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		/** Maximum mesh faces: up to 2,000,000 with standard geometry and 5,000,000 with detailed geometry. Omit to let the model choose. */
		face_limit?: number;
		/** Texture resolution: detailed (default) is higher resolution, extreme is 8K. */
		texture_quality?: 'standard' | 'detailed' | 'extreme';
		geometry_quality?: 'standard' | 'detailed';
		enable_pbr?: boolean;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. Pass two to four views of the same object for multiview-to-3D, in the order front, left, back, right. */
		image_urls?: Array<string>;
	};
	'threeD.tripoP2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt?: string;
		seed?: number;
		input_mode?: 'image' | 'text';
		generate_texture?: boolean;
		/** Quad topology, returned as FBX with a GLB copy for viewing. Set false for triangles. */
		quad?: boolean;
		/** Maximum mesh faces: up to 25,000 quads or 50,000 triangles. Omit to let the model choose. */
		face_limit?: number;
		/** Texture resolution: detailed is higher resolution, extreme is 8K. */
		texture_quality?: 'standard' | 'detailed' | 'extreme';
		enable_pbr?: boolean;
		/** Input image URLs for image-to-3D generation. Required unless input_mode is "text"; omit or pass an empty array for text-to-3D. */
		image_urls?: Array<string>;
	};
	'usage.list': {
		/** Start of the window, inclusive. A UTC calendar date (2026-08-01, read as that day's midnight) or an ISO 8601 date-time. Defaults to 7 days before end_date. */
		start_date?: string;
		/** End of the window, inclusive. A calendar date covers the whole of that day, so start_date=2026-08-01&end_date=2026-08-01 returns that day's jobs. Defaults to the time of the request. */
		end_date?: string;
	};
	'video.flux3Max': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		end_image?: string | null;
		duration?: number;
		resolution?: '720p' | '1080p';
		aspect_ratio?:
			| 'auto'
			| '21:9'
			| '2:1'
			| '16:9'
			| '4:3'
			| '1:1'
			| '3:4'
			| '9:16';
		generate_audio?: boolean;
		seed?: number;
		reasoning_level?: 'low' | 'high';
		keyframes?: Array<{
			frame_index: number;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			image_url: string;
		}>;
	};
	'video.flux3Video': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		start_video?: string | null;
		end_image?: string | null;
		duration?: number;
		resolution?: '720p' | '1080p' | '1440p' | '2160p';
		aspect_ratio?: '21:9' | '2:1' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';
		generate_audio?: boolean;
	};
	'video.fluxVideoEdit': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_video: string;
	};
	'video.geminiOmniFlash': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		duration?: number;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
	};
	'video.geminiOmniFlash11': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		duration?: number;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
	};
	'video.geminiOmniFlash12': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		end_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		duration?: number;
		resolution?: '360p' | '720p' | '1080p' | '4k';
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
	};
	'video.grokVideo': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		start_video?: string | null;
		duration?: number;
		resolution?: '480p' | '720p';
		aspect_ratio?: '16:9' | '9:16' | '1:1' | '4:3' | '3:4' | '3:2' | '2:3';
		reference_images?: Array<string>;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		edit_video?: string;
	};
	'video.grokVideo15': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		start_video?: string | null;
		duration?: number;
		resolution?: '480p' | '720p' | '1080p';
		/** Aspect ratio of the generated video. Only used when no start image is provided, to size the auto-generated start frame; with a start image, the output matches its aspect ratio. */
		aspect_ratio?: '16:9' | '9:16' | '1:1';
	};
	'video.grokVideo15Lite': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		start_video?: string | null;
		duration?: number;
		resolution?: '480p' | '720p' | '1080p';
		/** Aspect ratio of a text-to-video clip. With a start image, the output matches its aspect ratio. */
		aspect_ratio?:
			| '16:9'
			| '9:16'
			| '1:1'
			| '4:3'
			| '3:4'
			| '3:2'
			| '2:3'
			| '21:9';
	};
	'video.h3Max': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';
		end_image?: string | null;
		resolution?: '480p' | '768p' | '1080p';
		duration?: number;
		seed?: number;
		prompt_expansion_mode?: 'disabled' | 'fast' | 'balanced' | 'quality';
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_video_seconds?: number;
		reference_audios?: Array<string>;
	};
	'video.h3MaxCameraControls': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image: string;
		resolution?: '480p' | '768p' | '1080p';
		duration?: number;
		seed?: number;
		prompt_expansion_mode?: 'balanced' | 'quality';
		camera_trajectory: Array<{
			time: number;
			distance: number;
			azimuth: number;
			elevation: number;
		}>;
	};
	'video.h3MaxTurbo': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';
		end_image?: string | null;
		resolution?: '480p' | '768p' | '1080p';
		duration?: number;
		seed?: number;
		prompt_expansion_mode?: 'balanced' | 'quality';
	};
	'video.hailuo': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		expand_prompt?: boolean;
	};
	'video.hailuo02': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		expand_prompt?: boolean;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		end_image?: string;
		resolution?: '512p' | '768p' | '1080p';
		duration?: number;
	};
	'video.hailuo23': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		expand_prompt?: boolean;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		end_image?: string;
		resolution?: '768p' | '1080p';
		duration?: 6 | 10;
	};
	'video.hailuo23Fast': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		expand_prompt?: boolean;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		end_image?: string;
		resolution?: '768p' | '1080p';
		duration?: 6 | 10;
	};
	'video.hailuo3': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?:
			| 'adaptive'
			| '21:9'
			| '16:9'
			| '4:3'
			| '1:1'
			| '3:4'
			| '9:16';
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_video_seconds?: number;
		reference_audios?: Array<string>;
		duration?: number;
	};
	'video.happywan': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		/** generate (text, frames, or references), edit (restyles the reference video and keeps its length), or extend (continues the reference video after it ends). */
		task?: 'generate' | 'edit' | 'extend';
		/** With task extend: the new segment continues after the video ends. */
		extend_direction?: 'after';
		aspect_ratio?:
			| 'adaptive'
			| '21:9'
			| '16:9'
			| '4:3'
			| '1:1'
			| '3:4'
			| '9:16';
		resolution?: '480p' | '720p' | '1080p';
		duration?: number;
		generate_audio?: boolean;
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_audios?: Array<string>;
	};
	'video.happywanPrime': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		/** generate (text, frames, or references), edit (restyles the reference video and keeps its length), or extend (continues the reference video after it ends). */
		task?: 'generate' | 'edit' | 'extend';
		/** With task extend: the new segment continues after the video ends. */
		extend_direction?: 'after';
		aspect_ratio?:
			| 'adaptive'
			| '21:9'
			| '16:9'
			| '4:3'
			| '1:1'
			| '3:4'
			| '9:16';
		resolution?: '480p' | '720p' | '1080p';
		duration?: number;
		generate_audio?: boolean;
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_audios?: Array<string>;
	};
	'video.kling25': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		aspect_ratio?: '16:9' | '9:16' | '1:1';
		duration?: 5 | 10;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		end_image?: string;
	};
	'video.kling26': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		aspect_ratio?: '16:9' | '9:16';
		duration?: 5 | 10;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		end_image?: string;
		generate_audio?: boolean;
	};
	'video.kling30': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		aspect_ratio?: '16:9' | '9:16';
		duration?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		end_image?: string;
		generate_audio?: boolean;
		mode?: 'std' | 'pro' | '4k';
		multi_prompt?: Array<{
			prompt: string;
			duration: number;
		}>;
	};
	'video.kling4': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16' | '1:1' | '21:9';
		end_image?: string | null;
		resolution?: '720p' | '1080p' | '4k';
		dynamic_range?: 'sdr' | 'hdr';
		duration?: number;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
	};
	'video.kling4Flash': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16' | '1:1' | '21:9';
		resolution?: '720p';
		duration?: number;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		element_references?: Array<{
			images: Array<string>;
			tag: string;
		}>;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		edit_video?: string;
	};
	'video.klingO1': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		aspect_ratio?: '16:9' | '9:16' | '1:1';
		duration?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		end_image?: string;
		style_references?: Array<{
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url: string;
			tag: string;
		}>;
		element_references?: Array<{
			images: Array<string>;
			tag: string;
		}>;
		video_reference?: {
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			url: string;
			tag: string;
		};
	};
	'video.kreaVideoSwap': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		source_video: string;
		references: Array<string>;
		/** "seedance-2-5" (Standard, the default), "wan30" (Lite) or "minimax_h3max_recast" (Recast, people only). */
		model?: 'seedance-2-5' | 'wan30' | 'minimax_h3max_recast';
		/** Standard and Lite render at 480p, 720p or 1080p. Recast renders at 768p or 1080p, and takes 720p as 768p. */
		resolution?: '480p' | '720p' | '768p' | '1080p';
		/** Optional direction, such as which reference replaces whom. References are @Image1 to @Image4 in the order given. */
		prompt?: string;
	};
	'video.ltx2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		resolution?: '512p' | '768p';
		duration?: 5 | 8 | 10;
		seed?: number;
		generate_audio?: boolean;
	};
	'video.ltx23': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		duration?: 5 | 10 | 15 | 20;
		num_frames?: number;
		seed?: number;
		generate_audio?: boolean;
		end_image?: string | null;
		styles?: Array<{
			id: string;
			strength: number;
		}>;
	};
	'video.ltx25Fast': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		duration?: 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20;
		resolution?: '720p' | '1080p' | '1440p' | '4k';
		generate_audio?: boolean;
		camera_motion?:
			| 'dolly_in'
			| 'dolly_out'
			| 'dolly_left'
			| 'dolly_right'
			| 'jib_up'
			| 'jib_down'
			| 'static'
			| 'focus_shift';
		end_image?: string | null;
	};
	'video.ltx25Pro': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		duration?: 6 | 8 | 10;
		resolution?: '720p' | '1080p';
		generate_audio?: boolean;
		camera_motion?:
			| 'dolly_in'
			| 'dolly_out'
			| 'dolly_left'
			| 'dolly_right'
			| 'jib_up'
			| 'jib_down'
			| 'static'
			| 'focus_shift';
		end_image?: string | null;
	};
	'video.runwayGen45': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		aspect_ratio?:
			| '1280:720'
			| '720:1280'
			| '1104:832'
			| '832:1104'
			| '960:960'
			| '1584:672'
			| '672:1584';
		duration?: number;
		seed?: number;
	};
	'video.runwayGen4Video': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		aspect_ratio?: '1280:720' | '720:1280';
		duration?: 5 | 10;
		seed?: number;
	};
	'video.seedance10Pro': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		start_video?: string | null;
		aspect_ratio?: '1:1' | '16:9' | '9:16' | '4:3' | '3:4' | '21:9' | '9:21';
		end_image?: string | null;
		reference_images?: Array<string>;
		duration?: number;
		resolution?: '720p' | '1080p';
	};
	'video.seedance10ProFast': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		start_video?: string | null;
		aspect_ratio?: '1:1' | '16:9' | '9:16' | '4:3' | '3:4' | '21:9' | '9:21';
		duration?: number;
		resolution?: '480p' | '720p' | '1080p';
	};
	'video.seedance2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '4:3' | '1:1' | '3:4' | '9:16' | '21:9';
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_audios?: Array<string>;
		duration?: number;
		resolution?: '480p' | '720p' | '1080p' | '4k';
		seed?: number;
		/** Deprecated and ignored. Accepted until 2026-10-30T00:00:00Z, then rejected. Remove this field from requests. */
		generate_audio?: boolean;
		effects?: Array<{
			id: string;
			name: string;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			asset_url: string;
			asset_type: 'image' | 'video';
		}>;
		/** When true, upscales the completed Seedance 2 video to produce an output up to 8K. */
		upscale?: boolean;
		/** When true, rewrites the prompt for Seedance 2 using Krea prompt enhancement before video generation. */
		enhance_prompt?: boolean;
	};
	'video.seedance25': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '4:3' | '1:1' | '3:4' | '9:16' | '21:9';
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_audios?: Array<string>;
		duration?: number;
		resolution?: '480p' | '720p' | '1080p' | '4k';
		seed?: number;
		/** When true, generates synchronized audio with the video: dialogue written in double quotes, sound effects, and music. Set false for a silent video. Does not change the price. */
		generate_audio?: boolean;
		/** Container of the output video. mp4 (H.264, AAC audio) plays everywhere. mov (H.264 4:4:4, PCM audio) keeps more color detail for editing and compositing, but most browsers cannot play it. */
		output_format?: 'mp4' | 'mov';
		effects?: Array<{
			id: string;
			name: string;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			asset_url: string;
			asset_type: 'image' | 'video';
		}>;
		/** When true, rewrites the prompt for Seedance 2 using Krea prompt enhancement before video generation. */
		enhance_prompt?: boolean;
		/** When true, generates a fast 480p draft of the video instead of a full-quality one, billed at the 480p rate. Use it to validate scene structure, motion, and prompt intent cheaply. Once the draft job completes, render it at full quality by sending its job id as draft_job_id within 14 days. Any… */
		draft?: boolean;
		prompt?: string;
		/** Renders a completed draft at full quality: the job id of a Seedance 2.5 job submitted with draft: true in the last 14 days. The model regenerates the draft from its own prompt, references, seed, duration, and aspect ratio, so every other input is ignored except resolution, which is 4k when… */
		draft_job_id?: string;
	};
	'video.seedance25Flash': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '4:3' | '1:1' | '3:4' | '9:16' | '21:9';
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_audios?: Array<string>;
		duration?: number;
		resolution?: '480p' | '720p';
		seed?: number;
		/** When true, generates synchronized audio with the video: dialogue written in double quotes, sound effects, and music. Set false for a silent video. Does not change the price. */
		generate_audio?: boolean;
		/** Container of the output video. mp4 (H.264, AAC audio) plays everywhere. mov (H.264 4:4:4, PCM audio) keeps more color detail for editing and compositing, but most browsers cannot play it. */
		output_format?: 'mp4' | 'mov';
		effects?: Array<{
			id: string;
			name: string;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			asset_url: string;
			asset_type: 'image' | 'video';
		}>;
		/** When true, rewrites the prompt for Seedance 2 using Krea prompt enhancement before video generation. */
		enhance_prompt?: boolean;
	};
	'video.seedance2Fast': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '4:3' | '1:1' | '3:4' | '9:16' | '21:9';
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_audios?: Array<string>;
		duration?: number;
		resolution?: '480p' | '720p';
		seed?: number;
		/** Deprecated and ignored. Accepted until 2026-10-30T00:00:00Z, then rejected. Remove this field from requests. */
		generate_audio?: boolean;
		effects?: Array<{
			id: string;
			name: string;
			/** Can be an external URL, base64 data URI, or uploaded asset URL. */
			asset_url: string;
			asset_type: 'image' | 'video';
		}>;
		/** When true, upscales the completed Seedance 2 video to produce an output up to 8K. */
		upscale?: boolean;
		/** When true, rewrites the prompt for Seedance 2 using Krea prompt enhancement before video generation. */
		enhance_prompt?: boolean;
	};
	'video.seedance2Mini': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '4:3' | '1:1' | '3:4' | '9:16' | '21:9';
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_audios?: Array<string>;
		duration?: number;
		resolution?: '480p' | '720p';
		seed?: number;
		/** Deprecated and ignored. Accepted until 2026-10-30T00:00:00Z, then rejected. Remove this field from requests. */
		generate_audio?: boolean;
	};
	'video.veo31': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		duration?: 4 | 6 | 8;
		generate_audio?: boolean;
		resolution?: '720p' | '1080p' | '4K';
		end_image?: string | null;
		reference_images?: Array<string>;
	};
	'video.veo31Fast': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		duration?: 4 | 6 | 8;
		generate_audio?: boolean;
		resolution?: '720p' | '1080p' | '4K';
		end_image?: string | null;
		reference_images?: Array<string>;
	};
	'video.veo31Lite': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16';
		duration?: 4 | 6 | 8;
		resolution?: '720p' | '1080p';
		end_image?: string | null;
	};
	'video.viduQ3': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		start_image?: string;
		aspect_ratio?: '16:9' | '9:16';
		duration?: number;
		resolution?: '540p' | '720p' | '1080p';
		generate_audio?: boolean;
		seed?: number;
		movement_amplitude?: 'auto' | 'small' | 'medium' | 'large';
	};
	'video.wan22': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		width: number;
		height: number;
		aspect_ratio?: '16:9' | '9:16';
	};
	'video.wan25': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: '16:9' | '9:16' | '1:1';
		resolution?: '480p' | '720p' | '1080p';
		enable_prompt_expansion?: boolean;
		duration?: number;
		seed?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		audio_url?: string;
		generate_audio?: boolean;
	};
	'video.wan30': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: 'adaptive' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';
		resolution?: '480p' | '720p' | '1080p';
		duration?: number;
		seed?: number;
		generate_audio?: boolean;
		enable_prompt_expansion?: boolean;
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_audios?: Array<string>;
	};
	'video.wan30Prime': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		prompt: string;
		start_image?: string | null;
		aspect_ratio?: 'adaptive' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';
		resolution?: '480p' | '720p' | '1080p';
		duration?: number;
		seed?: number;
		generate_audio?: boolean;
		enable_prompt_expansion?: boolean;
		end_image?: string | null;
		reference_images?: Array<string>;
		reference_videos?: Array<string>;
		reference_video_seconds?: number;
		reference_audios?: Array<string>;
	};
	'videoEnhance.fluxVideoUpscale': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** 'precise' is a source-faithful upscale; 'creative' adds generated detail. Priced differently. */
		creativity?: 'precise' | 'creative';
		/** Output scaling factor (1.5 to 3). The source aspect ratio is preserved. */
		upscale_factor?: number;
		/** Optional description used to guide creative detail enhancement. */
		prompt?: string;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		video_url: string;
	};
	'videoEnhance.runwayRuby': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** HDR output format: hdr10 (HEVC Main 10 BT.2020+PQ .mp4), hlg (HEVC Main 10 BT.2020+HLG .mp4), or hdr_prores (BT.2020+PQ ProRes .mov). */
		output_format?: 'hdr10' | 'hlg' | 'hdr_prores';
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		video_url: string;
		/** ProRes profile, only valid with hdr_prores (defaults to 422 HQ). */
		prores_profile?: '422' | '4444' | '422 HQ';
	};
	'videoEnhance.seedvr2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Target output width in pixels (max 3840). Must upscale the source. Omit both dimensions for 2x, capped at 3840x2160. */
		target_width?: number;
		/** Target output height in pixels. Used only when target_width is omitted; effective output is capped at 2160 high. Must upscale the source. Omit both dimensions for 2x, capped at 3840x2160. */
		target_height?: number;
		/** Denoising strength applied during restoration (0 to 1). */
		noise_scale?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		video_url: string;
	};
	'videoEnhance.topazAstra2': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Output width in pixels. Defaults to the source width; output is scaled proportionally to at least 1920x1080 pixels in area. */
		target_width?: number;
		/** Output height in pixels. Defaults to the source height; output is scaled proportionally to at least 1920x1080 pixels in area. */
		target_height?: number;
		/** Crop the video to fill the target dimensions instead of preserving the source aspect ratio. */
		crop_to_fit?: boolean;
		/** How much creative detail Astra 2 adds while enhancing. */
		creativity?: 'low' | 'middle' | 'high';
		/** Sharpening strength (0 to 1). */
		sharp?: number;
		/** Realism strength (0 to 1); higher pushes toward photoreal detail. */
		realism?: number;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		video_url: string;
		/** Optional prompt guiding the enhancement. */
		prompt?: string;
		/** Interpolate extra frames to raise the output frame rate. */
		frame_interpolation?: boolean;
		/** Target output frame rate (frame interpolation only). */
		frame_interpolation_fps?: number;
		/** Frame interpolation model. */
		frame_interpolation_model?: 'apo-8' | 'apf-2' | 'chr-2' | 'chf-3';
		/** Slow-motion factor, 1 keeps the original speed (frame interpolation only). */
		frame_interpolation_slowmo?: number;
		/** Detect and drop duplicate frames before interpolating. */
		frame_interpolation_fix_duplicate_frames?: boolean;
		/** Sensitivity of duplicate-frame detection (only when fix duplicate frames is on). */
		frame_interpolation_duplicate_sensitivity?: number;
		/** Output encoder profile: codec, container, and bit depth. */
		video_output_preset?:
			| 'h264-high'
			| 'h265-main'
			| 'h265-main10'
			| 'prores-422-proxy'
			| 'prores-422-lt'
			| 'prores-422-std'
			| 'prores-422-hq'
			| 'av1-8-bit'
			| 'av1-10-bit'
			| 'vp9-good'
			| 'vp9-best';
	};
	'videoEnhance.topazHyperion': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Output width in pixels. Defaults to the source video width. */
		target_width?: number;
		/** Output height in pixels. Defaults to the source video height. */
		target_height?: number;
		/** Crop the video to fill the target dimensions instead of preserving the source aspect ratio. */
		crop_to_fit?: boolean;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		video_url: string;
		/** Interpolate extra frames to raise the output frame rate. */
		frame_interpolation?: boolean;
		/** Target output frame rate (frame interpolation only). */
		frame_interpolation_fps?: number;
		/** Frame interpolation model. */
		frame_interpolation_model?: 'apo-8' | 'apf-2' | 'chr-2' | 'chf-3';
		/** Slow-motion factor, 1 keeps the original speed (frame interpolation only). */
		frame_interpolation_slowmo?: number;
		/** Detect and drop duplicate frames before interpolating. */
		frame_interpolation_fix_duplicate_frames?: boolean;
		/** Sensitivity of duplicate-frame detection (only when fix duplicate frames is on). */
		frame_interpolation_duplicate_sensitivity?: number;
		/** Output encoder profile: codec, container, and bit depth. HDR output requires a 10-bit profile. */
		video_output_preset?:
			| 'h264-high'
			| 'h265-main'
			| 'h265-main10'
			| 'prores-422-proxy'
			| 'prores-422-lt'
			| 'prores-422-std'
			| 'prores-422-hq'
			| 'av1-8-bit'
			| 'av1-10-bit'
			| 'vp9-good'
			| 'vp9-best';
	};
	'videoEnhance.topazStarlightFast3': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Output width in pixels. Defaults to the source width; output is scaled proportionally to at least 1920x1080 pixels in area. */
		target_width?: number;
		/** Output height in pixels. Defaults to the source height; output is scaled proportionally to at least 1920x1080 pixels in area. */
		target_height?: number;
		/** Crop the video to fill the target dimensions instead of preserving the source aspect ratio. */
		crop_to_fit?: boolean;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		video_url: string;
		/** Interpolate extra frames to raise the output frame rate. */
		frame_interpolation?: boolean;
		/** Target output frame rate (frame interpolation only). */
		frame_interpolation_fps?: number;
		/** Frame interpolation model. */
		frame_interpolation_model?: 'apo-8' | 'apf-2' | 'chr-2' | 'chf-3';
		/** Slow-motion factor, 1 keeps the original speed (frame interpolation only). */
		frame_interpolation_slowmo?: number;
		/** Detect and drop duplicate frames before interpolating. */
		frame_interpolation_fix_duplicate_frames?: boolean;
		/** Sensitivity of duplicate-frame detection (only when fix duplicate frames is on). */
		frame_interpolation_duplicate_sensitivity?: number;
		/** Output encoder profile: codec, container, and bit depth. */
		video_output_preset?:
			| 'h264-high'
			| 'h265-main'
			| 'h265-main10'
			| 'prores-422-proxy'
			| 'prores-422-lt'
			| 'prores-422-std'
			| 'prores-422-hq'
			| 'av1-8-bit'
			| 'av1-10-bit'
			| 'vp9-good'
			| 'vp9-best';
	};
	'videoEnhance.topazStarlightPrecise25': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Output width in pixels. Defaults to the source video width. */
		target_width?: number;
		/** Output height in pixels. Defaults to the source video height. */
		target_height?: number;
		/** Crop the video to fill the target dimensions instead of preserving the source aspect ratio. */
		crop_to_fit?: boolean;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		video_url: string;
		/** Interpolate extra frames to raise the output frame rate. */
		frame_interpolation?: boolean;
		/** Target output frame rate (frame interpolation only). */
		frame_interpolation_fps?: number;
		/** Frame interpolation model. */
		frame_interpolation_model?: 'apo-8' | 'apf-2' | 'chr-2' | 'chf-3';
		/** Slow-motion factor, 1 keeps the original speed (frame interpolation only). */
		frame_interpolation_slowmo?: number;
		/** Detect and drop duplicate frames before interpolating. */
		frame_interpolation_fix_duplicate_frames?: boolean;
		/** Sensitivity of duplicate-frame detection (only when fix duplicate frames is on). */
		frame_interpolation_duplicate_sensitivity?: number;
		/** Output encoder profile: codec, container, and bit depth. */
		video_output_preset?:
			| 'h264-high'
			| 'h265-main'
			| 'h265-main10'
			| 'prores-422-proxy'
			| 'prores-422-lt'
			| 'prores-422-std'
			| 'prores-422-hq'
			| 'av1-8-bit'
			| 'av1-10-bit'
			| 'vp9-good'
			| 'vp9-best';
	};
	'videoEnhance.topazVideoUpscale': {
		/** URL to receive a POST request when the job completes. The webhook will receive the job data including results. Deliveries are signed with Ed25519 (EdDSA); verify them with the keys at https://api.krea.ai/.well-known/jwks.json (see X-Krea-Webhook-* headers). Treat requests without these headers… */
		webhookUrl?: string;
		/** Output width in pixels. Defaults to the source video width. */
		target_width?: number;
		/** Output height in pixels. Defaults to the source video height. */
		target_height?: number;
		/** Crop the video to fill the target dimensions instead of preserving the source aspect ratio. */
		crop_to_fit?: boolean;
		/** Can be an external URL, base64 data URI, or uploaded asset URL. */
		video_url: string;
		/** Run the Topaz enhancement (upscaling / cleanup) pass. */
		enhancement?: boolean;
		/** Whether the source is progressive, interlaced, or mixed. */
		enhancement_video_type?:
			| 'Progressive'
			| 'Interlaced'
			| 'ProgressiveInterlaced';
		/** Enhancement AI model. Valid options depend on the video type (Progressive — Artemis, Gaia, Iris, Nyx, Proteus, Rhea, Theia; Interlaced — Dione DV, Dione TV, Dione Dehalo, Iris LQ, Iris MQ, Proteus; Progressive + Interlaced — Dione Robust, Dione Robust Dehalo, Iris LQ, Iris MQ, Proteus). */
		enhancement_model?:
			| 'aaa-9'
			| 'ahq-12'
			| 'alq-13'
			| 'alqs-2'
			| 'amq-13'
			| 'amqs-2'
			| 'ddv-3'
			| 'dtd-4'
			| 'dtds-2'
			| 'dtv-4'
			| 'dtvs-2'
			| 'gcg-5'
			| 'ghq-5'
			| 'iris-2'
			| 'iris-3'
			| 'nxf-1'
			| 'nyx-3'
			| 'prob-4'
			| 'rhea-1'
			| 'sl-1'
			| 'thd-3'
			| 'thf-4'
			| 'thm-2';
		/** Focus correction strength applied to blurry footage. */
		enhancement_focus_fix?: 'None' | 'Normal' | 'Strong';
		/** `Auto` lets the AI pick settings; `Manual` uses the sliders below. */
		enhancement_parameters?: 'Auto' | 'Manual';
		/** Revert compression artifacts (Manual only). */
		enhancement_compression?: number;
		/** Recover original detail (Manual only). */
		enhancement_recover_details?: number;
		/** Sharpen amount (Manual only). */
		enhancement_sharpen?: number;
		/** Noise reduction (Manual only). */
		enhancement_reduce_noise?: number;
		/** Halo reduction (Manual only). */
		enhancement_reduce_halo?: number;
		/** Anti-alias / deblur strength (Manual only). */
		enhancement_preblur?: number;
		/** Interpolate extra frames to raise the output frame rate. */
		frame_interpolation?: boolean;
		/** Target output frame rate (frame interpolation only). */
		frame_interpolation_fps?: number;
		/** Frame interpolation model. */
		frame_interpolation_model?: 'apo-8' | 'apf-2' | 'chr-2' | 'chf-3';
		/** Slow-motion factor, 1 keeps the original speed (frame interpolation only). */
		frame_interpolation_slowmo?: number;
		/** Detect and drop duplicate frames before interpolating. */
		frame_interpolation_fix_duplicate_frames?: boolean;
		/** Sensitivity of duplicate-frame detection (only when fix duplicate frames is on). */
		frame_interpolation_duplicate_sensitivity?: number;
		/** Add artificial film grain. */
		grain?: boolean;
		/** Film grain strength (grain only). */
		grain_strength?: number;
		/** Film grain particle size (grain only). */
		grain_size?: number;
		/** Output encoder profile: codec, container, and bit depth. */
		video_output_preset?:
			| 'h264-high'
			| 'h265-main'
			| 'h265-main10'
			| 'prores-422-proxy'
			| 'prores-422-lt'
			| 'prores-422-std'
			| 'prores-422-hq'
			| 'av1-8-bit'
			| 'av1-10-bit'
			| 'vp9-good'
			| 'vp9-best';
	};
};

export type KreaOperationOutputs = {
	'agent.getSession': {
		sessionId?: string | null;
		threadId?: string | null;
		runId?: string | null;
		status?: string | null;
		/** True once status is completed, failed, or cancelled */
		finished?: boolean | null;
		/** Latest assistant message text */
		text?: string | null;
		/** Media the session produced — the deliverables the agent presented, plus its other generations while a turn is running. Order is not significant. Each item is {jobId, mediaKind?} for a generation (fetch it with get_job), {url} for rehosted media, or {uri, name, mimeType} for a Krea file (read it… */
		media?: Array<{
			jobId?: string | null;
			mediaKind?: string | null;
			url?: string | null;
			uri?: string | null;
			name?: string | null;
			mimeType?: string | null;
		}> | null;
		error?: string | null;
		/** The session in the Krea app */
		url?: string | null;
	};
	'agent.listCustomAgents': {
		customAgents?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			imageUrl?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'agent.sendMessage': {
		sessionId?: string | null;
		threadId?: string | null;
		runId?: string | null;
		status?: string | null;
		url?: string | null;
		/** The pinned LLM this turn runs on, or null when Auto picks it */
		model?: string | null;
		/** The effort this turn runs at */
		effort?: string | null;
	};
	'agent.waitForSession': {
		sessionId?: string | null;
		threadId?: string | null;
		runId?: string | null;
		status?: string | null;
		/** True once status is completed, failed, or cancelled */
		finished?: boolean | null;
		/** Latest assistant message text */
		text?: string | null;
		/** Media the session produced — the deliverables the agent presented, plus its other generations while a turn is running. Order is not significant. Each item is {jobId, mediaKind?} for a generation (fetch it with get_job), {url} for rehosted media, or {uri, name, mimeType} for a Krea file (read it… */
		media?: Array<{
			jobId?: string | null;
			mediaKind?: string | null;
			url?: string | null;
			uri?: string | null;
			name?: string | null;
			mimeType?: string | null;
		}> | null;
		error?: string | null;
		/** The session in the Krea app */
		url?: string | null;
		timedOut?: boolean | null;
	};
	'assets.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'assets.get': {
		id?: string | null;
		image_url?: string | null;
		uploaded_at?: string | null;
		width?: number | null;
		height?: number | null;
		size_bytes?: number | null;
		mime_type?: string | null;
		description?: string | null;
	};
	'assets.list': {
		items?: Array<{
			id?: string | null;
			image_url?: string | null;
			uploaded_at?: string | null;
			width?: number | null;
			height?: number | null;
			size_bytes?: number | null;
			mime_type?: string | null;
			description?: string | null;
		}> | null;
		next_cursor?: string | null;
	};
	'assets.upload': {
		id?: string | null;
		image_url?: string | null;
		uploaded_at?: string | null;
		width?: number | null;
		height?: number | null;
		size_bytes?: number | null;
		mime_type?: string | null;
		description?: string | null;
	};
	'audio.elevenlabsMusic': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'audio.elevenlabsMusic2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'audio.elevenlabsMusic25': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'audio.elevenlabsScribe2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'audio.elevenlabsScribe3': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'audio.elevenlabsSoundEffects2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'audio.elevenlabsTts': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'audio.seedAudio10': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'audio.seedAudio15': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'audio.seedTts30': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'botChats.addMembers': {
		chat_id?: string | null;
		title?: string | null;
		kind?: string | null;
		lead_bot_id?: string | null;
		bots?: Array<{
			id?: string | null;
			name?: string | null;
			/** What it does, in a few words. */
			role?: string | null;
			description?: string | null;
			/** Its body color as a hex string. */
			color?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			is_owner?: boolean | null;
			/** Shared with everyone in the workspace. */
			shared?: boolean | null;
			status?: string | null;
		}> | null;
		people?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
		url?: string | null;
	};
	'botChats.answerQuestion': {
		chat_id?: string | null;
		title?: string | null;
		/** The message just sent. Null when a chat was opened without one. */
		message_id?: number | null;
		/** Pass to botChats.readMessages. */
		cursor?: string | null;
		bots?: Array<{
			id?: string | null;
			name?: string | null;
			/** What it does, in a few words. */
			role?: string | null;
			description?: string | null;
			/** Its body color as a hex string. */
			color?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			is_owner?: boolean | null;
			/** Shared with everyone in the workspace. */
			shared?: boolean | null;
			status?: string | null;
		}> | null;
		url?: string | null;
	};
	'botChats.delete': {
		chat_id?: string | null;
		deleted?: boolean | null;
	};
	'botChats.get': {
		chat_id?: string | null;
		title?: string | null;
		kind?: string | null;
		lead_bot_id?: string | null;
		bots?: Array<{
			id?: string | null;
			name?: string | null;
			/** What it does, in a few words. */
			role?: string | null;
			description?: string | null;
			/** Its body color as a hex string. */
			color?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			is_owner?: boolean | null;
			/** Shared with everyone in the workspace. */
			shared?: boolean | null;
			status?: string | null;
		}> | null;
		people?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
		/** Oldest first. */
		messages?: Array<{
			/** Its position in the chat. Later messages are higher. */
			id?: number | null;
			created_at?: string | null;
			author?: {
				kind?: string | null;
				id?: string | null;
				name?: string | null;
			} | null;
			/** Where a message not written in Krea came from, such as `API`. */
			via?: string | null;
			text?: string | null;
			attachments?: Array<{
				/** Absolute. Krea files come as a signed link. */
				url?: string | null;
				uri?: string | null;
				name?: string | null;
				mime_type?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
		}> | null;
		/** Pass as `before` for older messages. Null at the start of the chat. */
		before?: number | null;
		cursor?: string | null;
		url?: string | null;
	};
	'botChats.list': {
		chats?: Array<{
			id?: string | null;
			kind?: string | null;
			title?: string | null;
			lead_bot_id?: string | null;
			bots?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			people?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			last_message?: {
				id?: number | null;
				text?: string | null;
				author?: {
					kind?: string | null;
					id?: string | null;
				} | null;
				created_at?: string | null;
			} | null;
			working_bot_ids?: Array<string> | null;
			unread?: number | null;
			url?: string | null;
		}> | null;
	};
	'botChats.readMessages': {
		chat_id?: string | null;
		title?: string | null;
		/** `working` while a bot is mid-turn, `needs_input` when a bot waits on `question`, then `done`, `failed` or `stopped`. */
		status?: string | null;
		/** True once status is done, failed or stopped. */
		finished?: boolean | null;
		bots?: Array<{
			id?: string | null;
			name?: string | null;
			/** What it does, in a few words. */
			role?: string | null;
			description?: string | null;
			/** Its body color as a hex string. */
			color?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			is_owner?: boolean | null;
			/** Shared with everyone in the workspace. */
			shared?: boolean | null;
			status?: string | null;
		}> | null;
		working?: Array<{
			bot_id?: string | null;
			run_id?: string | null;
			started_at?: string | null;
			headline?: string | null;
			eta_minutes?: number | null;
		}> | null;
		/** New steps of the working bots' turns. */
		progress?: Array<string> | null;
		/** New visible messages since `cursor`, oldest first. */
		messages?: Array<{
			/** Its position in the chat. Later messages are higher. */
			id?: number | null;
			created_at?: string | null;
			author?: {
				kind?: string | null;
				id?: string | null;
				name?: string | null;
			} | null;
			/** Where a message not written in Krea came from, such as `API`. */
			via?: string | null;
			text?: string | null;
			attachments?: Array<{
				/** Absolute. Krea files come as a signed link. */
				url?: string | null;
				uri?: string | null;
				name?: string | null;
				mime_type?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
		}> | null;
		/** The bots' new message text, joined. */
		text?: string | null;
		/** Images, video and audio the bots posted since `cursor`. */
		media?: Array<{
			/** Absolute. Krea files come as a signed link. */
			url?: string | null;
			uri?: string | null;
			name?: string | null;
			mime_type?: string | null;
			width?: number | null;
			height?: number | null;
		}> | null;
		files?: Array<{
			/** Absolute. Krea files come as a signed link. */
			url?: string | null;
			uri?: string | null;
			name?: string | null;
			mime_type?: string | null;
			width?: number | null;
			height?: number | null;
		}> | null;
		question?: {
			id?: string | null;
			bot_id?: string | null;
			kind?: string | null;
			text?: string | null;
			/** Answers to offer. Empty for free text. */
			options?: Array<string> | null;
			/** False for requests only the chat in Krea can answer. Open the chat's `url`. */
			answerable?: boolean | null;
		} | null;
		/** Present when status is failed. `out_of_compute`, `bot_usage_limit` and `chat_usage_limit` are billing holds, not faults. */
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
		/** Bots held in this chat because the workspace ran out of compute units. Add units, then call `retry` or send a message. */
		out_of_compute_bot_ids?: Array<string> | null;
		/** True when `wait` ran out while a bot was still working, or more is unread than one response carries. Read again with `cursor`. */
		timed_out?: boolean | null;
		cursor?: string | null;
		url?: string | null;
	};
	'botChats.removeBot': {
		chat_id?: string | null;
		removed?: {
			kind?: string | null;
			id?: string | null;
		} | null;
		/** True when the caller took themselves out of the chat. */
		left?: boolean | null;
	};
	'botChats.removeMember': {
		chat_id?: string | null;
		removed?: {
			kind?: string | null;
			id?: string | null;
		} | null;
		/** True when the caller took themselves out of the chat. */
		left?: boolean | null;
	};
	'botChats.retry': {
		retried?: boolean | null;
		out_of_compute?: boolean | null;
	};
	'botChats.sendMessage': {
		chat_id?: string | null;
		title?: string | null;
		/** The message just sent. Null when a chat was opened without one. */
		message_id?: number | null;
		/** Pass to botChats.readMessages. */
		cursor?: string | null;
		bots?: Array<{
			id?: string | null;
			name?: string | null;
			/** What it does, in a few words. */
			role?: string | null;
			description?: string | null;
			/** Its body color as a hex string. */
			color?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			is_owner?: boolean | null;
			/** Shared with everyone in the workspace. */
			shared?: boolean | null;
			status?: string | null;
		}> | null;
		url?: string | null;
	};
	'botChats.start': {
		chat_id?: string | null;
		title?: string | null;
		/** The message just sent. Null when a chat was opened without one. */
		message_id?: number | null;
		/** Pass to botChats.readMessages. */
		cursor?: string | null;
		bots?: Array<{
			id?: string | null;
			name?: string | null;
			/** What it does, in a few words. */
			role?: string | null;
			description?: string | null;
			/** Its body color as a hex string. */
			color?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			is_owner?: boolean | null;
			/** Shared with everyone in the workspace. */
			shared?: boolean | null;
			status?: string | null;
		}> | null;
		url?: string | null;
	};
	'botChats.stop': {
		chat_id?: string | null;
		title?: string | null;
		/** `working` while a bot is mid-turn, `needs_input` when a bot waits on `question`, then `done`, `failed` or `stopped`. */
		status?: string | null;
		/** True once status is done, failed or stopped. */
		finished?: boolean | null;
		bots?: Array<{
			id?: string | null;
			name?: string | null;
			/** What it does, in a few words. */
			role?: string | null;
			description?: string | null;
			/** Its body color as a hex string. */
			color?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			is_owner?: boolean | null;
			/** Shared with everyone in the workspace. */
			shared?: boolean | null;
			status?: string | null;
		}> | null;
		working?: Array<{
			bot_id?: string | null;
			run_id?: string | null;
			started_at?: string | null;
			headline?: string | null;
			eta_minutes?: number | null;
		}> | null;
		/** New steps of the working bots' turns. */
		progress?: Array<string> | null;
		/** New visible messages since `cursor`, oldest first. */
		messages?: Array<{
			/** Its position in the chat. Later messages are higher. */
			id?: number | null;
			created_at?: string | null;
			author?: {
				kind?: string | null;
				id?: string | null;
				name?: string | null;
			} | null;
			/** Where a message not written in Krea came from, such as `API`. */
			via?: string | null;
			text?: string | null;
			attachments?: Array<{
				/** Absolute. Krea files come as a signed link. */
				url?: string | null;
				uri?: string | null;
				name?: string | null;
				mime_type?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
		}> | null;
		/** The bots' new message text, joined. */
		text?: string | null;
		/** Images, video and audio the bots posted since `cursor`. */
		media?: Array<{
			/** Absolute. Krea files come as a signed link. */
			url?: string | null;
			uri?: string | null;
			name?: string | null;
			mime_type?: string | null;
			width?: number | null;
			height?: number | null;
		}> | null;
		files?: Array<{
			/** Absolute. Krea files come as a signed link. */
			url?: string | null;
			uri?: string | null;
			name?: string | null;
			mime_type?: string | null;
			width?: number | null;
			height?: number | null;
		}> | null;
		question?: {
			id?: string | null;
			bot_id?: string | null;
			kind?: string | null;
			text?: string | null;
			/** Answers to offer. Empty for free text. */
			options?: Array<string> | null;
			/** False for requests only the chat in Krea can answer. Open the chat's `url`. */
			answerable?: boolean | null;
		} | null;
		/** Present when status is failed. `out_of_compute`, `bot_usage_limit` and `chat_usage_limit` are billing holds, not faults. */
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
		/** Bots held in this chat because the workspace ran out of compute units. Add units, then call `retry` or send a message. */
		out_of_compute_bot_ids?: Array<string> | null;
		/** True when `wait` ran out while a bot was still working, or more is unread than one response carries. Read again with `cursor`. */
		timed_out?: boolean | null;
		cursor?: string | null;
		url?: string | null;
	};
	'bots.get': {
		bot?: {
			id?: string | null;
			name?: string | null;
			/** What it does, in a few words. */
			role?: string | null;
			description?: string | null;
			/** Its body color as a hex string. */
			color?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			is_owner?: boolean | null;
			/** Shared with everyone in the workspace. */
			shared?: boolean | null;
			status?: string | null;
		} | null;
	};
	'bots.list': {
		bots?: Array<{
			id?: string | null;
			name?: string | null;
			/** What it does, in a few words. */
			role?: string | null;
			description?: string | null;
			/** Its body color as a hex string. */
			color?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			is_owner?: boolean | null;
			/** Shared with everyone in the workspace. */
			shared?: boolean | null;
			status?: string | null;
		}> | null;
	};
	'image.birefnetRemoveBackground': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.flux11Pro': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.flux11ProUltra': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.flux1Dev': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.flux1KontextDev': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.flux31Image': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.flux31ImageFast': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.gptImage2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.gptImage25Flare': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.gptImage25Sunburst': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.gptImage26Flare': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.gptImage26Sunburst': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.grokImagine2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.grokImagine2Edit': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.ideogram3': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.ideogram45': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.ideogram45Precise': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.ideogram46': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.ideogram46Precise': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.kling4Image': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.krea2Large': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.krea2Medium': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.krea2MediumTurbo': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.krea3': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.lumaUni1': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.museImage': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.nanoBanana': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.nanoBanana2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.nanoBanana21': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.nanoBanana3': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.nanoBananaFlashLite': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.nanoBananaPro': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.photoroomRemoveBackground': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.qwen2512': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.qwenImage21': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.qwenImage3': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.recraftV41Flash': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.recraftV41Flash2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.runwayGen4Image': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.seededit': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.seedream4': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.seedream5Lite': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.seedream5Pro': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'image.zImage': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'imageEnhance.krea': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'imageEnhance.kreaLegacy': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'imageEnhance.magnificCreative': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'imageEnhance.magnificPrecise': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'imageEnhance.topazBloom': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'imageEnhance.topazBloom2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'imageEnhance.topazGenerative': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'imageEnhance.topazStandard': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'jobs.delete': {
		/** Krea accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.get': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: string | null;
		result?: {
			urls?:
				| (
						| Array<string>
						| Array<{
								type?: string | null;
								url?: string | null;
						  }>
						| Record<string, string>
				  )
				| null;
			style_id?: string | null;
			/** LTX Alpha Gen only: the cutout as a ProRes 4444 .mov with straight alpha. `urls` holds the grayscale matte MP4. */
			cutout_url?: string | null;
			/** Layer decomposition jobs only: the base image (z_index 0) and each separated layer, in stacking order. */
			layers?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
				z_index?: number | null;
				name?: string | null;
				description?: string | null;
				/** [x_min, y_min, x_max, y_max] in base-image pixels */
				bounding_box?: Array<KreaJsonValue> | null;
				/** Rich-text OCR of a standardized text layer, when requested */
				text_recognition?: KreaJsonValue | null;
			}> | null;
			/** Speech-to-text jobs only: the transcript with the timing of every word. */
			transcription?: {
				text?: string | null;
				/** Detected language, such as `eng`. */
				language_code?: string | null;
				language_probability?: number | null;
				words?: Array<{
					text?: string | null;
					/** Seconds from the start of the media. */
					start?: number | null;
					/** Seconds from the start of the media. */
					end?: number | null;
					type?: string | null;
					/** Present when the request set `diarize`. */
					speaker_id?: string | null;
					/** Log probability of the word, at most 0. */
					logprob?: number | null;
				}> | null;
			} | null;
		} | null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'jobs.list': {
		items?: Array<{
			job_id?: string | null;
			status?: string | null;
			created_at?: string | null;
			completed_at?: string | null;
			result?: {
				urls?:
					| (
							| Array<string>
							| Array<{
									type?: string | null;
									url?: string | null;
							  }>
							| Record<string, string>
					  )
					| null;
				style_id?: string | null;
				/** LTX Alpha Gen only: the cutout as a ProRes 4444 .mov with straight alpha. `urls` holds the grayscale matte MP4. */
				cutout_url?: string | null;
				/** Layer decomposition jobs only: the base image (z_index 0) and each separated layer, in stacking order. */
				layers?: Array<{
					url?: string | null;
					width?: number | null;
					height?: number | null;
					z_index?: number | null;
					name?: string | null;
					description?: string | null;
					/** [x_min, y_min, x_max, y_max] in base-image pixels */
					bounding_box?: Array<KreaJsonValue> | null;
					/** Rich-text OCR of a standardized text layer, when requested */
					text_recognition?: KreaJsonValue | null;
				}> | null;
				/** Speech-to-text jobs only: the transcript with the timing of every word. */
				transcription?: {
					text?: string | null;
					/** Detected language, such as `eng`. */
					language_code?: string | null;
					language_probability?: number | null;
					words?: Array<{
						text?: string | null;
						/** Seconds from the start of the media. */
						start?: number | null;
						/** Seconds from the start of the media. */
						end?: number | null;
						type?: string | null;
						/** Present when the request set `diarize`. */
						speaker_id?: string | null;
						/** Log probability of the word, at most 0. */
						logprob?: number | null;
					}> | null;
				} | null;
			} | null;
			error?: {
				/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
				code?: string | null;
				message?: string | null;
				/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
				param?: string | null;
			} | null;
			progress?: number | null;
			/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
			export_progress?: {
				phase?: string | null;
				done?: number | null;
				total?: number | null;
			} | null;
			prompt?: string | null;
			model?: string | null;
		}> | null;
		next_cursor?: string | null;
	};
	'nodeApps.execute': Array<{
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: string | null;
		result?: {
			urls?:
				| (
						| Array<string>
						| Array<{
								type?: string | null;
								url?: string | null;
						  }>
						| Record<string, string>
				  )
				| null;
			style_id?: string | null;
			/** LTX Alpha Gen only: the cutout as a ProRes 4444 .mov with straight alpha. `urls` holds the grayscale matte MP4. */
			cutout_url?: string | null;
			/** Layer decomposition jobs only: the base image (z_index 0) and each separated layer, in stacking order. */
			layers?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
				z_index?: number | null;
				name?: string | null;
				description?: string | null;
				/** [x_min, y_min, x_max, y_max] in base-image pixels */
				bounding_box?: Array<KreaJsonValue> | null;
				/** Rich-text OCR of a standardized text layer, when requested */
				text_recognition?: KreaJsonValue | null;
			}> | null;
			/** Speech-to-text jobs only: the transcript with the timing of every word. */
			transcription?: {
				text?: string | null;
				/** Detected language, such as `eng`. */
				language_code?: string | null;
				language_probability?: number | null;
				words?: Array<{
					text?: string | null;
					/** Seconds from the start of the media. */
					start?: number | null;
					/** Seconds from the start of the media. */
					end?: number | null;
					type?: string | null;
					/** Present when the request set `diarize`. */
					speaker_id?: string | null;
					/** Log probability of the word, at most 0. */
					logprob?: number | null;
				}> | null;
			} | null;
		} | null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	}>;
	'nodeApps.getVersion': {
		/** Unique identifier for the node app */
		id?: string | null;
		/** ID of the node app author */
		author_id?: string | null;
		/** ID of the workspace that owns the node app */
		workspace_id?: string | null;
		/** Name of the node app */
		name?: string | null;
		/** URL-friendly identifier for the node app */
		slug?: string | null;
		/** Description of the node app */
		description?: string | null;
		/** Visibility scope: "public", "user", or "workspace" */
		scope?: string | null;
		/** Creation timestamp */
		created_at?: string | null;
		/** Last update timestamp */
		updated_at?: string | null;
		/** Selected node app version number */
		version?: number | null;
		/** Creation timestamp of this version */
		version_created_at?: string | null;
		/** Username of the node app creator */
		username?: string | null;
		/** Example output URLs */
		example_outputs?: Array<string> | null;
		/** OpenAPI 3.1 JSON Schema for input parameters */
		input_openapi_schema?: {
			type?: string | null;
			properties?: Record<
				string,
				{
					type?: string | null;
				}
			> | null;
			required?: Array<string> | null;
		} | null;
		/** OpenAPI 3.1 JSON Schema for output values */
		output_openapi_schema?: {
			type?: string | null;
			properties?: Record<
				string,
				{
					type?: string | null;
				}
			> | null;
			required?: Array<string> | null;
		} | null;
		/** Node app version ID to pass to nodeApps.execute */
		node_app_version_id?: string | null;
	};
	'nodeApps.list': {
		items?: Array<{
			/** Unique identifier for the node app */
			id?: string | null;
			/** ID of the node app author */
			author_id?: string | null;
			/** ID of the workspace that owns the node app */
			workspace_id?: string | null;
			/** Name of the node app */
			name?: string | null;
			/** URL-friendly identifier for the node app */
			slug?: string | null;
			/** Description of the node app */
			description?: string | null;
			/** Visibility scope: "public", "user", or "workspace" */
			scope?: string | null;
			/** Creation timestamp */
			created_at?: string | null;
			/** Last update timestamp */
			updated_at?: string | null;
			/** Selected node app version number */
			version?: number | null;
			/** Creation timestamp of this version */
			version_created_at?: string | null;
			/** Username of the node app creator */
			username?: string | null;
			/** Example output URLs */
			example_outputs?: Array<string> | null;
			/** OpenAPI 3.1 JSON Schema for input parameters */
			input_openapi_schema?: {
				type?: string | null;
				properties?: Record<
					string,
					{
						type?: string | null;
					}
				> | null;
				required?: Array<string> | null;
			} | null;
			/** OpenAPI 3.1 JSON Schema for output values */
			output_openapi_schema?: {
				type?: string | null;
				properties?: Record<
					string,
					{
						type?: string | null;
					}
				> | null;
				required?: Array<string> | null;
			} | null;
			/** Node app version ID to pass to nodeApps.execute */
			node_app_version_id?: string | null;
		}> | null;
		next_cursor?: string | null;
	};
	'nodeApps.listVersions': {
		items?: Array<{
			/** Unique identifier for the node app */
			id?: string | null;
			/** ID of the node app author */
			author_id?: string | null;
			/** ID of the workspace that owns the node app */
			workspace_id?: string | null;
			/** Name of the node app */
			name?: string | null;
			/** URL-friendly identifier for the node app */
			slug?: string | null;
			/** Description of the node app */
			description?: string | null;
			/** Visibility scope: "public", "user", or "workspace" */
			scope?: string | null;
			/** Creation timestamp */
			created_at?: string | null;
			/** Last update timestamp */
			updated_at?: string | null;
			/** Selected node app version number */
			version?: number | null;
			/** Creation timestamp of this version */
			version_created_at?: string | null;
			/** Username of the node app creator */
			username?: string | null;
			/** Example output URLs */
			example_outputs?: Array<string> | null;
			/** OpenAPI 3.1 JSON Schema for input parameters */
			input_openapi_schema?: {
				type?: string | null;
				properties?: Record<
					string,
					{
						type?: string | null;
					}
				> | null;
				required?: Array<string> | null;
			} | null;
			/** OpenAPI 3.1 JSON Schema for output values */
			output_openapi_schema?: {
				type?: string | null;
				properties?: Record<
					string,
					{
						type?: string | null;
					}
				> | null;
				required?: Array<string> | null;
			} | null;
			/** Node app version ID to pass to nodeApps.execute */
			node_app_version_id?: string | null;
		}> | null;
		next_cursor?: string | null;
	};
	'styles.get': {
		/** Unique identifier for the style */
		id?: string | null;
		/** Name of the style */
		title?: string | null;
		/** Portrait-oriented preview URLs */
		urls?: Array<string> | null;
		/** Whether the style is publicly visible */
		public?: boolean | null;
		/** Cover image URL */
		cover_url?: string | null;
		/** Suggested prompt for using this style */
		prompt?: string | null;
		/** Compatible model names (e.g., flux_dev, wan) */
		models?: Array<string> | null;
		/** Style creator info (null for Krea-official styles) */
		owner?: {
			id?: string | null;
			name?: string | null;
			avatar_url?: string | null;
		} | null;
		/** Number of likes */
		like_count?: number | null;
		/** Creation timestamp */
		created_at?: string | null;
	};
	'styles.getShareLink': {
		/** Shareable URL for the style */
		share_link?: string | null;
		/** Whether the share link is new */
		is_new?: boolean | null;
	};
	'styles.list': {
		items?: Array<{
			/** Unique identifier for the style */
			id?: string | null;
			/** Name of the style */
			title?: string | null;
			/** Portrait-oriented preview URLs */
			urls?: Array<string> | null;
			/** Whether the style is publicly visible */
			public?: boolean | null;
			/** Cover image URL */
			cover_url?: string | null;
			/** Suggested prompt for using this style */
			prompt?: string | null;
			/** Compatible model names (e.g., flux_dev, wan) */
			models?: Array<string> | null;
			/** Style creator info (null for Krea-official styles) */
			owner?: {
				id?: string | null;
				name?: string | null;
				avatar_url?: string | null;
			} | null;
			/** Number of likes */
			like_count?: number | null;
			/** Creation timestamp */
			created_at?: string | null;
		}> | null;
		next_cursor?: string | null;
	};
	'styles.shareWithWorkspace': {
		/** Whether the operation succeeded */
		success?: boolean | null;
		/** The ID of the shared style */
		style_id?: string | null;
		/** The workspace the style was shared with */
		workspace?: {
			/** Workspace ID */
			id?: string | null;
			/** Workspace name */
			name?: string | null;
		} | null;
	};
	'styles.train': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'styles.unshareFromWorkspace': {
		success?: boolean | null;
	};
	'styles.update': {
		/** Unique identifier for the style */
		id?: string | null;
		/** Name of the style */
		title?: string | null;
		/** Portrait-oriented preview URLs */
		urls?: Array<string> | null;
		/** Whether the style is publicly visible */
		public?: boolean | null;
		/** Cover image URL */
		cover_url?: string | null;
		/** Suggested prompt for using this style */
		prompt?: string | null;
		/** Compatible model names (e.g., flux_dev, wan) */
		models?: Array<string> | null;
		/** Style creator info (null for Krea-official styles) */
		owner?: {
			id?: string | null;
			name?: string | null;
			avatar_url?: string | null;
		} | null;
		/** Number of likes */
		like_count?: number | null;
		/** Creation timestamp */
		created_at?: string | null;
	};
	'threeD.export': {
		/** URL of the exported 3D model, returned as a ZIP file. */
		url?: string | null;
	};
	'threeD.hunyuan3d21': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.hunyuan3d31Pro': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.hunyuan3d31Rapid': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.hunyuan3d36': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.meshy7': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.meshy71': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.rodin25': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.rodin25Fast': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.trellis': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.trellis2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.tripo': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.tripoH31': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.tripoH35': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'threeD.tripoP2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'usage.list': {
		/** Effective window start, ISO 8601 UTC: the requested start, clamped up to coverage. */
		start_date?: string | null;
		/** Effective window end, ISO 8601 UTC: the requested end, clamped down to now. The tail of the window is not final — jobs are ingested shortly after completion — so an incremental pipeline should start its next pull a few minutes before this value and de-duplicate on job_id. */
		end_date?: string | null;
		/** Completed metered jobs in the window, newest first. Queued, running and failed jobs never appear. */
		jobs?: Array<{
			job_id?: string | null;
			/** Krea user id of the member who ran the job. */
			user_id?: string | null;
			/** Email of that member. Read as a warehouse dimension: for jobs predating live ingestion it is the address held at backfill time, not the one held when the job ran, so a member who changed address reads under the newer one. */
			user_email?: string | null;
			/** Job type, for example `externalImage`. */
			type?: string | null;
			/** Completion time, ISO 8601 UTC. */
			completed_at?: string | null;
			/** Compute units the job used, after any promo discount. The same quantity the in-app usage page shows. */
			compute_units?: number | null;
		}> | null;
	};
	'video.flux3Max': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.flux3Video': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.fluxVideoEdit': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.geminiOmniFlash': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.geminiOmniFlash11': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.geminiOmniFlash12': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.grokVideo': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.grokVideo15': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.grokVideo15Lite': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.h3Max': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.h3MaxCameraControls': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.h3MaxTurbo': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.hailuo': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.hailuo02': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.hailuo23': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.hailuo23Fast': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.hailuo3': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.happywan': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.happywanPrime': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.kling25': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.kling26': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.kling30': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.kling4': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.kling4Flash': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.klingO1': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.kreaVideoSwap': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.ltx2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.ltx23': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.ltx25Fast': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.ltx25Pro': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.runwayGen45': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.runwayGen4Video': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.seedance10Pro': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.seedance10ProFast': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.seedance2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.seedance25': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.seedance25Flash': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.seedance2Fast': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.seedance2Mini': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.veo31': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.veo31Fast': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.veo31Lite': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.viduQ3': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.wan22': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.wan25': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.wan30': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'video.wan30Prime': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'videoEnhance.fluxVideoUpscale': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'videoEnhance.runwayRuby': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'videoEnhance.seedvr2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'videoEnhance.topazAstra2': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'videoEnhance.topazHyperion': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'videoEnhance.topazStarlightFast3': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'videoEnhance.topazStarlightPrecise25': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
	'videoEnhance.topazVideoUpscale': {
		job_id?: string | null;
		status?: string | null;
		created_at?: string | null;
		completed_at?: null;
		result?: null;
		error?: {
			/** Why the job failed. `invalid_request` means the request broke a rule, such as a media limit or a file that cannot be read or downloaded. `validation_failed` means a value is outside its parameter's schema. For both codes, change the parameter named in `param` before you resubmit. Other codes are… */
			code?: string | null;
			message?: string | null;
			/** The request parameter to change, present with `invalid_request` and `validation_failed`. */
			param?: string | null;
		} | null;
		progress?: number | null;
		/** Motion exports only, while running: frames rendered of the total, then `finishing` while the sound is added, then `saving` while the MP4 is filed. */
		export_progress?: {
			phase?: string | null;
			done?: number | null;
			total?: number | null;
		} | null;
	};
};
