import { CompanyDrawing } from '@/components/site/drawing/company-drawings';
import { Code } from '@/components/site/kit/code';
import { Facts, Steps } from '@/components/site/kit/kit';
import { loadRates } from '@/components/site/pricing/load-rates';
import { Providers } from '@/components/site/pricing/price-board';
import { startingPrices } from '@/components/site/pricing/price-lists';
import { rateStamp } from '@/components/site/pricing/rates';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import { PARTNER_INBOX } from '@/lib/site/partners';
import { DOCS_URL, GITHUB_URL } from '@/lib/site/site';
import { Apply, Partnership, Ways } from './ways';
import './partners.css';

const PATH = '/partners';
export const metadata = meta(
	PATH,
	'Partner with Corsair',
	'List your app, offer sign-in, make API calls available with credits or build Corsair into your product.',
);

const PLUGIN_GUIDE = `${DOCS_URL}/guides/create-your-own-plugin`;
const PLUGIN_RULES = `${GITHUB_URL}/blob/main/.github/PLUGIN_PR_RULES.md`;
const NEW_ISSUE = `${GITHUB_URL}/issues/new`;

const commands = `# 1. Get the repo
git clone ${GITHUB_URL}.git
cd corsair && pnpm install

# 2. Make the files for your integration
pnpm run generate:plugin YourApp

# 3. Fill in the API calls, test, open a PR
pnpm test && git push`;

export default async function PartnersPage() {
	const data = await loadRates();
	const sold = startingPrices(data).filter(
		({ name }) => !name.startsWith('Corsair '),
	);
	return (
		<Partnership>
			<Edition
				trail={[['Partners', PATH]]}
				title="Put your app in front of every agent."
				lead="People use Corsair to connect their agents to 1,700+ apps. List yours, make sign-in one click, or get paid when agents call your API. It is free, and you can work with others too."
				art={<CompanyDrawing kind="partners" />}
				actions={
					<>
						<a className="as-start" href="#apply">
							Apply to partner
						</a>
						<a className="as-copy" href="#open-source">
							Add it yourself
						</a>
					</>
				}
			>
				<Chapter
					id="ways"
					stop="Four ways"
					band
					title="Four ways to work together."
					intro={
						<p>
							Choose one to see what you get and what we need. Most partners
							start with their app and add the rest later.
						</p>
					}
				>
					<Ways />
				</Chapter>
				<Folio
					id="no-key"
					stop="Paid APIs"
					title={
						data.snapshot
							? 'APIs that need no customer key.'
							: `${sold.length} APIs need no customer key.`
					}
					lead="Agents use these through Corsair without an account or a key of their own. The person whose agent makes the call pays this price."
					link={['See every price', '/paid-apis#rates']}
				>
					<div className="pb pr-sold">
						<Providers prices={sold} href={(id) => '/integrations/' + id} />
						<p>{rateStamp(data)}.</p>
					</div>
				</Folio>
				<Chapter
					id="how"
					stop="How it goes"
					band
					title="From application to launch."
					intro={
						<p>
							Tell us about your app first. We agree on the rest before anyone
							writes code.
						</p>
					}
				>
					<div className="pr-stack">
						<Steps
							steps={[
								{
									title: 'Apply',
									body: 'Fill in the form below. Describe the first task you want an agent to do.',
								},
								{
									title: 'Talk',
									body: `We reply from ${PARTNER_INBOX}. We agree on the calls, the permissions and who builds what.`,
								},
								{
									title: 'Build',
									body: 'You build it, we build it, or we do it together. We test it with your real API.',
								},
								{
									title: 'Launch',
									body: 'It goes out in the next release, and we announce it together.',
								},
							]}
						/>
						<div id="perks">
							<Facts
								facts={[
									[
										'A page in the catalog',
										<>
											Your actions, events and setup, next to{' '}
											<a className="ae-source" href="/integrations">
												every other app
											</a>
											.
										</>,
									],
									[
										'A post when you go live',
										'On X and LinkedIn. A bigger launch also gets a blog post.',
									],
									[
										'A badge for your site',
										<>
											Works with Corsair, in the{' '}
											<a className="ae-source" href="/brand#badges">
												brand kit
											</a>
											.
										</>,
									],
									[
										'No fee',
										'Corsair is open source under Apache 2.0, and so is your integration.',
									],
								]}
							/>
						</div>
					</div>
				</Chapter>
				<Chapter
					id="open-source"
					stop="Do it yourself"
					title="Add your integration yourself."
					intro={
						<>
							<p>
								The Corsair SDK is open source. Three commands take you from an
								empty folder to a pull request.
							</p>
							<nav
								className="ae-jumps pr-help"
								aria-label="Help for contributors"
							>
								<a href={PLUGIN_GUIDE}>Plugin guide</a>
								<a href={PLUGIN_RULES}>Plugin rules</a>
								<a href={GITHUB_URL}>GitHub</a>
								<a href={NEW_ISSUE}>Request an integration</a>
							</nav>
						</>
					}
				>
					<div className="pr-stack">
						<Code file="Terminal" code={commands} />
						<Facts
							facts={[
								[
									'One pull request, one integration',
									'The generator gives it the right shape.',
								],
								[
									'Tests and a recording',
									'Our review bots can’t call your API. A short video shows us that it works.',
								],
								[
									'We review and release it',
									'It ships on npm and in Corsair Cloud with the next release.',
								],
								[
									'Stuck?',
									<>
										Write to{' '}
										<a className="ae-source" href={`mailto:${PARTNER_INBOX}`}>
											{PARTNER_INBOX}
										</a>
										, and say which part you want to build together.
									</>,
								],
							]}
						/>
					</div>
				</Chapter>
				<Chapter
					id="apply"
					stop="Apply"
					band
					title="Apply to partner."
					intro={
						<>
							<p>
								It takes a few minutes. Add a link to your API docs, and use
								made-up data in your examples.
							</p>
							<p>Leave out keys and tokens. We ask for a test account later.</p>
							<p>
								Press, events or anything else:{' '}
								<a className="ae-source" href={`mailto:${PARTNER_INBOX}`}>
									{PARTNER_INBOX}
								</a>
							</p>
						</>
					}
				>
					<Apply />
				</Chapter>
				<FAQ
					groups={{
						Partners: [
							[
								'Does it cost anything?',
								'No. Listing, one-click sign-in and a launch together are free.',
							],
							[
								'Where do we discuss pricing?',
								'Include any fees and usage limits in your application so both teams can confirm terms before development.',
							],
							[
								'Who builds the integration?',
								'Whoever is faster. You can open a pull request with the plugin guide, or we build it and you review it.',
							],
							[
								'How does offering my API without a key work?',
								'Corsair calls your API with one company account. Customers pay us from their balance, and we pay you for each call at the rate we agree on. People who have their own key can still use it.',
							],
							[
								'We already have an MCP server. Do we still need this?',
								'A Corsair integration lets customers use your app alongside other connected accounts through one MCP link. Start with a task that uses both your app and another service.',
							],
							[
								'Is there a review?',
								'Yes. A pull request follows our plugin rules: one integration, tests, and a recording of it working.',
							],
						],
					}}
				/>
			</Edition>
		</Partnership>
	);
}
