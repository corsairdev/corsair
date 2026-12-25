import { createCorsair } from 'corsair/core';
import { repairdesk } from './index';

const key = process.env.REPAIRDESK_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the RepairDesk live check. Set REPAIRDESK_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [repairdesk({ key })] });
		expect(
			await app.repairdesk.api.tickets.listMessageTemplates({}),
		).toBeDefined();
	},
	65_000,
);
