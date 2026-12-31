import { Safe } from '@/components/site/drawing/details';
import { PermissionTable } from '@/components/site/integrations/permission-table';
import { Facts, Steps } from '@/components/site/kit/kit';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { FAQ } from '@/components/site/shell/frame';
import { APP_URL, GITHUB_URL } from '@/lib/site-links';

const title = 'Security in Corsair Cloud.';
const lead =
	'Corsair holds the sign-ins to your apps, so your agent doesn’t have to. Here is what an agent can do, how we store your sign-ins and how long we keep your data.';
export const metadata = meta('/security', title, lead);

const gmail = [
	{ id: 'threads.get', label: 'Read a thread', riskLevel: 'read' },
	{ id: 'messages.send', label: 'Send an email', riskLevel: 'write' },
	{ id: 'drafts.delete', label: 'Delete a draft', riskLevel: 'destructive' },
] as const;

export default function Page() {
	return (
		<Edition
			title={title}
			lead={lead}
			trail={[['Security', '/security']]}
			art={
				<div className="ae-picture">
					<Safe />
				</div>
			}
			actions={
				<>
					<a
						className="as-start"
						href="mailto:team@corsair.dev?subject=Security%20question"
					>
						Ask a security question
					</a>
					<a className="as-copy" href="#report">
						Report a vulnerability
					</a>
				</>
			}
		>
			<Chapter
				id="permissions"
				stop="Your rules"
				title="You decide what runs."
				intro={
					<>
						<p>
							Pick a rule and see what your agent can do in Gmail. New links
							start on Open, so choose Read or Strict before you connect
							something sensitive.
						</p>
						<p>
							An email can carry hidden instructions, and a model may follow
							them. Corsair checks the rule on its side. A link on Read can’t
							write, whatever the message says.
						</p>
						<a className="as-link" href="/approvals">
							Compare all four modes
						</a>
					</>
				}
			>
				<PermissionTable
					app={{ id: 'gmail', name: 'Gmail' }}
					operations={[...gmail]}
				/>
			</Chapter>
			<Chapter
				band
				id="credentials"
				stop="Encryption"
				title="Each account has its own encryption key."
				intro={
					<>
						<p>A copy of our database alone doesn’t open your accounts.</p>
						<a
							className="as-link"
							href={
								GITHUB_URL +
								'/blob/main/packages/corsair/core/auth/encryption.ts'
							}
						>
							Read the encryption code
						</a>
					</>
				}
			>
				<Facts
					facts={[
						[
							'What your agent sees',
							'Action names, arguments and results. Corsair adds the key or token when it calls the app.',
						],
						[
							'What we encrypt',
							'API keys, sign-in tokens and synced records, with AES-256-GCM.',
						],
						[
							'Where the main keys are',
							'AWS Key Management Service protects the keys that unlock your workspace.',
						],
						[
							'One workspace for each request',
							'A request carries a short grant for one workspace. It can’t open another one.',
						],
						[
							'Scripts run in a sandbox',
							'A script from your agent can call only your connected apps. It has no network and no files.',
						],
						[
							'What we can read',
							'Corsair can decrypt your data to sync an account or run a task. This is not end-to-end encryption.',
						],
					]}
				/>
			</Chapter>
			<Chapter
				id="retention"
				stop="Your data"
				title="How long does Corsair keep data?"
				intro={
					<>
						<p>
							Remove an account, and Corsair deletes its sign-in and the records
							synced from it. Some apps have shorter or fixed limits.
						</p>
						<a className="as-link" href="/privacy-policy">
							Read the retention policy
						</a>
					</>
				}
			>
				<Facts
					facts={[
						['Sign-ins and synced records', 'Until you remove the account.'],
						[
							'What your agent sent',
							'Records older than 90 days are deleted as you use Corsair.',
						],
						[
							'A file read from an app',
							'One hour after its last use, and a day at most.',
						],
						['A file you attach', 'Up to a day, unless you ask to keep it.'],
						['Webhook deliveries', '14 days.'],
						['Automation runs', '30 days after the run.'],
						['Board posts', 'Until the team is deleted.'],
						[
							'An agent’s sign-in',
							'Access lasts an hour and renews. After 30 days without use, it ends.',
						],
					]}
				/>
			</Chapter>
			<Chapter
				band
				id="review"
				stop="Review access"
				title="Review access to your apps."
				intro={
					<>
						<p>
							Do this after you add an agent, share an account or finish a
							project.
						</p>
						<a className="as-link" href={APP_URL + '/me'}>
							Open Corsair
						</a>
					</>
				}
			>
				<Steps
					steps={[
						{
							title: 'Check each rule',
							body: 'Open your link’s Access and settings. Then look under Apps for accounts with their own rule.',
						},
						{
							title: 'Sign out old agents',
							body: 'The Agents page lists what has signed in. End any sign-in you don’t recognise or no longer use.',
						},
						{
							title: 'Stop shares you’ve finished with',
							body: 'Open Team to see which accounts you share and with whom. Your own access stays as it was.',
						},
						{
							title: 'Disconnect accounts you don’t use',
							body: 'Remove the account in Corsair. Then remove Corsair, or the key you made for it, in the app’s own settings.',
						},
					]}
				/>
			</Chapter>
			<Chapter
				id="limits"
				stop="Limits"
				title="What this page doesn’t cover."
				intro={
					<p>Two places have their own rules: your AI app and your servers.</p>
				}
			>
				<Facts
					facts={[
						[
							'Your AI app',
							'What your agent reads also goes to the app you chat in. Check how that company handles your data.',
						],
						[
							'AI that Corsair runs',
							'We don’t train models on your data. Optional AI steps use Microsoft Azure OpenAI, under terms that don’t allow training on it.',
						],
						[
							'The SDK on your servers',
							'You hold the keys and the database. Turn on encryptDataAtRest before the first sync, because it is off by default.',
						],
						[
							'Agent scripts in the SDK',
							'They run in your own process and can read a token. Connect only agents you trust.',
						],
					]}
				/>
			</Chapter>
			<Chapter
				band
				id="report"
				stop="Report"
				title="Report a vulnerability."
				intro={
					<>
						<p>
							Act in good faith and follow these steps, and we won’t take legal
							action against you for your research.
						</p>
						<a
							className="as-link"
							href="mailto:team@corsair.dev?subject=Vulnerability%20report"
						>
							Email team@corsair.dev
						</a>
					</>
				}
			>
				<Steps
					steps={[
						{
							title: 'Test only what is yours',
							body: 'Use your own accounts and data. Don’t slow the service down, send spam or trick people.',
						},
						{
							title: 'Stop when you can show the problem',
							body: 'Don’t keep access to anything you found.',
						},
						{
							title: 'Write to us',
							body: 'Say what you found, where you found it and the steps that show it.',
						},
						{
							title: 'Give us time to fix it',
							body: 'Wait a reasonable time before you tell anyone else.',
						},
					]}
				/>
			</Chapter>
			<FAQ
				groups={{
					Security: [
						[
							'What does my agent receive?',
							'The results of the calls it makes, such as the text of an email or a list of issues. Those results go to the AI app you’re using, so check how that provider handles your data too.',
						],
						[
							'Can a script read my API key?',
							'In Corsair Cloud, the host adds the credential outside the script. The agent receives the result of the authorized operation.',
						],
						[
							'Can one workspace use another workspace’s keys?',
							'The runtime authorizes calls for a specific workspace. Its authorization cannot unlock another workspace’s keys.',
						],
						[
							'Can I review a write before it runs?',
							'Yes. On Strict, your agent gives you a link that shows the operation and its arguments. Approving it covers that call once. Destructive calls are refused.',
						],
						[
							'How do agents sign in?',
							'With OAuth and PKCE. Corsair stores sign-in codes and refresh tokens only as hashes, so the stored values can’t be used to sign in.',
						],
						[
							'Does this also describe a self-hosted SDK deployment?',
							'No. When you host the SDK, you manage the environment, encryption keys and script isolation. Encryption of synced data is off by default, so turn on encryptDataAtRest before the first sync.',
						],
						[
							'Does Corsair have a SOC 2 report?',
							'We don’t claim a SOC 2 or ISO certification here. Email team@corsair.dev with your security questions or questionnaire.',
						],
					],
				}}
			/>
		</Edition>
	);
}
