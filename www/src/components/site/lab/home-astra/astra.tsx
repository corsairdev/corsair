import { DOCS_URL, GITHUB_URL, MCP_DOCS_URL } from '@/lib/site-links';
import { then } from '../home/arrivals.json';
import { apps } from '../home/catalog.json';
import { Copy } from '../home/controls';
import { counts } from '../home/counts';
import { Safe } from '../home/details';
import { Drawing } from '../home/drawing';
import { Departure } from '../home/drawings/departure';
import { Print } from '../home/drawings/subjects';
import { Frame } from '../home/frame';
import { journal } from '../home/journal';
import { PlateFace } from '../home/plates';
import { home, products, slugs } from '../home/products';
import { Station } from '../home/station';
import { Address, Arcade, Clients } from './connect';
import { Answers, Examples, Prices, QuickStart } from './reference';
import { Board, Gates, Run } from './work';
import './astra.css';

function Introduction() {
	return (
		<>
			<section className="as-width as-hero" id="gateway">
				<div className="as-intro">
					<h1>
						One gateway.
						<br />
						{counts.apps} apps.
					</h1>
					<p>
						Give your AI agent one MCP link for email, issues and payments.
						Decide which actions need approval.
					</p>
					<Address />
				</div>
				<Drawing>
					<Station />
				</Drawing>
			</section>
			<Clients />
		</>
	);
}

function Products() {
	return (
		<section id="inside">
			<div className="as-width">
				<h2>Inside Corsair.</h2>
				<p>Manage accounts, agents and shared work.</p>
				<div className="ra-plates" data-lead="">
					{slugs.map((slug) => (
						<a href={home + '/' + slug} key={slug} className={'ra-' + slug}>
							<PlateFace product={slug} />
							<h3>{products[slug].name}</h3>
							<p>{products[slug].line}</p>
						</a>
					))}
				</div>
			</div>
		</section>
	);
}

function Developers() {
	return (
		<section id="developers">
			<div className="as-width ra-split ra-reverse">
				<div>
					<span className="as-sign">Developers</span>
					<h2>
						7 tools.
						<br />
						{counts.operations} operations.
					</h2>
					<p>
						Most MCP links give your agent seven tools, including{' '}
						<code>list_operations</code> to find actions.
					</p>
					<p>Building an app? Use the TypeScript SDK.</p>
					<div className="ra-links">
						<a className="as-link" href={DOCS_URL + '/quick-start'}>
							SDK quick start
						</a>
						<a className="as-link" href={MCP_DOCS_URL}>
							MCP guide
						</a>
					</div>
				</div>
				<QuickStart />
			</div>
		</section>
	);
}

function Security() {
	return (
		<section className="ra-warm" id="cloud">
			<div className="as-width ra-split ra-reverse">
				<div>
					<span className="as-sign">Security</span>
					<h2>
						Share access.
						<br />
						Keep the keys.
					</h2>
					<p>
						Corsair Cloud signs requests without exposing your API key to the
						agent.
					</p>
					<p>
						Create read-only links or share an account without sharing its
						password.
					</p>
					<a className="as-link" href="/security">
						Cloud security
					</a>
				</div>
				<div data-lead="" className="ra-vault">
					<Safe />
				</div>
			</div>
		</section>
	);
}

// Active plugins only, including for the historical points.
const releases = [
	['Nov 1', then.count, then.sha],
	['Dec 1', 843, '6ed1d5cd34'],
	['Dec 10', 1150, 'd3fcb7f306'],
	['Dec 18', apps.length, 'fc26725c62'],
] as const;
async function Updates() {
	const posts = (await journal()).slice(0, 3);
	return (
		<section id="updates">
			<div className="as-width">
				<div className="ra-head">
					<div>
						<h2>New in Corsair.</h2>
						<p>Explore app counts on GitHub.</p>
					</div>
					<a href={home + '/blog'} className="as-link">
						All posts
					</a>
				</div>
				<figure className="ra-growth" data-lead="">
					<figcaption className="sr-only">
						Active apps in the SDK catalog in 2026
					</figcaption>
					{releases.map(([date, value, sha]) => (
						<a
							href={GITHUB_URL + '/blob/' + sha + '/explorer/data/catalog.json'}
							key={sha}
						>
							<strong>
								{value.toLocaleString('en-US')} <span>apps</span>
							</strong>
							<div style={{ height: (value / apps.length) * 68 + '%' }} />
							<time>
								{date}
								<span>, 2026</span>
							</time>
						</a>
					))}
				</figure>
				<div className="ra-posts">
					{posts.map((post) => (
						<a key={post.slug} href={home + '/blog/' + post.slug}>
							{post.title}
						</a>
					))}
				</div>
			</div>
		</section>
	);
}

function Start() {
	const setup = 'Read https://corsair.dev/skill.md and set up Corsair for me';
	return (
		<section id="start">
			<div className="as-width">
				<h2>Start in your agent.</h2>
				<p>Paste this line to connect Corsair.</p>
				<div className="ra-paste">
					<code>{setup}</code>
					<Copy text={setup} label="Copy prompt" />
				</div>
			</div>
			<div data-lead="" className="ra-train">
				<Departure />
			</div>
		</section>
	);
}

export function Astra() {
	return (
		<div className="ra">
			<Frame closing={false}>
				<Introduction />
				<Arcade />
				<Run />
				<Gates />
				<Products />
				<Board />
				<Developers />
				<Examples />
				<Prices />
				<Security />
				<Updates />
				<Answers drawing={<Print subject="switchboard" />} />
				<Start />
			</Frame>
		</div>
	);
}
