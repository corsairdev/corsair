import { formatPostDate } from '@/lib/blog';
import { GATEWAY_FAQ } from '@/lib/home-faq';
import { Cover } from '../blog/cover';
import { optionalPosts } from '../blog/journal';
import { counts } from '../catalog/counts';
import { Drawing } from '../drawing/drawing';
import { Cards } from '../kit/kit';
import { OperationBoard } from '../pricing/operation-board';
import { freeSummary, paidSummary, pricingQuestions } from '../pricing/plans';
import type { Questions } from '../shell/faq';
import { Folio } from '../shell/folio';
import { FAQ, Frame, Section } from '../shell/frame';
import { Lens } from './lens';
import { Logos } from './logos';
import { MoreFeatures } from './more-features';
import { ProductFamily } from './product-family';
import { Readers } from './readers';
import { SecurityStory } from './security-story';
import { Station } from './station';
import { Ticket } from './ticket';
import './home.css';
import './ticket.css';

function Companies() {
	return (
		<div className="as-band">
			<div className="as-width as-companies">
				<p>
					Picked by people at <br />
					<span>fast-growing</span> companies
				</p>
				<Logos />
			</div>
		</div>
	);
}

function Chapters() {
	return (
		<>
			<ProductFamily />
			<MoreFeatures />
			<OperationBoard />
		</>
	);
}
function Security() {
	return (
		<Section band className="product-story" id="security">
			<SecurityStory />
		</Section>
	);
}
async function Updates() {
	const posts = await optionalPosts();
	if (!posts.length) return null;
	return (
		<Folio
			title="Latest guides."
			lead="Step by step, with the numbers we measured."
			link={['All posts', '/blog']}
		>
			<Cards
				wide
				cards={posts.slice(0, 3).map((post) => ({
					href: '/blog/' + post.slug,
					title: post.title,
					line: post.description,
					note: formatPostDate(post.publishedAt),
					art: <Cover post={post} />,
				}))}
			/>
		</Folio>
	);
}
const questions: Questions = {
	General: [
		[
			'What is Corsair?',
			'Corsair connects an AI agent to your apps through one Model Context Protocol (MCP) server. Your agent can look up a conversation, update an issue or pass a file from one app to another.',
		],
		[
			'Can I search across apps?',
			'Yes. Ask your agent to search mail, chat, issues, documents, calendars and files together. It can also read directly from a connected app.',
		],
		[
			'Which agents can I use?',
			'Corsair has setup guides for clients including Claude, ChatGPT, Cursor / Grok Build and Codex. They all reach the same apps through your Corsair link.',
		],
		[
			'Do I need to write code?',
			'No. Choose your apps, sign in and give your agent the MCP URL. You can ask for work in plain language.',
		],
	],
	Access: [
		[
			'Does my agent load every app operation?',
			'No. Your agent looks up the operations and arguments it needs for the task.',
		],
		[
			'Where can I find a past call?',
			'Look for the call in Activity. Check the app and outcome before retrying.',
		],
		[
			'Who can I share an account with?',
			'Pro and Team include shared app access. Share with one person or a whole team and choose when access ends.',
		],
		[
			'Can I run a task on a schedule?',
			'You can run a routine on a schedule or when a connected app sends an event.',
		],
	],
	Security: [
		[
			'Where do my keys go?',
			'Corsair Cloud encrypts credentials at rest and attaches them to app requests outside the agent’s script.',
		],
		[
			'Can I give an agent read-only access?',
			'Yes. Choose Read on the link and check that any separate account modes are also set to Read.',
		],
		[
			'How do approvals work?',
			'When an action needs approval, your agent sends you a page to review. Check the exact arguments and approve that call once or deny it. After approving, tell your agent to continue.',
		],
		[
			'Where can my agent save a file?',
			'Where file saving is enabled, connect a GitHub repo. For files returned by an app, choose Always, Once or Don’t allow.',
		],
	],
	Pricing: [
		['What comes with Free?', freeSummary],
		['What do the paid plans include?', paidSummary],
		...pricingQuestions,
		[
			'Where can I see my balance?',
			'Ask your agent to list your integrations. The result includes your remaining credits and what you’ve spent this month.',
		],
	],
	'MCP gateway': GATEWAY_FAQ.map(({ question, answer }) => [question, answer]),
};
export function Home() {
	return (
		<Frame page="home">
			<div className="fr fr-first">
				<Readers
					title={
						<h1>
							One gateway.
							<br />
							{counts.apps} apps.
						</h1>
					}
					people={
						<>
							<p>
								Connect your apps once. Then Claude, ChatGPT and every other
								agent you use can work in them.
							</p>
							<Ticket />
						</>
					}
					drawing={
						<Lens
							delay={3700}
							land={[0.48, 0.79]}
							park={[0.48, 0.79]}
							under={
								<Drawing>
									<Station painted />
								</Drawing>
							}
						>
							<Drawing>
								<Station />
							</Drawing>
						</Lens>
					}
				/>
				<Companies />
			</div>
			<Chapters />
			<Security />
			<Updates />
			<FAQ groups={questions} />
		</Frame>
	);
}
