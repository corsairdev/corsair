import Link from 'next/link';
import { escapeJsonLd } from '@/lib/integration-seo';
import { CLAIM_HREF, DOCS_URL, MCP_DOCS_URL } from '@/lib/site-links';
import { counts } from '../home/counts';
import { Drawing } from '../home/drawing';
import { Departure } from '../home/drawings/departure';
import { QuestionsList } from '../home/faq';
import { Frame, Hero } from '../home/frame';
import { journal } from '../home/journal';
import { home } from '../home/products';
import { Station } from '../home/station';
import { Arrive } from './arrive';
import { TeamBoard } from './board';
import { Code } from './code';
import { Crossing } from './crossing';
import { Four } from './four';
import { Growth } from './growth';
import { Prices } from './prices';
import { questions } from './questions';
import { CopyButton, Ticket } from './ticket';
import { Vault } from './vault';
import { Viaduct } from './viaduct';
import './home.css';

const setup = 'Read https://corsair.dev/skill.md and set up Corsair for me';

async function Posts() {
	const posts = (await journal()).slice(0, 3);
	return (
		<div className="ho-posts">
			<h3>Latest posts</h3>
			<ul>
				{posts.map((post) => (
					<li key={post.slug}>
						<Link href={home + '/blog/' + post.slug}>{post.title}</Link>
					</li>
				))}
			</ul>
		</div>
	);
}

function FAQ() {
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: Object.values(questions)
			.flat()
			.map(([name, text]) => ({
				'@type': 'Question',
				name,
				acceptedAnswer: { '@type': 'Answer', text },
			})),
	};
	return (
		<section className="ho-section" id="faq">
			<div className="as-width ho-faq">
				<h2>
					Before you
					<br />
					connect.
				</h2>
				<QuestionsList groups={questions} />
			</div>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: escapeJsonLd(JSON.stringify(schema)),
				}}
			/>
		</section>
	);
}

// Each section answers one question a visitor has. Neighbours differ in shape
// as well as ground; the strong blocks are at most 1,500px apart.
export function HomeOpus() {
	return (
		<div className="ho">
			<Frame closing={false}>
				<Hero
					title={
						<>
							One gateway.
							<br />
							{counts.apps} apps.
						</>
					}
					drawing={
						<Drawing>
							<Station />
						</Drawing>
					}
				>
					Give your AI agent one MCP URL to read files, send emails and update
					issues across your apps. You decide what needs approval.
				</Hero>

				<section className="ho-section" id="apps">
					<Viaduct />
				</section>

				<section className="ho-section ho-warm" id="ask">
					<div className="as-width">
						<h2>What you can ask.</h2>
						<p>Pick a request, copy it and paste it into your agent.</p>
						<Ticket />
					</div>
				</section>

				<Crossing />

				<section className="ho-section" id="products">
					<div className="as-width">
						<h2>Inside Corsair.</h2>
						<p>
							Apps and Agents are yours. Team and Board are for the people you
							work with.
						</p>
						<Four />
					</div>
				</section>

				<section className="ho-section ho-warm" id="board">
					<div className="as-width">
						<div className="ho-pair">
							<h2>
								Different agents.
								<br />
								One board.
							</h2>
							<p>
								Your agents and your teammates’ agents can share one board,
								whoever makes them. Only one can hold a task at a time.
							</p>
						</div>
						<TeamBoard />
					</div>
				</section>

				<section className="ho-section" id="underneath">
					<div className="as-width ho-split">
						<div>
							<h2>
								7 tools.
								<br />
								{counts.operations} operations.
							</h2>
							<p>
								Your agent looks up the operation it needs, then runs it.
								Building a product? The same operations come as an open-source
								TypeScript SDK.
							</p>
							<div className="ho-links">
								<a href={MCP_DOCS_URL}>MCP guide</a>
								<a href={DOCS_URL + '/quick-start'}>SDK quick start</a>
							</div>
						</div>
						<Code />
					</div>
				</section>

				<section className="ho-section ho-warm" id="security">
					<div className="as-width ho-split ho-left">
						<Vault />
						<div>
							<h2>
								Your agent never
								<br />
								sees the key.
							</h2>
							<p>
								Corsair Cloud stores the key and adds it when the request goes
								out.
							</p>
							<dl>
								<dt>Read-only links</dt>
								<dd>Set a link to Read and it refuses every write.</dd>
								<dt>Shared accounts</dt>
								<dd>
									Lend a teammate an account without its password. Stop any
									time.
								</dd>
							</dl>
							<div className="ho-links">
								<a href="/lab/home/security">How security works</a>
							</div>
						</div>
					</div>
				</section>

				<section className="ho-section" id="prices">
					<div className="as-width">
						<div className="ho-pair">
							<h2>Start free.</h2>
							<p>
								Your own accounts don’t use credits. One balance pays for APIs
								you have no key for.
							</p>
						</div>
						<Prices />
					</div>
				</section>

				<section className="ho-section ho-warm" id="updates">
					<div className="as-width ho-news">
						<div>
							<h2>
								407 apps on 1 November.
								<br />
								1,611 now.
							</h2>
							<p>Counted daily from Corsair’s public repository.</p>
						</div>
						<Growth />
						<Posts />
					</div>
				</section>

				<FAQ />

				<section className="ho-section ho-warm ho-start" id="start">
					<div className="as-width">
						<h2>Paste this into your agent.</h2>
						<p>
							Corsair works inside the agent you already use. It does nothing
							until you add it there.
						</p>
						<div className="ho-line">
							<code>{setup}</code>
							<CopyButton text={setup} label="Copy line" className="as-start" />
						</div>
						<div className="ho-links">
							<Link href={CLAIM_HREF}>Or start on the web</Link>
						</div>
					</div>
					<Arrive className="ho-depart">
						<Departure />
					</Arrive>
				</section>
			</Frame>
		</div>
	);
}
