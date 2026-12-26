import type { ReactNode } from 'react';
import { Cards, Facts, Prompt } from '@/components/site/kit/kit';
import { providerRates } from '@/components/site/pricing/providers';
import { Chapter, Edition } from '@/components/site/shell/edition';
import type { Questions } from '@/components/site/shell/faq';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import type { Example } from './choices';
import { Examples } from './choices';
import { ToolArt } from './tool-art';
import './tools.css';

export const guides = {
	people: {
		name: 'Corsair People',
		job: 'Find people at a company and their work emails. A miss is free.',
		lead: 'Find team leads at a company, check their roles and look up work emails for the people you choose.',
	},
	phone: {
		name: 'Corsair Phone',
		job: 'Find a phone number from a LinkedIn profile. A miss is free.',
		lead: 'Find a person’s phone number from their LinkedIn profile. You pay only when it finds one.',
	},
	social: {
		name: 'Corsair Social',
		job: 'Find creators by topic and read their posts. You pay for each call.',
		lead: 'Find creators by what they post. Compare recent work, then check for a public contact email on the profiles you choose.',
	},
	x: {
		name: 'Corsair X',
		job: 'Read posts, replies, profiles and trends on X. A failed call is free.',
		lead: 'Search posts, read the replies and look up a profile on X. You need no X account and no developer app.',
	},
};
export type Tool = keyof typeof guides;
export const toolCards = (except?: Tool) =>
	(Object.keys(guides) as Tool[])
		.filter((id) => id !== except)
		.map((id) => ({
			href: '/paid-tools/' + id,
			title: guides[id].name,
			line: guides[id].job,
			art: (
				<div id={except ? undefined : id} className="pt-card-art">
					<ToolArt tool={id} />
				</div>
			),
		}));

// Every paid tool page has the same parts in the same order: what you get, how
// to ask for it, what it can and can't do, the other tools, and questions.
export function Guide({
	tool,
	price,
	result,
	prompts,
	facts,
	questions,
}: {
	tool: Tool;
	// What a call costs, in one line under the lead.
	price: string;
	result: { title: string; lead: string; stamp: string; examples: Example[] };
	prompts: { title: string; text: string; note: string }[];
	facts: readonly (readonly [string, ReactNode])[];
	questions: Questions[string];
}) {
	const { name, lead } = guides[tool];
	return (
		<Edition
			title={name}
			lead={lead}
			trail={[
				['Paid tools', '/paid-tools'],
				[name, '/paid-tools/' + tool],
			]}
			art={
				<div className="pt-art">
					<ToolArt tool={tool} close />
				</div>
			}
			actions={
				<>
					<a className="as-start" href="#try">
						Get the prompt
					</a>
					<a className="as-copy" href={providerRates('corsair' + tool)}>
						See prices
					</a>
				</>
			}
			facts={<p className="pt-price">{price}</p>}
		>
			<Chapter
				id="example"
				stop="What you get"
				title={result.title}
				intro={
					<>
						<p>{result.lead}</p>
						<p className="pt-stamp">{result.stamp}</p>
					</>
				}
			>
				<Examples app={'corsair' + tool} all={result.examples} />
			</Chapter>
			<Chapter
				id="try"
				stop="Try it"
				band
				title="Try it with your agent."
				intro={
					<>
						<p>
							Paste one of these into the agent you connected to Corsair. Change
							the words in brackets first.
						</p>
						<a className="as-link" href={'/agents#connect'}>
							Connect an agent
						</a>
					</>
				}
			>
				<div className="k-stack">
					{prompts.map((prompt) => (
						<Prompt key={prompt.title} {...prompt} />
					))}
				</div>
			</Chapter>
			<Chapter
				id="limits"
				stop="Limits"
				title="What it can and can’t do."
				intro={
					<p>
						It only reads. It can’t send, post or change anything in your apps.
					</p>
				}
			>
				<Facts facts={facts} />
			</Chapter>
			<Folio
				id="more"
				stop="More tools"
				band
				title="Three more tools, same balance."
				lead="Your agent can use all four in one chat. You need no other accounts or keys."
				link={['All paid APIs', '/paid-apis']}
			>
				<Cards wide cards={toolCards(tool)} />
			</Folio>
			<FAQ groups={{ [name]: questions }} />
		</Edition>
	);
}
