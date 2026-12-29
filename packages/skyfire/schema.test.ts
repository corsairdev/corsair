import { SkyfireSchema } from './schema';

describe('Skyfire schema', () => {
	it('declares a semver version', () => {
		expect(SkyfireSchema.version).toBeDefined();
		expect(SkyfireSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof SkyfireSchema.entities).toBe('object');
		expect(SkyfireSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(SkyfireSchema.entities))).toBe(true);
		for (const entity of Object.values(SkyfireSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});
