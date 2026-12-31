// Fails when a heading has not the size it should have. The build decides in
// which order a page gets its stylesheets, and in the wrong order a page's own
// rules lose against the shared ones. The dev server does not show that, so
// this reads the sizes in Chrome, on the production build.
//
//   pnpm build && pnpm check:styles
//   node scripts/check-styles.mjs [http://localhost:3000]   # a site that runs

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

const widths = [1440, 390];
// Page, then selector: its font size in pixels on a desktop and on a phone.
const sizes = {
	'/': {
		h1: [74.9, 42.9],
		'.product-story h2': [48, 34],
		'.as-companies p': [17, 17],
		'.as-faq h2': [48, 34],
		'.as-foot-url strong': [16, 16],
		'.rd-switch a': [15, 15],
	},
	'/#machine': {
		h1: [66, 44],
		'.mc-brief dt, .mc-text pre': [16.5, 16.5],
	},
	'/pricing': {
		h1: [57.6, 40],
		'.bl-cards h2': [21, 20],
		'.bl-price': [48, 34],
		'.bl-every dt': [15, 15],
		'.dl h2': [48, 34],
		'.as-faq h2': [48, 34],
	},
	'/integrations': {
		'.ae-title': [74.9, 33.1],
		'.ae-kicker': [18, 17],
		'.ae-directory strong': [18, 18],
	},
	'/integrations/stripe': {
		'.ae-title': [53.3, 36.8],
		'.ae-kicker': [18, 17],
		'#operations h2': [48, 34],
		'.ae-chapter h2': [48, 34],
		'.ae-chapter p': [17, 16],
		'.tabs-line a': [16, 16],
	},
	'/integrations/slack/and/linear': {
		h1: [74.9, 42.1],
		'.k-steps strong': [18, 17],
		'.k-steps p': [17, 16],
	},
	'/paid-apis': {
		h1: [74.9, 42.1],
		'.k-found, .rt [role=status]': [15, 15],
		'.rt button': [15, 15],
	},
	'/apps': {
		h1: [74.9, 42.1],
		'.k-steps p': [17, 16],
		'.ae-chapter h2': [48, 34],
	},
	'/yc': {
		h1: [74.9, 42.1],
		'.k-steps strong': [18, 17],
		'.dl h2': [32, 28],
	},
	'/partners': {
		h1: [74.9, 42.1],
		'.pr-sold': [16, 16],
		'.ae-chapter h2': [48, 34],
	},
	'/blog': {
		h1: [72, 42],
		'.jn-lead h2': [32, 28],
		'.jn-months h4': [21, 20],
		'.k-found': [15, 15],
	},
	'/blog/best-claude-connectors': {
		h1: [50.4, 36],
		'.blog-prose p': [17.5, 17.5],
		'.ar-after strong': [21, 20],
	},
	'/built-with': {
		h1: [74.9, 42.1],
		'.bw-cards h3': [21, 20],
		'.k-all': [15, 14],
	},
	'/compare/composio': {
		h1: [74.9, 42.1],
		'#sdk h2': [48, 34],
		'#sdk th': [19, 16],
	},
	'/developers': {
		h1: [74.9, 42.1],
		'.sk-parts button': [18, 15],
		'.ae-chapter h2, .folio h2': [48, 34],
	},
	'/mcp-gateway': {
		h1: [74.9, 42.1],
		'.gw-clients p': [15, 15],
		'.ae-comparison th': [19, 16],
	},
	'/no-such-page': {
		h1: [74.9, 42.1],
	},
};

const chromes = [
	process.env.CHROME,
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
	'/usr/bin/google-chrome',
	'/usr/bin/chromium',
];
const chrome = chromes.find((path) => path && existsSync(path));
if (!chrome) {
	console.error('check-styles: Chrome not found. Set CHROME to its path.');
	process.exit(1);
}

/** Tries until it gets an answer. */
async function until(read, what) {
	for (let i = 0; i < 100; i++) {
		const value = await Promise.resolve()
			.then(read)
			.catch(() => undefined);
		if (value) return value;
		await wait(100);
	}
	throw new Error(`check-styles: no answer from ${what}`);
}

