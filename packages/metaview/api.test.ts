import { createCorsair } from 'corsair/core';
import { metaview } from './index';

const key = process.env.METAVIEW_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Metaview live tests. Set METAVIEW_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Metaview live MCP', () => {
	it('returns the current workspace context', async () => {
		const corsair = createCorsair({ plugins: [metaview({ key })] });
		await expect(
			corsair.metaview.api.workspace.getContext({}),
		).resolves.toHaveProperty('data');
	});
});
