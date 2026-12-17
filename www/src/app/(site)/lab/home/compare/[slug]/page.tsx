import { notFound } from 'next/navigation';
import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
import { home } from '@/components/site/lab/home/products';
import composio from '@/content/compare/composio.json';
import {
	CHECKED_LABEL,
	COMPARISONS,
	comparisonBySlug,
	vsName,
} from '@/content/compare/gateway';
import nango from '@/content/compare/nango.json';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
	return [...COMPARISONS.map((c) => ({ slug: c.slug })), { slug: 'nango' }];
}
function content(slug: string) {
	const match = comparisonBySlug(slug);
	const sdk = slug === 'nango' ? nango : slug === 'composio' ? composio : null;
	if (!match && !sdk) notFound();
	const title = match ? 'Corsair vs ' + vsName(match) : nango.meta.title;
	const lead = match ? match.card : nango.meta.description;
	return { match, sdk, title, lead, path: '/compare/' + slug };
}
export async function generateMetadata({ params }: Props) {
	const { path, title, lead } = content((await params).slug);
	return meta(path, title, lead);
}
export default async function Page({ params }: Props) {
	const { path, title, lead, match, sdk } = content((await params).slug);
	return (
		<Edition
			title={title}
			lead={lead}
			trail={[
				['Compare', '/compare'],
				[title, path],
			]}
			actions={
				<a className="as-copy" href={home + '/pricing'}>
					See Corsair plans
				</a>
			}
		>
			{match && (
				<>
					<Chapter
						band
						title="Side by side."
						intro={<p>Checked {match.checked?.label ?? CHECKED_LABEL}</p>}
					>
						<div className="ae-rows">
							{match.rows
								.filter((r) =>
									[
										'Your apps',
										'Your own apps',
										'Free plan',
										'Paid plans',
										'Paid tools per call',
										'Hosting',
										'Open source',
										'How an agent connects',
									].includes(r.label),
								)
								.map((row) => (
									<div key={row.label}>
										<strong>{row.label}</strong>
										<p>
											Corsair ·{' '}
											{row.label === 'How an agent connects'
												? 'Add a remote MCP server and authorize a link. Clients can sign in or use a key.'
												: row.corsair}
										</p>
										<p>
											{match.name} · {row.them}
										</p>
									</div>
								))}
						</div>
					</Chapter>
					<Chapter title="Sources.">
						<nav className="ae-jumps" aria-label="Sources">
							{match.sources.map((s) => (
								<a key={s.label} href={s.url}>
									{s.label}
								</a>
							))}
						</nav>
					</Chapter>
				</>
			)}
			{sdk && (
				<Chapter
					title={sdk.hero.title + ' SDKs.'}
					id="sdk"
					band
					intro={<p>{sdk.hero.description}</p>}
				>
					<div className="ae-rows">
						{sdk.sections.map((section) => (
							<div key={section.title}>
								<strong>{section.title}</strong>
								{section.body
									.split('</p>')
									.map((p) => p.replace(/<[^>]+>/g, '').trim())
									.filter(Boolean)
									.map((p) => (
										<p key={p}>{p}</p>
									))}
							</div>
						))}
					</div>
				</Chapter>
			)}
		</Edition>
	);
}
