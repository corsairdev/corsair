import { guideCards } from '@/components/site/developers/guides';
import { Code } from '@/components/site/kit/code';
import { GuideRuns } from '@/components/site/developers/guides/examples';
import { Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { Cards, Steps } from '@/components/site/kit/kit';
import { LibraryNav } from '@/components/site/use-cases/library';
import { skill } from '@/components/site/developers/sdk/samples';
import { DOCS_URL } from '@/lib/site-links';

const title = 'Build with the SDK.';
const lead =
	'Four guides with setup, code and a test you can run on your own accounts. Pick the one closest to what you want to ship.';
export const metadata = meta(
	'/use-cases/build',
	'Build an AI agent, knowledge base, dashboard or workflow',
	lead,
);

export default function Page() {
	return (
		<Edition
			title={title}
			lead={lead}
			compact
			trail={[
				['Use cases', '/use-cases'],
				['Build with the SDK', '/use-cases/build'],
			]}
			kind="CollectionPage"
		>
			<LibraryNav active="build" />
			<section className="as-width build-pick">
				<h2 className="sr-only">Guides</h2>
				<Cards cards={guideCards()} />
			</section>
			<Folio
				band
				title="See what each one does."
				lead="Every guide starts with one event and ends with something you can check. Pick one."
			>
				<GuideRuns />
			</Folio>
			<Folio
				title="New to the SDK?"
				lead="Make one call in an empty folder first. It needs no account and no key."
				link={['See the first call', '/developers#first-call']}
			>
				<div className="cg">
					<Steps
						steps={[
							{
								title: 'Add the Corsair skill',
								body: 'Run this in your project. The skill tells your coding agent how to use the SDK.',
							},
							{
								title: 'Tell it what you want',
								body: 'Name your apps and the guide you picked. Your agent writes the setup with you.',
							},
							{
								title: 'Or do it by hand',
								body: (
									<p>
										The <a href={DOCS_URL + '/quick-start'}>quick start</a> takes
										you from an empty folder to a connected account.
									</p>
								),
							},
						]}
					/>
					<Code
						file="Terminal"
						line="It adds the Corsair skill to your project."
						code={skill}
					/>
				</div>
			</Folio>
		</Edition>
	);
}
