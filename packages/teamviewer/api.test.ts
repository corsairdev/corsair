import { createCorsair } from 'corsair/core';
import { teamviewer } from './index';

const key = process.env.TEAMVIEWER_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping TeamViewer live tests. Set TEAMVIEWER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('TeamViewer live API', () => {
	it('validates the script token', async () => {
		const corsair = createCorsair({ plugins: [teamviewer({ key })] });
		expect(await corsair.teamviewer.api.account.ping({})).toEqual({
			token_valid: true,
		});
	});
});
