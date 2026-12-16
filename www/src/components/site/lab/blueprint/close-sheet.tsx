import Link from 'next/link';

import { Mark } from '@/components/site/brand';
import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import { Sheet } from './sheet';
import './close-sheet.css';

const INDEX = [
	{ n: 'A-001', title: 'Elevation' },
	{ n: 'A-101', title: 'Plan' },
	{ n: 'A-201', title: 'Schedule of modes' },
	{ n: 'A-301', title: 'Schedule of apps' },
	{ n: 'A-401', title: 'Detail' },
];

const DATA = [
	{ k: 'Location', v: 'https://mcp.corsair.dev/mcp', mono: true },
	{ k: 'Agents', v: 'Claude, ChatGPT, Cursor, Codex' },
	{ k: 'Apps', v: '1,000+', mono: true },
	{ k: 'Keys', v: 'Held by Corsair, never by the agent' },
	{ k: 'Memory', v: 'A git repo you own' },
];

/**
 * Sheet A-000, the last sheet: the drawing set's cover. The whole drawing is a
 * title block: project, drawing, sheet index, project data, and an approval
 * line where the one action sits.
 */
export function CloseSheet() {
	return (
		<Sheet
			number="A-000"
			title="Title sheet"
			scale="6 sheets"
			labelledBy="bpc-title"
			heading={
				<>
					<h2 id="bpc-title">Start in a minute</h2>
					<p>
						Sign up free, connect your apps and paste one URL into your agent.
					</p>
				</>
			}
			notes={[
				'Free to start. No code.',
				'Works with Claude, ChatGPT, Cursor and Codex.',
				'Or paste the prompt into your agent and it sets itself up.',
			]}
		>
			<div className="bpc">
				<div className="bpc-cover">
					<div className="bpc-top">
						<div className="bpc-project">
							<p className="bp-tag">Project</p>
							<p className="bpc-project-name">
								<Mark className="bpc-mark" />
								corsair.dev
							</p>
						</div>
						<dl className="bpc-sheetno">
							<dt className="bp-tag">Sheet</dt>
							<dd>A-000</dd>
						</dl>
					</div>

					<div className="bpc-drawing">
						<p className="bp-tag">Drawing</p>
						<p className="bpc-drawing-name">
							Your agent’s gateway
							<br />
							to every app
						</p>
					</div>

					<div className="bpc-mid">
						<nav className="bpc-index" aria-label="Index of sheets">
							<p className="bp-tag">Index of sheets</p>
							<ol>
								{INDEX.map((s) => (
									<li key={s.n}>
										<a href={`#${s.n.toLowerCase()}`}>
											<code>{s.n}</code>
											<span className="bpc-index-title">{s.title}</span>
											<span className="bpc-leader" aria-hidden />
											<svg
												className="bpc-index-arrow"
												width="10"
												height="14"
												viewBox="0 0 10 14"
												aria-hidden
											>
												<path d="M5 14 V2 M1.5 5.5 L5 1.5 L8.5 5.5" />
											</svg>
										</a>
									</li>
								))}
							</ol>
						</nav>
						<div className="bpc-data">
							<p className="bp-tag">Project data</p>
							<dl>
								{DATA.map((d) => (
									<div key={d.k}>
										<dt>{d.k}</dt>
										<dd className={d.mono ? 'bpc-mono' : undefined}>{d.v}</dd>
									</div>
								))}
							</dl>
						</div>
					</div>

					<div className="bpc-approve">
						<div className="bpc-sign">
							<span className="bpc-sign-label">Approved by:</span>
							<span className="bpc-sign-line">
								<Link href={CLAIM_HREF} className="bp-cta bpc-cta">
									Get started free
								</Link>
							</span>
						</div>
						<div className="bpc-or">
							<span className="bpc-or-label">Or have your agent do it</span>
							<CopyPrompt />
						</div>
					</div>
				</div>
			</div>
		</Sheet>
	);
}
