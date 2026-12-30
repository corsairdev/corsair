// A small CardDAV server in memory for the tests, answering the way iCloud was
// seen to on 2026-12-24: cards as escaped text, 403 (not 412) for a card that is
// already there, and an uploaded photo turned into a link on another host.
export const APPLE_ID = 'ana@example.com';
export const PASSWORD = 'abcd-efgh-ijkl-mnop';
export const ROOT = 'https://contacts.icloud.com/';
export const BOOK = 'https://p42-contacts.icloud.com/1234567/carddavhome/card/';
const GATEWAY = 'https://gateway.icloud.com/contacts/1234567/ck/card/';

export type Sent = {
	method: string;
	url: string;
	headers: Record<string, string>;
	body: string;
};

const escape = (value: string) =>
	value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('\r', '&#13;');
const xml = (inner: string) =>
	new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<multistatus xmlns="DAV:">${inner}</multistatus>`,
		{ status: 207, headers: { 'content-type': 'text/xml' } },
	);
const row = (href: string, prop: string) =>
	`<response><href>${href}</href><propstat><prop>${prop}</prop><status>HTTP/1.1 200 OK</status></propstat><propstat><prop><getcontenttype/></prop><status>HTTP/1.1 404 Not Found</status></propstat></response>`;

export class FakeICloud {
	sent: Sent[] = [];
	cards = new Map<string, { vcf: string; etag: string }>();
	photos = new Map<string, Buffer>();
	/** Answers to give instead of the real one, in order. A function sees the request first. */
	queue: ((sent: Sent) => Response | null)[] = [];
	version = 0;

	put(id: string, vcf: string) {
		const etag = `"v${++this.version}"`;
		// iCloud keeps the picture elsewhere and leaves a link in the card.
		const stored = vcf.replace(
			/PHOTO;ENCODING=b;TYPE=(\w+):((?:.|\r\n )*)\r\n/,
			(_, type: string, data: string) => {
				const name = `photo${this.version}`;
				this.photos.set(
					name,
					Buffer.from(data.replaceAll('\r\n ', ''), 'base64'),
				);
				return `PHOTO;TYPE=${type};VALUE=uri:${GATEWAY.slice(0, 40)}\r\n ${GATEWAY.slice(40)}${name}\r\n`;
			},
		);
		this.cards.set(id, { vcf: stored, etag });
		return etag;
	}

	vcf(id: string) {
		return (this.cards.get(id)?.vcf ?? '').replaceAll('\r\n ', '');
	}

	/** The requests after signing in, which is what each operation is about. */
	get calls() {
		return this.sent.filter(
			({ url, headers }) =>
				url !== ROOT &&
				!url.endsWith('/principal/') &&
				!(url.endsWith('/carddavhome/') && headers.depth === '1'),
		);
	}

	fetch = async (
		input: string | URL | Request,
		init: RequestInit = {},
	): Promise<Response> => {
		const sent: Sent = {
			method: init.method ?? 'GET',
			url: String(input),
			headers: Object.fromEntries(new Headers(init.headers)),
			body: typeof init.body === 'string' ? init.body : '',
		};
		this.sent.push(sent);
		const special = this.queue[0]?.(sent);
		if (special) {
			this.queue.shift();
			return special;
		}
		const login = Buffer.from(`${APPLE_ID}:${PASSWORD}`).toString('base64');
		if (sent.headers.authorization !== `Basic ${login}`)
			return new Response(null, { status: 401 });
		return this.answer(sent);
	};

	private cardRow(id: string, withData: boolean) {
		const card = this.cards.get(id);
		const href = `/1234567/carddavhome/card/${encodeURIComponent(id)}`;
		if (!card)
			return `<response><href>${href}</href><status>HTTP/1.1 404 Not Found</status></response>`;
		return row(
			href,
			`<getetag>${card.etag}</getetag>${withData ? `<address-data xmlns="urn:ietf:params:xml:ns:carddav">${escape(card.vcf)}</address-data>` : ''}`,
		);
	}

	private answer({ method, url, headers, body }: Sent): Response {
		if (url === ROOT)
			return xml(
				row(
					'/',
					'<current-user-principal><href>/1234567/principal/</href></current-user-principal>',
				),
			);
		if (url === `${ROOT}1234567/principal/`)
			return xml(
				row(
					'/1234567/principal/',
					'<addressbook-home-set xmlns="urn:ietf:params:xml:ns:carddav"><href xmlns="DAV:">https://p42-contacts.icloud.com:443/1234567/carddavhome/</href></addressbook-home-set><displayname>Ana Silva</displayname>',
				),
			);
		if (url === 'https://p42-contacts.icloud.com/1234567/carddavhome/')
			return xml(
				row(
					'/1234567/carddavhome/',
					'<resourcetype><collection/></resourcetype>',
				) +
					row(
						'/1234567/carddavhome/card/',
						'<resourcetype><collection/><addressbook xmlns="urn:ietf:params:xml:ns:carddav"/></resourcetype>',
					),
			);
		if (url.startsWith(GATEWAY)) {
			const photo = this.photos.get(url.slice(GATEWAY.length));
			return photo
				? new Response(new Uint8Array(photo), {
						headers: { 'content-type': 'image/jpeg' },
					})
				: new Response(null, { status: 404 });
		}
		if (!url.startsWith(BOOK)) return new Response(null, { status: 404 });
		const id = decodeURIComponent(url.slice(BOOK.length));
		if (!id) {
			if (method === 'PROPFIND')
				return xml(
					row(
						'/1234567/carddavhome/card/',
						'<resourcetype><collection/></resourcetype>',
					) +
						[...this.cards.keys()]
							.map((name) => this.cardRow(name, false))
							.join(''),
				);
			const ids = body.includes('addressbook-multiget')
				? [...body.matchAll(/<d:href>[^<]*\/([^<]*)<\/d:href>/g)].map((m) =>
						decodeURIComponent(m[1] ?? ''),
					)
				: [...this.cards.keys()].filter(
						(name) =>
							!body.includes('KIND') || /KIND:group/i.test(this.vcf(name)),
					);
			return xml(ids.map((name) => this.cardRow(name, true)).join(''));
		}
		const stored = this.cards.get(id);
		if (method === 'PUT') {
			if (headers['if-none-match'] === '*' && stored)
				return new Response('Forbidden', { status: 403 });
			if (!body.startsWith('BEGIN:VCARD'))
				return new Response(null, { status: 403 });
			if (headers['if-match'] && headers['if-match'] !== stored?.etag)
				return new Response('Persist Error', { status: 412 });
			const etag = this.put(id, body);
			return new Response(stored ? null : 'Created', {
				status: stored ? 204 : 201,
				headers: { etag },
			});
		}
		if (!stored) return new Response(null, { status: 404 });
		if (method === 'GET')
			return new Response(stored.vcf, {
				headers: { etag: stored.etag, 'content-type': 'text/plain' },
			});
		if (method === 'DELETE') {
			if (headers['if-match'] && headers['if-match'] !== stored.etag)
				return new Response(null, { status: 412 });
			this.cards.delete(id);
			return new Response(null, { status: 204 });
		}
		return new Response(null, { status: 405 });
	}
}
