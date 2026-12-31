import { ApiError } from 'corsair/http';
import {
	isLarkRateLimit,
	isLarkSecretField,
	LARK_MAX_TOTAL_WAIT_MS,
	LARK_RATE_LIMIT_CONFIG,
	larkErrorMessage,
	larkRetryWaitMs,
	larkStatusFor,
	routeUrl,
	withoutRequestData,
} from './client';

const BASE = 'https://open.larksuite.com';
const KEY = 't-g1044qeGEDXTB6NDJOGV4JQX7test7Hq2';

function failed(
	request: ConstructorParameters<typeof ApiError>[0],
	// `unknown` because each case answers its own Lark body.
	body: unknown,
	status = 400,
	url = `${BASE}/open-apis/im/v1/messages?receive_id_type=chat_id`,
) {
	return new ApiError(
		request,
		{ url, ok: false, status, statusText: 'Bad Request', body },
		'Bad Request',
	);
}

const SEND = {
	method: 'POST' as const,
	url: '/open-apis/im/v1/messages',
	query: { receive_id_type: 'chat_id' },
};

describe('rebuilt errors', () => {
	it('drops the token, headers, sent body and query values', () => {
		const error = withoutRequestData(
			failed(
				{
					...SEND,
					headers: { Authorization: `Bearer ${KEY}` },
					body: {
						receive_id: 'oc_234jsi43d3ssi993d43545f',
						msg_type: 'text',
						content: '{"text":"Payroll export for Maya Okafor is attached"}',
					},
				},
				{ code: 230002, msg: 'The bot can not be outside the group.' },
			),
			KEY,
			BASE,
			new Set(['chat_id', 'text']),
		);
		const text = JSON.stringify(error);
		expect(text).not.toContain(KEY);
		expect(text).not.toContain('Maya Okafor');
		expect(text).not.toContain('oc_234jsi43d3ssi993d43545f');
		expect(error.request.headers).toBeUndefined();
		expect(error.request.body).toBe('[REDACTED]');
		expect(error.request.query).toEqual({ receive_id_type: '[REDACTED]' });
		expect(error.url).toBe(`${BASE}/open-apis/im/v1/messages?[REDACTED]`);
		expect(error.message).toBe(
			'Lark 400: The bot can not be outside the group. (code 230002)',
		);
	});

	it('drops phone numbers and emails Lark quotes back, sent or not', () => {
		const error = withoutRequestData(
			failed(
				{
					...SEND,
					body: { receive_id: 'ou_7d8a6e6df7621556ce0d21922b676706cc' },
				},
				{
					code: 99992402,
					msg: 'mobile +1 415-555-0142 and (415) 555-0199 belong to maya@northwind.example; retry in 30 seconds',
				},
			),
			KEY,
			BASE,
		);
		expect(error.message).toBe(
			'Lark 400: mobile [phone] and [phone] belong to [email]; retry in 30 seconds (code 99992402)',
		);
	});

	it('treats every field and file name of an upload as sent', () => {
		const form = new FormData();
		form.append('file_name', 'maya-okafor-intake.pdf');
		form.append('parent_node', 'fldbcO1UuPz8VwnpPx5a92abcef');
		form.append('file', new Blob(['%PDF-1.7']), 'maya-okafor-intake.pdf');
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/open-apis/drive/v1/files/upload_all',
					body: form,
				},
				{
					code: 1061043,
					msg: 'file size beyond limit. maya-okafor-intake.pdf in fldbcO1UuPz8VwnpPx5a92abcef',
				},
				400,
				`${BASE}/open-apis/drive/v1/files/upload_all`,
			),
			KEY,
			BASE,
		);
		expect(error.message).toBe(
			'Lark 400: file size beyond limit. [REDACTED] in [REDACTED] (code 1061043)',
		);
		expect(error.request.formData).toBeUndefined();
	});

	it("keeps a file's byte array out of the scrub (Sheets v2 write-image)", () => {
		const bytes = Array.from({ length: 200 }, (_, i) => i % 256);
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/open-apis/sheets/v2/spreadsheets/{spreadsheetToken}/values_image',
					path: { spreadsheetToken: 'shtcngNygNfuqhxTBf588jwgWbJ' },
					body: { range: 'Q7PlXT!A1:A1', image: bytes },
				},
				{ code: 90202, msg: 'image size over limit: 20 MB, 5 images' },
			),
			KEY,
			BASE,
		);
		expect(error.message).toBe(
			'Lark 400: image size over limit: 20 MB, 5 images (code 90202)',
		);
	});

	it("keeps a field's name and reason but drops the value it echoes (field_violations)", () => {
		const error = withoutRequestData(
			failed(SEND, {
				code: 99992402,
				msg: 'field validation failed',
				error: {
					field_violations: [
						{
							field: 'content',
							value: '{"text":"Offer letter for Dana Whitfield"}',
							description:
								'content is not a valid JSON string for msg_type text',
						},
					],
					details: [{ key: 'receive_id_type', value: 'must be chat_id here' }],
				},
			}),
			KEY,
			BASE,
			new Set(['chat_id']),
		);
		expect(JSON.stringify(error.body)).not.toContain('Dana Whitfield');
		expect(error.message).toBe(
			'Lark 400: field validation failed (code 99992402). fields: content: content is not a valid JSON string for msg_type text. receive_id_type: must be chat_id here',
		);
	});

	it('renames a body key that holds a sent value, keeping the others', () => {
		const error = withoutRequestData(
			failed(
				{
					...SEND,
					body: { receive_id: 'ou_88553eda9014c201e6969b478895c223' },
				},
				{
					code: 99992351,
					msg: 'these open ids not existed',
					error: {
						ou_88553eda9014c201e6969b478895c223: 'missing',
						log_id: 'L1',
					},
				},
			),
			KEY,
			BASE,
		);
		expect(error.body).toEqual({
			code: 99992351,
			msg: 'these open ids not existed',
			error: { '[REDACTED]#0': 'missing', log_id: 'L1' },
		});
	});

	it('scrubs path values and scans a long body quickly', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'GET',
					url: '/open-apis/im/v1/messages/{message_id}',
					path: { message_id: 'om_dc13264520392913993dd051dba21dcf' },
				},
				{
					code: 230011,
					msg: 'The message om_dc13264520392913993dd051dba21dcf was recalled.',
					error: { trace: `${KEY} ${'a'.repeat(40_000)}` },
				},
				400,
				`${BASE}/open-apis/im/v1/messages/om_dc13264520392913993dd051dba21dcf`,
			),
			KEY,
			BASE,
		);
		const started = Date.now();
		const text = JSON.stringify(withoutRequestData(error, KEY, BASE));
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		expect(text).not.toContain('om_dc13264520392913993dd051dba21dcf');
		expect(text).not.toContain(KEY);
		expect(error.url).toBe(`${BASE}/open-apis/im/v1/messages/{message_id}`);
		expect(error.message).toBe(
			'Lark 400: The message [REDACTED] was recalled. (code 230011)',
		);
	});

	it('scrubs a Lark token quoted back, even one the call never sent', () => {
		const error = withoutRequestData(
			failed(SEND, {
				code: 99991668,
				msg: 'token invalid: u-6t3WkZpBp0Fv9k0n8test9Kd4cO1gh5l',
			}),
			KEY,
			BASE,
		);
		expect(error.status).toBe(401);
		expect(error.message).toBe(
			'Lark 401: token invalid: [REDACTED] (code 99991668)',
		);
	});
});

