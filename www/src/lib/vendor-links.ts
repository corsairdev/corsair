import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// The vendor's own site, linked from each integration page's header. The
// domain comes from the icon manifest the catalog build writes
// (explorer/data/icon-manifest.json): the plugin's `domain:` in
// plugin-docs.yaml, else a hand-picked domain, else a guess of `<id>.com`.
// The guesses were checked against the API host each plugin calls (12-01);
// where one was wrong, or the domain was picked for its icon rather than as a
// homepage, the right page is below. `null` means no link: the vendor's site
// didn't answer and nothing better was found. A new plugin should set
// `domain:` in its plugin-docs.yaml rather than add a line here.
export const VENDOR_LINK_OVERRIDES: Record<string, string | null> = {
	// Asked for by the vendor, with a ref tag.
	boxd: 'https://boxd.sh?ref=corsair',

	// The `<id>.com` guess is another company, a parked domain or nothing.
	allimagesai: 'https://all-images.ai',
	alphavantage: 'https://www.alphavantage.co',
	alttextai: 'https://alttext.ai',
	amara: 'https://amara.org',
	ambee: 'https://www.getambee.com',
	anchorbrowser: 'https://anchorbrowser.io',
	apipie: 'https://apipie.ai',
	apisports: 'https://api-sports.io',
	asticaai: 'https://astica.ai',
	asyncinterview: 'https://asyncinterview.ai',
	autom: 'https://autom.dev',
	bart: 'https://www.bart.gov',
	basin: 'https://usebasin.com',
	beaconstac: 'https://www.uniqode.com',
	bettercontact: 'https://bettercontact.rocks',
	betterproposals: 'https://betterproposals.io',
	bigmailer: 'https://www.bigmailer.io',
	bitbucket: 'https://bitbucket.org',
	bouncer: 'https://www.usebouncer.com',
	boxhero: 'https://www.boxhero-app.com',
	browseai: 'https://www.browse.ai',
	browserless: 'https://www.browserless.io',
	bubble: 'https://bubble.io',
	callpage: 'https://www.callpage.io',
	canvas: 'https://www.instructure.com/canvas',
	certifier: 'https://certifier.io',
	clockify: 'https://clockify.me',
	coda: 'https://coda.io',
	contextsevenmcp: 'https://context7.com',
	convex: 'https://www.convex.dev',
	cuttly: 'https://cutt.ly',
	datadog: 'https://www.datadoghq.com',
	devinmcp: 'https://devin.ai',
	dockerhub: 'https://hub.docker.com',
	dreamstudio: 'https://stability.ai',
	dropboxsign: 'https://sign.dropbox.com',
	faraday: 'https://faraday.ai',
	fibery: 'https://fibery.io',
	filloutforms: 'https://www.fillout.com',
	fundable: 'https://www.tryfundable.ai',
	gemini: 'https://ai.google.dev',
	googleaddressvalidation:
		'https://developers.google.com/maps/documentation/address-validation',
	googleanalytics: 'https://analytics.google.com',
	googlebigquery: 'https://cloud.google.com/bigquery',
	googlecloudvision: 'https://cloud.google.com/vision',
	googlemaps: 'https://mapsplatform.google.com',
	harvest: 'https://www.getharvest.com',
	htmltoimage: 'https://html2img.com',
	insightoai: 'https://insighto.ai',
	kernel: 'https://www.onkernel.com',
	leexi: 'https://www.leexi.ai',
	lexoffice: 'https://www.lexoffice.de',
	mailcoach: 'https://www.mailcoach.app',
	mailtrap: 'https://mailtrap.io',
	metaads: 'https://www.facebook.com/business/ads',
	minimax: 'https://www.minimax.io',
	nextdns: 'https://nextdns.io',
	ocrspace: 'https://ocr.space',
	onepassword: 'https://1password.com',
	orbit: 'https://orbitsearch.com',
	pdfmonkey: 'https://pdfmonkey.io',
	pinecone: 'https://www.pinecone.io',
	prisma: 'https://www.prisma.io',
	quickbooks: 'https://quickbooks.intuit.com',
	retailed: 'https://retailed.io',
	sapsuccessfactors: 'https://www.sap.com/products/hcm.html',
	streamtime: 'https://www.streamtime.net',
	surf: 'https://asksurf.ai',
	suzanne: 'https://suzanne3d.com',
	timelink: 'https://timelink.io',
	tisane: 'https://tisane.ai',
	twentyonerisk: 'https://www.21risk.com',
	twochat: 'https://2chat.co',
	unione: 'https://unione.io',
	uniswapapi: 'https://uniswap.org',
	vaquill: 'https://vaquill.ai',
	wiza: 'https://wiza.co',
	zohoinventory: 'https://www.zoho.com/inventory',

	// A domain picked for its icon rather than as the product's homepage.
	brevo: 'https://www.brevo.com',
	excel: 'https://www.microsoft.com/microsoft-365/excel',
	googledocs: 'https://workspace.google.com/products/docs',
	googlesheets: 'https://workspace.google.com/products/sheets',
	googlesearchconsole: 'https://search.google.com/search-console',
	sharepoint: 'https://www.microsoft.com/microsoft-365/sharepoint',

	// The site didn't answer on 12-01.
	borneo: null,
	geokeo: null,
};

