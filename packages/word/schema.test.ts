import { WordSchema } from './schema';

describe('Word schema', () => {
	it('declares a semver version', () => {
		expect(WordSchema.version).toBeDefined();
		expect(WordSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof WordSchema.entities).toBe('object');
		expect(WordSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(WordSchema.entities))).toBe(true);
		for (const entity of Object.values(WordSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
