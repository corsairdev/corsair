// BATCH-Y Y110: a write's raw answer, returned under Y90 because it isn't the documented shape, passes
// the same masks as a normal answer: a full SSN or EIN never comes back, whether the answer is JSON of
// another shape or JSON sent as text. Build-only: the bodies are Gusto's employee fields in shapes
// Gusto doesn't document for PUT /v1/employees/{employee_id}.
import { createGustoOperation } from './endpoints';
import type { GustoContext } from './index';

const EMPLOYEE = '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d';
const SSN = '123456789';
const EIN = '987654321';

const context = {
	key: 'gusto-test-token-110a7c',
	options: {},
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as GustoContext;

function reply(body: string, contentType: string) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(body, {
				status: 200,
				headers: { 'content-type': contentType },
			}),
	);
}

const update = () =>
	createGustoOperation('employees.update')(context, {
		employee_id: EMPLOYEE,
		version: '56d00c178bc7393b2a206ed6a86afcb4',
		first_name: 'Ada',
	});

afterEach(() => jest.restoreAllMocks());

describe('a landed write answers masked (Y110)', () => {
	it('drops a full SSN and EIN from JSON of another shape', async () => {
		reply(
			JSON.stringify([
				{ uuid: EMPLOYEE, first_name: 'Ada', ssn: SSN, company: { ein: EIN } },
			]),
			'application/json',
		);
		const result = await update();
		expect(result).toMatchObject({
			landed: true,
			answer: [{ uuid: EMPLOYEE, first_name: 'Ada', company: {} }],
		});
		expect(JSON.stringify(result)).not.toContain(SSN);
		expect(JSON.stringify(result)).not.toContain(EIN);
	});

	it('drops them from JSON sent as text, and keeps the rest of the text', async () => {
		reply(
			`{"saved":true,"employee":{"first_name":"Ada","ssn":"${SSN}"}}`,
			'text/plain',
		);
		const result = await update();
		expect(result).toMatchObject({ landed: true });
		expect(JSON.stringify(result)).not.toContain(SSN);
		expect(JSON.stringify(result)).toContain('Ada');
	});
});
