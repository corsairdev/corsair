import { createCorsair } from 'corsair';
import { mxtoolbox } from './index';

// Live run against MXToolbox. Opt in with CORSAIR_RUN_LIVE=1 and
// MXTOOLBOX_API_KEY. A Free key has 64 DNS lookups a day and no network
// lookups; this suite uses 16 DNS lookups and tries each network command once,
// recording what the plan allows.
const key = process.env.MXTOOLBOX_API_KEY;
const runLive = process.env.CORSAIR_RUN_LIVE === '1';

if (!runLive || !key) {
	console.warn(
		'Set CORSAIR_RUN_LIVE=1 and MXTOOLBOX_API_KEY to run the live MXToolbox suite.',
	);
}

const live = runLive && key ? it : it.skip;

function client() {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [mxtoolbox({ key, permissions: { mode: 'open' } })],
	}).mxtoolbox.api;
}

const lines: string[] = [];
function log(op: string, result: string) {
	lines.push(`${op.padEnd(22)} ${result}`);
}

type Lookup = {
	Command?: string | null;
	Failed?: unknown[] | null;
	Warnings?: unknown[] | null;
	Passed?: unknown[] | null;
	Information?: unknown[] | null;
	Errors?: unknown[] | null;
};
const summary = (r: Lookup) =>
	`${r.Command} passed=${r.Passed?.length ?? 0} warnings=${r.Warnings?.length ?? 0} failed=${r.Failed?.length ?? 0} info=${r.Information?.length ?? 0} errors=${r.Errors?.length ?? 0}`;

afterAll(() => {
	if (lines.length) console.log(`MXToolbox live run\n${lines.join('\n')}`);
});

live(
	'runs every operation against the live API',
	async () => {
		const api = client();
		const before = await api.usage.get({});
		log(
			'usage.get',
			`ok   dns ${before.DnsRequests}/${before.DnsMax} network ${before.NetworkRequests}/${before.NetworkMax}`,
		);
		expect(typeof before.DnsMax).toBe('number');

		const dns = [
			['a', 'example.com'],
			['aaaa', 'google.com'],
			['asn', '8.8.8.8'],
			['bimi', 'cnn.com'],
			['dmarc', 'google.com'],
			['dns', 'example.com'],
			['mtaSts', 'gmail.com'],
			['mx', 'gmail.com'],
			['ptr', '8.8.8.8'],
			['soa', 'example.com'],
			['spf', 'google.com'],
			['tlsrpt', 'gmail.com'],
			['txt', 'example.com'],
		] as const;
		for (const [op, argument] of dns) {
			const result = (await api.lookup[op]({ argument })) as Lookup;
			log(`lookup.${op}`, `ok   ${summary(result)}`);
			expect(result.Command).toBeTruthy();
		}
		const dkim = (await api.lookup.dkim({
			domain: 'google.com',
			selector: '20230601',
		})) as Lookup;
		log('lookup.dkim', `ok   ${summary(dkim)}`);
		const run = (await api.lookup.run({
			command: 'mx',
			argument: 'example.com',
		})) as Lookup;
		log('lookup.run (mx)', `ok   ${summary(run)}`);
		expect(run.Command).toBe('mx');

		// Network lookups count against the network quota (0 on Free); arin is
		// refused on Free ("Command is not allowed").
		const network = [
			['blacklist', 'example.com'],
			['http', 'example.com'],
			['https', 'example.com'],
			['ping', 'example.com'],
			['smtp', 'gmail-smtp-in.l.google.com'],
			['trace', 'example.com'],
			['arin', '8.8.8.8'],
		] as const;
		for (const [op, argument] of network) {
			try {
				const result = (await api.lookup[op]({ argument })) as Lookup;
				log(`lookup.${op}`, `ok   ${summary(result)}`);
			} catch (error) {
				const status = (error as { status?: number }).status;
				log(`lookup.${op}`, `HTTP ${status} ${(error as Error).message}`);
				expect([400, 401, 403, 429]).toContain(status);
			}
		}
		try {
			const tcp = (await api.lookup.tcp({
				argument: 'example.com',
				port: '443',
			})) as Lookup;
			log('lookup.tcp', `ok   ${summary(tcp)}`);
		} catch (error) {
			const status = (error as { status?: number }).status;
			log('lookup.tcp', `HTTP ${status} ${(error as Error).message}`);
			expect([400, 401, 403, 429]).toContain(status);
		}

		const monitors = await api.monitors.list({});
		log('monitors.list', `ok   ${monitors.length} monitors`);
		expect(Array.isArray(monitors)).toBe(true);
		const filtered = await api.monitors.list({ command: 'mx', tag: 'none' });
		log('monitors.list filter', `ok   ${filtered.length} monitors`);
		const uid = monitors[0]?.MonitorUID;
		if (uid) {
			const one = await api.monitors.get({ monitorUid: uid });
			log('monitors.get', `ok   ${one.length}`);
			const tags = await api.monitors.listTags({ monitorUid: uid });
			log('monitors.listTags', `ok   ${tags.length} tags`);
		} else {
			// No monitors on a Free account: an unknown id answers 404.
			for (const [op, call] of [
				['monitors.get', () => api.monitors.get({ monitorUid: '1234567890' })],
				[
					'monitors.listTags',
					() => api.monitors.listTags({ monitorUid: '1234567890' }),
				],
			] as const) {
				const status = await call().then(
					() => 200,
					(e: { status?: number }) => e.status,
				);
				log(op, `HTTP ${status} (no monitors on this plan, expected)`);
				expect(status).toBe(404);
			}
		}

		const after = await api.usage.get({});
		log(
			'usage.get (after)',
			`ok   dns ${after.DnsRequests}/${after.DnsMax} network ${after.NetworkRequests}/${after.NetworkMax}`,
		);
	},
	180_000,
);
