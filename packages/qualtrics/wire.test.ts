import { createCorsair } from 'corsair/core';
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
		api().surveys.create({ SurveyName: 'Customer Satisfaction Survey' }),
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
