import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { qualtrics } from './index';

const surveyId = 'SV_AC9djukXwTm';
const key = 'mock-qualtrics';
function api() {
	return createCorsair({ plugins: [qualtrics({ datacenter: 'yul1', key })] })
		.qualtrics.api;
}
const meta = {
	httpStatus: '200 - OK',
	requestId: 'ba475bf2-3a9e-4895-9674-d44a2ea3bc20',
};

function queue(data: unknown, status = 200) {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(data, { status }));
}
function wire(method: string, url: string, body?: object) {
	const [address, request] = jest.mocked(fetch).mock.lastCall ?? [];
	expect(String(address)).toBe('https://yul1.qualtrics.com/API/v3' + url);
	expect(request?.method).toBe(method);
	expect(new Headers(request?.headers).get('X-API-TOKEN')).toBe(key);
	expect(request?.body).toBe(body && JSON.stringify(body));
}

it('hides Qualtrics block passwords and SSO token keys in survey definitions', async () => {
	queue({
		result: {
			Blocks: {
				BL_sample: {
					Options: {
						BlockPassword: 'example-block-password',
						NextButton: 'Continue',
					},
				},
			},
			Flow: [
				{
					SSOOptions: {
						token: { Key: 'example-sso-key', EncryptionMethod: 'AES128' },
					},
				},
			],
			Reference: { Key: 'ordinary-field' },
		},
		meta,
	});
	await expect(api().definitions.get({ surveyId })).resolves.toEqual({
		result: {
			Blocks: { BL_sample: { Options: { NextButton: 'Continue' } } },
			Flow: [{ SSOOptions: { token: { EncryptionMethod: 'AES128' } } }],
			Reference: { Key: 'ordinary-field' },
		},
		meta,
	});
});

it('continues a list using the offset from nextPage', async () => {
	const first = {
		result: {
			elements: [
				{ id: surveyId, name: 'Customer Satisfaction Survey', isActive: true },
			],
			nextPage: 'https://yul1.qualtrics.com/API/v3/surveys?offset=1',
		},
		meta,
	};
	queue(first);
	const out = await api().surveys.list({ offset: 0 });
	expect(out).toEqual(first);
	wire('GET', '/surveys?offset=0');
	const nextPage = first.result.nextPage;
	queue({
		result: { elements: [{ id: 'SV_cA1mLNA3CLmD' }], nextPage: null },
		meta,
	});
	await expect(
		api().surveys.list({
			offset: Number(new URL(nextPage).searchParams.get('offset')),
		}),
	).resolves.toMatchObject({ result: { nextPage: null } });
	wire('GET', '/surveys?offset=1');
});

it('creates a survey using the documented PascalCase body', async () => {
	const body = {
		SurveyName: 'Customer Satisfaction Survey',
		Language: 'EN',
		ProjectCategory: 'CORE',
	} as const;
	queue({
		result: { SurveyID: surveyId, DefaultBlockID: 'BL_LGLfV7cMxlfjM' },
		meta,
	});
	await expect(api().surveys.create(body)).resolves.toHaveProperty(
		'result.SurveyID',
		surveyId,
	);
	wire('POST', '/survey-definitions', body);
});

it('updates a survey without passing the path id in the body', async () => {
	const body = {
		name: 'Customer Satisfaction Survey',
		isActive: false,
		expiration: { endDate: '2027-01-03T00:00:00Z' },
	};
	queue({ meta });
	await expect(api().surveys.update({ ...body, surveyId })).resolves.toEqual({
		meta,
	});
	wire('PUT', '/surveys/SV_AC9djukXwTm', body);
});

it('deletes the identified response and sends the quota flag', async () => {
	queue({ meta });
	await expect(
		api().responses.delete({
			surveyId,
			responseId: 'R_2wi681bbsyaTItU',
			decrementQuotas: false,
		}),
	).resolves.toEqual({ meta });
	wire(
		'DELETE',
		'/surveys/SV_AC9djukXwTm/responses/R_2wi681bbsyaTItU?decrementQuotas=false',
	);
});

