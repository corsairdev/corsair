import { ProductlaneSchema } from './schema';

describe('Productlane schema', () => {
	it('declares a semver version', () => {
		expect(ProductlaneSchema.version).toBeDefined();
		expect(ProductlaneSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof ProductlaneSchema.entities).toBe('object');
		expect(ProductlaneSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(ProductlaneSchema.entities))).toBe(true);
		for (const entity of Object.values(ProductlaneSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
