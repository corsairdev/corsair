import Link from 'next/link';
import type { ReactNode } from 'react';

import { CLAIM_HREF } from '@/lib/site-links';

import { ArchiveDetail } from './archive-detail';
import { CopyPrompt } from './copy-prompt';
import { CyFooter } from './cy-footer';
import { CyHeader } from './cy-header';
import { DrawingTitle } from './drafting';
import { Elevation } from './elevation';
import { Plan } from './plan';
import { AppsSchedule, ModesSchedule } from './schedules';
import { Section } from './section';
import './cyanotype.css';

// The page is a cyanotype: blue ground, chalk lines. With no saved choice it
// opens as the blueprint whatever the OS says; the header's toggle switches
// to the whiteprint (paper ground, blue lines) and remembers it.
const PRINT_DEFAULT = `try{if(!localStorage.getItem("theme"))document.documentElement.classList.add("dark")}catch(e){}`;

function Keynotes({
	items,
}: {
	items: { n: number; title: string; body: ReactNode }[];
}) {
	return (
		<ol className="cy-keynotes">
			{items.map((k) => (
				<li key={k.n}>
					<svg viewBox="-10 -10 20 20" className="cy-hex" aria-hidden>
						<polygon
							points="9,0 4.5,7.8 -4.5,7.8 -9,0 -4.5,-7.8 4.5,-7.8"
							className="w1 cy-nofill"
						/>
						<text dy="0.36em" textAnchor="middle">
							{k.n}
						</text>
					</svg>
					<p>
						<strong>{k.title}</strong> {k.body}
					</p>
				</li>
			))}
		</ol>
	);
}

