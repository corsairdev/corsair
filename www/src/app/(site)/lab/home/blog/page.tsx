import { Archive } from '@/components/site/lab/home/details';
import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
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
			{posts.map((post, i) => (
				<Chapter
					band={i % 2 === 0}
					title={post.title}
					key={post.slug}
					intro={
						<p>
							{formatPostDate(post.publishedAt)} · {post.author}
						</p>
					}
				>
					<p>{post.description}</p>
					<a className="as-link" href={home + '/blog/' + post.slug}>
						Read {post.title}
					</a>
				</Chapter>
			))}
		</Edition>
	);
}
