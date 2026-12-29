import { createCorsair } from 'corsair/core';
import { memberspace } from './index';

const key = process.env.MEMBERSPACE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live MemberSpace check. Set MEMBERSPACE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [memberspace({ key })] });
	expect(await app.memberspace.api.sites.list({})).toBeDefined();
});
