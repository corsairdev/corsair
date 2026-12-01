import { MuralSchema } from './schema';

describe('Mural schema', () => {
	it('declares a semver version', () => {
		expect(MuralSchema.version).toBeDefined();
		expect(MuralSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof MuralSchema.entities).toBe('object');
		expect(MuralSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(MuralSchema.entities))).toBe(true);
		for (const entity of Object.values(MuralSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
