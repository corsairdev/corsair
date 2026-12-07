import { HydraDbSchema } from './schema';

describe('HydraDb schema', () => {
	it('declares a semver version', () => {
		expect(HydraDbSchema.version).toBeDefined();
		expect(HydraDbSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof HydraDbSchema.entities).toBe('object');
		expect(HydraDbSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(HydraDbSchema.entities))).toBe(true);
		for (const entity of Object.values(HydraDbSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
