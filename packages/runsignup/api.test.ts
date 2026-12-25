import { send } from './client';

const token = process.env.RUNSIGNUP_ACCESS_TOKEN;
const callerToken = process.env.RUNSIGNUP_CALLER_TOKEN;
const callerSecret = process.env.RUNSIGNUP_CALLER_SECRET;
if (!token)
	process.stderr.write(
		'Skipping the RunSignup live check. Set RUNSIGNUP_ACCESS_TOKEN to run it.\n',
	);
(token ? it : it.skip)(
	'reads from a real account',
	async () => {
		expect(
			await send(
				JSON.stringify({ token, callerToken, callerSecret }),
				'races.list',
				{ results_per_page: 1 },
			),
		).toHaveProperty('races');
	},
	65_000,
);
