import { createCorsair } from 'corsair/core';
import { teamupcalendar } from './index';

const key = process.env.TEAMUPCALENDAR_API_KEY;
const calendarKey = process.env.TEAMUPCALENDAR_CALENDAR_KEY;
const enabled = key && calendarKey;
if (!enabled)
	process.stderr.write(
		'Skipping the Teamup Calendar live check. Set TEAMUPCALENDAR_API_KEY, TEAMUPCALENDAR_CALENDAR_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [teamupcalendar({ key, calendarKey })],
		});
		expect(await app.teamupcalendar.api.calendar.get({})).toBeDefined();
	},
	65_000,
);
