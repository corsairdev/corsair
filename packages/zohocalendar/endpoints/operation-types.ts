// Generated from the Zoho Calendar API reference (https://www.zoho.com/calendar/help/api/introduction.html,
// fetched 2026-12-08); zohocalendar-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoCalendarJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoCalendarJsonValue[]
	| { [key: string]: ZohoCalendarJsonValue | undefined };

export const ZOHOCALENDAR_OPERATION_IDS = [
	'activity.list',
	'attachments.download',
	'attachments.upload',
	'availability.get',
	'calendars.create',
	'calendars.delete',
	'calendars.get',
	'calendars.list',
	'calendars.update',
	'events.create',
	'events.delete',
	'events.get',
	'events.list',
	'events.listGroupAttendees',
	'events.listInstances',
	'events.move',
	'events.patch',
	'events.search',
	'events.smartAdd',
	'events.update',
	'groups.list',
	'notifications.get',
	'notifications.update',
	'settings.get',
	'settings.update',
	'shares.list',
	'shares.update',
] as const;

export type ZohoCalendarOperationId =
	(typeof ZOHOCALENDAR_OPERATION_IDS)[number];

export type ZohoCalendarOperationInputs = {
	'activity.list': {
		limit: number;
		startTime?: number;
		endTime?: number;
		lastEntityId?: string;
		lastIndexTime?: string;
		searchKey?: string;
	};
	'attachments.download': {
		calendar_uid: string;
		event_uid: string;
		file_id: string;
		apimode: 'download';
	};
	'attachments.upload': {
		zcl_attachFile: FileInput;
	};
	'availability.get': {
		uemail: string;
		sdate: string;
		edate: string;
		ftype?: string;
	};
	'calendars.create': {
		calendarData: {
			name: string;
			color: string;
			timezone?: string;
			textcolor?: string;
			description?: string;
			visibility?: boolean | 'true' | 'false';
			include_infreebusy?: boolean | 'true' | 'false';
			public?: 'freebusy' | 'view' | 'disable';
			private?: 'enable' | 'disable';
			reminders?: Array<{
				action: string;
				minutes: number | string;
			}>;
		};
	};
	'calendars.delete': {
		calendar_uid: string;
	};
	'calendars.get': {
		calendar_uid: string;
	};
	'calendars.list': {
		category?: string;
		showhiddencal?: boolean;
	};
	'calendars.update': {
		calendar_uid: string;
		calendarData: {
			name?: string;
			color?: string;
			timezone?: string;
			textcolor?: string;
			description?: string;
			visibility?: boolean | 'true' | 'false';
			include_infreebusy?: boolean | 'true' | 'false';
			public?: 'freebusy' | 'view' | 'disable';
			private?: 'enable' | 'disable';
			reminders?: Array<{
				action: string;
				minutes: number | string;
			}>;
		};
	};
	'events.create': {
		calendar_uid: string;
		eventdata: {
			title?: string;
			dateandtime: {
				start: string;
				end: string;
				timezone?: string;
			};
			description?: string;
			location?: string;
			etag?: string | number;
			uid?: string;
			recurrenceid?: string;
			rrule?: string;
			notify_attendee?: 0 | 1 | 2;
			isallday?: boolean | 'true' | 'false';
			isprivate?: boolean | 'true' | 'false';
			issendnotification?: boolean | 'true' | 'false';
			transparency?: string;
			color?: string;
			attendees?: Array<{
				email: string;
				name?: string;
				status?: string;
				permission?: string;
			}>;
			reminders?: Array<{
				action: string;
				minutes: number | string;
			}>;
			attach?: {
				fileId?: string;
				rmAttachId?: string;
			};
			conference?: string;
			conference_type?: string;
			notifytype?: string;
		};
	};
	'events.delete': {
		calendar_uid: string;
		event_uid: string;
		eventdata?: {
			uid?: string;
			recurrenceid?: string;
			etag?: string | number;
			notifytype?: string;
		};
		etag?: string;
	};
	'events.get': {
		calendar_uid: string;
		event_uid: string;
	};
	'events.list': {
		calendar_uid: string;
		range: {
			start: string;
			end: string;
		};
		byinstance?: boolean;
	};
	'events.listGroupAttendees': {
		calendar_uid: string;
		event_uid: string;
		groupId: string;
	};
	'events.listInstances': {
		calendar_uid: string;
		event_uid: string;
		range: {
			start: string;
			end: string;
		};
	};
	'events.move': {
		calendar_uid: string;
		event_uid: string;
		destinationcaluid: string;
		eventdata?: {
			title?: string;
			dateandtime?: {
				start: string;
				end: string;
				timezone?: string;
			};
			description?: string;
			location?: string;
			etag?: string | number;
			uid?: string;
			recurrenceid?: string;
			rrule?: string;
			notify_attendee?: 0 | 1 | 2;
			isallday?: boolean | 'true' | 'false';
			isprivate?: boolean | 'true' | 'false';
			issendnotification?: boolean | 'true' | 'false';
			transparency?: string;
			color?: string;
			attendees?: Array<{
				email: string;
				name?: string;
				status?: string;
				permission?: string;
			}>;
			reminders?: Array<{
				action: string;
				minutes: number | string;
			}>;
			attach?: {
				fileId?: string;
				rmAttachId?: string;
			};
			conference?: string;
			conference_type?: string;
			notifytype?: string;
		};
	};
	'events.patch':
		| {
				calendar_uid: string;
				event_uid: string;
				eventdata: {
					title?: string;
					dateandtime?: {
						start: string;
						end: string;
						timezone?: string;
					};
					description?: string;
					location?: string;
					etag?: string | number;
					uid?: string;
					recurrenceid?: string;
					recurrence_edittype?: 'only' | 'following' | 'all';
					rrule?: string;
					notify_attendee?: 0 | 1 | 2;
					isallday?: boolean | 'true' | 'false';
					isprivate?: boolean | 'true' | 'false';
					issendnotification?: boolean | 'true' | 'false';
					transparency?: string;
					color?: string;
					attendees?: Array<{
						email: string;
						name?: string;
						status?: string;
						permission?: string;
					}>;
					reminders?: Array<{
						action: string;
						minutes: number | string;
					}>;
					attach?: {
						fileId?: string;
						rmAttachId?: string;
					};
					conference?: string;
					conference_type?: string;
					notifytype?: string;
				};
				etag?: string;
				attendeedata?: never;
		  }
		| {
				calendar_uid: string;
				event_uid: string;
				etag?: string;
				eventdata?: never;
				attendeedata: {
					attendees: Array<{
						email: string;
						zid?: string | number;
						permission?: string | number;
						attendance?: 0 | 1 | 2;
						status?: 'NEEDS-ACTION' | 'ACCEPTED' | 'DECLINED' | 'TENTATIVE';
					}>;
					notify_attendee?: 0 | 1 | 2;
				};
		  };
	'events.search': {
		calendar_uid: string;
		searchtext: string;
		start: string;
		end: string;
	};
	'events.smartAdd': {
		title: string;
	};
	'events.update': {
		calendar_uid: string;
		event_uid: string;
		eventdata: {
			title?: string;
			dateandtime: {
				start: string;
				end: string;
				timezone?: string;
			};
			description?: string;
			location?: string;
			etag?: string | number;
			uid?: string;
			recurrenceid?: string;
			recurrence_edittype?: 'only' | 'following' | 'all';
			rrule?: string;
			notify_attendee?: 0 | 1 | 2;
			isallday?: boolean | 'true' | 'false';
			isprivate?: boolean | 'true' | 'false';
			issendnotification?: boolean | 'true' | 'false';
			transparency?: string;
			color?: string;
			attendees?: Array<{
				email: string;
				name?: string;
				status?: string;
				permission?: string;
			}>;
			reminders?: Array<{
				action: string;
				minutes: number | string;
			}>;
			attach?: {
				fileId?: string;
				rmAttachId?: string;
			};
			conference?: string;
			conference_type?: string;
			notifytype?: string;
		};
		etag?: string;
	};
	'groups.list': Record<string, never>;
	'notifications.get': Record<string, never>;
	'notifications.update': {
		notification: {
			notifyemail?: string;
			emailformat?: string;
			agendanotify?: string;
			remindernotify?: boolean;
		};
	};
	'settings.get': Record<string, never>;
	'settings.update': {
		settingsdata: {
			allow_eventinvite?: string;
			default_view?: string;
			workweek_start?: string;
			theme?: string;
			workweek_end?: string;
			timezone?: string;
			weekstart?: string;
			dateformat?: string;
			fontsize?: string;
			allow_groupinvite?: string;
			event_duration?: string;
			hourstart?: number;
			hourend?: number;
			timeformat?: number;
			nonworkinghours_busy?: boolean;
			display_deniedevents?: boolean;
		};
	};
	'shares.list': {
		calendar_uid: string;
	};
	'shares.update': {
		calendar_uid: string;
		shareData: {
			mailid?: string;
			zgid?: string;
			privilege?: string;
			type: 'user' | 'group';
			mode: 'add' | 'edit' | 'delete';
		};
	};
};

export type ZohoCalendarOperationOutputs = {
	'activity.list': {
		data?: {
			lastEntityId?: string | null;
			lastIndexTime?: string | null;
			audit?: Array<Record<string, ZohoCalendarJsonValue>> | null;
		} | null;
	};
	'attachments.download': FileOutput;
	'attachments.upload': {
		attachments?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'availability.get': {
		freebusy?: Array<{
			startTime?: string | null;
			endTime?: string | null;
			fbtype?: string | null;
		}> | null;
	};
	'calendars.create': {
		calendars?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'calendars.delete': {
		calendars?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'calendars.get': {
		calendars?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'calendars.list': {
		calendars?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'calendars.update': {
		calendars?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.create': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.delete': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.get': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.list': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.listGroupAttendees': {
		attendees?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.listInstances': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.move': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.patch': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.search': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.smartAdd': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'events.update': {
		events?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'groups.list': {
		groups?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'notifications.get': {
		notification?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'notifications.update': {
		notification?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'settings.get': {
		settings?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'settings.update': {
		settings?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'shares.list': {
		share?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
	'shares.update': {
		share?: Array<Record<string, ZohoCalendarJsonValue>> | null;
	};
};
