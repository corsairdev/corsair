import {
	CalBooking,
	CalContact,
	CalEvent,
	CalEventType,
	CalEventTypeSequence,
	CalOutOfOffice,
	CalRoutingForm,
	CalSchedule,
	CalTeam,
	CalWebhookSubscription,
	CalWorkflow,
} from './database';

export const CalSchema = {
	version: '1.0.0',
	entities: {
		bookings: CalBooking,
		eventTypes: CalEventType,
		schedules: CalSchedule,
		webhooks: CalWebhookSubscription,
		teams: CalTeam,
		contacts: CalContact,
		events: CalEvent,
		workflows: CalWorkflow,
		routingForms: CalRoutingForm,
		outOfOffice: CalOutOfOffice,
		eventTypeSequences: CalEventTypeSequence,
	},
} as const;
