import { countActions } from '@/lib/integration-capabilities';
import { pluginDocsUrl } from '@/lib/site-links';
import type { VendorLink } from '@/lib/vendor-links';
import { vendorDocsLink, vendorLink } from '@/lib/vendor-links';
import arrivalData from '../catalog/arrivals.json';
import appCatalogData from '../catalog/catalog.json';
import { Call, Facts } from '../kit/kit';
import { number } from '../kit/numbers';
import { clean } from '../kit/plain-text';
import { Chapter } from '../shell/edition';
import type { AskDraft } from './asks';
import { comparisons } from './comparisons';
import type { App } from './data';

const Vendor = ({ url, label, rel }: VendorLink) => (
	<a href={url} rel={rel}>
		{label}
	</a>
);

/** What the integration is: its category, sign-in and size. */
export function AppAbout({ app }: { app: App }) {
	const { id, name, description, category, auth, counts } = app;
	const comparison = comparisons.find(([key]) => key === id);
	const site = vendorLink(id);
	const docs = vendorDocsLink(id);
	const snapshot = appCatalogData.apps.find((one) => one.id === id);
	return (
		<Chapter
			band
			title={'About the ' + name + ' integration.'}
			intro={
				<>
					<p>{description}</p>
					<a className="as-link" href={pluginDocsUrl(id)}>
						SDK reference
					</a>
				</>
			}
		>
			<Facts
				facts={[
					['Category', category],
					...(site
						? [['Website', <Vendor key="site" {...site} />] as const]
						: []),
					...(docs
						? [['API docs', <Vendor key="docs" {...docs} />] as const]
						: []),
					['Sign-in in the SDK', auth],
					['Events', number(countActions(app.triggers))],
					['Saved record types', number(counts.db)],
					...(comparison && snapshot
						? [
								[
									'Compared with ' + name + '’s own MCP server',
									<>
										Corsair has {number(snapshot.count)} operations. The {name}{' '}
										server has{' '}
										<a title={comparison[2]} href={comparison[3]}>
											{comparison[1]}
										</a>
										. One tool there can cover several operations. Checked{' '}
										{arrivalData.now.date}.
									</>,
								] as const,
							]
						: []),
				]}
			/>
		</Chapter>
	);
}

/** Three kinds of calls, for an app without written questions. */
export function AppUses({ app, examples }: { app: App; examples: AskDraft[] }) {
	const { id, name, ops, risk } = app;
	return (
		<Chapter
			band
			title={'What your agent can do in ' + name + '.'}
			intro={
				<p>
					{number(risk.read)} operations only read, {number(risk.write)} write
					and {number(risk.destructive)} can delete or spend.
				</p>
			}
		>
			<Facts
				facts={examples.map(({ ask, calls: [call] }) => {
					const op = ops.find((one) => one.id === call);
					return [
						ask,
						<>
							{op?.description && clean(op.description) + ' '}
							<Call app={id} call={call} />
						</>,
					] as const;
				})}
			/>
		</Chapter>
	);
}
