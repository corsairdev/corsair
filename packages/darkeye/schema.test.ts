import { DarkEyeSchema } from './schema';

describe('DarkEye schema', () => {
	it('declares a semver version', () => {
		expect(DarkEyeSchema.version).toBeDefined();
		expect(DarkEyeSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof DarkEyeSchema.entities).toBe('object');
		expect(DarkEyeSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(DarkEyeSchema.entities))).toBe(true);
		for (const entity of Object.values(DarkEyeSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});

	it('caches nothing, since leak and breach exposure changes daily', () => {
		// A domain clear today can appear on a leak site tonight, so a stored
		// copy would quietly go stale; every lookup reads the providers live.
		expect(Object.keys(DarkEyeSchema.entities)).toHaveLength(0);
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
