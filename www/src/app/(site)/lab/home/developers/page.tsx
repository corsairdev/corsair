import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
import { FAQ, Section } from '@/components/site/lab/home/frame';
import { Plate } from '@/components/site/lab/home/plates';
import { home } from '@/components/site/lab/home/products';
import { Tools } from '@/components/site/lab/home/tools';
import { CONSOLE_URL, DOCS_URL, GITHUB_URL } from '@/lib/site-links';
import { getGithubStarCount } from '@/server/github-stars';

const lead =
	'Build with the open-source TypeScript SDK. Install the plugins your app needs, connect each user’s accounts and call typed operations from your code.';
export const metadata = meta(
	'/developers',
	'Corsair for developers · TypeScript SDK and Hub',
	lead,
);
export default async function Page() {
	const stars = await getGithubStarCount();
	return (
		<Edition
			title="Corsair for developers."
			lead={lead}
			trail={[['Developers', '/developers']]}
			art={<Plate product="apps" live />}
			actions={
				<>
					<a className="as-start" href={DOCS_URL + '/quick-start'}>
						SDK quick start
					</a>
					<a className="as-copy" href={GITHUB_URL}>
						GitHub
						{stars ? ' · ' + stars.toLocaleString('en-US') + ' stars' : ''}
					</a>
				</>
			}
		>
			<Section band>
				<Tools />
			</Section>
			<Chapter
				title="Connect each user’s accounts."
				intro={
					<a className="as-link" href={CONSOLE_URL}>
						Open the developer console
					</a>
				}
			>
				<ol className="ae-steps">
					<li>
						<strong>Add a plugin</strong>
						<p>
							Install Corsair and a package such as{' '}
							<code>@corsair-dev/github</code>. Configure a database and an
							encryption key.
						</p>
					</li>
					<li>
						<strong>Authorize a connection</strong>
						<p>
							Use a tenant for each user. Hub can host the OAuth connection and
							handle token refresh. The SDK stores encrypted credentials in your
							database.
						</p>
					</li>
					<li>
						<strong>Set permissions</strong>
						<p>
							Use the SDK or developer console to allow an operation, deny it or
							require approval. Check the risk level before exposing a write to
							an agent.
						</p>
						<a className="as-link" href={home + '/integrations'}>
							Explore operations by app
						</a>
					</li>
				</ol>
			</Chapter>
			<Chapter band title="Handle webhooks." id="webhooks">
				<p>
					Use a plugin’s webhook handlers to process incoming provider events.
					Event support varies by app. Check its SDK reference for supported
					events and the provider’s setup steps.
				</p>
				<a className="as-link" href={DOCS_URL}>
					Read the documentation
				</a>
			</Chapter>
			<FAQ
				groups={{
					SDK: [
						[
							'What license does the SDK use?',
							'Corsair is open source under Apache 2.0.',
						],
						[
							'Can I run the SDK myself?',
							'Yes. You manage your database, encryption keys and the environment where your code runs.',
						],
						[
							'Do I need the SDK to connect a personal agent?',
							'No. Add the hosted MCP server to your client and sign in to select a link.',
						],
					],
				}}
			/>
		</Edition>
	);
}
