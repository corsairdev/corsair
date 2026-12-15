import { z } from 'zod';

const voiceId = z.string().regex(/^[A-Za-z0-9_-]{1,80}$/);
const name = z.string().trim().min(1).max(80);
const text = z.string().trim().min(1).max(5000);
const voice = z.object({ id: z.string(), name: z.string(), state: z.string() });

export const EndpointInputSchemas = {
	'voices.list': z.object({}).strict(),
	'voices.get': z.object({ voice_id: voiceId }),
	'voices.create': z.object({
		name,
		enhance: z.boolean(),
		audio_base64: z.string().regex(/^[A-Za-z0-9+/=\s]{16,2000000}$/),
	}),
	'voices.update': z.object({ voice_id: voiceId, name }),
	'voices.delete': z.object({ voice_id: voiceId }),
	'speech.synthesize': z.object({ voice_id: voiceId, text }),
	'speech.detailed': z.object({ voice_id: voiceId, text }),
	'account.get': z.object({}).strict(),
} as const;

const ok = z.object({ ok: z.boolean() });

export const EndpointOutputSchemas = {
	'voices.list': z.object({ voices: z.array(voice) }),
	'voices.get': voice,
	'voices.create': voice,
	'voices.update': voice,
	'voices.delete': ok,
	'speech.synthesize': ok,
	'speech.detailed': z.object({ seed: z.number(), durations: z.number() }),
	'account.get': z.object({
		plan: z.string(),
		character_limit: z.number(),
		characters: z.number(),
	}),
} as const;
