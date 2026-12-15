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
