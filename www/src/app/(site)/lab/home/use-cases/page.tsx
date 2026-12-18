import { cases } from '@/components/site/lab/home/cases';
import { StoryArt } from '@/components/site/lab/home/drawings/illustration';
import { Coupler, Edition, meta } from '@/components/site/lab/home/edition';
import { Section } from '@/components/site/lab/home/frame';
import { home } from '@/components/site/lab/home/products';
import { buildUseCaseHubJsonLd } from '@/lib/use-case-seo';
import {
	categorySlug,
	USE_CASES,
	useCaseAppName,
	useCasesByCategory,
} from '@/lib/use-cases';

const title = 'AI agent use cases.';
const lead =
	'Start with a task you already do. Copy a prompt, see the app calls behind it and check which steps can change your data.';
export const metadata = meta(
	'/use-cases',
	'AI agent use cases for Slack, Gmail and GitHub',
	lead,
);
export default function Page() {
	const groups = useCasesByCategory();
	return (
		<Edition
			title={title}
			lead={lead}
			trail={[['Use cases', '/use-cases']]}
			kind="CollectionPage"
			extra={{ mainEntity: buildUseCaseHubJsonLd(USE_CASES) }}
			art={<Coupler ids={['gmail', 'slack', 'linear']} />}
			actions={
				<nav aria-label="Use case categories" className="ae-jumps">
					{groups.map((g) => (
						<a key={g.category} href={'#' + categorySlug(g.category)}>
							{g.category}
						</a>
					))}
				</nav>
			}
		>
			<Section className="as-grid ae-stories">
				{groups.flatMap(({ category, useCases }) =>
					useCases.map((u, i) => (
						<a
							key={u.slug}
							id={i === 0 ? categorySlug(category) : undefined}
							href={home + '/use-cases/' + u.slug}
						>
							<small>
								{category} · {u.apps.map(useCaseAppName).join(', ')}
							</small>
							<h2>{u.name}</h2>
							<p>
								{cases.find((c) => c.slug === u.slug)?.summary ?? u.summary}
							</p>
							<StoryArt slug={u.slug} />
						</a>
					)),
				)}
			</Section>
		</Edition>
	);
}
