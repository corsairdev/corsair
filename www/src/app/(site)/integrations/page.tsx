import arrivalData from '@/components/site/catalog/arrivals.json';
import { stickerApps } from '@/components/site/home/suitcase';
import type { Row } from '@/components/site/integrations/app-card';
import { directory } from '@/components/site/integrations/data';
import { Grid } from '@/components/site/integrations/index-grid';
import { Pager } from '@/components/site/integrations/pager';
import { starterExamples } from '@/components/site/integrations/starter-examples';
import { number } from '@/components/site/kit/numbers';
import { SuitcaseLinks } from '@/components/site/products/product-drawings';
import { Edition, meta } from '@/components/site/shell/edition';
import { FAQ } from '@/components/site/shell/frame';
import { pluginCategories } from '@/lib/plugin-categories';

const { arrivals } = arrivalData;
const { categories } = pluginCategories();

// Only what the grid shows and searches: every field is sent 1,700 times.
const toRow = ({
	id,
	name,
	count,
	webhooks,
	summary,
	sdkOnly,
	category,
}: Row): Row => ({
	id,
	name,
	count,
	webhooks,
	summary,
	sdkOnly,
	category,
	exampleTitle:
		Object.hasOwn(starterExamples, id) && !sdkOnly
			? starterExamples[id].title
			: undefined,
});

export const metadata = meta(
	'/integrations',
	'MCP integrations for AI agents',
	'Find apps for Claude, ChatGPT, Cursor and Codex. Explore API operations, connection options and approval modes by app.',
);
export default async function Page() {
	const { rows, stamp } = await directory();
	const total = rows.reduce((n, row) => n + row.count, 0);
	return (
		<Edition
			kicker="MCP servers for AI agents"
			title="Integrations"
			kind="CollectionPage"
			compact
			trail={[['Integrations', '/integrations']]}
			lead="Find setup guides and see what your agent can read or change."
			facts={
				<div className="directory-access">
					<span>
						<strong>{number(total)}</strong> operations across{' '}
						<strong>{number(rows.length)}</strong> apps
					</span>
					<a className="as-link" href={'/apps'}>
						Connect a second account
					</a>
				</div>
			}
			layout="directory"
			art={
				<div className="directory-art">
					<SuitcaseLinks
						names={Object.fromEntries(
							rows
								.filter((row) => stickerApps.includes(row.id))
								.map((row) => [row.id, row.name]),
						)}
					/>
				</div>
			}
		>
			<Grid
				rows={rows.map(toRow)}
				fresh={arrivals.map(({ id }) => id)}
				categories={categories}
			/>
			<Pager page={1} total={rows.length} />
			{stamp && (
				<div className="as-width ae-note">
					SDK catalog updated <time dateTime={stamp}>{stamp}</time>
				</div>
			)}
			<FAQ
				groups={{
					Integrations: [
						[
							'How do I add an app to my agent?',
							'Connect an account in Corsair, then add the Corsair MCP server to your agent and sign in. Choose the Corsair link that includes the account you want to use.',
						],
						[
							'Which setup guide should I use?',
							'Start with the app that holds your data, such as Slack. Once you’ve connected the workspace, follow the guide for the agent you use. If your agent already has Corsair, check that the workspace is on its link.',
						],
						[
							'What does the operation count include?',
							'An operation is one thing your agent can do in that app, like sending a message. Webhook events and database tables are counted separately.',
						],
						[
							'Can I give an agent read access only?',
							'Yes. Set your link to Read to block writes in every app, or choose Read for a single account.',
						],
					],
				}}
			/>
		</Edition>
	);
}
