// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// Credential tests supply partial account contexts to exercise missing getters and keys.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { wikidata } from './index';

const transport = jest.spyOn(globalThis, 'fetch');
const key = 'test-only-credential';
const {
	wikidata: { api },
} = createCorsair({ plugins: [wikidata({ key })] });
const publicOnly = createCorsair({ plugins: [wikidata()] }).wikidata.api;
const reply = (value: unknown) =>
	new Response(JSON.stringify(value), {
		headers: { 'Content-Type': 'application/json' },
	});
beforeEach(() => {
	transport.mockReset();
	transport.mockRejectedValue(new Error('Unexpected request'));
});
afterAll(() => transport.mockRestore());

it('account.me uses a scoped authenticated GET', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { userinfo: { id: 123, name: 'Example' } } }),
	);
	expect(await api.account.me({})).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/w/api.php?action=query&meta=userinfo');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'GET', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
});

it('items.create uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({
			id: 'Q123',
			type: 'item',
			labels: { en: 'Example' },
			descriptions: {},
			aliases: {},
			statements: {},
			sitelinks: {},
		}),
	);
	expect(
		await api.items.create({
			item: { labels: { en: 'Example' } },
			comment: 'Update example',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/entities/items');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body)).item.labels.en).toBe('Example');
});

it('items.setLabel uses a scoped authenticated PUT', async () => {
	transport.mockResolvedValueOnce(reply('Example'));
	expect(
		await api.items.setLabel({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
			label: 'Example',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/labels/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PUT', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		label: 'Example',
	});
});

it('items.removeLabel uses a scoped authenticated DELETE', async () => {
	transport.mockResolvedValueOnce(reply('Deleted'));
	expect(
		await api.items.removeLabel({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/labels/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'DELETE', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({ comment: 'Update example' });
});

it('items.patchLabels uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(reply({ en: 'Example' }));
	expect(
		await api.items.patchLabels({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			patch: [{ op: 'add', path: '/en', value: 'Example' }],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/labels');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		patch: [{ op: 'add', path: '/en', value: 'Example' }],
	});
});

it('items.setDescription uses a scoped authenticated PUT', async () => {
	transport.mockResolvedValueOnce(reply('Example'));
	expect(
		await api.items.setDescription({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
			description: 'Example',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/descriptions/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PUT', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		description: 'Example',
	});
});

it('items.removeDescription uses a scoped authenticated DELETE', async () => {
	transport.mockResolvedValueOnce(reply('Deleted'));
	expect(
		await api.items.removeDescription({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/descriptions/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'DELETE', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({ comment: 'Update example' });
});

it('items.patchDescriptions uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(reply({ en: 'Example' }));
	expect(
		await api.items.patchDescriptions({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			patch: [{ op: 'add', path: '/en', value: 'Example' }],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/descriptions');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		patch: [{ op: 'add', path: '/en', value: 'Example' }],
	});
});

it('items.addAliases uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(reply(['Example']));
	expect(
		await api.items.addAliases({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
			aliases: ['Example'],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/aliases/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		aliases: ['Example'],
	});
});

it('items.patchAliases uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(reply({ en: ['Example'] }));
	expect(
		await api.items.patchAliases({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			patch: [{ op: 'add', path: '/en', value: ['Example'] }],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/aliases');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		patch: [{ op: 'add', path: '/en', value: ['Example'] }],
	});
});

it('items.addStatement uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
			id: 'Q123$sample',
		}),
	);
	expect(
		await api.items.addStatement({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			statement: {
				property: { id: 'P31' },
				value: { type: 'value', content: 'Q5' },
				rank: 'normal',
				qualifiers: [],
				references: [],
			},
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/statements');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		statement: {
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
		},
	});
});

it('items.replaceStatement uses a scoped authenticated PUT', async () => {
	transport.mockResolvedValueOnce(
		reply({
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
			id: 'Q123$sample',
		}),
	);
	expect(
		await api.items.replaceStatement({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			statementId: 'Q123$sample',
			statement: {
				property: { id: 'P31' },
				value: { type: 'value', content: 'Q5' },
				rank: 'normal',
				qualifiers: [],
				references: [],
			},
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/statements/Q123%24sample');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PUT', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		statement: {
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
		},
	});
});

it('items.patchStatement uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(
		reply({
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
			id: 'Q123$sample',
		}),
	);
	expect(
		await api.items.patchStatement({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			statementId: 'Q123$sample',
			patch: [{ op: 'replace', path: '/rank', value: 'normal' }],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/statements/Q123%24sample');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		patch: [{ op: 'replace', path: '/rank', value: 'normal' }],
	});
});

it('items.removeStatement uses a scoped authenticated DELETE', async () => {
	transport.mockResolvedValueOnce(reply('Deleted'));
	expect(
		await api.items.removeStatement({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			statementId: 'Q123$sample',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/statements/Q123%24sample');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'DELETE', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({ comment: 'Update example' });
});

it('items.setSitelink uses a scoped authenticated PUT', async () => {
	transport.mockResolvedValueOnce(reply({ title: 'Example', badges: [] }));
	expect(
		await api.items.setSitelink({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			site: 'enwiki',
			sitelink: { title: 'Example', badges: [] },
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/sitelinks/enwiki');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PUT', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		sitelink: { title: 'Example', badges: [] },
	});
});

it('items.removeSitelink uses a scoped authenticated DELETE', async () => {
	transport.mockResolvedValueOnce(reply('Deleted'));
	expect(
		await api.items.removeSitelink({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			site: 'enwiki',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/sitelinks/enwiki');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'DELETE', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({ comment: 'Update example' });
});

it('items.patchSitelinks uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(
		reply({ enwiki: { title: 'Example', badges: [] } }),
	);
	expect(
		await api.items.patchSitelinks({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			patch: [
				{ op: 'add', path: '/enwiki', value: { title: 'Example', badges: [] } },
			],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/items/Q123/sitelinks');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		patch: [
			{ op: 'add', path: '/enwiki', value: { title: 'Example', badges: [] } },
		],
	});
});

it('properties.setLabel uses a scoped authenticated PUT', async () => {
	transport.mockResolvedValueOnce(reply('Example'));
	expect(
		await api.properties.setLabel({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
			label: 'Example',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/properties/P123/labels/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PUT', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		label: 'Example',
	});
});

it('properties.removeLabel uses a scoped authenticated DELETE', async () => {
	transport.mockResolvedValueOnce(reply('Deleted'));
	expect(
		await api.properties.removeLabel({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/properties/P123/labels/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'DELETE', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({ comment: 'Update example' });
});

it('properties.patchLabels uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(reply({ en: 'Example' }));
	expect(
		await api.properties.patchLabels({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			patch: [{ op: 'add', path: '/en', value: 'Example' }],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/properties/P123/labels');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		patch: [{ op: 'add', path: '/en', value: 'Example' }],
	});
});

it('properties.setDescription uses a scoped authenticated PUT', async () => {
	transport.mockResolvedValueOnce(reply('Example'));
	expect(
		await api.properties.setDescription({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
			description: 'Example',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/properties/P123/descriptions/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PUT', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		description: 'Example',
	});
});

it('properties.removeDescription uses a scoped authenticated DELETE', async () => {
	transport.mockResolvedValueOnce(reply('Deleted'));
	expect(
		await api.properties.removeDescription({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/properties/P123/descriptions/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'DELETE', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({ comment: 'Update example' });
});

it('properties.patchDescriptions uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(reply({ en: 'Example' }));
	expect(
		await api.properties.patchDescriptions({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			patch: [{ op: 'add', path: '/en', value: 'Example' }],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/properties/P123/descriptions');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		patch: [{ op: 'add', path: '/en', value: 'Example' }],
	});
});

it('properties.addAliases uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(reply(['Example']));
	expect(
		await api.properties.addAliases({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
			aliases: ['Example'],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/properties/P123/aliases/en');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		aliases: ['Example'],
	});
});

it('properties.patchAliases uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(reply({ en: ['Example'] }));
	expect(
		await api.properties.patchAliases({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			patch: [{ op: 'add', path: '/en', value: ['Example'] }],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/properties/P123/aliases');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		patch: [{ op: 'add', path: '/en', value: ['Example'] }],
	});
});

it('properties.addStatement uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
			id: 'P123$sample',
		}),
	);
	expect(
		await api.properties.addStatement({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			statement: {
				property: { id: 'P31' },
				value: { type: 'value', content: 'Q5' },
				rank: 'normal',
				qualifiers: [],
				references: [],
			},
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('entities/properties/P123/statements');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		statement: {
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
		},
	});
});

it('properties.replaceStatement uses a scoped authenticated PUT', async () => {
	transport.mockResolvedValueOnce(
		reply({
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
			id: 'P123$sample',
		}),
	);
	expect(
		await api.properties.replaceStatement({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			statementId: 'P123$sample',
			statement: {
				property: { id: 'P31' },
				value: { type: 'value', content: 'Q5' },
				rank: 'normal',
				qualifiers: [],
				references: [],
			},
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain(
		'entities/properties/P123/statements/P123%24sample',
	);
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PUT', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		statement: {
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
		},
	});
});

it('properties.patchStatement uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(
		reply({
			property: { id: 'P31' },
			value: { type: 'value', content: 'Q5' },
			rank: 'normal',
			qualifiers: [],
			references: [],
			id: 'P123$sample',
		}),
	);
	expect(
		await api.properties.patchStatement({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			statementId: 'P123$sample',
			patch: [{ op: 'replace', path: '/rank', value: 'normal' }],
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain(
		'entities/properties/P123/statements/P123%24sample',
	);
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Update example',
		patch: [{ op: 'replace', path: '/rank', value: 'normal' }],
	});
});

it('properties.removeStatement uses a scoped authenticated DELETE', async () => {
	transport.mockResolvedValueOnce(reply('Deleted'));
	expect(
		await api.properties.removeStatement({
			id: 'P123',
			revision: 42,
			comment: 'Update example',
			statementId: 'P123$sample',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain(
		'entities/properties/P123/statements/P123%24sample',
	);
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'DELETE', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('if-match')).toBe('"42"');
	expect(JSON.parse(String(init?.body))).toEqual({ comment: 'Update example' });
});

it('never tries an anonymous mutation', async () => {
	await expect(
		publicOnly.items.setLabel({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
			label: 'Example',
		}),
	).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
});
it('stops on a rejected request without following redirects or exposing provider text', async () => {
	transport.mockResolvedValueOnce(
		new Response(key, {
			status: 307,
			headers: { Location: 'https://example.invalid' },
		}),
	);
	await expect(
		api.items.setLabel({
			id: 'Q123',
			revision: 42,
			comment: 'Update example',
			language: 'en',
			label: 'Example',
		}),
	).rejects.toMatchObject({ status: 307 });
	expect(transport).toHaveBeenCalledTimes(1);
});
it('never uses a constructor credential for another tenant or selected account', async () => {
	const build = wikidata({ key }).keyBuilder!;
	const base = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_api_key: async () => null },
	};
	const resolve = (ctx: unknown) =>
		build(ctx as Parameters<typeof build>[0], 'endpoint');
	expect(await resolve(base)).toBe(key);
	expect(await resolve({ ...base, tenantId: 'another' })).toBe('');
	expect(await resolve({ ...base, hasExplicitAccount: true })).toBe('');
	expect(
		await resolve({ ...base, keys: { get_api_key: async () => 'stored' } }),
	).toBe('stored');
});

it('ignores a malformed token on public reads and rejects it before account checks and edits', async () => {
	const client = createCorsair({ plugins: [wikidata({ key: key + ' ' })] })
		.wikidata.api;
	transport.mockResolvedValueOnce(
		reply({ entities: { Q42: { lastrevid: 42 } } }),
	);
	await expect(client.entities.revision({ id: 'Q42' })).resolves.toEqual({
		id: 'Q42',
		revision: 42,
	});
	expect(
		new Headers(transport.mock.calls[0]?.[1]?.headers).has('Authorization'),
	).toBe(false);
	await expect(client.account.me({})).rejects.toBeInstanceOf(AuthMissingError);
	await expect(
		client.items.setLabel({
			id: 'Q42',
			revision: 42,
			comment: 'Update example',
			language: 'en',
			label: 'Example',
		}),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(transport).toHaveBeenCalledTimes(1);
});
it('reads revision numbers without sending credentials', async () => {
	transport.mockResolvedValueOnce(
		reply({ entities: { Q42: { lastrevid: 1234 } } }),
	);
	expect(await api.entities.revision({ id: 'Q42' })).toEqual({
		id: 'Q42',
		revision: 1234,
	});
	expect(
		new Headers(transport.mock.calls[0]?.[1]?.headers).has('authorization'),
	).toBe(false);
});
it('rejects cross-entity statement edits before sending', async () => {
	await expect(
		api.items.removeStatement({
			id: 'Q42',
			statementId: 'Q43$sample',
			comment: 'Example',
			revision: 4,
		}),
	).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
});
it('does not retry a failed edit precondition', async () => {
	transport.mockResolvedValueOnce(new Response('conflict', { status: 412 }));
	await expect(
		api.items.setLabel({
			id: 'Q42',
			language: 'en',
			label: 'Example',
			revision: 4,
			comment: 'Example',
		}),
	).rejects.toMatchObject({ status: 412 });
	expect(transport).toHaveBeenCalledTimes(1);
});
