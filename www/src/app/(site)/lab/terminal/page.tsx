import type { Metadata } from 'next';
import Link from 'next/link';

import { ClearanceDesk } from '@/components/site/lab/terminal/clearance';
import { CopyField } from '@/components/site/lab/terminal/copy-field';
import { DepartureBoard } from '@/components/site/lab/terminal/departures';
import { GateWall } from '@/components/site/lab/terminal/gates';
import { HeroScene } from '@/components/site/lab/terminal/hero-scene';
import { Sign, TowerPicto } from '@/components/site/lab/terminal/pictograms';
import { Takeoff } from '@/components/site/lab/terminal/takeoff';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';

import '@/components/site/lab/terminal/terminal.css';

export const metadata: Metadata = {
	title: 'Terminal · homepage variant',
	robots: { index: false },
};

const PROMPT = 'Set me up with Corsair: corsair.dev/skill.md';

function Actions() {
	return (
		<div className="tml-actions">
			<Link href={CLAIM_HREF} className="btn primary">
				Get started free
			</Link>
			<CopyField label="Prompt" value={PROMPT} />
		</div>
	);
}

export default function TerminalHome() {
	return (
		<div className="tml">
			<SiteHeader />
			<main>
				<section className="tml-hero" aria-labelledby="tml-h1">
					<div className="wrap tml-hero-copy">
						<h1 id="tml-h1">
							One MCP URL for <br />
							every app and agent
						</h1>
						<p className="tml-lede">
							Paste one URL into Claude, ChatGPT, Cursor or Codex. Your agent
							can then search and act in 1,000+ apps, and you decide what runs
							without asking.
						</p>
						<Actions />
					</div>
					<div className="tml-stage">
						<HeroScene />
					</div>
				</section>

				<section className="tml-sec" id="departures" aria-labelledby="tml-dep">
					<div className="wrap">
						<div className="tml-head">
							<Sign picto="departures">Departures</Sign>
							<div className="tml-head-text">
								<h2 id="tml-dep">Your agent, at work in your apps</h2>
								<p className="tml-lede">
									Every call leaves through your one URL and lands in the app it
									names, as a real operation from that app&apos;s API. Here is
									an example morning.
								</p>
							</div>
						</div>
						<DepartureBoard />
						<p className="tml-board-note">
							<b>Cautious mode, the default.</b> Reads and writes depart on
							their own. A merge or a refund holds at the gate until you approve
							it.
						</p>
					</div>
				</section>

				<section className="tml-sec" id="clearance" aria-labelledby="tml-clr">
					<div className="wrap">
						<div className="tml-head">
							<Sign picto="tower">Clearance</Sign>
							<div className="tml-head-text">
								<h2 id="tml-clr">You decide what&apos;s cleared to go</h2>
								<p className="tml-lede">
									Each URL has a mode. Calls the mode allows run on their own;
									the rest wait for your OK or are refused, whatever the prompt
									says.
								</p>
							</div>
						</div>
						<div className="tml-clear-grid">
							<ClearanceDesk />
							<aside className="tml-keys" aria-labelledby="tml-keys">
								<h3 id="tml-keys">
									<TowerPicto />
									Keys stay here
								</h3>
								<dl>
									<div>
										<dt>Your agent holds</dt>
										<dd>mcp.corsair.dev/mcp</dd>
									</div>
									<div>
										<dt>Corsair holds</dt>
										<dd>every app&apos;s token</dd>
									</div>
								</dl>
								<p>
									You sign in to each app once, in Corsair. The agent gets a
									URL, never a key.
								</p>
							</aside>
						</div>
					</div>
				</section>

				<section className="tml-sec" id="gates" aria-labelledby="tml-gts">
					<div className="wrap">
						<div className="tml-head">
							<Sign picto="gates">Gates</Sign>
							<div className="tml-head-text">
								<h2 id="tml-gts">One URL reaches every gate</h2>
								<p className="tml-lede">
									1,000+ apps, each with every operation in its API, not a
									trimmed set. Connect an app once and every agent on your URL
									can use it.
								</p>
							</div>
						</div>
						<GateWall />
					</div>
				</section>

				<section className="tml-close" aria-labelledby="tml-cta">
					<div className="wrap tml-close-copy">
						<h2 id="tml-cta">Cleared for takeoff</h2>
						<p className="tml-lede">
							Get your URL, connect your apps, and paste it into your agent. It
							takes about a minute.
						</p>
						<Actions />
					</div>
					<div className="tml-takeoff-stage">
						<Takeoff />
					</div>
				</section>
			</main>
			<SiteFooter />
		</div>
	);
}
