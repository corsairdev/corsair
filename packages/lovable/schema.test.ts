import { LovableSchema } from './schema';

describe('Lovable schema', () => {
	it('declares a semver version and no entities', () => {
		expect(LovableSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(Array.isArray(LovableSchema.entities)).toBe(false);
		expect(LovableSchema.entities).toEqual({});
	});
});
