import { Resolver } from 'node:dns/promises';
import { isIP } from 'node:net';
import type { NextRequest } from 'next/server';
import { apps } from '@/components/site/lab/home/catalog.json';

export const runtime = 'nodejs';

const google = [
	'gmail',
	'googledrive',
	'googlecalendar',
	'googledocs',
	'googlesheets',
];
const microsoft = ['outlook', 'teams', 'onedrive'];
// These are hints. A verification record can outlive an account or cover a
// whole suite. Do not expose hostnames, TXT payloads or verification tokens.
const verification: [RegExp, string[]][] = [
	[/^google-site-verification=/i, google],
	[/^atlassian-domain-verification=/i, ['jira', 'confluence']],
	[/^slack-domain-verification=/i, ['slack']],
	[/^notion(?:-domain-verification=|_verify_)/i, ['notion']],
	[
		/^hubspot(?:-domain-verification|-site-verification|-verification)?=/i,
		['hubspot'],
	],
	// HubSpot also publishes a domain-specific mail sender in SPF.
	[
		/^v=spf1\s.*?\binclude:(?:[a-z\d-]+\.)*hubspotemail\.net(?:\s|$)/i,
		['hubspot'],
	],
	[/^stripe-verification=/i, ['stripe']],
	[/^docusign(?:-domain-verification)?=/i, ['docusign']],
	[/^zoom(?:-domain-verification=|_verify_)/i, ['zoom']],
	[/^MS=/i, microsoft],
	[/^linear-domain-verification=/i, ['linear']],
	[/^box-domain-verification=/i, ['box']],
	[/^rippling-domain-verification=/i, ['rippling']],
	[/^mixpanel-domain-verify=/i, ['mixpanel']],
	[/^figma-domain-verification=/i, ['figma']],
];
const catalog = new Map(apps.map((a) => [a.id, a]));

// A bounded, per-instance limit. Use the platform's proxy header on Vercel.
const clients = new Map<string, number>();
let reset = 0;
function limited(request: NextRequest) {
	if (Date.now() >= reset) {
		clients.clear();
		reset = Date.now() + 60000;
	}
	const key =
		request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() ||
		'local';
	const used = clients.get(key) ?? 0;
	if (used >= 12 || (!used && clients.size >= 1000)) return true;
	clients.set(key, used + 1);
	return false;
}

function reply(body: unknown, status = 200) {
	return Response.json(body, {
		status,
		headers: { 'Cache-Control': 'no-store' },
	});
}
export async function GET(request: NextRequest) {
	const domain = (request.nextUrl.searchParams.get('domain') ?? '')
		.trim()
		.toLowerCase();
	if (
		domain.length > 253 ||
		isIP(domain) ||
		!/^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain) ||
		/\.(local|localhost|internal|lan|arpa|onion|home)$/.test(domain)
	) {
		return reply(
			{
				error:
					'Enter a public domain like linear.app, without an email address or URL.',
			},
			400,
		);
	}
	if (limited(request))
		return reply({ error: 'Too many lookups. Try again in a minute.' }, 429);
	const resolver = new Resolver({ timeout: 1800, tries: 2 });
	const timer = setTimeout(() => resolver.cancel(), 3500);
	try {
		const [mx, txt] = await Promise.allSettled([
			resolver.resolveMx(domain),
			resolver.resolveTxt(domain),
		]);
		const matches = new Set<string>();
		const add = (ids: string[]) => {
			for (const id of ids) matches.add(id);
		};
		if (mx.status === 'fulfilled')
			for (const { exchange } of mx.value) {
				if (
					/^(?:alt[1-4]\.)?aspmx\.l\.google\.com\.?$|^smtp\.google\.com\.?$/i.test(
						exchange,
					)
				)
					add(google);
				if (/\.mail\.protection\.outlook\.com\.?$/i.test(exchange))
					add(microsoft);
			}
		if (txt.status === 'fulfilled')
			for (const [pattern, ids] of verification) {
				if (txt.value.some((chunks) => pattern.test(chunks.join('')))) add(ids);
			}
		const incomplete = [mx, txt].some(
			(x) =>
				x.status === 'rejected' &&
				!['ENODATA', 'ENOTFOUND'].includes(x.reason?.code),
		);
		if (incomplete && !matches.size)
			return reply({ error: 'DNS did not answer. Try again shortly.' }, 503);
		return reply({
			apps: [...matches].flatMap((id) => catalog.get(id) ?? []),
			incomplete,
		});
	} finally {
		clearTimeout(timer);
	}
}
