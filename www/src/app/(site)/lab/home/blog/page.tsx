import { Archive } from '@/components/site/lab/home/details';
import { StoryArt } from '@/components/site/lab/home/drawings/illustration';
import { Edition, meta } from '@/components/site/lab/home/edition';
import { Section } from '@/components/site/lab/home/frame';
import { journal } from '@/components/site/lab/home/journal';
import { home } from '@/components/site/lab/home/products';
import { formatPostDate } from '@/lib/blog';

const title = 'The Corsair blog.';
const lead =
	'Field notes on connecting agents, comparing tools and deciding what an integration can change.';
export const metadata = meta('/blog', title, lead);
export default async function Page() {
	const posts = await journal();
	return (
		<Edition
			title={title}
			lead={lead}
			kind="Blog"
			trail={[['Blog', '/blog']]}
			art={
				<div className="ae-picture">
					<Archive />
				</div>
			}
		>
			<Section className="as-grid ae-stories">
				{posts.map((post) => (
					<a key={post.slug} href={home + '/blog/' + post.slug}>
						<small>
							{formatPostDate(post.publishedAt)} · {post.author}
						</small>
						<h2>{post.title}</h2>
						<p>{post.description}</p>
						<StoryArt slug={post.slug} />
					</a>
				))}
			</Section>
		</Edition>
	);
}