describe('scrub keeps Lark words (Y49, Y66, Y78, Y79)', () => {
	it('keeps every word of the message but the secret, when sent values collide with it', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/open-apis/contact/v3/users',
					query: { user_id_type: 'open_id' },
					body: {
						name: 'is',
						en_name: 'a',
						nickname: 'US',
						email: 'maya.okafor@northwindlabs.co',
						mobile: '+14155550142',
					},
				},
				{
					code: 99992402,
					msg: 'field validation failed: a user is required to have a valid email in US region for open_id, got maya.okafor@northwindlabs.co',
				},
				400,
				`${BASE}/open-apis/contact/v3/users?user_id_type=open_id`,
			),
			KEY,
			BASE,
			new Set(['open_id']),
		);
		expect(error.message).toBe(
			'Lark 400: field validation failed: a user is required to have a valid email in US region for open_id, got [email] (code 99992402)',
		);
	});

	it('returns with the message intact when a secret-named and a plain field are empty (Y91)', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/open-apis/contact/v3/users',
					query: { user_id_type: 'open_id' },
					body: { name: '', mobile: '', email: '' },
				},
				{ code: 99992402, msg: 'field validation failed: name is required' },
				400,
				`${BASE}/open-apis/contact/v3/users?user_id_type=open_id`,
			),
			KEY,
			BASE,
			new Set(['open_id']),
		);
		expect(error.message).toBe(
			'Lark 400: field validation failed: name is required (code 99992402)',
		);
	});

	it('still scrubs a short value under an id field or in the path', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'GET',
					url: '/open-apis/contact/v3/departments/{department_id}',
					path: { department_id: 'D7' },
					query: { parent_id: 'P2' },
				},
				{ code: 40003, msg: 'department D7 under P2 not found' },
				404,
			),
			KEY,
			BASE,
		);
		expect(error.message).toBe(
			'Lark 404: department [REDACTED] under [REDACTED] not found (code 40003)',
		);
	});

	it('keeps a short path value and an upload form enum, scrubbing the rest (Y81)', () => {
		const form = new FormData();
		form.append('file_type', 'pdf');
		form.append('file_name', 'Q3 payroll.pdf');
		const range = withoutRequestData(
			failed(
				{
					method: 'GET',
					url: '/open-apis/sheets/v2/spreadsheets/{spreadsheetToken}/values/{range}',
					path: {
						spreadsheetToken: 'shtcnmBA6gRvOXEXoUyRsNoWeuh',
						range: 'A1',
					},
				},
				{
					code: 90202,
					msg: 'range A1 is out of shtcnmBA6gRvOXEXoUyRsNoWeuh',
				},
				400,
			),
			KEY,
			BASE,
		);
		expect(range.message).toBe(
			'Lark 400: range A1 is out of [REDACTED] (code 90202)',
		);
		const upload = withoutRequestData(
			failed(
				{ method: 'POST', url: '/open-apis/im/v1/files', body: form },
				{
					code: 234001,
					msg: 'file_type pdf does not match Q3 payroll.pdf',
				},
				400,
			),
			KEY,
			BASE,
			new Set(['opus', 'mp4', 'pdf', 'doc']),
		);
		expect(upload.message).toBe(
			'Lark 400: file_type pdf does not match [REDACTED] (code 234001)',
		);
	});

	it('scrubs the values inside a JSON string field, such as message content (Y66)', () => {
		const error = withoutRequestData(
			failed(
				{
					...SEND,
					body: {
						receive_id: 'oc_234jsi43d3ssi993d43545f',
						msg_type: 'post',
						content: JSON.stringify({
							en_us: {
								title: 'Salary review',
								content: [
									[{ tag: 'text', text: 'Maya Okafor moves to band 6' }],
								],
							},
						}),
					},
				},
				{
					code: 230001,
					msg: 'invalid content: text "Maya Okafor moves to band 6" in "Salary review" is too long',
				},
			),
			KEY,
			BASE,
			new Set(['chat_id', 'post', 'text']),
		);
		expect(error.message).toBe(
			'Lark 400: invalid content: text "[REDACTED]" in "[REDACTED]" is too long (code 230001)',
		);
	});

	it('scrubs the values of a JSON text part of an upload form', () => {
		const form = new FormData();
		form.append('file_name', 'board-minutes.pdf');
		form.append(
			'extra',
			JSON.stringify({ drive_route_token: 'doxcnQ8k2Ld9Wm4Rt' }),
		);
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/open-apis/drive/v1/medias/upload_all',
					body: form,
				},
				{
					code: 1061002,
					msg: 'params error: extra drive_route_token doxcnQ8k2Ld9Wm4Rt invalid for board-minutes.pdf',
				},
			),
			KEY,
			BASE,
		);
		expect(error.message).toBe(
			'Lark 400: params error: extra drive_route_token [REDACTED] invalid for [REDACTED] (code 1061002)',
		);
	});

	it('matches secret field names on whole segments only (Y78)', () => {
		for (const name of [
			'app_secret',
			'appSecret',
			'password',
			'access_token',
			'refresh_token',
			'otp',
			'mobile',
			'phoneNumber',
			'user_email',
			'encrypt_key',
			'verification_code',
			'card_number',
		]) {
			expect([name, isLarkSecretField(name)]).toEqual([name, true]);
		}
		for (const name of [
			'max_tokens',
			'page_number',
			'country_code',
			'keyword',
			'keywords',
			'approval_code',
			'employee_no',
			'passport_type',
			'monkey',
		]) {
			expect([name, isLarkSecretField(name)]).toEqual([name, false]);
		}
	});

	it("keeps Lark's help link and support address when the docs example sent Lark's domain (Y97)", () => {
		const error = withoutRequestData(
			failed(
				{
					...SEND,
					body: {
						receive_id: 'oc_234jsi43d3ssi993d43545f',
						msg_type: 'post',
						content:
							'{"zh_cn":{"title":"Docs","content":[[{"tag":"a","text":"Open","href":"https://open.larksuite.com/"}]]}}',
					},
				},
				{
					code: 230001,
					msg: 'Invalid href https://open.larksuite.com/ in oc_234jsi43d3ssi993d43545f; ask support@larksuite.com',
					error: {
						helps: [
							{
								url: 'https://open.larksuite.com/document/server-docs/im-v1/message/create',
								description: 'message create',
							},
						],
					},
				},
			),
			KEY,
			BASE,
		);
		expect(error.message).toBe(
			'Lark 400: Invalid href https://open.larksuite.com/ in [REDACTED]; ask support@larksuite.com (code 230001). help: https://open.larksuite.com/document/server-docs/im-v1/message/create',
		);
	});

	it('keeps coordinates and amounts, scrubbing a number sent as an id (Y98)', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/open-apis/calendar/v4/calendars/{calendar_id}/events',
					body: {
						location: { latitude: 40.7128, longitude: -74.006 },
						budget: 40000,
						attendee_id: 7,
					},
				},
				{
					code: 190002,
					msg: 'latitude 40.7128, longitude -74.006 and budget 40,000 are fine; attendee 7 not found',
				},
			),
			KEY,
			BASE,
		);
		expect(error.message).toBe(
			'Lark 400: latitude 40.7128, longitude -74.006 and budget 40,000 are fine; attendee [REDACTED] not found (code 190002)',
		);
	});

	it('scrubs a number under a secret field at any size, and only there', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/open-apis/contact/v3/users',
					query: { page_size: 50, verification_code: 4821 },
				},
				{ code: 99992402, msg: 'page_size 50 is fine but code 4821 expired' },
			),
			KEY,
			BASE,
		);
		expect(error.message).toBe(
			'Lark 400: page_size 50 is fine but code [REDACTED] expired (code 99992402)',
		);
	});
});

