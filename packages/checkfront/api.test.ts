import { send } from './client';

const host = process.env.CHECKFRONT_HOST;
const token = process.env.CHECKFRONT_ACCESS_TOKEN;
const enabled = host && token;
if (!enabled)
	process.stderr.write(
		'Skipping the Checkfront live check. Set CHECKFRONT_HOST and CHECKFRONT_ACCESS_TOKEN to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		expect(
			await send(JSON.stringify({ host, token }), 'company.get', {}),
		).toHaveProperty('company');
	},
	65_000,
);
