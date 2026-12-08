import {
	DialMyCallsEndpointInputSchemas,
	DialMyCallsEndpointOutputSchemas,
} from './endpoints/types';

const id = '00000000-0000-4000-8000-000000000001';
const meta = { result: 'success', status: 200, request_id: id };

describe('DialMyCalls endpoint schemas', () => {
	it('keeps input and output schema operation registries in sync', () => {
		expect(Object.keys(DialMyCallsEndpointInputSchemas).sort()).toEqual(
			Object.keys(DialMyCallsEndpointOutputSchemas).sort(),
		);
		expect(Object.keys(DialMyCallsEndpointInputSchemas)).toHaveLength(56);
	});

	it('uses strict request schemas to reject undocumented callback fields', () => {
		for (const schema of Object.values(DialMyCallsEndpointInputSchemas)) {
			expect(
				schema.safeParse({ callback_url: 'https://callback.example/hook' })
					.success,
			).toBe(false);
		}
	});

	it('enforces the documented 10-message maximum and phone-recording extension limit', () => {
		const tooManyMessages =
			DialMyCallsEndpointInputSchemas.createText.safeParse({
				name: 'Notice',
				keyword_id: id,
				messages: Array.from({ length: 11 }, () => 'Message'),
				contacts: [{ phone: '5550100100' }],
			});
		expect(tooManyMessages.success).toBe(false);
		const longExtension =
			DialMyCallsEndpointInputSchemas.createRecordingPhone.safeParse({
				name: 'Recording',
				phone: '5550100100',
				extension: '12345678901',
			});
		expect(longExtension.success).toBe(false);
	});

	it('validates call add-on discriminators and the documented prompt enums', () => {
		const base = {
			name: 'Call',
			callerid_id: id,
			recording_id: id,
			contacts: [{ phone: '5550100100' }],
		};
		expect(
			DialMyCallsEndpointInputSchemas.createCall.safeParse({
				...base,
				add_ons: [
					{ type: 'optout' },
					...['beginning', 'end'].map((when) => ({
						type: 'optout',
						add_message: { gender: 'F', message: 'optnotreceive', when },
					})),
					{ type: 'record', add_message: { gender: 'F', message: 'record' } },
					{
						type: 'ptt',
						callerid_id: id,
						add_message: { gender: 'M', message: 'pttmessage2' },
					},
				],
			}).success,
		).toBe(true);
		for (const addOn of [
			{
				type: 'optout',
				add_message: { gender: 'F', message: 'optnotreceive' },
			},
			{ type: 'optout', add_message: { gender: 'F', when: 'end' } },
			{ type: 'record', add_message: { gender: 'F' } },
			{ type: 'polling' },
		]) {
			expect(
				DialMyCallsEndpointInputSchemas.createCall.safeParse({
					...base,
					add_ons: [addOn],
				}).success,
			).toBe(false);
		}
		expect(
			DialMyCallsEndpointInputSchemas.createCall.safeParse({
				...base,
				add_ons: [
					{
						type: 'ptt',
						callerid_id: id,
						add_message: { gender: 'M', message: 'unknown-prompt' },
					},
				],
			}).success,
		).toBe(false);
	});

	it('enforces Range pagination syntax and its 100-record maximum', () => {
		const schema = DialMyCallsEndpointInputSchemas.listContacts;
		expect(schema.safeParse({ range: 'records=1-100' }).success).toBe(true);
		expect(schema.safeParse({ range: 'records=201-300' }).success).toBe(true);
		expect(schema.safeParse({ range: 'records=1-101' }).success).toBe(false);
		expect(schema.safeParse({ range: '1-25' }).success).toBe(false);
	});

	it('validates access-account password requirements and phone numbers', () => {
		const valid = {
			email: 'agent@accounts.example',
			password: 'Example1',
			name: 'Agent',
		};
		expect(
			DialMyCallsEndpointInputSchemas.addAccessAccount.safeParse(valid).success,
		).toBe(true);
		expect(
			DialMyCallsEndpointInputSchemas.addAccessAccount.safeParse({
				...valid,
				password: 'lowercase1',
			}).success,
		).toBe(false);
		expect(
			DialMyCallsEndpointInputSchemas.addContact.safeParse({}).success,
		).toBe(false);
		expect(
			DialMyCallsEndpointInputSchemas.addContact.safeParse({ phone: '' })
				.success,
		).toBe(true);
	});

	it('requires the documented success envelope and UUID request ID', () => {
		const valid = {
			results: { credits_available: 2, created_at: '2024-01-01T00:00:00+0000' },
			meta,
		};
		expect(
			DialMyCallsEndpointOutputSchemas.getAccount.safeParse(valid).success,
		).toBe(true);
		expect(
			DialMyCallsEndpointOutputSchemas.getAccount.safeParse({
				...valid,
				meta: { ...meta, request_id: 'not-a-uuid' },
			}).success,
		).toBe(false);
		expect(
			DialMyCallsEndpointOutputSchemas.listContacts.safeParse({
				...valid,
				results: {},
			}).success,
		).toBe(false);
	});

	it('models documented response enums and preserves additive provider fields', () => {
		const listResponse = {
			results: [
				{
					id,
					keyword: 'NOTICE',
					status: 'active',
					provider_added_field: 'retained',
				},
			],
			meta,
		};
		expect(
			DialMyCallsEndpointOutputSchemas.listKeywords.parse(listResponse),
		).toEqual(listResponse);
		expect(
			DialMyCallsEndpointOutputSchemas.listKeywords.safeParse({
				results: [{ id, status: 'made-up' }],
				meta,
			}).success,
		).toBe(false);
	});
});
