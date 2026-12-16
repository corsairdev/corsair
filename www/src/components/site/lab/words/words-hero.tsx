import Link from 'next/link';
import type { CSSProperties } from 'react';

import { Mark } from '@/components/site/brand';
import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';

import { CopyField } from './copy-field';
import './words.css';

type Note = { code: string; aside?: string };

const LINES: { text: string; notes: Note[] }[] = [
	{
		text: 'Paste one URL into your agent.',
		notes: [{ code: 'https://mcp.corsair.dev/mcp' }],
	},
	{
		text: 'It works in 1,000+ apps: reads, writes, files.',
		notes: [
			{ code: 'gmail messages.list' },
			{ code: 'slack messages.post' },
			{ code: 'notion pages.createPage' },
		],
	},
	{
		text: 'It asks before anything it can’t undo; Corsair holds every key.',
		notes: [
			{ code: 'stripe refunds.create', aside: 'waits for you' },
			{ code: 'github pullRequests.merge', aside: 'waits for you' },
		],
	},
];

/* The marginal notes are typed in one after another, in reading order. */
const STEP_MS = 26;
const GAP_MS = 180;
const START_MS = 600;
const TIMED = (() => {
	let at = START_MS;
	return LINES.map((line) =>
		line.notes.map((note) => {
			const chars = note.code.length + (note.aside ? note.aside.length + 1 : 0);
			const timing = { delay: at, chars, dur: chars * STEP_MS };
			at += timing.dur + GAP_MS;
			return timing;
		}),
	);
})();

/** "stripe refunds.create": the app quiet, the operation in ink. URLs stay whole. */
function OpName({ value }: { value: string }) {
	const space = value.indexOf(' ');
	if (space < 0) return value;
	return (
		<>
			<span>{value.slice(0, space)}</span>
			{value.slice(space)}
		</>
	);
}

/**
 * Type only. A plain, very large headline with one rust period, then the
 * product told in three numbered lines, set like a type specimen with the
 * real operation names in the margin.
 */
export function WordsHero() {
	return (
		<div className="wd">
			<SiteHeader />
			<main>
				<section className="wd-hero" aria-labelledby="wd-title">
					<h1 id="wd-title">
						Your agent can use every app you do
						<span className="wd-stop">.</span>
					</h1>
					<ol className="wd-spec">
						{LINES.map((line, i) => (
							<li key={line.text}>
								<span className="wd-n" aria-hidden="true">
									{i + 1}
								</span>
								<p>{line.text}</p>
								<ul className="wd-notes">
									{line.notes.map((note, j) => {
										const t = TIMED[i][j];
										return (
											<li
												key={note.code}
												style={
													{
														'--d': `${t.delay}ms`,
														'--dur': `${t.dur}ms`,
														'--n': t.chars,
													} as CSSProperties
												}
											>
												<code>
													<OpName value={note.code} />
												</code>
												{note.aside ? <span> · {note.aside}</span> : null}
											</li>
										);
									})}
								</ul>
							</li>
						))}
					</ol>
					<div className="wd-actions">
						<Link href={CLAIM_HREF} className="wd-cta">
							Get started free
						</Link>
						<CopyField />
					</div>
					<p className="wd-proof">
						<Mark className="wd-orn" />
						Works with Claude, ChatGPT, Cursor, Codex and any MCP client.
					</p>
				</section>
			</main>
		</div>
	);
}
