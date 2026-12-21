import { createCorsair } from 'corsair/core';
import { cognitoforms } from './index';

const key = process.env.COGNITOFORMS_API_KEY;
const enabled = process.env.COGNITOFORMS_LIVE === '1' && key;
if (!enabled)
	process.stderr.write(
		'Skipping Cognito Forms read. Set COGNITOFORMS_LIVE=1 and COGNITOFORMS_API_KEY with Form:Read.\n',
	);
(enabled ? it : it.skip)(
	'reads forms with the configured API key',
	async () => {
		const {
			cognitoforms: { api },
		} = createCorsair({ plugins: [cognitoforms({ key })] });
		expect(Array.isArray(await api.forms.list({}))).toBe(true);
	},
);
