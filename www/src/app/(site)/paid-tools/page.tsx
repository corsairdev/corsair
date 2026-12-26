import { Cards, Prompt, Steps } from '@/components/site/kit/kit';
import { loadRates } from '@/components/site/pricing/load-rates';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import { HUB_ME_BILLING_URL } from '@/lib/site-links';
import { HitOrMiss } from './choices';
import { toolCards } from './guide';
import { toolPrices } from './prices';
import './tools.css';

export const metadata = meta(
	'/paid-tools',
	'Corsair paid tools · People, Phone, Social and X',
	'Compare what a search costs when you find a match and when you come up empty.',
);
export default async function PaidTools() {
	const data = await loadRates();
	const price = (name: string, call: string) =>
		toolPrices(data, name).cost(call) ?? 'Paid';
	const { phone, stamp } = toolPrices(data, 'Corsair Phone');
	const number = phone('standard');
	const social = price('Corsair Social', 'creators.search');
	const x = price('Corsair X', 'posts.search');
	return (
		<Edition
			title="Corsair paid tools."
			lead="Look up people, phone numbers, creators and posts on X. One balance pays for all four, and you need no other accounts or keys."
			trail={[
				['Paid APIs', '/paid-apis'],
				['Paid tools', '/paid-tools'],
			]}
			actions={
				<>
					<a className="as-start" href="#tools">
						Choose a tool
					</a>
					<a className="as-copy" href={'/agents#connect'}>
						Connect your agent
					</a>
				</>
			}
			art={
				<HitOrMiss
					stamp={stamp}
					tools={[
						{
							name: 'Corsair People',
							hit: price('Corsair People', 'people.enrich'),
							miss: 'Free',
						},
						{
							name: 'Corsair Phone',
							hit: number ? 'from ' + number : 'Paid',
							miss: 'Free',
						},
						{ name: 'Corsair Social', hit: social, miss: social },
						{ name: 'Corsair X', hit: x, miss: x },
					]}
				/>
			}
		>
			<Folio
				id="tools"
				band
				title="Four tools, one job each."
				lead="Open one to see what it returns, what each call costs and a prompt to try."
				link={['Other paid APIs', '/paid-apis#rates']}
			>
				<Cards cards={toolCards()} />
			</Folio>
			<Chapter
				id="check"
				title="Try one before you run a list."
				intro={
					<>
						<p>
							One lookup shows you the source and the price. Then you know what
							the whole list costs.
						</p>
						<a className="as-link" href={HUB_ME_BILLING_URL}>
							See your balance
						</a>
					</>
				}
			>
				<div className="k-stack">
					<Steps
						steps={[
							{
								title: 'Ask for one result',
								body: 'Name the tool, so your agent doesn’t pick another one.',
							},
							{
								title: 'Open the source',
								body: 'Check that it is the right person, company or post.',
							},
							{
								title: 'Run the rest',
								body: 'Every answer says what it cost. Multiply that by your list.',
							},
						]}
					/>
					<Prompt
						text="Use Corsair People to find the work email for the first person on this list: [list of LinkedIn URLs]. Show me the result and what it cost. Then tell me what the rest of the list can cost at most, and wait for my yes."
						note="It works the same way with Phone, Social and X."
					/>
				</div>
			</Chapter>
			<FAQ
				groups={{
					'Paid tools': [
						[
							'Where do I run these prompts?',
							'Paste one into the agent you connected to Corsair. Ask it to list the available tools first. Copying a prompt here costs nothing.',
						],
						[
							'What if my agent can’t find the tool?',
							'Check which Corsair account you signed in with. Ask the agent to list the tools on that connection. If the tool is missing, stop before substituting a different paid provider.',
						],
						[
							'Does a missing email mean the call failed?',
							'No. A completed search can have no match. People charges for matches. Social charges by usage, including searches where a creator has no public email.',
						],
					],
				}}
			/>
		</Edition>
	);
}
