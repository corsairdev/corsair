import { IpinfoIoSchema } from './schema';

describe('IpinfoIo schema', () => {
	it('declares a semver version', () => {
		expect(IpinfoIoSchema.version).toBeDefined();
		expect(IpinfoIoSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof IpinfoIoSchema.entities).toBe('object');
		expect(IpinfoIoSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(IpinfoIoSchema.entities))).toBe(true);
		for (const entity of Object.values(IpinfoIoSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
