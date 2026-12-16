import { ExistEndpointOutputSchemas } from './endpoints/types';

describe('attributes.acquire response', () => {
	it('accepts a success item that names the template, as Exist sends for a new attribute', () => {
		// The reply Exist sent on 2026-12-15 for acquire({ attributes: [{ template: 'mood' }] }):
		// the success item carried `template` and no `name`.
		const reply = { success: [{ template: 'mood' }], failed: [] };
		expect(ExistEndpointOutputSchemas.attributesAcquire.parse(reply)).toEqual(
			reply,
		);
	});

	it('still accepts a success item that names an existing attribute', () => {
		const reply = { success: [{ name: 'mood_note' }], failed: [] };
		expect(ExistEndpointOutputSchemas.attributesAcquire.parse(reply)).toEqual(
			reply,
		);
	});
});

describe('default OAuth scopes', () => {
	it("never asks for every scope, which breaks Exist's consent page", async () => {
		const { EXIST_DEFAULT_SCOPES, EXIST_READ_SCOPES, EXIST_WRITE_SCOPES } =
			await import('./index');
		expect(EXIST_DEFAULT_SCOPES.length).toBeLessThan(
			EXIST_READ_SCOPES.length + EXIST_WRITE_SCOPES.length,
		);
		expect(EXIST_DEFAULT_SCOPES).not.toContain('weather_write');
		expect(EXIST_DEFAULT_SCOPES).toContain('manual_write');
		expect(EXIST_DEFAULT_SCOPES).toContain('mood_write');
	});
});
