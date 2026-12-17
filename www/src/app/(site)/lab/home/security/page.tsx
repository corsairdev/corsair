import { Barrier } from '@/components/site/lab/home/controls';
import { Archive, Safe } from '@/components/site/lab/home/details';
import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
import { FAQ } from '@/components/site/lab/home/frame';
import { home } from '@/components/site/lab/home/products';
import { GITHUB_URL } from '@/lib/site-links';

const title = 'Security in Corsair Cloud.';
const lead =
	'When an agent calls an app, Corsair Cloud checks access, attaches the credential and returns the result. The agent never receives the app’s key.';
export const metadata = meta('/security', title, lead);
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
					<a className="as-start" href="mailto:team@corsair.dev">
						Contact the team
					</a>
					<a className="as-copy" href="/privacy-policy">
						Privacy policy
					</a>
				</>
			}
		>
			<Chapter
				title="Keys stay in Corsair Cloud."
				band
				intro={
					<a
						className="as-link"
						href={
							GITHUB_URL + '/blob/main/packages/corsair/core/auth/encryption.ts'
						}
					>
						SDK encryption source
					</a>
				}
			>
				<p>
					Each connected account has its own encryption key. Corsair encrypts
					API keys, OAuth tokens and synced records with AES-256-GCM. AWS Key
					Management Service protects the workspace keys that unlock them.
				</p>
				<p>
					The runtime checks which workspace and account a request can use. A
					script runs in isolation, without direct access to the network,
					environment or file system. The host makes the authorized call on its
					behalf.
				</p>
				<p>
					Corsair can decrypt data to sync an account or run an authorized task.
					When you host the SDK yourself, your own application controls access
					to credentials and the execution environment.
				</p>
			</Chapter>
			<Chapter
				title="You decide what runs."
				intro={
					<div className="ae-picture">
						<Barrier state="Ask first" />
					</div>
				}
			>
				<p>
					New links start Open. Anyone using an authorized agent on that link
					can ask it to make changes within the connected accounts’ permissions.
					Set a link to Read for research, or use Strict to check writes before
					they run.
				</p>
				<p>
					When a call needs approval, your agent gives you a link. Review the
					operation and arguments there, then approve or deny it. Approval
					covers that call once. You can also sign an agent out from the Agents
					tab.
				</p>
				<a className="as-link" href={home + '/approvals'}>
					Compare all four modes
				</a>
			</Chapter>
			<Chapter
				title="Files expire in 30 days."
				band
				intro={
					<div className="ae-picture">
						<Archive />
					</div>
				}
			>
				<p>
					Corsair encrypts stored files at rest. Files expire after 30 days
					unless you choose to keep them. A temporary download link expires
					after one hour. That link and the stored file have different
					lifetimes.
				</p>
				<p>
					Removing a connection ends retention of its credentials and synced
					data. Some providers set shorter limits. Other records follow their
					own retention periods.
				</p>
				<dl className="ae-ledger" style={{ marginTop: 24 }}>
					{[
						['Webhook notifications and history', '14 days'],
						['Workflow runs', '30 days'],
						['Call history', '30 days'],
						['Control plane logs', '90 days'],
					].map(([k, v]) => (
						<div key={k}>
							<dt>{k}</dt>
							<dd>{v}</dd>
						</div>
					))}
				</dl>
				<a className="as-link" href="/privacy-policy">
					Read the retention policy
				</a>
			</Chapter>
			<FAQ
				groups={{
					Security: [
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
							'Yes. Choose Strict for the account, app or link. Writes wait for approval and destructive calls are refused.',
						],
						[
							'Does this also describe a self-hosted SDK deployment?',
							'These protections describe Corsair Cloud. When you self-host, you manage the environment, encryption keys and script isolation.',
						],
					],
				}}
			/>
		</Edition>
	);
}
