import { cases } from '@/components/site/lab/home/cases';
import { Approvals, Barrier } from '@/components/site/lab/home/controls';
import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
import { Cases, FAQ, Section } from '@/components/site/lab/home/frame';
import { home } from '@/components/site/lab/home/products';
import { APP_URL } from '@/lib/site-links';

const title = 'Approvals and permissions.';
const lead =
	'New Corsair links start Open. Choose Read, Cautious or Strict to limit what an agent can do across a link, in one app or on one account.';
export const metadata = meta('/approvals', title, lead);
export default function Page() {
	return (
		<Edition
			title={title}
			lead={lead}
			trail={[['Approvals', '/approvals']]}
			art={
				<div className="ae-picture">
					<Barrier state="Ask first" />
				</div>
			}
			actions={
				<>
					<a className="as-start" href={APP_URL + '/me'}>
						Manage links
					</a>
					<a className="as-copy" href="#modes">
						Try the modes
					</a>
				</>
			}
		>
			<Chapter
				band
				title="Permissions at a glance."
				intro={
					<p>
						Each operation has a risk level. Your mode decides how Corsair
						handles reads, writes and destructive changes.
					</p>
				}
			>
				<dl className="ae-ledger">
					{[
						['Read', 'Reads only. Writes and destructive calls are blocked.'],
						['Cautious', 'Writes run. Destructive calls need approval.'],
						['Strict', 'Writes need approval. Destructive calls are blocked.'],
						['Open', 'All three run without a prompt.'],
					].map(([mode, rule]) => (
						<div key={mode}>
							<dt>{mode}</dt>
							<dd>{rule}</dd>
						</div>
					))}
				</dl>
				<p>YouTube writes always require approval when permitted.</p>
			</Chapter>
			<Approvals />
			<Section className="as-grid as-features">
				<article>
					<h3>Set the link.</h3>
					<p>
						The link sets a starting mode for its apps. Read is a hard limit. No
						app or account on a Read link can write.
					</p>
				</article>
				<article>
					<h3>Choose an app.</h3>
					<p>
						Change the setting for Gmail to Strict. Your agent can still read
						email, but saving a draft or sending a reply needs approval.
					</p>
				</article>
				<article>
					<h3>Choose an account.</h3>
					<p>
						An account setting takes precedence over the app. Set your personal
						inbox to Read and leave your work inbox on Strict.
					</p>
				</article>
			</Section>
			<Chapter
				band
				title="One link for one decision."
				intro={
					<p>For example, an agent on a Strict link wants to send an email.</p>
				}
			>
				<ol className="ae-steps">
					<li>
						<strong>The write pauses</strong>
						<p>
							Your agent returns an approval link. No message has been sent.
						</p>
					</li>
					<li>
						<strong>Check the details</strong>
						<p>
							Open the link to review the operation and its arguments, including
							the recipient and message.
						</p>
					</li>
					<li>
						<strong>Approve or deny</strong>
						<p>
							Approval covers this call once. A different email needs its own
							decision.
						</p>
					</li>
				</ol>
			</Chapter>
			<Chapter title="What’s in “Needs you”?">
				<p>
					The card above the link switcher shows the first thing waiting for you
					and how to fix it. That could be a held run, an expired sign-in, a
					team invitation or a low credit balance.
				</p>
				<p>
					Open the bell for the full list. Dismiss an item to hide it for a
					week.
				</p>
			</Chapter>
			<Cases jobs={cases.slice(0, 2)} band />
			<FAQ
				groups={{
					Approvals: [
						[
							'Which mode does a new link use?',
							'New links start Open. Review the mode before you let an agent use the link.',
						],
						[
							'Can I set a rule for just one operation?',
							'Only developers can set per-operation rules in the SDK or developer console. Personal links offer modes per link, app and account.',
						],
						[
							'Which setting takes precedence?',
							'An account setting overrides the app, which overrides the link. A Read link always prevents writes.',
						],
						[
							'Can I approve a destructive operation on Strict?',
							'No. Strict refuses destructive operations. Choose Cautious if you want to review them individually.',
						],
					],
				}}
			/>
			<div className="as-width ae-endnote">
				<a className="as-link" href={home + '/security'}>
					How Corsair Cloud protects your credentials
				</a>
			</div>
		</Edition>
	);
}
