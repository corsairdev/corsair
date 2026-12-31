// Finds an app by what people really type: a short name, a space too many, or
// a small mistake.

export type Findable = {
	id: string;
	name: string;
	category: string;
	summary: string;
	exampleTitle?: string;
};

// What people call an app when they don't use its name.
const known: Record<string, string> = {
	fb: 'facebook',
	ga: 'googleanalytics',
	ga4: 'googleanalytics',
	gads: 'googleads',
	gcal: 'googlecalendar',
	gchat: 'googlechat',
	gdocs: 'googledocs',
	gdrive: 'googledrive',
	gforms: 'googleforms',
	gh: 'github',
	gmeet: 'googlemeet',
	gsc: 'googlesearchconsole',
	gsheet: 'googlesheets',
	gsheets: 'googlesheets',
	gslides: 'googleslides',
	gtm: 'googletagmanager',
	ig: 'instagram',
	msexcel: 'excel',
	msoutlook: 'outlook',
	msteams: 'teams',
	mstodo: 'microsofttodo',
	msword: 'word',
	microsoftexcel: 'excel',
	microsoftoutlook: 'outlook',
	microsoftword: 'word',
	qb: 'quickbooks',
	qbo: 'quickbooks',
	sfdc: 'salesforce',
	yt: 'youtube',
};

/** Only letters and digits: "Hub Spot" and "hubspot" are the same. */
const plain = (text: string) =>
	text
		.normalize('NFKD')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '');

/**
 * How many letters are wrong, missing, extra or in the wrong order. It stops
 * counting after `most`.
 */
export function mistakes(a: string, b: string, most: number) {
	if (Math.abs(a.length - b.length) > most) return most + 1;
	let before: number[] = [];
	let last = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		const row = [i];
		for (let j = 1; j <= b.length; j++) {
			const same = a[i - 1] === b[j - 1];
			row[j] = Math.min(
				last[j] + 1,
				row[j - 1] + 1,
				last[j - 1] + (same ? 0 : 1),
			);
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
				row[j] = Math.min(row[j], before[j - 2] + 1);
		}
		if (Math.min(...row) > most) return most + 1;
		before = last;
		last = row;
	}
	return last[b.length];
}

/**
 * The apps for a search, in their own order. `close` says that no app has these
 * words, and these have almost the same name.
 */
export function findApps<T extends Findable>(
	apps: T[],
	query: string,
	also: (app: T) => boolean = () => false,
): { found: T[]; close: boolean } {
	const term = query.toLowerCase().trim();
	if (!term) return { found: apps, close: false };
	const typed = plain(term);
	const meant = Object.hasOwn(known, typed) ? known[typed] : undefined;
	const words = term.split(/\s+/);
	const found = apps.filter((app) => {
		if (app.id === meant || also(app)) return true;
		const text = [app.name, app.id, app.category, app.exampleTitle, app.summary]
			.join('\n')
			.toLowerCase();
		return (
			text.includes(term) ||
			(typed.length > 2 && plain(app.name).includes(typed)) ||
			(words.length > 1 && words.every((word) => text.includes(word)))
		);
	});
	if (found.length) {
		// The app that somebody means comes before the ones that mention it.
		const at = found.findIndex((app) => app.id === meant);
		if (at > 0) found.unshift(...found.splice(at, 1));
		return { found, close: false };
	}
	if (typed.length < 4) return { found, close: false };
	const most = typed.length < 8 ? 1 : 2;
	const near = apps
		.map((app) => ({
			app,
			off: Math.min(
				...[app.name, ...app.name.split(/[\s.]+/)].map((name) =>
					mistakes(typed, plain(name), most),
				),
			),
		}))
		.filter(({ off }) => off <= most)
		.sort((a, b) => a.off - b.off)
		.slice(0, 12);
	return { found: near.map(({ app }) => app), close: near.length > 0 };
}
