import { GoodySchema } from './schema';

describe('Goody schema', () => {
	it('declares a semver version', () => {
		expect(GoodySchema.version).toBeDefined();
		expect(GoodySchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof GoodySchema.entities).toBe('object');
		expect(GoodySchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(GoodySchema.entities))).toBe(true);
		for (const entity of Object.values(GoodySchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});
