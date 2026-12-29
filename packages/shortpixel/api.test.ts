import { createCorsair } from 'corsair';
import { shortpixel } from './index';

// Live run against ShortPixel. Opt in with CORSAIR_RUN_LIVE=1 and
// SHORTPIXEL_API_KEY. A Free key has 100 credits a month; this suite spends at
// most 4 (one optimize, one sync optimize, one upload, one adaptive fetch on
// ShortPixel's own sample image). The CDN domain checks use a made-up
// .example domain, which is added, purged and revoked again.
const key = process.env.SHORTPIXEL_API_KEY;
const runLive = process.env.CORSAIR_RUN_LIVE === '1';

if (!runLive || !key) {
	console.warn(
		'Set CORSAIR_RUN_LIVE=1 and SHORTPIXEL_API_KEY to run the live ShortPixel suite.',
	);
}

const live = runLive && key ? it : it.skip;

function client() {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [shortpixel({ key, permissions: { mode: 'open' } })],
	}).shortpixel.api;
}

// ShortPixel's own sample images from its API docs.
const SAMPLE = 'https://shortpixel.com/img/tests/beautiful-woman.jpg';
const SAMPLE_GIF = 'https://shortpixel.com/img/tests/fox.gif';

const lines: string[] = [];
function log(op: string, result: string) {
	lines.push(`${op.padEnd(22)} ${result}`);
}
afterAll(() => {
	if (lines.length) console.log(`ShortPixel live run\n${lines.join('\n')}`);
});

type Img = {
	Status?: { Code?: unknown; Message?: unknown } | null;
	OriginalSize?: unknown;
	LossySize?: unknown;
	WebPLossySize?: unknown;
	OriginalURL?: string | null;
};
const describeImage = (r: Img) =>
	`code ${r.Status?.Code} ${r.Status?.Message} original=${r.OriginalSize ?? '-'} lossy=${r.LossySize ?? '-'} webp=${r.WebPLossySize ?? '-'}`;

live(
	'runs every operation against the live API',
	async () => {
		const api = client();

		const status = await api.account.status({});
		log(
			'account.status',
			`ok   plan=${status.PlanCode} quota=${status.APICallsQuota} used=${status.APICallsMade}`,
		);
		expect(String(status.Status?.Code)).toBe('2');
		const withDomain = await api.account.status({
			siteUrl: 'https://example.com',
		});
		log('account.status domain', `ok   DomainCheck=${withDomain.DomainCheck}`);

		const before = await api.images.status({ url: SAMPLE_GIF });
		log('images.status (none)', `ok   code ${before.Status?.Code}`);

		let optimized: Img | undefined;
		for (let attempt = 0; attempt < 4; attempt++) {
			const [first] = await api.images.optimize({
				urls: [SAMPLE],
				lossy: 1,
				wait: 25,
				convertto: '+webp',
				resize: 3,
				resizeWidth: 400,
				resizeHeight: 400,
			});
			optimized = first;
			if (String(first?.Status?.Code) === '2') break;
		}
		log('images.optimize', `ok   ${describeImage(optimized ?? {})}`);
		expect(String(optimized?.Status?.Code)).toBe('2');

		const after = await api.images.status({ url: SAMPLE });
		log(
			'images.status',
			`ok   code ${after.Status?.Code} ${after.Status?.Message}`,
		);

		const sync = await api.images.optimizeSync({
			url: SAMPLE,
			lossy: 2,
			resize: 1,
			resizeWidth: 200,
			resizeHeight: 200,
			wait: 25,
		});
		log(
			'images.optimizeSync',
			`ok   ${sync.contentType} ${sync.byteLength} bytes, base64 ${sync.contentBase64?.length ?? 0} chars`,
		);
		expect(sync.byteLength).toBeGreaterThan(0);

		// Upload the sync result back as a file.
		let uploaded = (
			await api.images.upload({
				files: [
					{
						filename: 'corsair-live.jpg',
						contentBase64: sync.contentBase64 ?? '',
						path: '/corsair/live/corsair-live.jpg',
					},
				],
				lossy: 1,
				wait: 20,
			})
		)[0];
		log('images.upload', `ok   ${describeImage(uploaded ?? {})}`);
		expect(['1', '2']).toContain(String(uploaded?.Status?.Code));
		const tempUrl = uploaded?.OriginalURL;
		if (tempUrl) {
			for (let attempt = 0; attempt < 3; attempt++) {
				const [checked] = await api.images.checkUpload({
					fileUrls: [tempUrl],
					lossy: 1,
					wait: 20,
				});
				uploaded = checked;
				if (String(checked?.Status?.Code) === '2') break;
			}
			log('images.checkUpload', `ok   ${describeImage(uploaded ?? {})}`);
		}

		const cleanup = await api.images.cleanup({ urls: [SAMPLE] });
		log('images.cleanup', `ok   ${JSON.stringify(cleanup).slice(0, 80)}`);

		const { url } = await api.images.adaptiveUrl({
			imageUrl: SAMPLE,
			width: 120,
			quality: 'lossy',
			to: 'webp',
		});
		log('images.adaptiveUrl', `ok   ${url}`);
		const adaptive = await api.images.adaptive({
			imageUrl: SAMPLE,
			width: 120,
			quality: 'lossy',
			includeData: false,
		});
		log(
			'images.adaptive',
			`ok   ${adaptive.contentType} ${adaptive.byteLength} bytes`,
		);
		expect(adaptive.byteLength).toBeGreaterThan(0);

		const known = await api.domains.read({ domain: 'example.com' });
		log('domains.read', `ok   example.com status ${known.Status}`);

		const domain = `corsair-plugin-test-${Date.now()}.example`;
		const fresh = await api.domains.read({ domain });
		log(
			'domains.read (new)',
			`ok   status ${fresh.Status} hasAccount=${fresh.HasAccount}`,
		);
		const added = await api.domains.add({ domain });
		log('domains.add', `ok   ${JSON.stringify(added).slice(0, 100)}`);
		let revokedOk = false;
		try {
			const owned = await api.domains.read({ domain });
			log(
				'domains.read (added)',
				`ok   status ${owned.Status} hasAccount=${owned.HasAccount}`,
			);
			const set = await api.domains.set({ domain });
			log('domains.set', `ok   ${JSON.stringify(set).slice(0, 100)}`);
			const usage = await api.domains.usage({ domain });
			log(
				'domains.usage',
				`ok   keys ${Object.keys(usage).slice(0, 6).join(',')}`,
			);
			const purgeStorage = await api.domains.purgeStorage({ domain });
			log(
				'domains.purgeStorage',
				`ok   ${JSON.stringify(purgeStorage).slice(0, 100)}`,
			);
			const purgeCdn = await api.domains.purgeCdn({ domain });
			log('domains.purgeCdn', `ok   ${JSON.stringify(purgeCdn).slice(0, 100)}`);
			const revoked = await api.domains.revoke({ domain });
			log('domains.revoke', `ok   ${JSON.stringify(revoked).slice(0, 100)}`);
			revokedOk = true;
		} finally {
			// A failed step above must not leave the test domain on the account.
			if (!revokedOk) {
				await api.domains.revoke({ domain }).catch(() => undefined);
			}
		}
		const gone = await api.domains.read({ domain });
		log(
			'domains.read (revoked)',
			`ok   status ${gone.Status} hasAccount=${gone.HasAccount}`,
		);

		const end = await api.account.status({});
		log(
			'account.status (end)',
			`ok   used=${end.APICallsMade} free=${end.APICallsFree}`,
		);
	},
	300_000,
);
