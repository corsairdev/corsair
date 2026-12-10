import { FraudLabsProSchema } from './schema';

describe('FraudLabsProSchema', () => {
	it('uses a semver version', () => {
		expect(FraudLabsProSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('keeps entities as an empty object', () => {
		expect(Array.isArray(FraudLabsProSchema.entities)).toBe(false);
		expect(FraudLabsProSchema.entities).toEqual({});
	});
});
