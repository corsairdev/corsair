import type { Metadata } from 'next';
import Link from 'next/link';

import { ActField } from '@/components/site/lab/poster/act-field';
import {
	ArcPoster,
	CapsulePoster,
	LinePoster,
} from '@/components/site/lab/poster/art';
import { AskField } from '@/components/site/lab/poster/ask-field';
import { CopyPrompt } from '@/components/site/lab/poster/copy-prompt';
import { COMMITS } from '@/components/site/lab/poster/data';
import { PlateLive } from '@/components/site/lab/poster/live';
import { Caption, More, Plate } from '@/components/site/lab/poster/plate';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { DOCS_URL } from '@/lib/site/site';
import { CLAIM_HREF, MCP_URL } from '@/lib/site-links';

import '@/components/site/lab/poster/poster.css';

export const metadata: Metadata = {
	title: 'Poster: corsair.dev homepage variant',
	robots: { index: false },
};

const MCP_SHORT = MCP_URL.replace('https://', '');

/**
 * Homepage variant "poster": the page is the 1923 Bauhaus Ausstellung, a
 * series of exhibition posters, one plate per thing Corsair does. Each plate's
 * pattern tells that plate's product truth.
 */
export default function PosterHome() {
	return (
		<div className="pst">
			<SiteHeader />
			<main className="pst-main">
				<Plate
					no="00"
					pattern="Arc"
					labelledBy="pst-h1"
					className="pst-hero"
					field={
						<>
							<h1 id="pst-h1" className="pst-h1">
								<span>One URL.</span> <span>Every app.</span>{' '}
								<span>Every agent.</span>
							</h1>
							<p className="pst-dateline">
								<span>1,000+ apps</span>
								<i aria-hidden="true" />
								<span>One MCP URL</span>
								<i aria-hidden="true" />
								<span>2026</span>
							</p>
							<div className="pst-art pst-art--arc">
								<ArcPoster />
							</div>
							<p className="pst-lead">
								Connect your apps once. Paste one MCP URL into Claude, ChatGPT,
								Cursor or Codex, and your agent can search and act in all of
								them.
							</p>
						</>
					}
					print={
						<>
							<div className="pst-actions">
								<Link className="pst-btn pst-btn--ink" href={CLAIM_HREF}>
									Get started free
								</Link>
								<CopyPrompt />
							</div>
							<Caption name="Arc">
								The blue strip runs from your agent to your apps. Each amber
								block is one call.
							</Caption>
						</>
					}
				/>

				<Plate
					no="01"
					pattern="Capsule"
					labelledBy="pst-connect"
					className="pst-flip"
					field={
						<>
							<div className="pst-art pst-art--capsule">
								<CapsulePoster />
							</div>
							<div className="pst-type">
								<h2 id="pst-connect" className="pst-word">
									Connect
								</h2>
								<p className="pst-copy">
									1,000+ apps, each with every operation in its API, not a
									trimmed set. Connect them once and they all hang on one MCP
									URL.
								</p>
							</div>
						</>
					}
					print={
						<>
							<Caption name="Capsule">
								The ink rail is your one URL. Each capsule is an app you
								connected; the outline is the rest of the catalog.
							</Caption>
							<More href="/integrations">See all 1,000+ apps</More>
						</>
					}
				/>

				<Plate
					no="02"
					pattern="Facade"
					labelledBy="pst-act"
					field={
						<ActField>
							<h2 id="pst-act" className="pst-word">
								Act
							</h2>
							<p className="pst-copy">
								Your agent does the work, not just reads about it. It sends,
								files, updates and refunds with the same calls the app’s own API
								has.
							</p>
						</ActField>
					}
					print={
						<>
							<Caption name="Facade">
								Each bar is one call. The one that rises to the slab is running
								now.
							</Caption>
							<More href="/integrations">Browse every operation</More>
						</>
					}
				/>

				<Plate
					no="03"
					pattern="Stripes"
					labelledBy="pst-ask"
					className="pst-flip"
					field={
						<AskField>
							<h2 id="pst-ask" className="pst-word">
								Ask
							</h2>
							<p className="pst-copy">
								You decide what runs on its own. In Cautious, the default, reads
								and writes run and destructive calls wait for your OK.
							</p>
							<p className="pst-copy">
								Corsair holds every key. Your agent never sees one.
							</p>
						</AskField>
					}
					print={
						<>
							<Caption name="Stripes">
								The red circle is the gate. Calls to its right wait for you or
								are refused.
							</Caption>
							<More href="/mcp-gateway">How modes work</More>
						</>
					}
				/>

				<Plate
					no="04"
					pattern="Line"
					labelledBy="pst-remember"
					field={
						<>
							<div className="pst-type">
								<h2 id="pst-remember" className="pst-word">
									Remember
								</h2>
								<p className="pst-copy">
									Your agent keeps what it learns in a git repo you own. Every
									note is a markdown file and every change is a commit, so you
									can read, edit or roll back any of it.
								</p>
								<ol className="pst-log" aria-label="Newest commits">
									{COMMITS.map((c) => (
										<li key={c.sha}>
											<span className="pst-log-sha">{c.sha}</span>
											<code>{c.path}</code>
											<span className="pst-log-when">{c.when}</span>
										</li>
									))}
								</ol>
							</div>
							<div className="pst-art pst-art--line">
								<LinePoster />
							</div>
						</>
					}
					print={
						<>
							<Caption name="Line">
								Each step is a commit. The red block is the newest note, landing
								on top.
							</Caption>
							<More href={DOCS_URL}>Read the docs</More>
						</>
					}
				/>

				<Plate
					no="05"
					pattern="Setup"
					labelledBy="pst-start"
					className="pst-close"
					field={
						<>
							<h2 id="pst-start" className="pst-word">
								One URL. One minute.
							</h2>
							<p className="pst-url">
								<code>{MCP_SHORT}</code>
							</p>
							<p className="pst-copy">
								Sign up free, connect your apps and paste this URL into your
								agent. Or give your agent the prompt and it sets itself up.
							</p>
							<div className="pst-actions">
								<Link className="pst-btn pst-btn--red" href={CLAIM_HREF}>
									Get started free
								</Link>
								<CopyPrompt />
							</div>
						</>
					}
					print={
						<>
							<Caption name="Setup">
								Works in Claude, ChatGPT, Cursor, Codex and any other MCP
								client.
							</Caption>
							<More href="/connect">Set up your client</More>
						</>
					}
				/>
			</main>
			<SiteFooter />
			<PlateLive />
		</div>
	);
}
