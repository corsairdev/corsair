import Link from 'next/link';

import { CheckStop } from './check';
import { DraftingDefs } from './drafting';
import { LANES } from './geometry';
import { Hero } from './hero';
import {
	ArchiveSlice,
	ConcourseSlice,
	DoorSlice,
	HallSlice,
	VaultSlice,
} from './slices';
import { Stop } from './stop';
import { ThreadDriver } from './thread-driver';
import { WayOut, WkFooter } from './wk-footer';
import { WkHeader } from './wk-header';
import './walk.css';

/**
 * The homepage as one drawing of one building. The first view is the TWA
 * elevation; below it the same building is cut open, and scrolling walks a
 * single request down through it: in at the door, split into calls in the
 * hall, checked at the barriers, past the vault where the keys stay, into
 * the apps' arches, and filed in the archive. One dashed line runs the whole
 * way and draws itself as you go.
 */
export function WalkPage() {
	return (
		<div className="wk">
			<WkHeader />
			<main className="wk-set">
				<Hero />

				<div className="wk-walk" data-mode="cautious">
					<DraftingDefs />
					<div className="wk-gutter" aria-hidden />

					<Stop
						level="door"
						copy={
							<>
								<h2>One door for every agent.</h2>
								<p>
									Add one MCP URL to Claude, ChatGPT, Cursor or Codex. It is the
									only way in, and every app you connect is behind it.
								</p>
								<p className="wk-url">
									<code>https://mcp.corsair.dev/mcp</code>
								</p>
							</>
						}
						drawing={<DoorSlice />}
					/>

					<Stop
						level="hall"
						copy={
							<>
								<h2>A request becomes real calls.</h2>
								<p>
									Ask in plain words. Corsair turns the request into the calls
									it needs, each one a named operation in the app it touches.
								</p>
								<blockquote className="wk-ask">
									Chase the unpaid invoices in Stripe and tell #finance.
								</blockquote>
								<ol className="wk-calls">
									{LANES.map((ln) => (
										<li key={ln.n}>
											<span className="wk-calls-n">{ln.n}</span>
											<code>
												<span>{ln.app}.</span>
												{ln.op}
											</code>
										</li>
									))}
								</ol>
							</>
						}
						drawing={<HallSlice />}
					/>

					<CheckStop />

					<Stop
						level="vault"
						copy={
							<>
								<h2>Keys stay a floor below.</h2>
								<p>
									Corsair holds every key in a vault one level down, with no
									stair from the agent’s floor. A sealed duct carries each key
									to its app at the moment of the call.
								</p>
								<p>Your agent gets the result, never the key.</p>
							</>
						}
						drawing={<VaultSlice />}
					/>

					<Stop
						level="concourse"
						copy={
							<>
								<h2>Every operation, in every app.</h2>
								<p>
									Each arch is one app with its whole API: reads, writes and
									files, not a trimmed list of actions. Connect an app once and
									every agent you use can call it.
								</p>
								<p>
									<Link className="wk-link" href="/integrations">
										Browse all 1,000+ apps
									</Link>
								</p>
							</>
						}
						drawing={<ConcourseSlice />}
					/>

					<Stop
						level="archive"
						copy={
							<>
								<h2>Memory in a repo you own.</h2>
								<p>
									What your agent learns is filed as plain Markdown in a git
									repo in your name: memory, notes, people, inbox. Read it,
									change it, or clone it and take it with you.
								</p>
							</>
						}
						drawing={<ArchiveSlice />}
					/>

					<div className="wk-title-row">
						<div className="wk-title">
							<span className="wk-title-bubble" aria-hidden>
								A
							</span>
							<p>
								<strong>Section A–A</strong>
								<span>One request, from the door to the archive</span>
							</p>
						</div>
					</div>
				</div>

				<WayOut />
			</main>
			<WkFooter />
			<ThreadDriver />
		</div>
	);
}
