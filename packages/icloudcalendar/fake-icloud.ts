// A small CalDAV server in memory for the tests. It answers in the shape
// iCloud does: a principal, a home on a numbered host, CDATA around events,
// quoted etags, and 412 when If-Match or If-None-Match doesn't hold.
export const APPLE_ID = 'ana@example.com';
export const PASSWORD = 'abcd-efgh-ijkl-mnop';
export const ROOT = 'https://caldav.icloud.com/';
export const HOME = 'https://p42-caldav.icloud.com/1234567/calendars/';

/** The private path iCloud names an organizer by. */
export const ORGANIZER = '/aMTIzNDU2NzEyMzQ1Njc4OTAxMjM0NTY-/principal/';

export type Sent = {
	method: string;
	url: string;
	headers: Record<string, string>;
	body: string;
};

type Stored = { ics: string; etag: string };
type Folder = {
	name: string;
	color?: string;
	description?: string;
	kind?: 'VEVENT' | 'VTODO';
	readOnly?: boolean;
	shared?: boolean;
	events: Map<string, Stored>;
};

const xml = (inner: string) =>
	new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<multistatus xmlns="DAV:">${inner}</multistatus>`,
		{ status: 207, headers: { 'content-type': 'text/xml; charset="UTF-8"' } },
	);
const row = (href: string, prop: string, missing = '') =>
	`<response><href>${href}</href><propstat><prop>${prop}</prop><status>HTTP/1.1 200 OK</status></propstat>${
		missing
			? `<propstat><prop>${missing}</prop><status>HTTP/1.1 404 Not Found</status></propstat>`
			: ''
	}</response>`;

/** iCloud notes on each guest whether its email went out, when it knows the organizer. */
const tellGuests = (ics: string) =>
	ics.replace(/\r\n[ \t]/g, '').includes(`:${ORGANIZER}`)
		? ics
				.replace(/\r\n[ \t]/g, '')
				.replace(
					/^(ATTENDEE[^\r\n]*?)(:mailto:[^\r\n]*)$/gm,
					(_, head: string, address: string) =>
						`${head};SCHEDULE-STATUS=${address.endsWith('.invalid') ? '5.2' : '1.1'}${address}`,
				)
		: ics;

export class FakeICloud {
	sent: Sent[] = [];
	calendars = new Map<string, Folder>();
	/** Answers to give instead of the real one, in order. A function sees the request first. */
	queue: ((sent: Sent) => Response | null)[] = [];
	version = 0;

	constructor() {
		this.calendars.set('home', {
			name: 'Home & family',
			color: '#1BADF8FF',
			events: new Map(),
		});
		this.calendars.set('work', { name: 'Work', events: new Map() });
		this.calendars.set('tasks', {
			name: 'Reminders',
			kind: 'VTODO',
			events: new Map(),
		});
	}

	put(calendar: string, id: string, ics: string) {
		const etag = `"v${++this.version}"`;
		this.calendars.get(calendar)?.events.set(id, { ics, etag });
		return etag;
	}

	ics(calendar: string, id: string) {
		return this.calendars.get(calendar)?.events.get(id)?.ics ?? '';
	}

	/** The requests after signing in, which is what each operation is about. */
	get calls() {
		return this.sent.filter(
			({ url }) => url !== ROOT && !url.endsWith('/principal/'),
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

	private folderRow(id: string, folder: Folder) {
		const types = `<resourcetype><collection/><calendar xmlns="urn:ietf:params:xml:ns:caldav"/>${folder.shared ? '<shared xmlns="http://calendarserver.org/ns/"/>' : ''}</resourcetype>`;
		const rights = folder.readOnly
			? '<privilege><read/></privilege>'
			: '<privilege><read/></privilege><privilege><write/></privilege><privilege><bind/></privilege>';
		return row(
			`/1234567/calendars/${id}/`,
			`<displayname>${folder.name.replaceAll('&', '&amp;')}</displayname>${types}<current-user-privilege-set>${rights}</current-user-privilege-set><supported-calendar-component-set xmlns="urn:ietf:params:xml:ns:caldav"><comp name="${folder.kind ?? 'VEVENT'}"/></supported-calendar-component-set>${folder.color ? `<calendar-color xmlns="http://apple.com/ns/ical/" symbolic-color="blue">${folder.color}</calendar-color>` : ''}${folder.description ? `<calendar-description xmlns="urn:ietf:params:xml:ns:caldav">${folder.description}</calendar-description>` : ''}`,
			'<calendar-timezone xmlns="urn:ietf:params:xml:ns:caldav"/>',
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
					`<displayname>Ana Silva</displayname><calendar-home-set xmlns="urn:ietf:params:xml:ns:caldav"><href xmlns="DAV:">https://p42-caldav.icloud.com:443/1234567/calendars/</href></calendar-home-set><calendar-user-address-set xmlns="urn:ietf:params:xml:ns:caldav"><href xmlns="DAV:">/1234567/principal</href><href xmlns="DAV:">${ORGANIZER}</href><href xmlns="DAV:">urn:uuid:1234567</href><href xmlns="DAV:">mailto:ana.silva@icloud.com</href><href xmlns="DAV:" preferred="1">mailto:Ana@example.com</href><href xmlns="DAV:">tel:+IN+919876543210</href></calendar-user-address-set>`,
				),
			);
		if (!url.startsWith(HOME)) return new Response(null, { status: 404 });
		const [folderId = '', eventId = ''] = url
			.slice(HOME.length)
			.split('/')
			.map(decodeURIComponent);
		if (!folderId)
			return xml(
				row(
					'/1234567/calendars/',
					'<resourcetype><collection/></resourcetype>',
				) +
					row(
						'/1234567/calendars/inbox/',
						'<resourcetype><collection/><schedule-inbox xmlns="urn:ietf:params:xml:ns:caldav"/></resourcetype>',
					) +
					[...this.calendars]
						.map(([id, folder]) => this.folderRow(id, folder))
						.join(''),
			);
		if (folderId === 'inbox')
			return xml(
				row(
					'/1234567/calendars/inbox/',
					'<schedule-default-calendar-URL xmlns="urn:ietf:params:xml:ns:caldav">/1234567/calendars/home/</schedule-default-calendar-URL>',
				),
			);
		const folder = this.calendars.get(folderId);
		if (method === 'MKCALENDAR') {
			if (folder) return new Response(null, { status: 405 });
			this.calendars.set(folderId, {
				name:
					/<d:displayname>(.*?)</.exec(body)?.[1]?.replaceAll('&amp;', '&') ??
					'',
				color: /<a:calendar-color>(.*?)</.exec(body)?.[1],
				description: /<c:calendar-description>(.*?)</.exec(body)?.[1],
				events: new Map(),
			});
			return new Response(null, { status: 201 });
		}
		if (!folder) return new Response(null, { status: 404 });
		if (!eventId) return this.folderAnswer(method, folderId, folder, body);
		const stored = folder.events.get(eventId);
		if (method === 'PUT') {
			if (folder.readOnly)
				return new Response('<error xmlns="DAV:"><need-privileges/></error>', {
					status: 403,
				});
			if (headers['if-none-match'] === '*' && stored)
				return new Response(null, { status: 412 });
			if (headers['if-match'] && headers['if-match'] !== stored?.etag)
				return new Response(null, { status: 412 });
			const etag = this.put(folderId, eventId, tellGuests(body));
			return new Response(null, {
				status: stored ? 204 : 201,
				headers: { etag },
			});
		}
		if (!stored) return new Response(null, { status: 404 });
		if (method === 'GET')
			return new Response(stored.ics, {
				headers: { etag: stored.etag, 'content-type': 'text/calendar' },
			});
		if (method === 'DELETE') {
			if (headers['if-match'] && headers['if-match'] !== stored.etag)
				return new Response(null, { status: 412 });
			folder.events.delete(eventId);
			return new Response(null, { status: 204 });
		}
		if (method === 'MOVE') {
			const target = (headers.destination ?? '')
				.slice(HOME.length)
				.split('/')
				.map(decodeURIComponent);
			const to = this.calendars.get(target[0] ?? '');
			if (!to) return new Response(null, { status: 409 });
			to.events.set(target[1] ?? '', stored);
			folder.events.delete(eventId);
			return new Response(null, { status: 201 });
		}
		return new Response(null, { status: 405 });
	}

	private folderAnswer(
		method: string,
		id: string,
		folder: Folder,
		body: string,
	): Response {
		if (method === 'PROPFIND') return xml(this.folderRow(id, folder));
		if (method === 'DELETE') {
			this.calendars.delete(id);
			return new Response(null, { status: 204 });
		}
		if (method === 'PROPPATCH') {
			const name = /<d:displayname>(.*?)</.exec(body)?.[1];
			const color = /<a:calendar-color>(.*?)</.exec(body)?.[1];
			if (name) folder.name = name;
			if (color) folder.color = color;
			return xml(row(`/1234567/calendars/${id}/`, '<displayname/>'));
		}
		if (method === 'REPORT')
			// Everything, whatever the range: the plugin has to sort it out for itself.
			return xml(
				[...folder.events]
					.map(([name, { ics, etag }]) =>
						row(
							`/1234567/calendars/${id}/${encodeURIComponent(name)}`,
							`<getetag>${etag.replaceAll('"', '&quot;')}</getetag><calendar-data xmlns="urn:ietf:params:xml:ns:caldav"><![CDATA[${ics}]]></calendar-data>`,
						),
					)
					.join(''),
			);
		return new Response(null, { status: 405 });
	}
}
