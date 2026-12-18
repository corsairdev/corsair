import { arrivals } from '@/components/site/lab/home/arrivals.json';
import { Coupler, Edition, meta } from '@/components/site/lab/home/edition';
import { FAQ } from '@/components/site/lab/home/frame';
import {
	directory,
	number,
} from '@/components/site/lab/home/integrations/data';
import { Grid } from '@/components/site/lab/home/integrations/index-grid';
export const metadata = meta(
	'/integrations',
	'MCP integrations for AI agents',
	'Find apps for Claude, ChatGPT, Cursor and Codex. Explore API operations, connection options and approval modes by app.',
);
export default async function Page() {
	const { rows } = await directory();
	const total = rows.reduce((n, row) => n + row.count, 0);
	return (
		<Edition
			title="Connect your agent to the apps you use."
			kind="CollectionPage"
			trail={[['Integrations', '/integrations']]}
			lead={
				'Explore ' +
				number(total) +
				' operations across ' +
				number(rows.length) +
				' apps. Choose an app to see what your agent can do and how to connect it.'
			}
			art={<Coupler ids={['github', 'slack', 'gmail']} />}
		>
			<nav className="as-width ae-new" id="new" aria-label="New integrations">
				<strong>Recently added</strong>
				{arrivals
					.flatMap(({ id }) => rows.filter((row) => row.id === id))
					.slice(0, 6)
					.map(({ id, name }) => (
						<a key={id} href={'/lab/home/integrations/' + id}>
							{name}
						</a>
					))}
			</nav>
			<Grid rows={rows} />
			<FAQ
				groups={{
					Integrations: [
						[
							'How do I add an app to my agent?',
							'Connect an account in Corsair, then add the Corsair MCP server to your agent. Choose the link with access to that account.',
						],
						[
							'What does an operation count include?',
							'Each operation represents one callable action in the integration. Webhook events and database tables are counted separately.',
						],
						[
							'Can I give an agent read access only?',
							'Yes. Set its link to Read to block writes across all of its apps.',
						],
					],
				}}
			/>
		</Edition>
	);
}
