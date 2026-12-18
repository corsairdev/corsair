import { notFound } from 'next/navigation';
import { counts } from '@/components/site/lab/home/counts';
import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
import { Section } from '@/components/site/lab/home/frame';
import { freeSummary, paidSummary } from '@/components/site/lab/home/plans';
import { home } from '@/components/site/lab/home/products';
import composio from '@/content/compare/composio.json';
import {
	CHECKED_LABEL,
	COMPARISONS,
	comparisonBySlug,
	vsName,
} from '@/content/compare/gateway';
import nango from '@/content/compare/nango.json';

const gatewayCopy: Record<string, string> = {
	'Free plan': freeSummary,
	Price: freeSummary + ' ' + paidSummary,
	'Your apps': counts.apps + ' apps, with multiple accounts per app.',
	'Your own apps': counts.apps + ' apps, with multiple accounts per app.',
	'Paid plans': paidSummary,
	'Paid tools per call': 'Calls on Corsair’s provider keys use credits.',
	'How an agent connects':
		'Add a remote MCP server and authorize a link. Clients can sign in or use a key.',
};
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
					<Section band className="ae-comparison">
						<table>
							<caption>
								Plans and access · {match.name} checked{' '}
								{match.checked?.label ?? CHECKED_LABEL}
							</caption>
							<thead>
								<tr>
									<th>Feature</th>
									<th>Corsair</th>
									<th>{match.name}</th>
								</tr>
							</thead>
							<tbody>
								{match.rows
									.filter((r) =>
										[
											'Your apps',
											'Your own apps',
											'Free plan',
											'Paid plans',
											'Price',
											'Paid tools per call',
											'Hosting',
											'Open source',
											'How an agent connects',
										].includes(r.label),
									)
									.map((row) => (
										<tr key={row.label}>
											<th scope="row">{row.label}</th>
											<td>{gatewayCopy[row.label] ?? row.corsair}</td>
											<td>{row.them}</td>
										</tr>
									))}
							</tbody>
						</table>
					</Section>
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
