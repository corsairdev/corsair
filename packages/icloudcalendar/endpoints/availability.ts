import { formatInstant } from '../time';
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
			const busy: { start: number; end: number }[] = [];
			for (const { event, begins, ends } of found) {
				if (
					event.showAs === 'free' ||
					event.status === 'cancelled' ||
					event.myResponse === 'declined' ||
					ends <= begins
				)
					continue;
				const last = busy.at(-1);
				if (last && begins <= last.end) last.end = Math.max(last.end, ends);
				else busy.push({ start: begins, end: ends });
			}
			return {
				busy: busy.map(({ start, end }) => ({
					start: formatInstant(start, zone),
					end: formatInstant(end, zone),
				})),
				problems,
			};
		},
	}),
};
