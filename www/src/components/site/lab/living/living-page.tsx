import Link from 'next/link';
import type { ReactNode } from 'react';

import { CLAIM_HREF } from '@/lib/site-links';

import { ArchiveDetail } from './archive-detail';
import { CopyPrompt } from './copy-prompt';
import { DrawingTitle } from './drafting';
import { Elevation } from './elevation';
import { LvFooter } from './lv-footer';
import { LvHeader } from './lv-header';
import { Plan } from './plan';
import { AppsSchedule, ModesSchedule } from './schedules';
import { Section } from './section';
import './living.css';

import { AppDraft, DraftSet } from './app-draft';
import {
	Clerestory,
	RevisionNote,
	RevisionSet,
	RevisionTable,
	SheetView,
} from './revisions';

function Keynotes({
	items,
}: {
	items: { n: number; title: string; body: ReactNode }[];
}) {
	return (
		<ol className="lv-keynotes">
			{items.map((k) => (
				<li key={k.n}>
					<svg viewBox="-10 -10 20 20" className="lv-hex" aria-hidden>
						<polygon
							points="9,0 4.5,7.8 -4.5,7.8 -9,0 -4.5,-7.8 4.5,-7.8"
							className="w1 lv-nofill"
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

export function LivingPage() {
	return (
		<div className="lv">
			<RevisionSet>
				<DraftSet>
					<LvHeader />
					<main className="lv-sheet">
						{/* A-101 · elevation */}
						<section className="lv-hero" aria-labelledby="lv-h1">
							<div className="lv-hero-top">
								<div className="lv-hero-copy">
									<h1 id="lv-h1">
										Every app your agent needs, <br className="lv-br" />
										through one door.
									</h1>
									<p className="lv-lede">
										Paste one MCP URL into Claude, ChatGPT, Cursor or Codex.
										Corsair lets your agent search, send and update across
										1,000+ apps. You decide which actions need your OK.
									</p>
									<div className="lv-actions">
										<Link className="lv-btn" href={CLAIM_HREF}>
											Get started free
										</Link>
										<CopyPrompt />
									</div>
								</div>
								<RevisionTable />
							</div>
							<div className="lv-hero-drawing">
								<SheetView elevation>
									<Elevation />
								</SheetView>
							</div>
							<div className="lv-sec-foot">
								<DrawingTitle
									num="1"
									sheet="A-101"
									title="South elevation"
									scale="1:500"
									note={<RevisionNote />}
								/>
								<a className="lv-app-jump" href="#your-apps">
									Draw your apps on the plan
								</a>
							</div>
						</section>

						{/* A-201 · plan */}
						<section
							className="lv-sec"
							id="how-it-works"
							aria-labelledby="lv-plan-h"
						>
							<header className="lv-sec-head">
								<h2 id="lv-plan-h">One door in. A bay for every app.</h2>
								<p>
									Ask your agent to “Find unpaid invoices in Stripe and post the
									list to #finance.” Corsair checks both calls against your
									approval settings before the agent reads Stripe or posts to
									Slack.
								</p>
							</header>
							<div className="lv-scroll">
								<SheetView>
									<Plan />
								</SheetView>
							</div>
							<div className="lv-sec-foot">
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
											body: 'Corsair checks each call against the mode you choose.',
										},
										{
											n: 3,
											title: 'The vault, a floor below.',
											body: 'Dashed lines mark the vault below the agent’s floor.',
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
						<section className="lv-sec" aria-labelledby="lv-sec-h">
							<header className="lv-sec-head">
								<h2 id="lv-sec-h">Your agent never sees a key.</h2>
								<p>
									Corsair holds your credentials and uses them to make each
									approved call. The section below shows how a vault on a
									separate floor keeps keys out of your agent’s reach.
								</p>
							</header>
							<div className="lv-scroll">
								<SheetView initialView={2}>
									<Section />
								</SheetView>
							</div>
							<div className="lv-sec-foot">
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
											body: 'Corsair signs the request and returns the result.',
										},
									]}
								/>
							</div>
						</section>

						{/* A-601 · schedules */}
						<section
							className="lv-sec lv-sec-sched"
							aria-labelledby="lv-modes-h"
						>
							<header className="lv-sec-head">
								<h2 id="lv-modes-h">You decide what runs on its own.</h2>
								<p>
									Each connection starts in Cautious mode. Reads and writes run,
									and anything that can’t be undone waits for your OK.
								</p>
							</header>
							<div className="lv-sched-title">
								<DrawingTitle
									num="5"
									sheet="A-601"
									title="Door schedule · approval modes"
									scale="Not to scale"
								/>
							</div>
							<ModesSchedule />
						</section>

						<section
							className="lv-sec lv-sec-sched"
							id="your-apps"
							aria-labelledby="lv-apps-h"
						>
							<header className="lv-sec-head">
								<h2 id="lv-apps-h">What can your agent do?</h2>
								<p>
									Your agent can read, write and work with files. Add up to four
									apps to the north wing to see how many operations each one
									offers.
								</p>
							</header>
							<AppDraft />
							<div className="lv-sched-title">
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
						<section
							className="lv-sec lv-sec-detail"
							aria-labelledby="lv-mem-h"
						>
							<div className="lv-detail-grid">
								<div className="lv-detail-drawing">
									<div className="lv-scroll">
										<ArchiveDetail />
									</div>
									<DrawingTitle
										num="4"
										sheet="A-501"
										title="Archive cabinet, typical"
										scale="1:20"
									/>
								</div>
								<div className="lv-detail-copy">
									<h2 id="lv-mem-h">Memory, in a repo you own.</h2>
									<p>
										Your agent keeps notes, contacts and an inbox as plain files
										in your own git repo. Read the history, edit a file or clone
										the whole archive.
									</p>
									<p className="lv-detail-ref">
										The archive is at grid L–M on the plan.
									</p>
								</div>
							</div>
						</section>

						{/* title block · the closing action */}
						<section className="lv-close" aria-labelledby="lv-close-h">
							<div className="lv-tb">
								<div className="lv-tb-main">
									<h2 id="lv-close-h">Start with one URL.</h2>
									<code className="lv-address">
										https://mcp.corsair.dev/mcp
									</code>
									<p>
										Sign up, connect your apps once and paste the URL into your
										agent. It takes about a minute.
									</p>
									<div className="lv-actions">
										<Link className="lv-btn" href={CLAIM_HREF}>
											Get started free
										</Link>
										<CopyPrompt />
									</div>
								</div>
								<div className="lv-register">
									<RevisionTable />
									<div className="lv-docket">
										<span>The Corsair gateway</span>
										<RevisionNote />
									</div>
									<svg
										className="lv-svg"
										viewBox="215 -175 690 140"
										role="img"
										aria-label="Concourse roof at the selected revision"
									>
										<path d="M240 -54H880V-50H240Z" className="w1" />
										<Clerestory />
									</svg>
								</div>
							</div>
						</section>
					</main>
					<LvFooter />
				</DraftSet>
			</RevisionSet>
		</div>
	);
}
