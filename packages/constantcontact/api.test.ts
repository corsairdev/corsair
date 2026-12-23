import { createCorsair } from 'corsair/core';
import { constantcontact } from './index';

const key = process.env.CONSTANTCONTACT_ACCESS_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping Constant Contact live tests. Set CONSTANTCONTACT_ACCESS_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('Constant Contact live', () => {
	it('lists contacts', async () => {
		const api = createCorsair({ plugins: [constantcontact({ key })] })
			.constantcontact.api;
		const result = await api.contacts.list({ limit: 1 });
		expect(result).toBeDefined();
	});
});