/**
 * `rel` for the link. Vendor links are `nofollow`, like Zapier's app pages, so
 * 843 pages don't pass ranking signal out; partners in FOLLOWED_VENDOR_LINKS
 * (they asked for the link) get a plain one.
 */
export type VendorLink = { url: string; label: string; rel: string };

const FOLLOWED_VENDOR_LINKS = new Set(['boxd']);

let manifestDomains: Record<string, string> | null = null;
let catalogDocsUrls: Record<string, string> | null = null;

// Each caller spells out its file's whole path. The build packs into the
// integration page's function whatever files its reads can name; a file name
// held in a variable named all of explorer/data, per-plugin schemas included,
// which took the function past Vercel's 250 MB limit on 12-08.
function readJson(path: string): unknown {
	try {
		return JSON.parse(readFileSync(path, 'utf8'));
	} catch {
		return null;
	}
}

function iconManifestDomains(): Record<string, string> {
	if (!manifestDomains) {
		const manifest = readJson(
			join(process.cwd(), '..', 'explorer', 'data', 'icon-manifest.json'),
		) as {
			domains?: Record<string, string>;
		} | null;
		manifestDomains = manifest?.domains ?? {};
	}
	return manifestDomains;
}

/** `docsUrl` per plugin from the catalog (plugin-docs.yaml, else scripts/plugin-docs-urls.ts). */
function docsUrlsFromCatalog(): Record<string, string> {
	if (!catalogDocsUrls) {
		const catalog = readJson(
			join(process.cwd(), '..', 'explorer', 'data', 'catalog.json'),
		) as {
			plugins?: Array<{ id?: unknown; docsUrl?: unknown }>;
		} | null;
		catalogDocsUrls = {};
		for (const plugin of catalog?.plugins ?? []) {
			if (typeof plugin.id !== 'string' || typeof plugin.docsUrl !== 'string') {
				continue;
			}
			try {
				if (new URL(plugin.docsUrl).protocol === 'https:') {
					catalogDocsUrls[plugin.id] = plugin.docsUrl;
				}
			} catch {
				// not a URL: no link
			}
		}
	}
	return catalogDocsUrls;
}

function linkFor(id: string, url: string): VendorLink {
	const { hostname, pathname } = new URL(url);
	const host = hostname.replace(/^www\./, '');
	return {
		url,
		label: pathname === '/' ? host : `${host}${pathname.replace(/\/$/, '')}`,
		rel: FOLLOWED_VENDOR_LINKS.has(id) ? 'noopener' : 'nofollow noopener',
	};
}

/** The vendor's site for a plugin id, or undefined when there's none to link. */
export function vendorLink(id: string): VendorLink | undefined {
	// Own keys only: an id like "constructor" must not find Object.prototype's.
	if (Object.hasOwn(VENDOR_LINK_OVERRIDES, id)) {
		const url = VENDOR_LINK_OVERRIDES[id];
		return url ? linkFor(id, url) : undefined;
	}
	const domains = iconManifestDomains();
	const domain = Object.hasOwn(domains, id) ? domains[id] : undefined;
	return domain ? linkFor(id, `https://${domain}`) : undefined;
}

/** The vendor's developer docs for a plugin id, or undefined when the catalog has none. */
export function vendorDocsLink(id: string): VendorLink | undefined {
	const docs = docsUrlsFromCatalog();
	if (!Object.hasOwn(docs, id)) return undefined;
	// Some site links already are the docs (Address Validation's is its
	// developer page): one link is enough.
	const site = vendorLink(id);
	const same = (a: string, b: string) =>
		a.replace(/\/+$/, '') === b.replace(/\/+$/, '');
	return site && same(site.url, docs[id]) ? undefined : linkFor(id, docs[id]);
}
