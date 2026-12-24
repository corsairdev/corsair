import { randomUUID } from 'node:crypto';
import { account, mayHaveLanded } from '../dav';
import {
	calendarUrl,
	changeCalendar,
	defaultCalendarId,
	deleteItem,
	getCalendar,
	listCalendars,
	makeCalendar,
} from '../store';
import { operation } from './operation';
import { schemas } from './types';

export const accountOperations = {
	get: operation({
		...schemas.accountGet,
		riskLevel: 'read',
		description:
			"Get the account owner's name, email addresses and phone numbers",
		run: async (key) => {
			const { name, addresses } = await account(key);
			const starting = (scheme: string) =>
				addresses
					.filter((address) => address.startsWith(scheme))
					.map((address) => address.slice(scheme.length));
			return {
				name,
				emails: starting('mailto:'),
				phones: starting('tel:').map((phone) =>
					phone.replace(/^\+[a-z]{2}(?=\+)/, ''),
				),
			};
		},
	}),
};

export const calendars = {
	list: operation({
		...schemas.calendarsList,
		riskLevel: 'read',
		description:
			'List the calendars in the iCloud account, with their ids, names and colors',
		run: async (key) => {
			const [calendars, first] = await Promise.all([
				listCalendars(key, 'calendars.list'),
				// Good to know, not worth failing the list for.
				defaultCalendarId(key, 'calendars.list').catch(() => null),
			]);
			return {
				calendars: calendars.map((calendar) => ({
					...calendar,
					isDefault: calendar.id === first,
				})),
			};
		},
	}),
	create: operation({
		...schemas.calendarsCreate,
		riskLevel: 'write',
		description: 'Add a new, empty calendar',
		run: async (key, look) => {
			const id = randomUUID().toUpperCase();
			await makeCalendar(key, id, look).catch(async (error) => {
				// No clear answer: the id is new, so a calendar that is there now is this one.
				if (!mayHaveLanded(error)) throw error;
				await getCalendar(key, 'calendars.create', id).catch(() => {
					throw error;
				});
			});
			const calendar = await getCalendar(key, 'calendars.create', id).catch(
				// It exists by now, so a failed second look is not a failed create.
				() => ({
					id,
					name: look.name,
					color: look.color?.toUpperCase() ?? null,
					description: look.description ?? null,
					readOnly: false,
					shared: false,
				}),
			);
			return { calendar };
		},
	}),
	update: operation({
		...schemas.calendarsUpdate,
		riskLevel: 'write',
		description: "Change a calendar's name, color or description",
		run: async (key, { calendarId, ...look }) => {
			await changeCalendar(key, calendarId, look);
			return {
				calendar: await getCalendar(key, 'calendars.update', calendarId),
			};
		},
	}),
	delete: operation({
		...schemas.calendarsDelete,
		riskLevel: 'destructive',
		description:
			'Delete a calendar and every event in it. Guests of those events may be told they are cancelled',
		run: async (key, { calendarId }) => {
			// Only a calendar that holds events: the same address shape also reaches iCloud's own folders.
			await getCalendar(key, 'calendars.delete', calendarId);
			await deleteItem(
				key,
				'calendars.delete',
				await calendarUrl(key, calendarId),
			);
			return { deleted: true as const, calendarId };
		},
	}),
};
