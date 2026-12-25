import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import { crelate } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [crelate({ key: 'fixture-key', permissions: { mode: 'open' } })],
}).crelate;
const Metadata = {
	CorrelationId: '9d1c3f2e-5b7a-4e0c-8a64-1f2b3c4d5e6f',
	TimeStamp: '2027-01-01T15:00:00Z',
	Url: 'https://app.crelate.com/api3/webhooks',
	Verb: 'GET',
};
// The data differs per operation, and some tests answer in a wrong shape, so no single type fits.
const reply = (Data: unknown, Errors: object[] = [], status = 200) =>
	mock.mockResolvedValueOnce(
		Response.json({ Data, Errors, Metadata }, { status }),
	);
const sent = () => JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
const id = '62bae789-24c8-4407-3f13-deab8172db08';
const application = '0b6e2d14-7c3a-4f58-9e21-a4d8c7b6f301';

test('asks Crelate to refuse what it does not know, and joins lists with commas', async () => {
	reply([]);
	await api.contacts.list({
		emails: ['a@example.com', 'b@example.com'],
		fields: ['FirstName', 'Tags'],
		modified_after: '2027-01-01',
	});
	const { searchParams } = new URL(String(mock.mock.calls[0]![0]));
	expect(Object.fromEntries(searchParams)).toEqual({
		validation: 'strict',
		emails: 'a@example.com,b@example.com',
		fields: 'FirstName,Tags',
		modified_after: '2027-01-01',
	});
	expect(mock.mock.calls[0]![1]?.body).toBeUndefined();
});

test('never drops tags in a plain change', async () => {
	const tags = {
		'00000000-0000-0000-0000-000000000000': [{ Id: application }],
	};
	await expect(
		api.contacts.update({ id, Tags: tags } as never),
	).rejects.toThrow('there is no field Tags');
	await expect(
		api.contacts.updateMany({ entities: [{ Id: id, Tags: tags }] } as never),
	).rejects.toThrow('there is no field Tags');
	expect(mock).not.toHaveBeenCalled();
	reply(true);
	await api.contacts.replaceTags({ id, Tags: tags });
	expect(sent()).toEqual({ entity: { Tags: tags } });
	expect(endpointMeta['contacts.replaceTags'].riskLevel).toBe('destructive');
});