export function CyanotypePage() {
	return (
		<div className="cy">
			<script dangerouslySetInnerHTML={{ __html: PRINT_DEFAULT }} />
			<CyHeader />
			<main className="cy-sheet">
				{/* A-101 · elevation */}
				<section className="cy-hero" aria-labelledby="cy-h1">
					<div className="cy-hero-top">
						<div className="cy-hero-copy">
							<h1 id="cy-h1">
								Every app your agent needs, <br className="cy-br" />
								through one door.
							</h1>
							<p className="cy-lede">
								Paste one URL into Claude, ChatGPT, Cursor or Codex. Your agent
								can then search and act in every app you connect: send, create,
								update, merge, refund. Setup takes a minute.
							</p>
							<div className="cy-actions">
								<Link className="cy-btn" href={CLAIM_HREF}>
									Get started free
								</Link>
								<CopyPrompt />
							</div>
						</div>
						<aside className="cy-notes" aria-label="General notes">
							<p className="cy-label">General notes</p>
							<ol>
								<li>
									One address for every agent:{' '}
									<code>https://mcp.corsair.dev/mcp</code>
								</li>
								<li>
									Every operation of 1,000+ apps: reads, writes and files.
								</li>
								<li>Corsair holds every key. The agent never sees one.</li>
								<li>Anything that can’t be undone waits for your OK.</li>
								<li>Memory is kept in a git repo you own.</li>
							</ol>
						</aside>
					</div>
					<div className="cy-hero-drawing">
						<Elevation />
					</div>
					<div className="cy-sec-foot">
						<DrawingTitle
							num="1"
							sheet="A-101"
							title="South elevation"
							scale="1:500"
							note="The Corsair gateway"
						/>
					</div>
				</section>

				{/* A-201 · plan */}
				<section
					className="cy-sec"
					id="how-it-works"
					aria-labelledby="cy-plan-h"
				>
					<header className="cy-sec-head">
						<h2 id="cy-plan-h">One door in. A bay for every app.</h2>
						<p>
							Your agent connects once. Every call it makes walks the same
							route: in at the door, past the check, down the concourse to the
							app it needs. Shown: “Chase the unpaid invoices in Stripe and tell
							#finance.”
						</p>
					</header>
					<div className="cy-scroll">
						<Plan />
					</div>
					<div className="cy-sec-foot">
						<DrawingTitle
							num="2"
							sheet="A-201"
							title="Ground floor plan"
							scale="1:500"
						/>
						<Keynotes
							items={[
								{
									n: 1,
									title: 'The door.',
									body: (
										<>
											One URL, <code>https://mcp.corsair.dev/mcp</code>, the
											same for every agent.
										</>
									),
								},
								{
									n: 2,
									title: 'The check.',
									body: 'Each call is read against the mode you set before it goes anywhere.',
								},
								{
									n: 3,
									title: 'The vault, a floor below.',
									body: 'Drawn dashed: there is no way down from the agent’s floor.',
								},
								{
									n: 4,
									title: 'The key duct.',
									body: 'Keys reach each app’s bay from below, never through the corridor the agent walks.',
								},
							]}
						/>
					</div>
				</section>

				{/* A-301 · section */}
				<section className="cy-sec" aria-labelledby="cy-sec-h">
					<header className="cy-sec-head">
						<h2 id="cy-sec-h">Checked on the main floor. Keys kept below.</h2>
						<p>
							Every call is checked where the agent stands. The keys live a
							floor down, in a vault with no stair. When a call needs one,
							Corsair carries it to the app’s bay; your agent gets the result,
							never the key.
						</p>
					</header>
					<div className="cy-scroll">
						<Section />
					</div>
					<div className="cy-sec-foot">
						<DrawingTitle
							num="3"
							sheet="A-301"
							title="Section 1–1, looking north"
							scale="1:500"
						/>
						<Keynotes
							items={[
								{
									n: 1,
									title: 'Check booth.',
									body: 'Reads and writes run. The refund waits.',
								},
								{
									n: 2,
									title: 'Unbroken slab.',
									body: 'No stair, no lift to the vault.',
								},
								{
									n: 3,
									title: 'Key vault.',
									body: 'Every key you connect is kept here.',
								},
								{
									n: 4,
									title: 'Sealed duct.',
									body: 'Corsair carries the key to the bay.',
								},
								{
									n: 5,
									title: 'The bay.',
									body: 'The key is used here, at the app, and stays here.',
								},
							]}
						/>
					</div>
				</section>

				{/* A-601 · schedules */}
				<section className="cy-sec cy-sec-sched" aria-labelledby="cy-modes-h">
					<header className="cy-sec-head">
						<h2 id="cy-modes-h">You decide what runs on its own.</h2>
						<p>
							Every link has a mode. Cautious is the default: reads and writes
							run, and anything that can’t be undone waits for your OK.
						</p>
					</header>
					<div className="cy-sched-title">
						<DrawingTitle
							num="5"
							sheet="A-601"
							title="Door schedule · approval modes"
							scale="Not to scale"
						/>
					</div>
					<ModesSchedule />
				</section>

				<section className="cy-sec cy-sec-sched" aria-labelledby="cy-apps-h">
					<header className="cy-sec-head">
						<h2 id="cy-apps-h">Each bay holds the whole API.</h2>
						<p>
							Not a trimmed set of actions: every operation each app offers, for
							reads, writes and files. Eight bays are drawn on the plan; the
							building has 1,000+.
						</p>
					</header>
					<div className="cy-sched-title">
						<DrawingTitle
							num="6"
							sheet="A-601"
							title="Bay schedule · apps"
							scale="Not to scale"
							note="Counts from the catalog"
						/>
					</div>
					<AppsSchedule />
				</section>

				{/* A-501 · detail */}
				<section className="cy-sec cy-sec-detail" aria-labelledby="cy-mem-h">
					<div className="cy-detail-grid">
						<div className="cy-detail-drawing">
							<div className="cy-scroll">
								<ArchiveDetail />
							</div>
							<DrawingTitle
								num="4"
								sheet="A-501"
								title="Archive cabinet, typical"
								scale="1:20"
							/>
						</div>
						<div className="cy-detail-copy">
							<h2 id="cy-mem-h">Memory, in a repo you own.</h2>
							<p>
								What your agent learns is filed in a git repo in your name, as
								plain files: memory, notes, people, an inbox. Read it, change
								it, clone it and take it with you.
							</p>
							<p className="cy-detail-ref">
								The archive is at grid L–M on the plan.
							</p>
						</div>
					</div>
				</section>

				{/* title block · the closing action */}
				<section className="cy-close" aria-labelledby="cy-close-h">
					<div className="cy-tb">
						<div className="cy-tb-main">
							<h2 id="cy-close-h">Start with one URL.</h2>
							<p>
								Sign up, connect your apps once and paste the URL into your
								agent. It takes about a minute.
							</p>
							<div className="cy-actions">
								<Link className="cy-btn" href={CLAIM_HREF}>
									Get started free
								</Link>
								<CopyPrompt />
							</div>
						</div>
						<dl className="cy-tb-cells">
							<div className="cy-tb-wide">
								<dt>Project</dt>
								<dd>The Corsair gateway</dd>
							</div>
							<div className="cy-tb-wide">
								<dt>Address</dt>
								<dd>
									<code>https://mcp.corsair.dev/mcp</code>
								</dd>
							</div>
							<div>
								<dt>For</dt>
								<dd>Claude, ChatGPT, Cursor, Codex</dd>
							</div>
							<div>
								<dt>Apps</dt>
								<dd>1,000+</dd>
							</div>
							<div>
								<dt>Keys</dt>
								<dd>Held by Corsair</dd>
							</div>
							<div>
								<dt>Memory</dt>
								<dd>A git repo you own</dd>
							</div>
							<div>
								<dt>Drawn by</dt>
								<dd>corsair.dev</dd>
							</div>
							<div>
								<dt>Approved by</dt>
								<dd className="cy-tb-sign">You</dd>
							</div>
						</dl>
					</div>
				</section>
			</main>
			<CyFooter />
		</div>
	);
}
