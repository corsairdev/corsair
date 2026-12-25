import { createCorsair } from 'corsair/core';
import { safetyculture } from './index';

const key = process.env.SAFETYCULTURE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Mitti (SafetyCulture) check. Set SAFETYCULTURE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [safetyculture({ key })] });
	expect(
		await app.safetyculture.api.templates.search({
			limit: 50,
			field: ['template_id', 'name', 'modified_at'],
			modified_after: '2026-12-01T00:00:00Z',
		}),
	).toBeDefined();
});
