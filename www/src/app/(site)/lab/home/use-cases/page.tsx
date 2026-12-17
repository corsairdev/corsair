import { cases } from '@/components/site/lab/home/cases';
import {
	Chapter,
	Coupler,
	Edition,
	Icon,
	meta,
} from '@/components/site/lab/home/edition';
import { home } from '@/components/site/lab/home/products';
import { buildUseCaseHubJsonLd } from '@/lib/use-case-seo';
import { categorySlug, USE_CASES, useCasesByCategory } from '@/lib/use-cases';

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
			{groups.map(({ category, useCases }, i) => (
				<Chapter
					band={i % 2 === 0}
					key={category}
					id={categorySlug(category)}
					title={category + '.'}
				>
					<div className="ae-rows">
						{useCases.map((u) => (
							<a key={u.slug} href={home + '/use-cases/' + u.slug}>
								<div>
									<strong>{u.name}</strong>
									<p>
										{cases.find((c) => c.slug === u.slug)?.summary ?? u.summary}
									</p>
								</div>
								<div className="ae-stack">
									{u.apps.map((id) => (
										<Icon key={id} id={id} />
									))}
								</div>
							</a>
						))}
					</div>
				</Chapter>
			))}
		</Edition>
	);
}
