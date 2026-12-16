import Link from 'next/link';

import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';

import { AgentWindow } from './agent-window';
import { AppIndex } from './app-index';
import { DepartureBoard } from './board';
import { CopyPrompt } from './copy-prompt';
import { Memory } from './memory';
import { Modes } from './modes';

import './concourse.css';

function GetStarted() {
	return (
		<Link className="cc-go" href={CLAIM_HREF}>
			Get started free
			<svg viewBox="0 0 16 16" aria-hidden>
				<path d="M3 8h10M9 4l4 4-4 4" />
			</svg>
		</Link>
	);
}

/**
 * concourse: the product is the picture, the airport is only in the signage.
 * Hero (a real agent conversation through Corsair), every app and operation, the
 * departure board, the four modes, memory in a repo, and the closing band.
 */
export function ConcoursePage() {
	return (
		<div className="cc">
			<SiteHeader />
			<main>
				<section className="cc-hero" aria-labelledby="cc-title">
					<div className="cc-wrap">
						<h1 id="cc-title">
							<span>Put your agent to work</span> <span>in every app.</span>
						</h1>
						<p className="cc-lede">
							One URL gives Claude, ChatGPT, Cursor or Codex every operation in
							1,000+ apps.
						</p>
						<div className="cc-actions">
							<GetStarted />
							<CopyPrompt />
						</div>

						<div className="cc-plane">
							<div className="cc-plane-sign">
								<span className="cc-tab">Gate</span>
								<code>mcp.corsair.dev/mcp</code>
								<span className="cc-plane-note">
									Corsair holds the keys. The agent never sees one.
								</span>
							</div>
							<div className="cc-plane-stage">
								<AgentWindow />
							</div>
						</div>
					</div>
				</section>

				<section className="cc-sec" id="apps" aria-labelledby="cc-apps">
					<div className="cc-wrap">
						<h2 id="cc-apps">
							Every app, every operation.{' '}
							<span>Each app’s whole API, not a trimmed set.</span>
						</h2>
						<AppIndex />
					</div>
				</section>

				<DepartureBoard />

				<section className="cc-sec" id="modes" aria-labelledby="cc-modes">
					<div className="cc-wrap">
						<h2 id="cc-modes">
							You decide what runs.{' '}
							<span>Checked on Corsair’s side, where no prompt can reach.</span>
						</h2>
						<Modes />
					</div>
				</section>

				<section className="cc-sec" id="memory" aria-labelledby="cc-memory">
					<div className="cc-wrap">
						<h2 id="cc-memory">
							Memory you own.{' '}
							<span>
								What your agent learns lives in a git repo under your name.
							</span>
						</h2>
						<Memory />
					</div>
				</section>

				<section className="cc-close" aria-labelledby="cc-close">
					<div className="cc-wrap">
						<h2 id="cc-close">
							Set it up in a minute.{' '}
							<span>Connect an app, then paste one URL into your agent.</span>
						</h2>
						<div className="cc-actions">
							<GetStarted />
							<CopyPrompt />
						</div>
					</div>
				</section>
			</main>
			<SiteFooter />
		</div>
	);
}
