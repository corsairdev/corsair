import catalog from '@/components/site/catalog/catalog.json';
import { counts } from '@/components/site/catalog/counts';
import { Cards, Prompt, Steps } from '@/components/site/kit/kit';
import { number } from '@/components/site/kit/numbers';
import { pages } from '@/components/site/products/product-copy';
import { ProductDrawing } from '@/components/site/products/product-drawings';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import { APP_URL } from '@/lib/site-links';
import { Inboxes } from './inboxes';
import './apps.css';

const { title, intro, questions } = pages.apps;
export const metadata = meta(
	'/apps',
	'Integrations · ' + title.join(' '),
	intro,
);
// One read and one change for each app.
const examples = [
	['gmail', 'Find unread conversations.', 'Save a draft for review.'],
	['slack', 'Read the latest messages.', 'Post a summary to the channel.'],
	['linear', 'List open issues.', 'Give an issue to a teammate.'],
	['github', 'List merged pull requests.', 'Add a comment to an issue.'],
	['googlecalendar', 'Find upcoming meetings.', 'Update an event description.'],
	['stripe', 'List recent charges.', 'Refund a charge, if you allow it.'],
];

export default function Page() {
	return (
		<Edition
			compact
			title={title.join(' ')}
			lead={intro}
			art={<ProductDrawing product="apps" />}
			trail={[
				['Integrations', '/integrations'],
				['Account access', '/apps'],
			]}
			actions={
				<>
					<a className="as-start" href={APP_URL + '/me/apps'}>
						Open your apps
					</a>
					<a className="as-copy" href="#set-up">
						Set up two accounts
					</a>
				</>
			}
		>
			<Chapter
				id="example"
				stop="Example"
				band
				title="Which inbox can your agent use?"
				intro={
					<>
						<p>
							An account follows the rule on your link until you give it its
							own. A link on Read blocks changes in every account.
						</p>
						<p>New links start on Open, so set the rule first.</p>
						<a className="as-link" href={'/approvals'}>
							See all four rules
						</a>
					</>
				}
			>
				<Inboxes />
			</Chapter>
			<Chapter
				id="set-up"
				stop="Set up"
				title="Set up two accounts."
				intro={
					<>
						<p>
							It worked if your agent names both accounts and answers from the
							work inbox only.
						</p>
						<p>
							For Google apps, ask us to turn on one-click sign-in, or use your
							own Google OAuth app.
						</p>
					</>
				}
			>
				<div className="k-stack">
					<Steps
						steps={[
							{
								title: 'Connect both',
								body: 'Open Apps in Corsair, choose Gmail and sign in. Add the second account in the same place. One app can have five accounts.',
							},
							{
								title: 'Give them clear names',
								body: 'Your agent picks an account by its name, such as Work or Support. You can add a note, such as “Use this one for sending”.',
							},
							{
								title: 'Choose a rule for each',
								body: 'Set Read, Cautious, Strict or Open beside the account.',
							},
							{
								title: 'Test with a read',
								body: 'Name the account in your request. Try this before you ask for a change.',
							},
						]}
					/>
					<Prompt text="List the Gmail accounts you can reach through Corsair. Then summarize the newest unread message in my work inbox. Don’t reply." />
				</div>
			</Chapter>
			<Folio
				id="more"
				stop="Apps"
				band
				title="It works the same in every app."
				lead="Open an app to see everything your agent could do there."
				link={['Browse ' + counts.apps + ' apps', '/integrations']}
			>
				<Cards
					wide
					cards={examples.map(([id, read, change]) => {
						const app = catalog.apps.find((one) => one.id === id)!;
						return {
							href: '/integrations/' + id,
							title: app.name,
							line: read + ' ' + change,
							apps: [id],
							note: number(app.count) + ' actions',
						};
					})}
				/>
			</Folio>
			<FAQ groups={{ 'Account access': questions }} />
		</Edition>
	);
}
