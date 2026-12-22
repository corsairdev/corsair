export const routes = {
	'rooms.list': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/ListRooms',
		riskLevel: 'read',
		description: 'List active rooms, optionally filtering by name.',
		empty: false,
	},
	'rooms.create': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/CreateRoom',
		riskLevel: 'write',
		description:
			'Create a room with optional limits and metadata. Use rooms.createWithPreset to change live settings.',
		empty: false,
	},
	'rooms.remove': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/DeleteRoom',
		riskLevel: 'destructive',
		description: 'End a room and disconnect all participants.',
		empty: false,
	},
	'rooms.updateMetadata': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/UpdateRoomMetadata',
		riskLevel: 'write',
		description: 'Replace room metadata.',
		empty: false,
	},
	'participants.list': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/ListParticipants',
		riskLevel: 'read',
		description: 'List participants.',
		empty: false,
	},
	'participants.get': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/GetParticipant',
		riskLevel: 'read',
		description: 'Get a participant by room and identity.',
		empty: false,
	},
	'participants.remove': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/RemoveParticipant',
		riskLevel: 'destructive',
		description: 'Disconnect a participant.',
		empty: false,
	},
	'participants.update': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/UpdateParticipant',
		riskLevel: 'destructive',
		description:
			'Change a participant\u2019s name, permissions or metadata. A permission object replaces every permission, including omitted fields.',
		empty: false,
	},
	'participants.move': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/MoveParticipant',
		riskLevel: 'destructive',
		description: 'Move a participant to another room (LiveKit Cloud only).',
		empty: false,
	},
	'participants.forward': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/ForwardParticipant',
		riskLevel: 'destructive',
		description: 'Forward a participant to another room (LiveKit Cloud only).',
		empty: false,
	},
	'tracks.mute': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/MutePublishedTrack',
		riskLevel: 'write',
		description: 'Mute or unmute a published track.',
		empty: false,
	},
	'tracks.updateSubscriptions': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/UpdateSubscriptions',
		riskLevel: 'write',
		description: 'Subscribe a participant to tracks or remove subscriptions.',
		empty: false,
	},
	'rooms.sendData': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/SendData',
		riskLevel: 'destructive',
		description:
			'Send a base64 data packet. Omitting destinations broadcasts it to the room.',
		empty: false,
	},
	'rooms.performRpc': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/PerformRpc',
		riskLevel: 'destructive',
		description: 'Invoke a participant RPC method on a compatible server.',
		empty: false,
	},
	'egress.startRoomCompositeEgress': {
		method: 'POST',
		path: '/twirp/livekit.Egress/StartRoomCompositeEgress',
		riskLevel: 'destructive',
		description:
			'Start room composite recording or streaming. Media processing can incur charges.',
		empty: false,
	},
	'egress.startWebEgress': {
		method: 'POST',
		path: '/twirp/livekit.Egress/StartWebEgress',
		riskLevel: 'destructive',
		description:
			'Start web recording or streaming. Media processing can incur charges.',
		empty: false,
	},
	'egress.startTrackCompositeEgress': {
		method: 'POST',
		path: '/twirp/livekit.Egress/StartTrackCompositeEgress',
		riskLevel: 'destructive',
		description:
			'Start track composite recording or streaming. Media processing can incur charges.',
		empty: false,
	},
	'egress.startParticipantEgress': {
		method: 'POST',
		path: '/twirp/livekit.Egress/StartParticipantEgress',
		riskLevel: 'destructive',
		description:
			'Start participant recording or streaming. Media processing can incur charges.',
		empty: false,
	},
	'egress.startTrackEgress': {
		method: 'POST',
		path: '/twirp/livekit.Egress/StartTrackEgress',
		riskLevel: 'destructive',
		description:
			'Start track recording or streaming. Media processing can incur charges.',
		empty: false,
	},
	'egress.startEgress': {
		method: 'POST',
		path: '/twirp/livekit.Egress/StartEgress',
		riskLevel: 'destructive',
		description:
			'Start recording or streaming selected media to one or more outputs. Media processing can incur charges.',
		empty: false,
	},
	'egress.updateLayout': {
		method: 'POST',
		path: '/twirp/livekit.Egress/UpdateLayout',
		riskLevel: 'write',
		description: 'Change the layout of a running room recording.',
		empty: false,
	},
	'egress.updateStream': {
		method: 'POST',
		path: '/twirp/livekit.Egress/UpdateStream',
		riskLevel: 'destructive',
		description: 'Add or remove destinations while a stream is running.',
		empty: false,
	},
	'egress.stopEgress': {
		method: 'POST',
		path: '/twirp/livekit.Egress/StopEgress',
		riskLevel: 'destructive',
		description: 'End a recording or stop streaming to all destinations.',
		empty: false,
	},
	'egress.list': {
		method: 'POST',
		path: '/twirp/livekit.Egress/ListEgress',
		riskLevel: 'read',
		description:
			'Find current or completed recordings and their storage locations by room or egress ID.',
		empty: false,
	},
	'ingress.list': {
		method: 'POST',
		path: '/twirp/livekit.Ingress/ListIngress',
		riskLevel: 'read',
		description:
			'Find media inputs by room or ingress ID. Stream keys are available only at creation.',
		empty: false,
	},
	'ingress.create': {
		method: 'POST',
		path: '/twirp/livekit.Ingress/CreateIngress',
		riskLevel: 'destructive',
		description:
			'Publish RTMP, WHIP or URL media into a room. Save the stream key returned for a push input.',
		empty: false,
	},
	'ingress.update': {
		method: 'POST',
		path: '/twirp/livekit.Ingress/UpdateIngress',
		riskLevel: 'destructive',
		description:
			'Change an input\u2019s room, participant identity or transcoding settings.',
		empty: false,
	},
	'ingress.delete': {
		method: 'POST',
		path: '/twirp/livekit.Ingress/DeleteIngress',
		riskLevel: 'destructive',
		description: 'Remove an input and stop its media stream.',
		empty: false,
	},
	'agents.createDispatch': {
		method: 'POST',
		path: '/twirp/livekit.AgentDispatchService/CreateDispatch',
		riskLevel: 'destructive',
		description: 'Start a named agent in a room. This can run a paid worker.',
		empty: false,
	},
	'agents.deleteDispatch': {
		method: 'POST',
		path: '/twirp/livekit.AgentDispatchService/DeleteDispatch',
		riskLevel: 'destructive',
		description: 'Stop an agent dispatch by room and dispatch ID.',
		empty: false,
	},
	'agents.listDispatch': {
		method: 'POST',
		path: '/twirp/livekit.AgentDispatchService/ListDispatch',
		riskLevel: 'read',
		description:
			'Find the agents dispatched to a room or look up one dispatch ID.',
		empty: false,
	},
	'sip.createInboundTrunk': {
		method: 'POST',
		path: '/twirp/livekit.SIP/CreateSIPInboundTrunk',
		riskLevel: 'destructive',
		description:
			'Configure phone numbers and authentication for incoming SIP calls.',
		empty: false,
	},
	'sip.updateInboundTrunk': {
		method: 'POST',
		path: '/twirp/livekit.SIP/UpdateSIPInboundTrunk',
		riskLevel: 'destructive',
		description:
			'Change SIP routing. Use update for partial edits. Replacing a trunk clears authPassword unless supplied again.',
		empty: false,
	},
	'sip.listInboundTrunk': {
		method: 'POST',
		path: '/twirp/livekit.SIP/ListSIPInboundTrunk',
		riskLevel: 'read',
		description:
			'List configured inbound trunks. Pass page.afterId to continue.',
		empty: false,
	},
	'sip.getInboundTrunk': {
		method: 'POST',
		path: '/twirp/livekit.SIP/GetSIPInboundTrunk',
		riskLevel: 'read',
		description:
			'Read inbound SIP routing and allowed callers without the trunk password.',
		empty: false,
	},
	'sip.createOutboundTrunk': {
		method: 'POST',
		path: '/twirp/livekit.SIP/CreateSIPOutboundTrunk',
		riskLevel: 'destructive',
		description:
			'Configure a SIP gateway and caller numbers for outbound calls.',
		empty: false,
	},
	'sip.updateOutboundTrunk': {
		method: 'POST',
		path: '/twirp/livekit.SIP/UpdateSIPOutboundTrunk',
		riskLevel: 'destructive',
		description:
			'Change SIP routing. Use update for partial edits. Replacing a trunk clears authPassword unless supplied again.',
		empty: false,
	},
	'sip.listOutboundTrunk': {
		method: 'POST',
		path: '/twirp/livekit.SIP/ListSIPOutboundTrunk',
		riskLevel: 'read',
		description:
			'List configured outbound trunks. Pass page.afterId to continue.',
		empty: false,
	},
	'sip.getOutboundTrunk': {
		method: 'POST',
		path: '/twirp/livekit.SIP/GetSIPOutboundTrunk',
		riskLevel: 'read',
		description:
			'Read SIP gateway and caller settings without the trunk password.',
		empty: false,
	},
	'sip.createDispatchRule': {
		method: 'POST',
		path: '/twirp/livekit.SIP/CreateSIPDispatchRule',
		riskLevel: 'destructive',
		description:
			'Choose which room should receive calls from an inbound trunk.',
		empty: false,
	},
	'sip.updateDispatchRule': {
		method: 'POST',
		path: '/twirp/livekit.SIP/UpdateSIPDispatchRule',
		riskLevel: 'destructive',
		description:
			'Change how incoming calls are assigned to rooms. A read omits the PIN. Use update for partial changes or supply the PIN again when replacing the rule.',
		empty: false,
	},
	'sip.listDispatchRule': {
		method: 'POST',
		path: '/twirp/livekit.SIP/ListSIPDispatchRule',
		riskLevel: 'read',
		description:
			'List configured dispatch rules. Pass page.afterId to continue.',
		empty: false,
	},
	'sip.deleteDispatchRule': {
		method: 'POST',
		path: '/twirp/livekit.SIP/DeleteSIPDispatchRule',
		riskLevel: 'destructive',
		description: 'Remove an incoming call routing rule by ID.',
		empty: false,
	},
	'sip.deleteTrunk': {
		method: 'POST',
		path: '/twirp/livekit.SIP/DeleteSIPTrunk',
		riskLevel: 'destructive',
		description: 'Remove a SIP gateway or inbound trunk by ID.',
		empty: false,
	},
	'sip.createParticipant': {
		method: 'POST',
		path: '/twirp/livekit.SIP/CreateSIPParticipant',
		riskLevel: 'destructive',
		description:
			'Dial a SIP number into a room. Charges apply. With waitUntilAnswered the call may still be ringing after a timeout. Check participants.list before trying again. Set ringingTimeout and maxCallDuration as durations such as 30s.',
		empty: false,
	},
	'sip.transferParticipant': {
		method: 'POST',
		path: '/twirp/livekit.SIP/TransferSIPParticipant',
		riskLevel: 'destructive',
		description:
			'Transfer a connected SIP participant to a phone number or SIP address.',
		empty: false,
	},
	'rooms.createWithPreset': {
		method: 'POST',
		path: '/twirp/livekit.RoomService/CreateRoom',
		riskLevel: 'destructive',
		description:
			'Create a room with optional limits and metadata. Allows changes to roomPreset.',
		empty: false,
	},
	'egress.downloadRecording': {
		method: 'POST',
		path: '/twirp/livekit.Egress/ListEgress',
		riskLevel: 'read',
		description:
			'Download an egress recording from its public HTTPS storage location without forwarding LiveKit credentials.',
		empty: false,
	},
} as const;
