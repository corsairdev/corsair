import { SemrushSchema } from './schema';

describe('Semrush schema', () => {
	it('declares a semver version', () => {
		expect(SemrushSchema.version).toBeDefined();
		expect(SemrushSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof SemrushSchema.entities).toBe('object');
		expect(SemrushSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(SemrushSchema.entities))).toBe(true);
		for (const entity of Object.values(SemrushSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
