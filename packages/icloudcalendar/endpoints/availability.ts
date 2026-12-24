import { account } from '../dav';
import { describeEvent } from '../ics';
import { format, instant } from '../time';
import { search } from './events';
import { operation } from './operation';
import { schemas } from './types';

export const availability = {
	get: operation({
		...schemas.availabilityGet,
		riskLevel: 'read',
		description:
			'Get the busy times in a date range, without event details. Free, cancelled and declined events are left out',
		run: async (key, range) => {
			const { found, problems, zone } = await search(
				key,
				'availability.get',
				range,
			);
			const { addresses } = await account(key);
			const busy: { start: number; end: number }[] = [];
			for (const { occurrence, place, file, begins } of found) {
				const event = describeEvent(occurrence, place, file, addresses);
				if (
					event.showAs === 'free' ||
					event.status === 'cancelled' ||
					event.myResponse === 'declined'
				)
					continue;
				const end = instant(occurrence.end, zone);
				if (end <= begins) continue;
				const last = busy.at(-1);
				if (last && begins <= last.end) last.end = Math.max(last.end, end);
				else busy.push({ start: begins, end });
			}
			const show = (utc: number) =>
				format({ allDay: false, wall: zone.toWall(utc), zone });
			return {
				busy: busy.map(({ start, end }) => ({
					start: show(start),
					end: show(end),
				})),
				problems,
			};
		},
	}),
};
