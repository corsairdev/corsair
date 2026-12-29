import { Cover } from '@/components/site/blog/cover';
import { journal } from '@/components/site/blog/journal';
import { Cards } from '@/components/site/kit/kit';
import { Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { formatPostDate } from '@/lib/blog';
import { Posts } from './posts';
import './blog.css';

const title = 'The Corsair blog.';
const lead =
	'Guides and tests. We connect agents to apps, count what happens and write it down.';
export const metadata = meta('/blog', title, lead);

// The newest posts are on the front page, the first of them with its picture.
const FRONT = 4;

export default async function Page() {
	const posts = await journal();
	const [newest, ...next] = posts.slice(0, FRONT);
	return (
		<Edition
			title={title}
			lead={lead}
			kind="Blog"
			trail={[['Blog', '/blog']]}
			views={() => (
				<div className="as-width jn-front">
					<div className="jn-head">
						<h1>{title}</h1>
						<p>{lead}</p>
					</div>
					<a className="jn-lead" href={'/blog/' + newest.slug}>
						<div className="jn-picture">
							<Cover post={newest} first />
						</div>
						<h2>{newest.title}</h2>
						<p>{newest.description}</p>
						<time dateTime={newest.publishedAt}>
							{formatPostDate(newest.publishedAt)}
						</time>
					</a>
					<div className="jn-next">
						{next.map((post) => (
							<a key={post.slug} href={'/blog/' + post.slug}>
								<h2>{post.title}</h2>
								<p>{post.description}</p>
								<time dateTime={post.publishedAt}>
									{formatPostDate(post.publishedAt)}
								</time>
							</a>
						))}
					</div>
				</div>
			)}
		>
			<Folio
				id="articles"
				band
				title="All articles."
				lead="Pick a topic, or search for an app."
			>
				<Posts
					front={FRONT}
					posts={posts.map(({ slug, title, description, publishedAt }) => ({
						slug,
						title,
						line: description,
						date: publishedAt.slice(0, 10),
					}))}
				/>
			</Folio>
			<Folio
				id="start"
				title="New to Corsair?"
				lead="These three pages show you what it does before you read about it."
			>
				<Cards
					wide
					cards={[
						{
							href: '/connect',
							title: 'Set up your first agent',
							line: 'Add one address to Claude, ChatGPT or Cursor.',
						},
						{
							href: '/use-cases/agents',
							title: 'Build a support agent',
							line: 'Code for an agent that reads Slack and writes to GitHub.',
						},
						{
							href: '/compare',
							title: 'Compare gateways and SDKs',
							line: 'Corsair next to eight other products, with sources.',
						},
					]}
				/>
			</Folio>
		</Edition>
	);
}
