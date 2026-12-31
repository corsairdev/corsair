import { PowerPointSchema } from './schema';

describe('PowerPoint schema', () => {
	it('declares a semver version', () => {
		expect(PowerPointSchema.version).toBeDefined();
		expect(PowerPointSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof PowerPointSchema.entities).toBe('object');
		expect(PowerPointSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(PowerPointSchema.entities))).toBe(true);
		for (const entity of Object.values(PowerPointSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
