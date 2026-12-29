import { ShipdaySchema } from './schema';

describe('Shipday schema', () => {
	it('declares a semver version', () => {
		expect(ShipdaySchema.version).toBeDefined();
		expect(ShipdaySchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof ShipdaySchema.entities).toBe('object');
		expect(ShipdaySchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(ShipdaySchema.entities))).toBe(true);
		for (const entity of Object.values(ShipdaySchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});
