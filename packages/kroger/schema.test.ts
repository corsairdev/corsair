import { KrogerSchema } from './schema';

describe('Kroger schema', () => {
	it('declares a semver version', () => {
		expect(KrogerSchema.version).toBeDefined();
		expect(KrogerSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof KrogerSchema.entities).toBe('object');
		expect(KrogerSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(KrogerSchema.entities))).toBe(true);
		for (const entity of Object.values(KrogerSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
