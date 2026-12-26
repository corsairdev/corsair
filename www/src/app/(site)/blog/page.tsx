import { journal } from '@/components/site/blog/journal';
import { Archive } from '@/components/site/drawing/details';
import { StoryArt } from '@/components/site/drawing/prints/illustration';
import { Cards } from '@/components/site/kit/kit';
import { count } from '@/components/site/kit/numbers';
import { Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { formatPostDate } from '@/lib/blog';
import { Posts } from './posts';
import './blog.css';

const title = 'The Corsair blog.';
const lead =
	'Guides and tests. We connect agents to apps, count what happens and write it down.';
export const metadata = meta('/blog', title, lead);
export default async function Page() {
	const posts = await journal();
	return (
		<Edition
			title={title}
			lead={lead}
			kind="Blog"
			actions={
				<a className="as-start" href="#articles">
					Browse {count(posts.length, 'article')}
				</a>
			}
			trail={[['Blog', '/blog']]}
			art={
				<div className="ae-picture">
					<Archive />
				</div>
			}
		>
			<Folio
				id="articles"
				band
				title="Latest articles."
				lead="The newest one comes first. Pick a topic, or search for an app."
			>
				<Posts
					posts={posts.map((post, i) => ({
						slug: post.slug,
						title: post.title,
						line: post.description,
						by: formatPostDate(post.publishedAt) + ' · ' + post.author,
						art: i < 3 ? <StoryArt slug={post.slug} /> : undefined,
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
