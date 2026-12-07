import { boxdSdkLoaded } from './client';
import { boxd } from './index';

describe('import cost', () => {
	it('does not load the boxd SDK until an operation runs', () => {
		const plugin = boxd();
		expect(plugin.id).toBe('boxd');
		expect(boxdSdkLoaded()).toBe(false);
		const loaded = Object.keys(require.cache).filter((path) =>
			/node_modules[\\/](@boxd-sh|@grpc|@bufbuild)[\\/]/.test(path),
		);
		expect(loaded).toEqual([]);
	});
});
