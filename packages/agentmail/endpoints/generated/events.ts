// Generated from AgentMail's OpenAPI 1.0.0 (docs.agentmail.to/openapi.json). Run the AgentMail generator (corsair-brain kits/plugin-gen/agentmail) to update.
/** Every webhook event AgentMail documents: its name there, its path here, its payload schema and what it means. */
export const agentMailEvents = [
	[
		'message.received',
		'message.received',
		'events_MessageReceivedEvent',
		'An inbox received an email.',
	],
	[
		'message.received.spam',
		'message.receivedSpam',
		'events_MessageReceivedEvent',
		'An inbox received an email that was marked as spam.',
	],
	[
		'message.received.blocked',
		'message.receivedBlocked',
		'events_MessageReceivedEvent',
		'An inbox received an email from a blocked sender.',
	],
	[
		'message.received.unauthenticated',
		'message.receivedUnauthenticated',
		'events_MessageReceivedEvent',
		'An inbox received an email that failed sender checks (SPF, DKIM, DMARC).',
	],
	[
		'message.security.completed',
		'messageSecurity.completed',
		'events_MessageSecurityCompletedEvent',
		'Agent Armor finished its security check of a received email.',
	],
	[
		'message.security.review',
		'messageSecurity.review',
		'events_MessageSecurityReviewEvent',
		'Agent Armor held a received email for review.',
	],
	[
		'message.security.override',
		'messageSecurity.override',
		'events_MessageSecurityOverrideEvent',
		'Someone released an email that Agent Armor had held.',
	],
	[
		'message.sent',
		'message.sent',
		'events_MessageSentEvent',
		'An inbox sent an email.',
	],
	[
		'message.delivered',
		'message.delivered',
		'events_MessageDeliveredEvent',
		"An email reached the recipient's mail server.",
	],
	[
		'message.bounced',
		'message.bounced',
		'events_MessageBouncedEvent',
		'An email bounced.',
	],
	[
		'message.complained',
		'message.complained',
		'events_MessageComplainedEvent',
		'A recipient marked an email as spam.',
	],
	[
		'message.rejected',
		'message.rejected',
		'events_MessageRejectedEvent',
		'AgentMail refused to send an email.',
	],
	[
		'message.opened',
		'message.opened',
		'events_MessageOpenedEvent',
		'A recipient opened an email sent with open tracking.',
	],
	[
		'domain.verified',
		'domain.verified',
		'events_DomainVerifiedEvent',
		"A custom domain's DNS records were verified.",
	],
	[
		'calendar.event.created',
		'calendarEvent.created',
		'events_CalendarEventCreatedEvent',
		"An event was added to an inbox's calendar.",
	],
	[
		'calendar.event.updated',
		'calendarEvent.updated',
		'events_CalendarEventUpdatedEvent',
		"An event on an inbox's calendar changed.",
	],
	[
		'calendar.event.deleted',
		'calendarEvent.deleted',
		'events_CalendarEventDeletedEvent',
		"An event was removed from an inbox's calendar.",
	],
	[
		'calendar.event.responded',
		'calendarEvent.responded',
		'events_CalendarEventRespondedEvent',
		'An attendee answered an invitation.',
	],
	[
		'calendar.event.starting',
		'calendarEvent.starting',
		'events_CalendarEventStartingEvent',
		'An event is starting.',
	],
	[
		'calendar.event.ending',
		'calendarEvent.ending',
		'events_CalendarEventEndingEvent',
		'An event is ending.',
	],
] as const;