describe('Lark error shapes', () => {
	it('adds the fix link Lark puts in error.message (99991663, Y51)', () => {
		// A no-key GET /open-apis/im/v1/chats with a made-up t- token, 12-10.
		expect(
			larkErrorMessage(400, 'Bad Request', {
				code: 99991663,
				msg: 'Invalid access token for authorization. Please make a request with token attached.',
				error: {
					message:
						'Refer to the documentation to fix the error: https://open.larksuite.com/document/uAjLw4CM/ugTN1YjL4UTN24CO1UjN/trouble-shooting/how-to-fix-99991663-error',
					log_id: '202612101514492B71970489DE25D1B774',
				},
			}),
		).toBe(
			'Lark 400: Invalid access token for authorization. Please make a request with token attached. (code 99991663). log_id 202612101514492B71970489DE25D1B774. Refer to the documentation to fix the error: https://open.larksuite.com/document/uAjLw4CM/ugTN1YjL4UTN24CO1UjN/trouble-shooting/how-to-fix-99991663-error',
		);
	});

	it('leaves error.message out when it only repeats msg', () => {
		expect(
			larkErrorMessage(400, 'Bad Request', {
				code: 1254040,
				msg: 'BaseTokenNotFound',
				error: { message: 'BaseTokenNotFound' },
			}),
		).toBe('Lark 400: BaseTokenNotFound (code 1254040)');
	});

	it('reads the OAuth token endpoint body (code, error, error_description)', () => {
		// authen-v2 oauth/token: `{ code, error, error_description }`.
		expect(
			larkErrorMessage(400, 'Bad Request', {
				code: 20050,
				error: 'invalid_grant',
				error_description: 'The refresh token is invalid or has been used',
			}),
		).toBe(
			'Lark 400: The refresh token is invalid or has been used (invalid_grant) (code 20050)',
		);
	});

	it('keeps log_id when the message hits its length cap', () => {
		const message = larkErrorMessage(403, 'Forbidden', {
			code: 99991672,
			msg: 'No permission',
			error: {
				log_id: '2026121003404512AB34CD56EF78901234',
				helps: [{ url: `https://open.larksuite.com/${'x'.repeat(900)}` }],
			},
		});
		expect(message.length).toBeLessThanOrEqual(800);
		expect(message).toContain('log_id 2026121003404512AB34CD56EF78901234');
	});

	it('leaves out a multi-line troubleshooter and keeps a help link', () => {
		expect(
			larkErrorMessage(400, 'Bad Request', {
				code: 1254040,
				msg: 'BaseTokenNotFound',
				error: {
					troubleshooter: 'line one\nline two',
					helps: [
						{
							url: 'https://open.larksuite.com/document/uAjLw4CM/ugTN1YjL4UTN24CO1UjN/trouble-shooting',
							description: 'how to fix',
						},
					],
				},
			}),
		).toBe(
			'Lark 400: BaseTokenNotFound (code 1254040). help: https://open.larksuite.com/document/uAjLw4CM/ugTN1YjL4UTN24CO1UjN/trouble-shooting',
		);
	});

	it('maps codes to statuses: token 401, permission 403, rate limit 429, else the HTTP status', () => {
		expect(larkStatusFor(400, 99991663)).toBe(401);
		expect(larkStatusFor(200, 20005)).toBe(401);
		expect(larkStatusFor(400, 99991672)).toBe(403);
		expect(larkStatusFor(400, 99991401)).toBe(403);
		expect(larkStatusFor(400, 99991679)).toBe(403);
		expect(larkStatusFor(400, 230020)).toBe(429);
		expect(larkStatusFor(200, 1254040)).toBe(400);
		expect(larkStatusFor(404, 1069907)).toBe(404);
	});

	it('keeps the route of a URL it cannot match', () => {
		expect(routeUrl(`${BASE}/open-apis/x?y=1`, undefined, BASE)).toBe(
			`${BASE}/open-apis/x?[REDACTED]`,
		);
	});
});

