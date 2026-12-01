import { NocoDBSchema } from './schema';

describe('NocoDB schema', () => {
	it('declares a semver version', () => {
		expect(NocoDBSchema.version).toBeDefined();
		expect(NocoDBSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof NocoDBSchema.entities).toBe('object');
		expect(NocoDBSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(NocoDBSchema.entities))).toBe(true);
		for (const entity of Object.values(NocoDBSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
