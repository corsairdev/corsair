import { Resolver } from 'node:dns/promises';
import { isIP } from 'node:net';
import type { NextRequest } from 'next/server';
import appCatalogData from '@/components/site/catalog/catalog.json';
import { PUBLIC_DOMAIN_HINT, publicDomain } from '@/lib/public-domain';

const { apps } = appCatalogData;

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
function limited(key: string) {
	if (Date.now() >= reset) {
		clients.clear();
		reset = Date.now() + 60000;
	}
	const used = clients.get(key) ?? 0;
	if (used >= 12 || (!used && clients.size >= 1000)) return true;
	clients.set(key, used + 1);
	return false;
}

function reply(
	body: { error: string } | { apps: typeof apps; incomplete: boolean },
	status = 200,
) {
	return Response.json(body, {
		status,
		headers: { 'Cache-Control': 'no-store' },
	});
}
export async function GET(request: NextRequest) {
	const domain = publicDomain(request.nextUrl.searchParams.get('domain') ?? '');
	if (!domain) return reply({ error: PUBLIC_DOMAIN_HINT }, 400);
	// Only trust Vercel's proxy on Vercel. Other production hosts must
	// configure an equivalent trusted ingress before enabling anonymous lookup.
	const key =
		process.env.VERCEL === '1'
			? request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim()
			: process.env.NODE_ENV === 'production'
				? undefined
				: '127.0.0.1';
	if (!key || !isIP(key))
		return reply(
			{
				error:
					'Lookup is unavailable. You can pick your apps after you sign in.',
			},
			503,
		);
	if (limited(key))
		return reply({ error: 'Too many lookups. Try again in a minute.' }, 429);
	const resolver = new Resolver({ timeout: 1800, tries: 2 });
	// Do not query private split-horizon zones on the host's resolver.
	resolver.setServers(['1.1.1.1', '8.8.8.8']);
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
