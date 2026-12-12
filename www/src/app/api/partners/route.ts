import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import type { PartnerApplication } from '@/lib/site/partners';
import {
	optionLabel,
	PARTNER_AUTH,
	PARTNER_COMPANY_ACCOUNT,
	PARTNER_INBOX,
	PARTNER_SURFACES,
	PARTNER_TEST_ACCOUNT,
	partnerApplicationSchema,
	trackLabel,
} from '@/lib/site/partners';

// Applications from corsair.dev/partners go to the team inbox, with Reply-To set
// to the applicant so a reply from Gmail lands with them.

const resend = process.env.RESEND_API_KEY
	? new Resend(process.env.RESEND_API_KEY)
	: null;
const fromEmail = process.env.RESEND_FROM_EMAIL ?? 'noreply@corsair.dev';

// A small per-instance limit on emails sent; the form is the only caller. Only
// valid applications count, so fixing a field doesn't use up the allowance, and
// a refused request isn't recorded, so each key holds at most MAX_PER_WINDOW times.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function limited(key: string) {
	const now = Date.now();
	const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
	if (hits.length >= MAX_PER_WINDOW) {
		recent.set(key, hits);
		return true;
	}
	hits.push(now);
	if (recent.size >= 5000 && !recent.has(key)) recent.clear();
	recent.set(key, hits);
	return false;
}

function escapeHtml(value: string) {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function rows(a: PartnerApplication): [string, string][] {
	return [
		['Name', a.name],
		['Email', a.email],
		['Company', a.company],
		['Role', a.role],
		['Website', a.website],
		['Partnership', trackLabel(a.track)],
		['Developer docs', a.docs],
		[
			'Offers',
			a.surfaces.map((v) => optionLabel(PARTNER_SURFACES, v)).join(', '),
		],
		['Sign-in', a.auth.map((v) => optionLabel(PARTNER_AUTH, v)).join(', ')],
		['Test account', optionLabel(PARTNER_TEST_ACCOUNT, a.testAccount)],
		['Offer without a customer key', a.noKey ? 'Yes' : 'No'],
		['Pricing page', a.pricingPage],
		['How usage is billed', a.billing],
		['Partner pricing', a.partnerPricing],
		[
			'Corsair holds one account and bills per call',
			optionLabel(PARTNER_COMPANY_ACCOUNT, a.companyAccount),
		],
	].filter((r): r is [string, string] => Boolean(r[1]));
}

export async function POST(request: Request) {
	const body = await request.json().catch(() => null);
	const parsed = partnerApplicationSchema.safeParse(body);
	if (!parsed.success) {
		return NextResponse.json(
			{
				error: 'invalid',
				fields: Object.fromEntries(
					parsed.error.issues.map((i) => [String(i.path[0]), i.message]),
				),
			},
			{ status: 400 },
		);
	}
	const a = parsed.data;

	// A filled honeypot gets the same answer as a real send, so bots learn nothing.
	if (a.nickname) return NextResponse.json({ ok: true });

	if (!resend) {
		return NextResponse.json({ error: 'unavailable' }, { status: 503 });
	}

	const ip =
		request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
	if (limited(ip)) {
		return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
	}

	const table = rows(a);
	const text = [
		...table.map(([k, v]) => `${k}: ${v}`),
		'',
		a.message || '(no message)',
	].join('\n');
	const html = `<table cellpadding="6" style="border-collapse:collapse;font:14px/1.5 sans-serif">${table
		.map(
			([k, v]) =>
				`<tr><td style="color:#666;vertical-align:top">${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`,
		)
		.join(
			'',
		)}</table><p style="font:14px/1.6 sans-serif;white-space:pre-wrap">${escapeHtml(a.message || '(no message)')}</p>`;

	try {
		const { error } = await resend.emails.send({
			from: `Corsair partners <${fromEmail}>`,
			to: [PARTNER_INBOX],
			replyTo: a.email,
			subject: `Partner application: ${a.company} (${trackLabel(a.track)})`,
			text,
			html,
		});
		if (error) throw new Error(error.message);
	} catch (err) {
		console.error(
			'partner application: send failed',
			err instanceof Error ? err.message : err,
		);
		return NextResponse.json({ error: 'unavailable' }, { status: 502 });
	}

	return NextResponse.json({ ok: true });
}
