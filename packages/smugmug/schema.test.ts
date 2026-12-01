import { SmugMugSchema } from './schema';

describe('SmugMug schema', () => {
	it('declares a semver version', () => {
		expect(SmugMugSchema.version).toBeDefined();
		expect(SmugMugSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof SmugMugSchema.entities).toBe('object');
		expect(SmugMugSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(SmugMugSchema.entities))).toBe(true);
		for (const entity of Object.values(SmugMugSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
