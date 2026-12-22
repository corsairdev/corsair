// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
// The provider leaves plugin-specific properties and customer-defined data open. Keep their values intact.

import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

function hasSensitiveSetting(value: unknown, names: RegExp): boolean {
	if (!value || typeof value !== 'object') return false;
	return Object.entries(value).some(
		([k, v]) =>
			v !== undefined &&
			![
				'meta',
				'metadata',
				'variables',
				'data',
				'properties',
				'customData',
			].includes(k) &&
			(names.test(k) || hasSensitiveSetting(v, names)),
	);
}
// An absent response payload is different from a collection with zero entries.
function hasPayload(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}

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
				canPublishSources: z
					.array(
						z.enum([
							'CAMERA',
							'MICROPHONE',
							'SCREEN_SHARE',
							'SCREEN_SHARE_AUDIO',
						]),
					)
					.optional(),
				canUpdateMetadata: z.boolean().optional(),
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
	'rooms.performRpc': z.strictObject({
		room: z.string().min(1),
		destinationIdentity: z.string().min(1),
		method: z.string().min(1),
		payload: z.string(),
	}),
	'egress.startRoomCompositeEgress': z.strictObject({
		roomName: z.string().min(1),
		fileOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		streamOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		segmentOutputs: z
			.array(z.record(z.string(), z.unknown()))
			.min(1)
			.optional(),
		imageOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		preset: z.string().min(1).optional(),
		advanced: z.record(z.string(), z.unknown()).optional(),
		audioOnly: z.boolean().optional(),
		videoOnly: z.boolean().optional(),
		layout: z.string().min(1).optional(),
		customBaseUrl: z.url().optional(),
	}),
	'egress.startWebEgress': z.strictObject({
		url: z.url(),
		awaitStartSignal: z.boolean().optional(),
		fileOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		streamOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		segmentOutputs: z
			.array(z.record(z.string(), z.unknown()))
			.min(1)
			.optional(),
		imageOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		preset: z.string().min(1).optional(),
		advanced: z.record(z.string(), z.unknown()).optional(),
		audioOnly: z.boolean().optional(),
		videoOnly: z.boolean().optional(),
	}),
	'egress.startTrackCompositeEgress': z.strictObject({
		roomName: z.string().min(1),
		audioTrackId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		videoTrackId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		fileOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		streamOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		segmentOutputs: z
			.array(z.record(z.string(), z.unknown()))
			.min(1)
			.optional(),
		imageOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		preset: z.string().min(1).optional(),
		advanced: z.record(z.string(), z.unknown()).optional(),
	}),
	'egress.startParticipantEgress': z.strictObject({
		roomName: z.string().min(1),
		identity: z.string().min(1),
		fileOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		streamOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		segmentOutputs: z
			.array(z.record(z.string(), z.unknown()))
			.min(1)
			.optional(),
		imageOutputs: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
		preset: z.string().min(1).optional(),
		advanced: z.record(z.string(), z.unknown()).optional(),
	}),
	'egress.startTrackEgress': z.strictObject({
		roomName: z.string().min(1),
		trackId: z.union([z.string().min(1), z.number().int().transform(String)]),
		file: z.record(z.string(), z.unknown()).optional(),
		websocketUrl: z.string().min(1).optional(),
	}),
	'egress.startEgress': z.strictObject({
		roomName: z.string().min(1),
		template: z.record(z.string(), z.unknown()).optional(),
		media: z.record(z.string(), z.unknown()).optional(),
		web: z.record(z.string(), z.unknown()).optional(),
		outputs: z.array(z.record(z.string(), z.unknown())).min(1),
		storage: z.record(z.string(), z.unknown()).optional(),
		preset: z.string().min(1).optional(),
		advanced: z.record(z.string(), z.unknown()).optional(),
	}),
	'egress.updateLayout': z.strictObject({
		layout: z.string().min(1),
		egressId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'egress.updateStream': z.strictObject({
		addOutputUrls: z.array(z.string().min(1)).min(1).optional(),
		removeOutputUrls: z.array(z.string().min(1)).min(1).optional(),
		egressId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'egress.stopEgress': z.strictObject({
		egressId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'egress.list': z.strictObject({
		pageToken: z.strictObject({ token: z.string().min(1) }).optional(),
		roomName: z.string().min(1).optional(),
		egressId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		active: z.boolean().optional(),
	}),
	'ingress.list': z.strictObject({
		pageToken: z.strictObject({ token: z.string().min(1) }).optional(),
		roomName: z.string().min(1).optional(),
		ingressId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'ingress.create': z.strictObject({
		inputType: z.enum(['RTMP_INPUT', 'WHIP_INPUT', 'URL_INPUT']),
		roomName: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		participantIdentity: z.string().min(1).optional(),
		participantName: z.string().min(1).optional(),
		audio: z.record(z.string(), z.unknown()).optional(),
		video: z.record(z.string(), z.unknown()).optional(),
		enableTranscoding: z.boolean().optional(),
		url: z.url().optional(),
	}),
	'ingress.update': z.strictObject({
		ingressId: z.union([z.string().min(1), z.number().int().transform(String)]),
		roomName: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		participantIdentity: z.string().min(1).optional(),
		participantName: z.string().min(1).optional(),
		audio: z.record(z.string(), z.unknown()).optional(),
		video: z.record(z.string(), z.unknown()).optional(),
		enableTranscoding: z.boolean().optional(),
	}),
	'ingress.delete': z.strictObject({
		ingressId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'agents.createDispatch': z.strictObject({
		room: z.string().min(1),
		agentName: z.string().min(1),
		metadata: z.string().optional(),
	}),
	'agents.deleteDispatch': z.strictObject({
		room: z.string().min(1),
		dispatchId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'agents.listDispatch': z.strictObject({
		room: z.string().min(1),
		dispatchId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'sip.createInboundTrunk': z.strictObject({
		trunk: z.record(z.string(), z.unknown()),
	}),
	'sip.updateInboundTrunk': z.strictObject({
		sipTrunkId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		update: z.record(z.string(), z.unknown()).optional(),
		replace: z.record(z.string(), z.unknown()).optional(),
	}),
	'sip.listInboundTrunk': z.strictObject({
		page: z
			.strictObject({
				afterId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				limit: z.number().int().positive().optional(),
			})
			.optional(),
		trunkIds: z.array(z.string().min(1)).min(1).optional(),
		numbers: z.array(z.string().min(1)).min(1).optional(),
	}),
	'sip.getInboundTrunk': z.strictObject({
		sipTrunkId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'sip.createOutboundTrunk': z.strictObject({
		trunk: z.record(z.string(), z.unknown()),
	}),
	'sip.updateOutboundTrunk': z.strictObject({
		sipTrunkId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		update: z.record(z.string(), z.unknown()).optional(),
		replace: z.record(z.string(), z.unknown()).optional(),
	}),
	'sip.listOutboundTrunk': z.strictObject({
		page: z
			.strictObject({
				afterId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				limit: z.number().int().positive().optional(),
			})
			.optional(),
		trunkIds: z.array(z.string().min(1)).min(1).optional(),
		numbers: z.array(z.string().min(1)).min(1).optional(),
	}),
	'sip.getOutboundTrunk': z.strictObject({
		sipTrunkId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'sip.createDispatchRule': z.strictObject({
		dispatchRule: z.record(z.string(), z.unknown()),
	}),
	'sip.updateDispatchRule': z.strictObject({
		sipDispatchRuleId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		update: z.record(z.string(), z.unknown()).optional(),
		replace: z.record(z.string(), z.unknown()).optional(),
	}),
	'sip.listDispatchRule': z.strictObject({
		page: z
			.strictObject({
				afterId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				limit: z.number().int().positive().optional(),
			})
			.optional(),
		trunkIds: z.array(z.string().min(1)).min(1).optional(),
		dispatchRuleIds: z.array(z.string().min(1)).min(1).optional(),
	}),
	'sip.deleteDispatchRule': z.strictObject({
		sipDispatchRuleId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'sip.deleteTrunk': z.strictObject({
		sipTrunkId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'sip.createParticipant': z.strictObject({
		sipNumber: z.string().optional(),
		dtmf: z.string().optional(),
		participantMetadata: z.string().optional(),
		participantAttributes: z.record(z.string(), z.string()).optional(),
		headers: z.record(z.string(), z.string()).optional(),
		ringingTimeout: z.string().optional(),
		maxCallDuration: z.string().optional(),
		hidePhoneNumber: z.boolean().optional(),
		displayName: z.string().optional(),
		sipTrunkId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		sipCallTo: z.string().min(1),
		roomName: z.string().min(1),
		participantIdentity: z.string().min(1).optional(),
		participantName: z.string().min(1).optional(),
		waitUntilAnswered: z.boolean().optional(),
		krispEnabled: z.boolean().optional(),
	}),
	'sip.transferParticipant': z.strictObject({
		participantIdentity: z.string().min(1),
		roomName: z.string().min(1),
		transferTo: z.string().min(1),
	}),
	'rooms.createWithPreset': z.strictObject({
		egress: z.record(z.string(), z.json()).optional(),
		agents: z.array(z.looseObject({ agentName: z.string() })).optional(),
		name: z.string().min(1),
		emptyTimeout: z.number().int().nonnegative().optional(),
		departureTimeout: z.number().int().nonnegative().optional(),
		maxParticipants: z.number().int().nonnegative().optional(),
		metadata: z.string().optional(),
		roomPreset: z.string().min(1).optional(),
		tags: z.record(z.string(), z.string()).optional(),
	}),
	'egress.downloadRecording': z.strictObject({
		egressId: z.string().min(1),
		index: z.number().int().nonnegative().optional(),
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
	'tracks.mute': z
		.looseObject({
			track: z.looseObject({ sid: z.string(), muted: z.boolean().nullish() }),
		})
		.refine(hasPayload),
	'tracks.updateSubscriptions': z.strictObject({}),
	'rooms.sendData': z.strictObject({}),
	'rooms.performRpc': z.looseObject({ payload: z.string().nullish() }),
	'egress.startRoomCompositeEgress': z
		.looseObject({
			egressId: z.string(),
			status: z.union([z.number(), z.string()]).nullish(),
			roomName: z.string().nullish(),
			startedAt: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'egress.startWebEgress': z
		.looseObject({
			egressId: z.string(),
			status: z.union([z.number(), z.string()]).nullish(),
			roomName: z.string().nullish(),
			startedAt: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'egress.startTrackCompositeEgress': z
		.looseObject({
			egressId: z.string(),
			status: z.union([z.number(), z.string()]).nullish(),
			roomName: z.string().nullish(),
			startedAt: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'egress.startParticipantEgress': z
		.looseObject({
			egressId: z.string(),
			status: z.union([z.number(), z.string()]).nullish(),
			roomName: z.string().nullish(),
			startedAt: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'egress.startTrackEgress': z
		.looseObject({
			egressId: z.string(),
			status: z.union([z.number(), z.string()]).nullish(),
			roomName: z.string().nullish(),
			startedAt: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'egress.startEgress': z
		.looseObject({
			egressId: z.string(),
			status: z.union([z.number(), z.string()]).nullish(),
			roomName: z.string().nullish(),
			startedAt: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'egress.updateLayout': z
		.looseObject({
			egressId: z.string(),
			status: z.union([z.number(), z.string()]).nullish(),
			roomName: z.string().nullish(),
			startedAt: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'egress.updateStream': z
		.looseObject({
			egressId: z.string(),
			status: z.union([z.number(), z.string()]).nullish(),
			roomName: z.string().nullish(),
			startedAt: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'egress.stopEgress': z
		.looseObject({
			egressId: z.string(),
			status: z.union([z.number(), z.string()]).nullish(),
			roomName: z.string().nullish(),
			startedAt: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'egress.list': z.looseObject({
		items: z
			.array(
				z.looseObject({
					egressId: z.string(),
					status: z.union([z.number(), z.string()]).nullish(),
					roomName: z.string().nullish(),
					startedAt: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		nextPageToken: z.looseObject({ token: z.string() }).nullish(),
	}),
	'ingress.list': z.looseObject({
		items: z
			.array(
				z.looseObject({
					ingressId: z.string(),
					name: z.string().nullish(),
					roomName: z.string().nullish(),
					state: z.record(z.string(), z.unknown()).nullish(),
				}),
			)
			.nullish(),
		nextPageToken: z.looseObject({ token: z.string() }).nullish(),
	}),
	'ingress.create': z
		.looseObject({
			ingressId: z.string(),
			name: z.string().nullish(),
			roomName: z.string().nullish(),
			streamKey: z.string().nullish(),
		})
		.refine(hasPayload),
	'ingress.update': z
		.looseObject({
			ingressId: z.string(),
			name: z.string().nullish(),
			roomName: z.string().nullish(),
		})
		.refine(hasPayload),
	'ingress.delete': z
		.looseObject({
			ingressId: z.string(),
			name: z.string().nullish(),
			roomName: z.string().nullish(),
		})
		.refine(hasPayload),
	'agents.createDispatch': z
		.looseObject({
			id: z.string(),
			room: z.string().nullish(),
			agentName: z.string().nullish(),
		})
		.refine(hasPayload),
	'agents.deleteDispatch': z
		.looseObject({
			id: z.string(),
			room: z.string().nullish(),
			agentName: z.string().nullish(),
		})
		.refine(hasPayload),
	'agents.listDispatch': z.looseObject({
		agentDispatches: z
			.array(
				z.looseObject({
					id: z.string(),
					room: z.string().nullish(),
					agentName: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'sip.createInboundTrunk': z
		.looseObject({
			sipTrunkId: z.string(),
			name: z.string().nullish(),
			metadata: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.updateInboundTrunk': z
		.looseObject({
			sipTrunkId: z.string(),
			name: z.string().nullish(),
			metadata: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.listInboundTrunk': z.looseObject({
		items: z
			.array(z.looseObject({ name: z.string().nullish() }).nullable())
			.nullish(),
	}),
	'sip.getInboundTrunk': z
		.looseObject({
			trunk: z.looseObject({
				sipTrunkId: z.string(),
				name: z.string().nullish(),
				metadata: z.string().nullish(),
			}),
		})
		.refine(hasPayload),
	'sip.createOutboundTrunk': z
		.looseObject({
			sipTrunkId: z.string(),
			name: z.string().nullish(),
			metadata: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.updateOutboundTrunk': z
		.looseObject({
			sipTrunkId: z.string(),
			name: z.string().nullish(),
			metadata: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.listOutboundTrunk': z.looseObject({
		items: z
			.array(z.looseObject({ name: z.string().nullish() }).nullable())
			.nullish(),
	}),
	'sip.getOutboundTrunk': z
		.looseObject({
			trunk: z.looseObject({
				sipTrunkId: z.string(),
				name: z.string().nullish(),
				metadata: z.string().nullish(),
			}),
		})
		.refine(hasPayload),
	'sip.createDispatchRule': z
		.looseObject({
			sipDispatchRuleId: z.string(),
			name: z.string().nullish(),
			metadata: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.updateDispatchRule': z
		.looseObject({
			sipDispatchRuleId: z.string(),
			name: z.string().nullish(),
			metadata: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.listDispatchRule': z.looseObject({
		items: z
			.array(z.looseObject({ name: z.string().nullish() }).nullable())
			.nullish(),
	}),
	'sip.deleteDispatchRule': z
		.looseObject({
			sipDispatchRuleId: z.string(),
			name: z.string().nullish(),
			metadata: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.deleteTrunk': z
		.looseObject({ sipTrunkId: z.string() })
		.refine(hasPayload),
	'sip.createParticipant': z
		.looseObject({
			participantId: z.string().nullish(),
			participantIdentity: z.string().nullish(),
			roomName: z.string().nullish(),
			sipCallId: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.transferParticipant': z.strictObject({}),
	'rooms.createWithPreset': roomInfo,
	'egress.downloadRecording': z
		.union([
			FileOutputSchema,
			z.object({
				location: z.string(),
				size: z.number().optional(),
				message: z.string(),
			}),
		])
		.refine(hasPayload),
};
