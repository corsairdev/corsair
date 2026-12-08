import { createPersonioTokenResolver } from './auth';
import { createPersonioOperation } from './endpoints';
import type { PersonioContext } from './index';

const clientId = process.env.PERSONIO_CLIENT_ID;
const clientSecret = process.env.PERSONIO_CLIENT_SECRET;
const credentials =
	clientId && clientSecret ? { clientId, clientSecret } : undefined;
if (!credentials)
	process.stderr.write(
		'Skipping Personio live test. Set PERSONIO_CLIENT_ID and PERSONIO_CLIENT_SECRET.\n',
	);

(credentials ? it : it.skip)('lists Personio org units', async () => {
	const key = await createPersonioTokenResolver()(
		'test',
		credentials as NonNullable<typeof credentials>,
	);
	const result = await createPersonioOperation('orgUnits.list')(
		{ key, options: {} } as PersonioContext,
		{ type: 'department' },
	);
	expect(result).toBeDefined();
});