it('starts, polls, and downloads an export with the returned IDs', async () => {
	const progressId = 'ES_3zD4JmsKSo0S2nD';
	const fileId = 'c3VyFpbmdfaW5mbw';
	queue({
		result: { progressId, percentComplete: 0, status: 'inProgress' },
		meta,
	});
	await expect(
		api().responseExports.start({ surveyId, format: 'csv' }),
	).resolves.toHaveProperty('result.progressId', progressId);
	wire('POST', '/surveys/SV_AC9djukXwTm/export-responses', { format: 'csv' });
	queue({ result: { fileId, percentComplete: 100, status: 'complete' }, meta });
	await expect(
		api().responseExports.getProgress({
			surveyId,
			exportProgressId: progressId,
		}),
	).resolves.toHaveProperty('result.fileId', fileId);
	wire('GET', '/surveys/SV_AC9djukXwTm/export-responses/ES_3zD4JmsKSo0S2nD');
	jest.mocked(fetch).mockResolvedValueOnce(
		new Response('ResponseID\nR_2wi681bbsyaTItU\n', {
			headers: { 'Content-Type': 'text/csv' },
		}),
	);
	await expect(
		api().responseExports.download({ surveyId, fileId }),
	).resolves.toMatchObject({ contentType: 'text/csv' });
	wire('GET', '/surveys/SV_AC9djukXwTm/export-responses/c3VyFpbmdfaW5mbw/file');
});

it('keeps the documented authentication code and reason', async () => {
	queue(
		{
			meta: {
				httpStatus: '401 - Unauthorized',
				error: { errorMessage: 'invalid_client', errorCode: 'AUTH_6.0' },
				requestId: meta.requestId,
			},
		},
		401,
	);
	await expect(api().subscriptions.list({ offset: 0 })).rejects.toMatchObject({
		status: 401,
		message: 'Qualtrics HTTP 401 (AUTH_6.0): invalid_client',
	});
});

it.each(['', ' ', '-'])(
	'keeps reasons when a field or embedded secret is %j',
	async (value) => {
		queue(
			{
				meta: {
					error: {
						errorCode: 'SV_1',
						errorMessage: 'Title is invalid. Expected a name.',
					},
				},
			},
			400,
		);
		await expect(
			api().responses.update({
				surveyId,
				responseId: 'R_2wi681bbsyaTItU',
				embeddedData: { Title: value, sharedKey: value },
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'Qualtrics HTTP 400 (SV_1): Title is invalid. Expected a name.',
		});
	},
);

it('keeps the entire provider reason while removing the survey title and echoed contacts', async () => {
	queue(
		{
			meta: {
				error: {
					errorCode: 'SV_1',
					errorMessage:
						'Survey Customer Satisfaction Survey from owner@outside.org is invalid. Contact support@qualtrics.com.',
				},
			},
		},
		400,
	);
	await expect(
		api().surveys.create({
			SurveyName: 'Customer Satisfaction Survey',
			Language: 'EN',
			ProjectCategory: 'CORE',
		}),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Qualtrics HTTP 400 (SV_1): Survey [REDACTED] from [REDACTED] is invalid. Contact support@qualtrics.com.',
	});
});

it('refuses unknown nested fields and includes the validation reason', async () => {
	await expect(
		api().surveys.update({ surveyId, expiration: { typo: true } } as never),
	).rejects.toThrow('Unknown input fields');
	expect(fetch).not.toHaveBeenCalled();
});

it('reports empty success for both reads and writes', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api().surveys.list({})).resolves.toEqual({
		ok: true,
		status: 200,
	});
	await expect(api().surveys.delete({ surveyId })).resolves.toEqual({
		ok: true,
		status: 204,
	});
});