const freePort = () =>
	new Promise((done) => {
		const server = createServer().listen(0, () => {
			const { port } = server.address();
			server.close(() => done(port));
		});
	});

async function startSite() {
	const port = await freePort();
	const site = spawn('node_modules/.bin/next', ['start', '-p', String(port)]);
	const base = `http://localhost:${port}`;
	await until(() => fetch(base).then((r) => r.ok), 'next start');
	return { base, stop: () => site.kill() };
}

async function startChrome() {
	const profile = mkdtempSync(join(tmpdir(), 'check-styles-'));
	const browser = spawn(chrome, [
		'--headless=new',
		'--remote-debugging-port=0',
		'--no-first-run',
		`--user-data-dir=${profile}`,
	]);
	const port = await until(
		() =>
			readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0],
		'Chrome',
	);
	return {
		port,
		stop: async () => {
			browser.kill();
			await new Promise((done) => browser.once('exit', done));
			rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
		},
	};
}

/** A new tab, and a function that sends it a command. */
async function openTab(port) {
	const tab = await fetch(`http://localhost:${port}/json/new?about:blank`, {
		method: 'PUT',
	}).then((r) => r.json());
	const socket = new WebSocket(tab.webSocketDebuggerUrl);
	await new Promise((done) => socket.addEventListener('open', done));
	const waiting = new Map();
	socket.addEventListener('message', ({ data }) => {
		const { id, result } = JSON.parse(data);
		const done = waiting.get(id);
		waiting.delete(id);
		if (typeof done === 'function') done(result);
	});
	let last = 0;
	return (method, params = {}) =>
		new Promise((done) => {
			waiting.set(++last, done);
			socket.send(JSON.stringify({ id: last, method, params }));
		});
}

async function readPage(send, url, width, selectors) {
	await send('Emulation.setDeviceMetricsOverride', {
		width,
		height: 900,
		deviceScaleFactor: 1,
		mobile: false,
	});
	await send('Page.navigate', { url });
	// The machine side of the homepage is there once its script has run.
	const expression = `location.href === ${JSON.stringify(url)} && document.readyState === 'complete' && (!location.hash || document.querySelector('.mc-text')) && JSON.stringify(${JSON.stringify(selectors)}.map((one) => {
		const element = document.querySelector(one);
		return element && Number.parseFloat(getComputedStyle(element).fontSize);
	}))`;
	return JSON.parse(
		await until(
			() =>
				send('Runtime.evaluate', { expression }).then((r) => r.result.value),
			url,
		),
	);
}

const site = process.argv[2]
	? { base: process.argv[2].replace(/\/$/, ''), stop() {} }
	: await startSite();
const browser = await startChrome();
const wrong = [];
const jobs = Object.entries(sizes).flatMap(([path, expected]) =>
	widths.map((width, at) => ({ path, expected, width, at })),
);
const total = Object.values(sizes).flatMap(Object.keys).length * widths.length;
try {
	await Promise.all(
		Array.from({ length: 4 }, async () => {
			const send = await openTab(browser.port);
			for (let job = jobs.shift(); job; job = jobs.shift()) {
				const { path, expected, width, at } = job;
				const selectors = Object.keys(expected);
				const found = await readPage(send, site.base + path, width, selectors);
				selectors.forEach((selector, i) => {
					const should = expected[selector][at];
					if (found[i] === null || Math.abs(found[i] - should) > 0.5)
						wrong.push(
							`${path} at ${width}px: ${selector} is ${found[i] ?? 'missing'}, should be ${should}`,
						);
				});
			}
		}),
	);
} finally {
	await browser.stop();
	site.stop();
}
if (wrong.length) {
	console.error(`check-styles: ${wrong.length} of ${total} sizes are wrong`);
	for (const line of wrong.sort()) console.error('  ' + line);
	process.exit(1);
}
console.log(
	`check-styles: ${total} sizes on ${Object.keys(sizes).length} pages`,
);
