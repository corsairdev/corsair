import { xata } from './index';

const key = process.env.XATA_API_KEY;
const organization = process.env.XATA_ORGANIZATION_ID;

describe('xata live', () => {
	const run = key && organization ? it : it.skip;

	run('reads the organization', async () => {
		const secret = process.env.XATA_API_KEY;
		const organizationId = process.env.XATA_ORGANIZATION_ID;
		if (!secret || !organizationId) return;
		const plugin = xata({ key: secret });
		if (!plugin.endpoints || !plugin.keyBuilder)
			throw new Error('plugin is incomplete');
		const built = await plugin.keyBuilder({} as never, 'endpoint');
		const result = await plugin.endpoints.organizations.get(
			{ organization_id: organizationId },
			{ key: built, options: { key: secret } } as never,
		);
		expect(result.id.length).toBeGreaterThan(0);
	});
});

if (!key || !organization)
	console.warn('XATA_API_KEY is unset; live call skipped');
