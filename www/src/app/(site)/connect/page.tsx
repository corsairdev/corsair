import { Guides } from '@/components/site/connect/guides';
import { ConnectDrawing } from '@/components/site/drawing/page-drawings';
import { Answer, Facts, Prompt } from '@/components/site/kit/kit';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { getGatewayContent } from '@/lib/gateway-content';

const title = 'Add your MCP URL to any AI agent.';
const lead =
	'Choose your app for setup instructions and a test prompt. If a browser opens, sign in to Corsair and select Allow.';
export const metadata = meta('/connect', title, lead);
export default async function Page() {
	const { clients } = await getGatewayContent();
	return (
		<Edition
			title={title}
			lead={lead}
			kind="CollectionPage"
			compact
			art={<ConnectDrawing />}
			trail={[['Connect', '/connect']]}
			actions={
				<>
					<a className="as-start" href="#guides">
						Choose your agent
					</a>
					<a className="as-copy" href="#check">
						Test the connection
					</a>
				</>
			}
		>
			<Folio
				id="guides"
				title="Choose your agent."
				lead="Each guide shows where to add Corsair and how to sign in. Your apps and rules are the same in all of them."
			>
				<Guides clients={clients} />
			</Folio>
			<Chapter
				band
				id="check"
				title="Check the connection."
				intro={
					<p>
						Send this first. It changes nothing, and the answer shows which
						accounts your agent can use.
					</p>
				}
			>
				<div className="k-stack">
					<Prompt text="Which apps and accounts can I use through Corsair? List them without changing anything." />
					<Answer
						title="Apps on your link"
						calls={[
							{ call: 'list_integrations', did: 'Looked at your accounts' },
						]}
						rows={[
							['Gmail', 'maya@northwind.studio and a personal inbox'],
							['Slack', 'The Northwind workspace'],
							['Notion', 'Northwind'],
						]}
					/>
				</div>
			</Chapter>
			<Chapter
				id="help"
				title="If something is missing."
				intro={
					<a className="as-link" href="/integrations">
						Find an app’s setup guide
					</a>
				}
			>
				<Facts
					facts={[
						[
							'An app isn’t in the list',
							'Connect it under Apps in Corsair. Then reconnect Corsair in your agent, so it reads the new list.',
						],
						[
							'You see the wrong account',
							'You signed in with another Corsair account. Disconnect Corsair in your agent and sign in again.',
						],
						[
							'Your agent can’t sign in',
							'Use the link’s own address and an API key from Corsair Hub. Keep the key out of the chat.',
						],
						[
							'It asks you to sign in again',
							'Some agents replace an earlier sign-in. A sign-in also ends after 30 days without use.',
						],
					]}
				/>
			</Chapter>
		</Edition>
	);
}
