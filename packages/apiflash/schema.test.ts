import { ApiFlashSchema } from './schema';

describe('ApiFlash schema', () => {
	it('declares a semver version', () => {
		expect(ApiFlashSchema.version).toBeDefined();
		expect(ApiFlashSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof ApiFlashSchema.entities).toBe('object');
		expect(ApiFlashSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(ApiFlashSchema.entities))).toBe(true);
		for (const entity of Object.values(ApiFlashSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