it('removes credentials even when a successful write returns an unexpected body', async () => {
	queue([{ Password: 'vendor-password', sharedKey: 'vendor-shared-key' }]);
	await expect(
		api().surveys.update({ surveyId, name: 'Customer Satisfaction Survey' }),
	).resolves.toEqual({ ok: true, status: 200, body: [{}] });
});

it('does not retry an import already in progress', async () => {
	queue(
		{ meta: { error: { errorMessage: 'Previous import still in progress' } } },
		429,
	);
	await expect(
		api().responseImports.start({
			surveyId,
			format: 'csv',
			fileUrl: 'https://example.com/responses.csv',
		}),
	).rejects.toMatchObject({ status: 429 });
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('sends documented Matrix answers and object-form translations', async () => {
	const question = {
		QuestionText: 'Rate each visit',
		QuestionType: 'Matrix' as const,
		Selector: 'Likert',
		SubSelector: 'SingleAnswer',
		Choices: { '1': { Display: 'First visit' } },
		ChoiceOrder: ['1'],
		Answers: { '1': { Display: 'Good' }, '2': { Display: 'Excellent' } },
		AnswerOrder: ['1', '2'],
		Language: {},
	};
	queue({ result: { QuestionID: 'QID1' } });
	await expect(
		api().questions.create({ surveyId, question }),
	).resolves.toHaveProperty('result.QuestionID', 'QID1');
	wire('POST', `/survey-definitions/${surveyId}/questions`, question);
});
it('sends a documented Page Break and BlockVisiblity field', async () => {
	const block = {
		Description: 'Section',
		Type: 'Standard' as const,
		BlockElements: [{ Type: 'Page Break' as const }],
		Options: { BlockVisiblity: 'Expanded' },
	};
	queue({ result: {} });
	await api().blocks.update({ surveyId, blockId: 'BL_123', block });
	wire('PUT', `/survey-definitions/${surveyId}/blocks/BL_123`, block);
});
it('requires survey creation fields and accepts ZH-S', async () => {
	await expect(
		api().surveys.create({ SurveyName: 'Sample' } as never),
	).rejects.toThrow(/Language/);
	expect(fetch).not.toHaveBeenCalled();
	queue({ result: { SurveyID: surveyId } });
	const body = {
		SurveyName: 'Sample',
		Language: 'ZH-S',
		ProjectCategory: 'CORE' as const,
	};
	await api().surveys.create(body);
	wire('POST', '/survey-definitions', body);
});
it('scrubs embedded fields named after enum fields and a token at the truncation boundary', async () => {
	const value = 'Private Person';
	const padding = '.'.repeat(4052);
	queue(
		{ meta: { error: { errorMessage: `${value} ${padding} ${key}` } } },
		400,
	);
	await expect(
		api().responses.update({
			surveyId,
			responseId: 'R_123',
			embeddedData: { Language: value },
		}),
	).rejects.toMatchObject({
		message: `Qualtrics HTTP 400: [REDACTED] ${padding} [REDACTED]`,
	});
});

it('does not substitute the default factory key for a named tenant without a token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'qualtrics', 'other');
		const c = createCorsair({
			plugins: [qualtrics({ key, datacenter: 'yul1' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const row = await db.db
			.selectFrom('corsair_accounts')
			.select('id')
			.executeTakeFirstOrThrow();
		const selected = c.withTenant('other', {
			accounts: { qualtrics: row.id },
		}).qualtrics;
		await expect(selected.api.surveys.list({})).rejects.toThrow(/qualtrics/i);
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		await db.cleanup();
	}
});

it('uses the factory credential when the default database account has no stored key', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'qualtrics');
		const corsair = createCorsair({
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
			plugins: [qualtrics({ key, datacenter: 'yul1' })],
		});
		const { keys, api } = corsair.qualtrics;
		await keys.issue_new_dek();
		expect(await keys.get_api_key()).toBeNull();
		queue({ result: { elements: [], nextPage: null }, meta });
		await api.surveys.list({});
		wire('GET', '/surveys');
	} finally {
		await database.cleanup();
	}
});
