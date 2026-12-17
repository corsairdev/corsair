import Link from 'next/link';

import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import { fmt, SET, shortDate } from './data';
import { RevisionCloud } from './revision-cloud';

/**
 * The set's revisions, newest on top. A new feature lands here as a dated
 * row; the red pen marks the one to read. From the team's own release notes.
 */
const REVISIONS: { n: number; date: string; text: string; pen?: boolean }[] = [
	{ n: 8, date: '2026-12-16', text: 'Resend: from 15 to 141 operations' },
	{ n: 7, date: '2026-12-16', text: 'Neon: 185 operations, plus SQL queries' },
	{ n: 6, date: '2026-12-16', text: 'Trello connects in one click' },
	{ n: 5, date: '2026-12-16', text: 'Granola connects over MCP' },
	{ n: 4, date: '2026-12-16', text: 'TikTok Ads and HighLevel added' },
	{ n: 3, date: '2026-12-15', text: '20 more Zoho apps connect in one click' },
	{ n: 2, date: '2026-12-15', text: 'Google Forms connects in one click' },
	{
		n: 1,
		date: '2026-12-14',
		text: '24 new sheets issued: the set reaches 1,546 apps',
		pen: true,
	},
];

function Delta({ n }: { n: number }) {
	return (
		<svg
			className="sst-delta"
			viewBox="0 0 30 26"
			role="img"
			aria-label={`Revision ${n}`}
		>
			<path d="M15 1.5 L28.5 24.5 H1.5 Z" />
			<text x="15" y="20.5" textAnchor="middle">
				{n}
			</text>
		</svg>
	);
}

/**
 * Sheet A-601, the last: the title block. Its top is the revision block, where
 * features land as they ship; its foot names the project and the set, and the
 * approval line carries the one action.
 */
export function TitleBlock() {
	return (
		<div className="sst">
			<div className="sst-top">
				<div className="sst-revs">
					<table>
						<caption className="ss-tag">Revisions</caption>
						<thead>
							<tr>
								<th scope="col">Rev</th>
								<th scope="col">Date</th>
								<th scope="col">Description</th>
							</tr>
						</thead>
						<tbody>
							{REVISIONS.map((r) => (
								<tr key={r.n} data-pen={r.pen || undefined}>
									<td>
										<Delta n={r.n} />
									</td>
									<td>
										<code>{shortDate(r.date)}</code>
									</td>
									<td>
										{r.pen ? (
											<RevisionCloud className="sst-cloud">
												<span>{r.text}</span>
											</RevisionCloud>
										) : (
											r.text
										)}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<div className="sst-approve">
					<p className="ss-tag">Approval</p>
					<p className="sst-approve-line">
						Sign up free, connect your apps and paste one URL into your agent.
					</p>
					<div className="sst-sign">
						<span className="sst-sign-label">Approved by</span>
						<Link href={CLAIM_HREF} className="ss-cta">
							Get started free
						</Link>
					</div>
					<div className="sst-or">
						<span className="sst-sign-label">Or have your agent do it</span>
						<CopyPrompt />
					</div>
				</div>
			</div>
			<dl className="sst-foot">
				<div className="sst-project">
					<dt className="ss-tag">Door</dt>
					<dd>
						<code>https://mcp.corsair.dev/mcp</code>
					</dd>
				</div>
				<div className="sst-drawing">
					<dt className="ss-tag">Drawing</dt>
					<dd>Your agent’s gateway to every app</dd>
				</div>
				<div>
					<dt className="ss-tag">Set</dt>
					<dd>
						7 building sheets, <code>{fmt(SET.apps)}</code> app sheets
					</dd>
				</div>
				<div>
					<dt className="ss-tag">Issued</dt>
					<dd>
						<code>{SET.asOf}</code>
					</dd>
				</div>
				<div className="sst-no">
					<dt className="ss-tag">Sheet</dt>
					<dd>
						<code>A-601</code>
					</dd>
				</div>
			</dl>
		</div>
	);
}
