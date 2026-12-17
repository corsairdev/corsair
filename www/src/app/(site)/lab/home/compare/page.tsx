import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
import { home } from '@/components/site/lab/home/products';
import composio from '@/content/compare/composio.json';
import { CHECKED_LABEL, COMPARISONS, vsName } from '@/content/compare/gateway';
import nango from '@/content/compare/nango.json';

const title = 'Compare Corsair.';
const lead =
	'Compare how agents connect to your accounts, how providers charge for calls and where a developer can store credentials.';
export const metadata = meta(
	'/compare',
	'Corsair comparisons for MCP and SDK integrations',
	lead,
);
export default function Page() {
	const groups = [
		['one-url', 'MCP gateways.'],
		['paid-data', 'Paid tools.'],
		['memory', 'Team knowledge.'],
	];
	return (
		<Edition
			title={title}
			lead={lead}
			trail={[['Compare', '/compare']]}
			kind="CollectionPage"
		>
			{groups.map(([group, label], i) => (
				<Chapter key={group} title={label} band={i % 2 === 0}>
					<div className="ae-rows">
						{COMPARISONS.filter((c) => c.group === group).map((c) => (
							<a key={c.slug} href={home + '/compare/' + c.slug}>
								<div>
									<strong>Corsair vs {vsName(c)}</strong>
									<p>{c.card}</p>
									<span className="ae-note">
										Checked {c.checked?.label ?? CHECKED_LABEL}
									</span>
								</div>
							</a>
						))}
					</div>
				</Chapter>
			))}
			<Chapter title="Developer SDKs.">
				<div className="ae-rows">
					{[composio, nango].map((s) => (
						<a
							key={s.hero.title}
							href={
								home + '/compare/' + s.hero.competitor.toLowerCase() + '#sdk'
							}
						>
							{s.hero.title}
						</a>
					))}
				</div>
			</Chapter>
		</Edition>
	);
}
