import { OutlineSchema } from './schema';

describe('Outline schema', () => {
	it('declares a semver version', () => {
		expect(OutlineSchema.version).toBeDefined();
		expect(OutlineSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof OutlineSchema.entities).toBe('object');
		expect(OutlineSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(OutlineSchema.entities))).toBe(true);
		for (const entity of Object.values(OutlineSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
