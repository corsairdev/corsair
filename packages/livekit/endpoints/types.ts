import { z } from 'zod';

const roomInfo = z.looseObject({
	name: z.string(),
	sid: z.string().nullish(),
	metadata: z.string().nullish(),
	numParticipants: z.union([z.number(), z.string()]).nullish(),
	creationTime: z.union([z.number(), z.string()]).nullish(),
});
const participant = z.looseObject({
	identity: z.string(),
	sid: z.string().nullish(),
	name: z.string().nullish(),
	tracks: z
		.array(z.looseObject({ sid: z.string(), type: z.string().nullish() }))
		.nullish(),
});
export const livekitEndpointInputSchemas = {
	'rooms.list': z.strictObject({
		names: z.array(z.string().min(1)).min(1).optional(),
	}),
	'rooms.create': z.strictObject({
		name: z.string().min(1),
		emptyTimeout: z.number().int().nonnegative().optional(),
		departureTimeout: z.number().int().nonnegative().optional(),
		maxParticipants: z.number().int().nonnegative().optional(),
		metadata: z.string().optional(),
		roomPreset: z.string().min(1).optional(),
		tags: z.record(z.string(), z.string()).optional(),
	}),
	'rooms.remove': z.strictObject({ room: z.string().min(1) }),
	'rooms.updateMetadata': z.strictObject({
		room: z.string().min(1),
		metadata: z.string(),
	}),
	'participants.list': z.strictObject({ room: z.string().min(1) }),
	'participants.get': z.strictObject({
		room: z.string().min(1),
		identity: z.string().min(1),
	}),
	'participants.remove': z.strictObject({
		room: z.string().min(1),
		identity: z.string().min(1),
	}),
	'participants.update': z.strictObject({
		room: z.string().min(1),
		identity: z.string().min(1),
		name: z.string().optional(),
		metadata: z.string().optional(),
		attributes: z.record(z.string(), z.string()).optional(),
		permission: z
			.strictObject({
				canPublish: z.boolean().optional(),
				canSubscribe: z.boolean().optional(),
				canPublishData: z.boolean().optional(),
				hidden: z.boolean().optional(),
			})
			.optional(),
	}),
	'participants.move': z.strictObject({
		room: z.string().min(1),
		identity: z.string().min(1),
		destinationRoom: z.string().min(1),
	}),
	'participants.forward': z.strictObject({
		room: z.string().min(1),
		identity: z.string().min(1),
		destinationRoom: z.string().min(1),
	}),
	'tracks.mute': z.strictObject({
		room: z.string().min(1),
		identity: z.string().min(1),
		trackSid: z.string().min(1),
		muted: z.boolean(),
	}),
	'tracks.updateSubscriptions': z.strictObject({
		room: z.string().min(1),
		identity: z.string().min(1),
		trackSids: z.array(z.string().min(1)).min(1),
		subscribe: z.boolean(),
	}),
	'rooms.sendData': z.strictObject({
		room: z.string().min(1),
		data: z.base64().min(1),
		kind: z.enum(['RELIABLE', 'LOSSY']),
		destinationIdentities: z.array(z.string().min(1)).min(1).optional(),
		topic: z.string().min(1).optional(),
	}),
};
export const livekitEndpointOutputSchemas = {
	'rooms.list': z.looseObject({ rooms: z.array(roomInfo).nullish() }),
	'rooms.create': roomInfo,
	'rooms.remove': z.strictObject({}),
	'rooms.updateMetadata': roomInfo,
	'participants.list': z.looseObject({
		participants: z.array(participant).nullish(),
	}),
	'participants.get': participant,
	'participants.remove': z.strictObject({}),
	'participants.update': participant,
	'participants.move': z.strictObject({}),
	'participants.forward': z.strictObject({}),
	'tracks.mute': z.looseObject({
		track: z.looseObject({ sid: z.string(), muted: z.boolean().nullish() }),
	}),
	'tracks.updateSubscriptions': z.strictObject({}),
	'rooms.sendData': z.strictObject({}),
};
