export function mockHttp() {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('Unexpected outbound request');
	});
}

export function expectRequest(
	fetchMock: ReturnType<typeof mockHttp>,
	index: number,
	method: string,
	url: string,
	body?: unknown,
	token = 'fixture-access-token',
) {
	const [actualUrl, init] = fetchMock.mock.calls[index] ?? [];
	const actual = new URL(String(actualUrl));
	const expected = new URL(url);
	actual.searchParams.sort();
	expected.searchParams.sort();
	expect(actual.href).toBe(expected.href);
	expect(init?.method).toBe(method);
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		`Bearer ${token}`,
	);
	if (body === undefined) expect(init?.body).toBeUndefined();
	else expect(JSON.parse(String(init?.body))).toEqual(body);
}

// Google JSON errors use an HTTP status, a canonical status string and optional
// ErrorInfo details. The diagnostic includes a provider message.
export function googleFailure(
	status: number,
	canonicalStatus: string,
	reason: string,
): Response {
	return Response.json(
		{
			error: {
				code: status,
				status: canonicalStatus,
				message: 'The service is temporarily unavailable.',
				details: [
					{
						'@type': 'type.googleapis.com/google.rpc.ErrorInfo',
						reason,
						domain: 'googleapis.com',
						metadata: { value: 'private customer value' },
					},
				],
			},
		},
		{ status },
	);
}