test('bulk calls need the records they are about', async () => {
	await expect(api.contacts.deleteMany({ ids: [] })).rejects.toThrow();
	await expect(api.jobs.updateMany({ entities: [] })).rejects.toThrow();
	await expect(
		api.jobs.updateMany({ entities: [{ Name: 'a' }] } as never),
	).rejects.toThrow('Id');
	await expect(
		api.contacts.setStatusMany({ ids: [], newStatusName: 'Active' }),
	).rejects.toThrow();
	await expect(
		api.jobs.addCandidates({ jobId: id, contact_ids: [], statusName: 'New' }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

test('sends the application id in the body, and looks for duplicates unless told not to', async () => {
	reply({ ApplicationId: application, ContactId: id, ContactMatches: [] });
	await api.applications.approve({ applicationId: application });
	expect(String(mock.mock.calls[0]![0])).toBe(
		`https://app.crelate.com/api3/applications/${application}/approve?validation=strict`,
	);
	expect(sent()).toEqual({
		ApplicationId: application,
		IgnorePossibleMatches: false,
	});
});

test('tells a refusal from a partial result and from a report', async () => {
	const failed = {
		Code: 400,
		Type: 'ValidationError',
		Status: 'Bad Request',
		Message: 'private',
	};
	reply(null, [failed]);
	const error: Error = await api.notes
		.delete({ id })
		.then(() => new Error('no failure'))
		.catch((e) => e);
	expect(error.message).toContain('reports an error');
	expect(error.message).toContain('ValidationError');
	expect(error.message).not.toContain('private');
	reply(false);
	await expect(api.notes.delete({ id })).rejects.toThrow('reports an error');
	// 206: some of it worked, so both parts come back.
	reply([{ Id: id }], [failed], 206);
	expect(await api.contacts.list({})).toMatchObject({
		Data: [{ Id: id }],
		Errors: [failed],
	});
	reply(true, [{ ...failed, Code: 200, Type: 'IgnoredField' }]);
	expect(await api.notes.delete({ id })).toMatchObject({ Data: true });
});

test('waits as long as the body of a refusal says', async () => {
	const limited = (seconds: string) =>
		mock.mockResolvedValueOnce(
			Response.json(
				{ error: 'private', status: 429, retry_after_seconds: seconds },
				{ status: 429 },
			),
		);
	limited('60');
	const error = await api.notes.delete({ id }).catch((e: Error) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 429, retryAfter: 60_000 });
	const read = new ApiError(
		{ method: 'GET', url: 'contacts.list' },
		{ url: '', ok: false, status: 429, statusText: '', body: undefined },
		'',
		{ retryAfter: 60_000 },
	);
	expect(await errorHandlers.RATE_LIMIT.handler(read)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 60_000,
	});
});

test('explains refusals', async () => {
	for (const [status, words] of [
		[401, 'credentials were not accepted'],
		[403, 'plan does not include it'],
		[409, 'found a duplicate'],
	] as const) {
		reply(
			null,
			[{ Code: status, Type: 'Refused', Message: 'private' }],
			status,
		);
		const error = await api.contacts
			.create({ FirstName: 'Ana' })
			.catch((e: Error) => e);
		expect(error).toMatchObject({ status });
		expect(String(error)).toContain(words);
		expect(String(error)).not.toContain('private');
	}
});

test('shows webhook addresses only as far as their host', async () => {
	reply([{ Id: id, Name: 'a', Url: 'https://hooks.example.com/private?k=1' }]);
	expect(await api.webhooks.list({})).toEqual({
		Data: [{ Id: id, Name: 'a', Url: 'https://hooks.example.com/[set]' }],
		Errors: [],
		Metadata,
	});
	await expect(
		api.webhooks.create({
			name: 'a',
			entityName: 'Contacts',
			operationName: 'Update',
			status: 1,
			url: 'https://hooks.example.com/[set]',
		}),
	).rejects.toThrow('[set]');
});

test('asks for approval where a stage can send an email', async () => {
	for (const name of [
		'jobs.addCandidate',
		'jobs.addCandidates',
		'jobs.moveCandidate',
		'applications.approve',
		'applications.reject',
	] as const) {
		expect(endpointMeta[name].riskLevel).toBe('destructive');
		expect(endpointMeta[name].description).toContain('automatic email');
	}
	await expect(
		api.jobs.addCandidates({
			jobId: id,
			contact_ids: Array(51).fill(id),
			statusName: 'Pass',
		}),
	).rejects.toThrow('contact_ids');
	await expect(
		api.applications.approve({
			applicationId: application,
			MatchedContactId: id,
			IgnorePossibleMatches: true,
		}),
	).rejects.toThrow('not both');
	expect(mock).not.toHaveBeenCalled();
});

test('leaves out social security and pay card numbers, and keeps custom fields', async () => {
	const CustomFields = { SocialSecurityNumber: '***1234' };
	const match = { Id: id, FirstName: 'Ana', CustomFields };
	reply([{ ...match, SocialSecurityNumber: 'private' }]);
	expect(
		await api.applications.findMatches({ applicationId: application }),
	).toMatchObject({ Data: [match] });
	reply([
		{
			Id: id,
			PayCardIdNumber: 'private',
			PayCardRoutingNumber: 'private',
			DepositAccountRoutingNumber: 'private',
			More: { SocialSecurityNumber: 'private' },
		},
	]);
	const files = JSON.stringify(await api.artifacts.list({}));
	expect(files).toContain(id);
	expect(files).not.toContain('private');
});

test('refuses to save a masked value', async () => {
	for (const SSN of ['***1234', '*****'])
		await expect(
			api.contacts.update({ id, CustomFields: { SSN } }),
		).rejects.toThrow('Crelate masks');
	expect(mock).not.toHaveBeenCalled();
	reply(id);
	await api.contacts.update({ id, CustomFields: { Rating: '***' } });
	expect(sent()).toEqual({ entity: { CustomFields: { Rating: '***' } } });
	reply(id);
	await api.notes.create({
		Display: '*****',
		ParentId: { EntityName: 'Contacts', Id: id },
	});
	await expect(
		api.contacts.updateMany({
			entities: [{ Id: id, CustomFields: { SSN: '***1234' } }],
		}),
	).rejects.toThrow('Crelate masks');
});

test('takes payments that add up', async () => {
	const pay = (Amount: number, PaymentMethodOption: 3 | 50 = 3) => ({
		InvoicePaymentOptions: [{ InvoiceId: id, Amount }],
		PaymentMethodOption,
		ReceivedOn: '2027-06-01T12:00:00Z',
	});
	for (const wrong of [pay(0), pay(-5), pay(5, 50)])
		await expect(api.payments.recognize(wrong as never)).rejects.toThrow(
			'Invalid Crelate payments.recognize input',
		);
	for (const amounts of [[25], [25, -20], [25, -25, 0]])
		await expect(
			api.payments.recognizeZeroAmount({
				...pay(1, 50),
				InvoicePaymentOptions: amounts.map((Amount) => ({
					InvoiceId: id,
					Amount,
				})),
			}),
		).rejects.toThrow('exactly two invoices');
	expect(mock).not.toHaveBeenCalled();
});