describe('rate-limit retries (core would sleep any reset in full)', () => {
	function limited(
		status: number,
		code: number,
		retryAfter?: number,
	): ApiError {
		return new ApiError(
			{ method: 'GET', url: '/open-apis/im/v1/messages' },
			{
				url: `${BASE}/open-apis/im/v1/messages`,
				ok: false,
				status,
				statusText: 'Too Many Requests',
				body: { code, msg: 'request trigger frequency limit' },
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('sends each request once through core', () => {
		expect(LARK_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
		expect(LARK_RATE_LIMIT_CONFIG.headerNames?.retryAfter).toBe(
			'x-ogw-ratelimit-reset',
		);
	});

	it("knows Lark's rate-limit codes under any status", () => {
		expect(isLarkRateLimit(limited(429, 99991400))).toBe(true);
		expect(isLarkRateLimit(limited(400, 99991400))).toBe(true);
		expect(isLarkRateLimit(limited(400, 230020))).toBe(true);
		expect(isLarkRateLimit(limited(400, 232019))).toBe(true);
		expect(isLarkRateLimit(limited(429, 190005))).toBe(true);
		expect(isLarkRateLimit(limited(400, 230002))).toBe(false);
	});

	it('waits the reset, else 1, 2 and 4 seconds, three times at most', () => {
		expect(larkRetryWaitMs(limited(429, 99991400, 12_000), 1)).toBe(12_000);
		expect(larkRetryWaitMs(limited(429, 99991400), 1)).toBe(1000);
		expect(larkRetryWaitMs(limited(429, 99991400), 2)).toBe(2000);
		expect(larkRetryWaitMs(limited(429, 99991400), 3)).toBe(4000);
		expect(larkRetryWaitMs(limited(429, 99991400), 4)).toBeUndefined();
	});

	it('fails at once when the reset is more than a minute away', () => {
		expect(larkRetryWaitMs(limited(429, 99991400, 60_000), 1)).toBe(60_000);
		expect(larkRetryWaitMs(limited(429, 99991400, 60_001), 1)).toBeUndefined();
	});

	it('never retries another failure', () => {
		expect(larkRetryWaitMs(limited(400, 230002), 1)).toBeUndefined();
	});

	it('stops once the waits of one call would pass a minute in all (Y64)', () => {
		expect(LARK_MAX_TOTAL_WAIT_MS).toBe(60_000);
		expect(larkRetryWaitMs(limited(429, 99991400, 40_000), 1, 0)).toBe(40_000);
		expect(larkRetryWaitMs(limited(429, 99991400, 20_000), 2, 40_000)).toBe(
			20_000,
		);
		expect(
			larkRetryWaitMs(limited(429, 99991400, 40_000), 2, 40_000),
		).toBeUndefined();
		expect(larkRetryWaitMs(limited(429, 99991400), 3, 59_500)).toBeUndefined();
	});
});
