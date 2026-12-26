import { API_ORIGIN, CHINA_API_ORIGIN } from './client';
import type { StepfunContext } from './index';
import { createStepfunOperation } from './index';

const refusal = () =>
	Response.json(
		{ error: { type: 'invalid_api_key', message: 'Incorrect API key' } },
		{ status: 401 },
	);
const models = () => Response.json({ object: 'list', data: [] });
const outage = () => new Response(null, { status: 503 });
const balance = () => Response.json({ balance: 1 });

/** Answers each platform by its host: the lookup and the call after it. */
function platforms(
	international: { lookup: () => Response; call?: () => Response },
	china: { lookup: () => Response; call?: () => Response },
) {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input) => {
			const url = new URL(String(input));
			const platform = url.origin === CHINA_API_ORIGIN ? china : international;
			return url.pathname === '/v1/models'
				? platform.lookup()
				: (platform.call ?? refusal)();
		});
	return () => fetch.mock.calls.map(([url]) => String(url));
}

const account = (key: string) =>
	createStepfunOperation('account.get')({ key } as StepfunContext, {});

it('uses the international platform for a key it accepts, and never asks China', async () => {
	const calls = platforms(
		{ lookup: models, call: balance },
		{ lookup: refusal },
	);
	await account('international-key');
	await account('international-key');
	expect(calls()).toEqual([
		`${API_ORIGIN}/v1/models`,
		`${API_ORIGIN}/v1/accounts`,
		`${API_ORIGIN}/v1/accounts`,
	]);
});

it('finds a mainland China key once and calls only that platform with it', async () => {
	const calls = platforms(
		{ lookup: refusal },
		{ lookup: models, call: balance },
	);
	await expect(account('china-key')).resolves.toMatchObject({ balance: 1 });
	await account('china-key');
	expect(calls()).toEqual([
		`${API_ORIGIN}/v1/models`,
		`${CHINA_API_ORIGIN}/v1/models`,
		`${CHINA_API_ORIGIN}/v1/accounts`,
		`${CHINA_API_ORIGIN}/v1/accounts`,
	]);
});

it('reports a key that both refuse, never calls China with it, and looks again', async () => {
	const calls = platforms({ lookup: refusal }, { lookup: refusal });
	await expect(account('bad-key')).rejects.toMatchObject({ status: 401 });
	await expect(account('bad-key')).rejects.toMatchObject({ status: 401 });
	expect(calls()).not.toContain(`${CHINA_API_ORIGIN}/v1/accounts`);
	expect(
		calls().filter((url) => url === `${CHINA_API_ORIGIN}/v1/models`),
	).toHaveLength(2);
});

it('does not call a key refused when China could not be reached', async () => {
	const calls = platforms({ lookup: refusal }, { lookup: outage });
	await expect(account('unreachable-key')).rejects.toThrow(
		'Could not reach StepFun',
	);
	expect(calls()).toHaveLength(2);
});

it('never sends a key to China when the international lookup fails, and asks again next time', async () => {
	const calls = platforms(
		{ lookup: outage, call: balance },
		{ lookup: models, call: balance },
	);
	await expect(account('outage-key')).resolves.toMatchObject({ balance: 1 });
	await account('outage-key');
	expect(calls()).toEqual([
		`${API_ORIGIN}/v1/models`,
		`${API_ORIGIN}/v1/accounts`,
		`${API_ORIGIN}/v1/models`,
		`${API_ORIGIN}/v1/accounts`,
	]);
});

it.each(['<html></html>', '{}'])(
	'does not take %s from China as a yes',
	async (body) => {
		const calls = platforms(
			{ lookup: refusal },
			{ lookup: () => new Response(body), call: balance },
		);
		await expect(account(`malformed-key-${body}`)).rejects.toThrow(
			'Could not reach StepFun',
		);
		expect(calls()).toHaveLength(2);
	},
);

it('shares one lookup between calls made together', async () => {
	const calls = platforms(
		{ lookup: refusal },
		{ lookup: models, call: balance },
	);
	await Promise.all([account('shared-key'), account('shared-key')]);
	expect(calls().filter((url) => url.endsWith('/v1/models'))).toHaveLength(2);
});

it('looks again after a call says the key is no longer valid', async () => {
	platforms({ lookup: models }, { lookup: refusal });
	await expect(account('revoked-key')).rejects.toMatchObject({ status: 401 });
	jest.restoreAllMocks();
	const calls = platforms(
		{ lookup: refusal },
		{ lookup: models, call: balance },
	);
	await account('revoked-key');
	expect(calls().at(-1)).toBe(`${CHINA_API_ORIGIN}/v1/accounts`);
});
