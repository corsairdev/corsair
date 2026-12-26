import { ApprovalScene } from '@/components/site/drawing/scenes';
import { ApprovalExample } from '@/components/site/products/approval-example';
import { productTrail } from '@/components/site/products/features';
import { ModePreview } from '@/components/site/products/mode-preview';
import { ModeTable } from '@/components/site/products/mode-table';
import { HowTo, Limits } from '@/components/site/products/page-parts';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import { APP_URL } from '@/lib/site-links';

const title = 'Approvals and permissions.';
const lead =
	'Choose what your agent can do alone and what waits for your yes. New links start on Open, which almost never asks, so pick a rule before the first request.';
export const metadata = meta('/approvals', title, lead);
export default function Page() {
	return (
		<Edition
			title={title}
			lead={lead}
			trail={[['Approvals', '/approvals']]}
			beside={productTrail}
			art={<ModePreview />}
			actions={
				<>
					<a className="as-start" href={APP_URL + '/me'}>
						Set your rules
					</a>
					<a className="as-copy" href="#rules">
						Compare rules
					</a>
				</>
			}
		>
			<Folio
				id="example"
				stop="Example"
				title="Each approval works once."
				lead="You asked your agent to email Maya a revised proposal, and the link is on Strict. Here is what you see before it’s sent."
			>
				<ApprovalExample />
			</Folio>
			<HowTo
				id="set-up"
				stop="How to use it"
				how={{
					title: 'Set a rule, then test it.',
					result:
						'Your agent should give you an approval link, and your Drafts folder should stay as it was. After you approve, tell it to go on and look for the draft.',
					prompt:
						'Save a Gmail draft addressed to me that says “Testing approvals”. Don’t send it.',
					note: 'Send this after you set Strict on your link.',
					steps: [
						[
							'Set the rule of your link',
							'In Corsair, open your link’s menu and select Access and settings. Pick Strict for this test.',
						],
						[
							'Check your Gmail account',
							'Open Gmail under Apps. If the account has its own rule, set it to Strict too.',
						],
						[
							'Ask for a draft',
							'Paste the prompt into your agent. Open the link it gives you and read the action and its details.',
						],
						[
							'Pick the rule you want to keep',
							'Go back to Access and settings. The new rule applies to every agent on that link.',
						],
					],
				}}
			/>
			<Chapter
				id="rules"
				title="Four modes control what runs."
				stop="Four modes"
				intro={
					<p>
						Every action is a read, a write or a destructive change. The table
						shows one of each in Gmail. Start with Read if you only want to look
						things up.
					</p>
				}
			>
				<ModeTable />
			</Chapter>
			<Limits
				band
				id="limits"
				stop="Limits"
				picture={<ApprovalScene index={1} />}
				limits={{
					title: 'Where a rule applies.',
					lead: 'Set one rule for the whole link, then change it for the accounts that need another.',
					facts: [
						[
							'Your link',
							'Its rule covers each app and each agent on the link.',
						],
						[
							'One account',
							'An account can have its own rule. Put Gmail on Strict and leave Slack on Open.',
						],
						[
							'Two accounts in one app',
							'Keep your personal inbox on Read and your work inbox on Strict.',
						],
						[
							'Read on the link always wins',
							'If the link is on Read, no account on it can be changed.',
						],
						[
							'Not for a single action',
							'A rule covers a link or an account. You can’t set one for a single action.',
						],
						[
							'Deletes on Strict',
							'Strict refuses them. On Cautious you can approve each one.',
						],
					],
					link: ['How Corsair protects your sign-ins', '/security'],
				}}
			/>
			<FAQ
				groups={{
					Approvals: [
						[
							'Which mode do I start with?',
							'Check the mode shown on your link and each account. Start with Read for research. Switch to Strict when you’re ready to review writes.',
						],
						[
							'Can I set a rule for just one action?',
							'No. You can set a mode for your link, for one app or for one account.',
						],
						[
							'What if my account has its own mode?',
							'The account’s own mode is used, unless the link is on Read. Check both settings before a write. To review a draft before it’s saved, set both to Strict.',
						],
						[
							'Can I approve a destructive action on Strict?',
							'No. Strict refuses destructive actions. Cautious lets you review them one by one, but other writes run without asking.',
						],
						[
							'What if I deny a request or don’t answer?',
							'The action doesn’t run. If you still want the action, ask your agent to try again.',
						],
						[
							'Where do I find something that’s waiting for me?',
							'Your agent gives you the approval link in the chat. Needs you, in the Corsair sidebar, also shows what’s waiting and how to fix it.',
						],
					],
				}}
			/>
		</Edition>
	);
}
