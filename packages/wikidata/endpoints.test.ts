// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { createCorsair } from 'corsair/core';
import { wikidata } from './index';

const transport = jest.spyOn(globalThis, 'fetch');
const reply = (body: unknown) =>
	new Response(JSON.stringify(body), {
		headers: { 'Content-Type': 'application/json' },
	});
const {
	wikidata: { api },
} = createCorsair({ plugins: [wikidata()] });
beforeEach(() => {
	transport.mockReset();
	transport.mockRejectedValue(new Error('Unexpected network access'));
});
afterAll(() => transport.mockRestore());
// Reduced public response fixtures. Replace prose, personal data and media URLs.
it('items.search', async () => {
	const body = {
		results: [
			{
				id: 'Q42',
				'display-label': { language: 'mul', value: 'Douglas Adams' },
				description: {
					language: 'en',
					value: 'British science fiction writer and humorist (1952–2001)',
				},
				match: { type: 'label', language: 'mul', text: 'Douglas Adams' },
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.search({
		q: 'Douglas Adams',
		language: 'en',
		limit: 2,
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/search/items?q=Douglas+Adams&language=en&limit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.search({ q: 'Douglas Adams', language: 'en', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('items.suggest', async () => {
	const body = {
		results: [
			{
				id: 'Q28421831',
				'display-label': { language: 'en', value: 'Douglas Adams' },
				description: {
					language: 'en',
					value: 'American environmental engineer',
				},
				match: { type: 'label', language: 'en', text: 'Douglas Adams' },
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.suggest({
		q: 'Douglas Adams',
		language: 'en',
		limit: 2,
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/suggest/items?q=Douglas+Adams&language=en&limit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.suggest({ q: 'Douglas Adams', language: 'en', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('items.get', async () => {
	const body = {
		id: 'Q42',
		type: 'item',
		labels: { ar: 'دوغلاس آدمز' },
		descriptions: {
			en: 'British science fiction writer and humorist (1952–2001)',
		},
		aliases: { ar: ['دوغلاس نويل آدمز'] },
		statements: {
			P31: [
				{
					property: { id: 'P31', data_type: 'wikibase-item' },
					value: { type: 'value', content: 'Q5' },
					id: 'Q42$F078E5B3-F9A8-480E-B7AC-D97778CBBEF9',
					rank: 'normal',
					qualifiers: [
						{
							property: { id: 'P805', data_type: 'wikibase-item' },
							value: { type: 'value', content: 'Q42395533' },
						},
					],
					references: [
						{
							parts: [
								{
									property: { id: 'P248', data_type: 'wikibase-item' },
									value: { type: 'value', content: 'Q19938912' },
								},
							],
							hash: 'a4d108601216cffd2ff1819ccf12b483486b62e7',
						},
					],
				},
			],
		},
		sitelinks: {
			afwiki: {
				title: 'Douglas Adams',
				badges: [],
				url: 'https://af.wikipedia.org/wiki/Douglas_Adams',
			},
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.get({ id: 'Q42' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.items.get({ id: 'Q42' })).rejects.toThrow(/response/);
});
it('items.labels', async () => {
	const body = { ar: 'دوغلاس آدمز' };
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.labels({ id: 'Q42' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/labels',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.items.labels({ id: 'Q42' })).rejects.toThrow(/response/);
});
it('items.labelInLanguage', async () => {
	const body = 'Douglas Adams';
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.labelInLanguage({ id: 'Q42', language: 'mul' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/labels/mul',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.labelInLanguage({ id: 'Q42', language: 'mul' }),
	).rejects.toThrow(/response/);
});
it('items.labelWithFallback', async () => {
	const body = 'Douglas Adams';
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.labelWithFallback({
		id: 'Q42',
		language: 'en',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/labels_with_language_fallback/en',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.labelWithFallback({ id: 'Q42', language: 'en' }),
	).rejects.toThrow(/response/);
});
it('items.descriptions', async () => {
	const body = { af: 'Engelse skrywer en humoris (1952–2001)' };
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.descriptions({ id: 'Q42' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/descriptions',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.items.descriptions({ id: 'Q42' })).rejects.toThrow(
		/response/,
	);
});
it('items.descriptionInLanguage', async () => {
	const body = 'British science fiction writer and humorist (1952–2001)';
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.descriptionInLanguage({
		id: 'Q42',
		language: 'en',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/descriptions/en',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.descriptionInLanguage({ id: 'Q42', language: 'en' }),
	).rejects.toThrow(/response/);
});
it('items.descriptionWithFallback', async () => {
	const body = 'British science fiction writer and humorist (1952–2001)';
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.descriptionWithFallback({
		id: 'Q42',
		language: 'en',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/descriptions_with_language_fallback/en',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.descriptionWithFallback({ id: 'Q42', language: 'en' }),
	).rejects.toThrow(/response/);
});
it('items.aliases', async () => {
	const body = { ar: ['دوغلاس نويل آدمز'] };
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.aliases({ id: 'Q42' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/aliases',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.items.aliases({ id: 'Q42' })).rejects.toThrow(/response/);
});
it('items.aliasesInLanguage', async () => {
	const body = ['Douglas Noël Adams'];
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.aliasesInLanguage({
		id: 'Q42',
		language: 'mul',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/aliases/mul',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.aliasesInLanguage({ id: 'Q42', language: 'mul' }),
	).rejects.toThrow(/response/);
});
it('items.statements', async () => {
	const body = {
		P31: [
			{
				property: { id: 'P31', data_type: 'wikibase-item' },
				value: { type: 'value', content: 'Q5' },
				id: 'Q42$F078E5B3-F9A8-480E-B7AC-D97778CBBEF9',
				rank: 'normal',
				qualifiers: [
					{
						property: { id: 'P805', data_type: 'wikibase-item' },
						value: { type: 'value', content: 'Q42395533' },
					},
				],
				references: [
					{
						parts: [
							{
								property: { id: 'P248', data_type: 'wikibase-item' },
								value: { type: 'value', content: 'Q19938912' },
							},
						],
						hash: 'a4d108601216cffd2ff1819ccf12b483486b62e7',
					},
				],
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.statements({ id: 'Q42', property: 'P31' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/statements?property=P31',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.statements({ id: 'Q42', property: 'P31' }),
	).rejects.toThrow(/response/);
});
it('items.statement', async () => {
	const body = {
		property: { id: 'P31', data_type: 'wikibase-item' },
		value: { type: 'value', content: 'Q5' },
		id: 'Q42$F078E5B3-F9A8-480E-B7AC-D97778CBBEF9',
		rank: 'normal',
		qualifiers: [
			{
				property: { id: 'P805', data_type: 'wikibase-item' },
				value: { type: 'value', content: 'Q42395533' },
			},
		],
		references: [
			{
				parts: [
					{
						property: { id: 'P248', data_type: 'wikibase-item' },
						value: { type: 'value', content: 'Q19938912' },
					},
				],
				hash: 'a4d108601216cffd2ff1819ccf12b483486b62e7',
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.statement({
		id: 'Q42',
		statementId: 'Q42$F078E5B3-F9A8-480E-B7AC-D97778CBBEF9',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/statements/Q42%24F078E5B3-F9A8-480E-B7AC-D97778CBBEF9',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.statement({
			id: 'Q42',
			statementId: 'Q42$F078E5B3-F9A8-480E-B7AC-D97778CBBEF9',
		}),
	).rejects.toThrow(/response/);
});
it('properties.search', async () => {
	const body = {
		results: [
			{
				id: 'P31',
				'display-label': { language: 'en', value: 'instance of' },
				description: { language: 'en', value: 'Example' },
				match: { type: 'label', language: 'en', text: 'instance of' },
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.search({
		q: 'instance of',
		language: 'en',
		limit: 2,
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/search/properties?q=instance+of&language=en&limit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.properties.search({ q: 'instance of', language: 'en', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('properties.suggest', async () => {
	const body = {
		results: [
			{
				id: 'P31',
				'display-label': { language: 'en', value: 'instance of' },
				description: { language: 'en', value: 'Example' },
				match: { type: 'label', language: 'en', text: 'instance of' },
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.suggest({
		q: 'instance of',
		language: 'en',
		limit: 2,
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/suggest/properties?q=instance+of&language=en&limit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.properties.suggest({ q: 'instance of', language: 'en', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('properties.get', async () => {
	const body = {
		id: 'P31',
		type: 'property',
		labels: { en: 'instance of' },
		descriptions: { en: 'Example' },
		aliases: { fr: ['est un'] },
		statements: {
			P1628: [
				{
					property: { id: 'P1628', data_type: 'url' },
					value: {
						type: 'value',
						content: 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type',
					},
					id: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
					rank: 'normal',
					qualifiers: [],
					references: [
						{
							parts: [
								{
									property: { id: 'P248', data_type: 'wikibase-item' },
									value: { type: 'value', content: 'Q141905753' },
								},
							],
							hash: '99684215577639a4146f0389aefc08c474604e0c',
						},
					],
				},
			],
		},
		data_type: 'wikibase-item',
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.get({ id: 'P31' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.properties.get({ id: 'P31' })).rejects.toThrow(/response/);
});
it('properties.labels', async () => {
	const body = { acm: 'نوع من' };
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.labels({ id: 'P31' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/labels',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.properties.labels({ id: 'P31' })).rejects.toThrow(
		/response/,
	);
});
it('properties.labelInLanguage', async () => {
	const body = 'instance of';
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.labelInLanguage({
		id: 'P31',
		language: 'en',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/labels/en',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.properties.labelInLanguage({ id: 'P31', language: 'en' }),
	).rejects.toThrow(/response/);
});
it('properties.labelWithFallback', async () => {
	const body = 'instance of';
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.labelWithFallback({
		id: 'P31',
		language: 'en',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/labels_with_language_fallback/en',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.properties.labelWithFallback({ id: 'P31', language: 'en' }),
	).rejects.toThrow(/response/);
});
it('properties.descriptions', async () => {
	const body = {
		ar: 'يُعتبر هذا الموضوع مثالًا وعضوًا خاصا في ذلك الصنف؛ يختلف عن P279 (صنف فرعي من)؛ على سبيل المثال: إيفرست هو نموذج لجبل؛ أما البركان فهو صنف فرعي',
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.descriptions({ id: 'P31' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/descriptions',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.properties.descriptions({ id: 'P31' })).rejects.toThrow(
		/response/,
	);
});
it('properties.descriptionInLanguage', async () => {
	const body = 'Example';
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.descriptionInLanguage({
		id: 'P31',
		language: 'en',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/descriptions/en',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.properties.descriptionInLanguage({ id: 'P31', language: 'en' }),
	).rejects.toThrow(/response/);
});
it('properties.descriptionWithFallback', async () => {
	const body = 'Example';
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.descriptionWithFallback({
		id: 'P31',
		language: 'en',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/descriptions_with_language_fallback/en',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.properties.descriptionWithFallback({ id: 'P31', language: 'en' }),
	).rejects.toThrow(/response/);
});
it('properties.aliases', async () => {
	const body = { am: ['አይነት'] };
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.aliases({ id: 'P31' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/aliases',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.properties.aliases({ id: 'P31' })).rejects.toThrow(
		/response/,
	);
});
it('properties.aliasesInLanguage', async () => {
	const body = ['is a'];
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.aliasesInLanguage({
		id: 'P31',
		language: 'en',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/aliases/en',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.properties.aliasesInLanguage({ id: 'P31', language: 'en' }),
	).rejects.toThrow(/response/);
});
it('properties.statements', async () => {
	const body = {
		P1628: [
			{
				property: { id: 'P1628', data_type: 'url' },
				value: {
					type: 'value',
					content: 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type',
				},
				id: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
				rank: 'normal',
				qualifiers: [],
				references: [
					{
						parts: [
							{
								property: { id: 'P248', data_type: 'wikibase-item' },
								value: { type: 'value', content: 'Q141905753' },
							},
						],
						hash: '99684215577639a4146f0389aefc08c474604e0c',
					},
				],
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.statements({
		id: 'P31',
		property: 'P1628',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/statements?property=P1628',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.properties.statements({ id: 'P31', property: 'P1628' }),
	).rejects.toThrow(/response/);
});
it('properties.statement', async () => {
	const body = {
		property: { id: 'P1628', data_type: 'url' },
		value: {
			type: 'value',
			content: 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type',
		},
		id: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
		rank: 'normal',
		qualifiers: [],
		references: [
			{
				parts: [
					{
						property: { id: 'P248', data_type: 'wikibase-item' },
						value: { type: 'value', content: 'Q141905753' },
					},
				],
				hash: '99684215577639a4146f0389aefc08c474604e0c',
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.statement({
		id: 'P31',
		statementId: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/properties/P31/statements/P31%24696d3f45-4cba-b3db-1648-0da6c3b29380',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.properties.statement({
			id: 'P31',
			statementId: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
		}),
	).rejects.toThrow(/response/);
});
it('statements.get', async () => {
	const body = {
		property: { id: 'P1628', data_type: 'url' },
		value: {
			type: 'value',
			content: 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type',
		},
		id: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
		rank: 'normal',
		qualifiers: [],
		references: [
			{
				parts: [
					{
						property: { id: 'P248', data_type: 'wikibase-item' },
						value: { type: 'value', content: 'Q141905753' },
					},
				],
				hash: '99684215577639a4146f0389aefc08c474604e0c',
			},
		],
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.statements.get({
		statementId: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/statements/P31%24696d3f45-4cba-b3db-1648-0da6c3b29380',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.statements.get({
			statementId: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
		}),
	).rejects.toThrow(/response/);
});
it('properties.dataTypes', async () => {
	const body = { commonsMedia: 'string' };
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.properties.dataTypes({});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/property-data-types',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.properties.dataTypes({})).rejects.toThrow(/response/);
});
it('items.sitelinks', async () => {
	const body = {
		afwiki: {
			title: 'Douglas Adams',
			badges: [],
			url: 'https://af.wikipedia.org/wiki/Douglas_Adams',
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.sitelinks({ id: 'Q42' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/sitelinks',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.items.sitelinks({ id: 'Q42' })).rejects.toThrow(/response/);
});
it('items.sitelink', async () => {
	const body = {
		title: 'Douglas Adams',
		badges: ['Q17437798'],
		url: 'https://en.wikipedia.org/wiki/Douglas_Adams',
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.items.sitelink({ id: 'Q42', site: 'enwiki' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibase/v1/entities/items/Q42/sitelinks/enwiki',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.items.sitelink({ id: 'Q42', site: 'enwiki' }),
	).rejects.toThrow(/response/);
});
it('lexemes.get', async () => {
	const body = {
		id: 'L1',
		lemmas: { 'sux-latn': 'ama' },
		forms: [
			{
				id: 'L1-F1',
				representations: { 'sux-latn': 'ama', 'sux-xsux': '𒂼' },
				grammatical_features: ['Q332734'],
				statements: {
					P2440: [
						{
							id: 'L1-F1$0fbbfd13-4840-be9b-fe4e-66af032ff452',
							rank: 'normal',
							qualifiers: [
								{
									property: { id: 'P459', data_type: 'wikibase-item' },
									value: { type: 'value', content: 'Q114871020' },
								},
							],
							references: [],
							property: { id: 'P2440', data_type: 'string' },
							value: { type: 'value', content: 'ama' },
						},
					],
				},
			},
		],
		senses: [
			{
				id: 'L1-S1',
				glosses: { en: 'mother' },
				statements: {
					P5137: [
						{
							id: 'L1-S1$b5a7d210-4269-b5ec-68ea-9d56b8a73f46',
							rank: 'normal',
							qualifiers: [],
							references: [
								{
									hash: 'b6d4a8631b9dfcc2b0d64ffa5ddfee6f5de8d401',
									parts: [
										{
											property: { id: 'P248', data_type: 'wikibase-item' },
											value: { type: 'value', content: 'Q7164210' },
										},
									],
								},
							],
							property: { id: 'P5137', data_type: 'wikibase-item' },
							value: { type: 'value', content: 'Q7560' },
						},
					],
				},
			},
		],
		lexical_category: 'Q1084',
		language: 'Q36790',
		statements: {
			P1343: [
				{
					id: 'L1$e30d2889-462b-19fa-1f77-1dd57ea722cb',
					rank: 'normal',
					qualifiers: [],
					references: [
						{
							hash: 'b4c23f41b467c0ffd815ebff339c07201433cb04',
							parts: [
								{
									property: { id: 'P854', data_type: 'url' },
									value: {
										type: 'value',
										content: 'http://psd.museum.upenn.edu/epsd/e302.html',
									},
								},
							],
						},
					],
					property: { id: 'P1343', data_type: 'wikibase-item' },
					value: { type: 'value', content: 'Q7164210' },
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.lexemes.get({ id: 'L1' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://www.wikidata.org/w/rest.php/wikibaselexeme/v0/entities/lexemes/L1',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.lexemes.get({ id: 'L1' })).rejects.toThrow(/response/);
});

it('preserves throttling and strips provider details', async () => {
	transport.mockResolvedValueOnce(
		new Response('do not echo', {
			status: 429,
			headers: { 'Retry-After': '120' },
		}),
	);
	await expect(
		api.items.search({ q: 'Douglas Adams', language: 'en', limit: 2 }),
	).rejects.toMatchObject({ status: 429, retryAfter: 120000 });
	expect(transport).toHaveBeenCalledTimes(1);
});
it('rejects unknown fields before dispatch', async () => {
	const input = {
		...{ q: 'Douglas Adams', language: 'en', limit: 2 },
		url: 'https://example.org',
	};
	await expect(api.items.search(input)).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
});

it('accepts only same-entity language fallback redirects', async () => {
	const a = { id: 'Q42', language: 'en' };
	for (const location of [
		'https://example.org/en',
		'/w/rest.php/wikibase/v1/entities/items/Q1/labels/en',
	]) {
		transport.mockResolvedValueOnce(
			new Response(null, { status: 307, headers: { location } }),
		);
		await expect(api.items.labelWithFallback(a)).rejects.toMatchObject({
			status: 307,
		});
	}
	transport
		.mockResolvedValueOnce(
			new Response(null, {
				status: 307,
				headers: {
					location: '/w/rest.php/wikibase/v1/entities/items/Q42/labels/mul',
				},
			}),
		)
		.mockResolvedValueOnce(reply('Example'));
	expect(await api.items.labelWithFallback(a)).toBe('Example');
	expect(transport).toHaveBeenCalledTimes(4);
});
