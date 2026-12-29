import { smoke } from './smoke';

const key = process.env.KANBANTOOL_API_KEY;
const subdomain = process.env.KANBANTOOL_SUBDOMAIN;
const enabled = key && subdomain;
if (!enabled)
	process.stderr.write(
		'Skipping KanbanTool live test. Set KANBANTOOL_API_KEY and KANBANTOOL_SUBDOMAIN to enable it.\n',
	);
(enabled ? describe : describe.skip)('KanbanTool live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!enabled) throw new Error('Missing KanbanTool test key');
		expect(await smoke(key!, subdomain!)).toBeDefined();
	}, 65000);
});
