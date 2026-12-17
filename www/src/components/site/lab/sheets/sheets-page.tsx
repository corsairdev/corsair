import { BuildingPlan } from './building';
import { fmt, SET, sheetOf } from './data';
import { Hero } from './hero';
import { KeyingSchedule } from './keying';
import { ModeProvider } from './mode';
import { ModesSchedule } from './modes';
import { RecordSet } from './record-set';
import { Sheet } from './sheet';
import { SheetIndex } from './sheet-index';
import { SsFooter } from './ss-footer';
import { SsHeader } from './ss-header';
import { TitleBlock } from './title-block';
import './base.css';
import './chrome.css';
import './twa.css';
import './sheets.css';

/**
 * The homepage as one drawing set in which the building is only Corsair: one
 * door, one check, the keys, the archive. Every app is a sheet in the set's
 * paperwork (the drawing list, the keying schedule), never a room in the
 * building. A new app is a new sheet; a new feature is a new revision.
 */
export function SheetsPage() {
	const refs = [
		{ sheet: sheetOf('stripe'), app: 'Stripe', op: 'invoices.list' },
		{ sheet: sheetOf('gmail'), app: 'Gmail', op: 'messages.send' },
		{ sheet: sheetOf('slack'), app: 'Slack', op: 'messages.post' },
	];
	return (
		<div className="ss">
			<SsHeader />
			<ModeProvider>
				<main className="ss-set">
					<Hero />

					<Sheet
						number="A-101"
						title="Plan"
						scale="1 building"
						labelledBy="ss-plan-title"
						heading={
							<>
								<h2 id="ss-plan-title">One building, one door</h2>
								<p>
									Corsair is the only building in the set. Every call your agent
									makes comes in through one URL, passes one check, uses a key
									Corsair holds and is filed in your repo. The apps are not
									inside: each is a sheet of its own.
								</p>
							</>
						}
						notes={[
							<>
								Door. Claude, ChatGPT, Cursor or Codex comes in at{' '}
								<code>mcp.corsair.dev/mcp</code>.
							</>,
							'Check. Your mode decides what runs and what waits for your OK.',
							'Keys. Corsair holds them and uses them on each call.',
							'Archive. What the agent learns is filed in a git repo you own.',
						]}
					>
						<BuildingPlan refs={refs} />
					</Sheet>

					<Sheet
						number="A-201"
						title="Schedule of modes"
						scale="4 modes"
						labelledBy="ss-modes-title"
						heading={
							<>
								<h2 id="ss-modes-title">You decide what waits</h2>
								<p>
									Every call stops at the check. The mode on your agent’s link
									says which calls go through and which wait for your OK.
								</p>
							</>
						}
						notes={[
							'Cautious is the default: reads and writes run, anything that can’t be undone waits.',
							'Each agent’s link has its own mode. Change it any time.',
							'The keying schedule on A-401 follows the mode you pick here.',
						]}
					>
						<ModesSchedule />
					</Sheet>

					<Sheet
						number="A-301"
						title="Sheet index"
						scale={`${fmt(SET.apps)} sheets`}
						labelledBy="ss-index-title"
						heading={
							<>
								<h2 id="ss-index-title">Every app is a sheet in the set</h2>
								<p>
									{fmt(SET.apps)} apps, each drawn in full: every operation of
									its API, {fmt(SET.ops)} in all. A new app is issued as a new
									sheet. The building stays the same.
								</p>
							</>
						}
						notes={[
							'Sheets are numbered by discipline, in the order they were issued.',
							'A sheet is revised when its app’s API changes.',
							'Connect an app once; every agent at the door can use it.',
						]}
					>
						<SheetIndex />
					</Sheet>

					<Sheet
						number="A-401"
						title="Keying schedule"
						scale="1 key per app"
						labelledBy="ss-keys-title"
						heading={
							<>
								<h2 id="ss-keys-title">Corsair holds every key</h2>
								<p>
									You sign in to each app once. Corsair keeps the key and uses
									it on the call; the agent gets the answer, never the key.
								</p>
							</>
						}
						notes={[
							'OAuth or an API key, whichever the app offers.',
							'The agent sends the call; Corsair adds the key.',
							'What can’t be undone waits for you, per your mode.',
						]}
					>
						<KeyingSchedule />
					</Sheet>

					<Sheet
						number="A-501"
						title="Archive"
						scale="1 repo"
						labelledBy="ss-memory-title"
						heading={
							<>
								<h2 id="ss-memory-title">Memory you can read</h2>
								<p>
									What your agent learns is kept as plain files in a git repo
									you own, with the history of every change.
								</p>
							</>
						}
						notes={[
							'Notes, memories and to-dos, as files.',
							'Any agent you connect reads the same memory.',
							'Read it, edit it, take it with you.',
						]}
					>
						<RecordSet />
					</Sheet>

					<Sheet
						number="A-601"
						title="Title block"
						scale="1 URL"
						strip={false}
						labelledBy="ss-close-title"
						heading={
							<>
								<h2 id="ss-close-title">Start with one URL</h2>
								<p>
									New apps arrive as new sheets and new features as revisions.
									Your agent’s door stays the same.
								</p>
							</>
						}
					>
						<TitleBlock />
					</Sheet>
				</main>
			</ModeProvider>
			<SsFooter />
		</div>
	);
}
