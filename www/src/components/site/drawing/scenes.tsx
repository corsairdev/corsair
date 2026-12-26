import type { CSSProperties, ReactNode } from 'react';
import { Mark } from '@/components/site/brand';
import { agentLogo } from '../kit/agent-mark';
import { OnView } from '../kit/on-view';
import type { Product } from '../shell/products';
import { IssueHandoff, ReviewDigest } from './workflow-art';

// Pictures of the product, made from app icons and plain cards. Everything is
// placed on a grid 100 units wide, so a scene scales like an image.
type Spot = { x: number; y: number; w?: number };
const at = ({ x, y, w }: Spot) =>
	({ '--x': x, '--y': y, ...(w && { '--w': w }) }) as CSSProperties;

const agents = new Set(['claude', 'chatgpt', 'cursor']);
const source = (id: string) =>
	agents.has(id) ? agentLogo(id) : '/marks/' + id;

function AppTile({ id }: { id: string }) {
	return (
		<span className="sc-tile" data-app={id}>
			{id === 'corsair' ? (
				<Mark />
			) : (
				<img src={source(id)} alt="" loading="lazy" />
			)}
		</span>
	);
}
function Tile({
	id,
	tag,
	tone,
	off,
	...spot
}: Spot & { id: string; tag?: string; tone?: 'pen' | 'ask'; off?: boolean }) {
	return (
		<div className="sc-at" style={at(spot)} data-off={off} data-tone={tone}>
			<AppTile id={id} />
			{tag && <Tag tone={tone}>{tag}</Tag>}
		</div>
	);
}
function Tag({
	children,
	tone,
}: {
	children: ReactNode;
	tone?: 'pen' | 'ask';
}) {
	return (
		<b className="sc-tag" data-tone={tone}>
			{children}
		</b>
	);
}
function Card({
	app,
	title,
	tag,
	tone,
	lines = 0,
	off,
	children,
	...spot
}: Spot & {
	app?: string;
	title: string;
	tag?: string;
	tone?: 'pen' | 'ask';
	lines?: number;
	off?: boolean;
	children?: ReactNode;
}) {
	return (
		<div className="sc-at sc-card" style={at(spot)} data-off={off}>
			<div>
				{app && <img src={source(app)} alt="" loading="lazy" />}
				<strong>{title}</strong>
				{tag && <Tag tone={tone}>{tag}</Tag>}
			</div>
			{children}
			{Array.from({ length: lines }, (_, i) => (
				<hr key={i} />
			))}
		</div>
	);
}
function Switch({ on }: { on?: boolean }) {
	return <i className="sc-switch" data-on={on} />;
}
function Wires({ d, ask, cut }: { d: string; ask?: string; cut?: string }) {
	return (
		<svg viewBox="0 0 100 64">
			<path d={d} />
			{ask && <path d={ask} data-tone="ask" />}
			{cut && <path d={cut} data-tone="cut" />}
		</svg>
	);
}
function Scene({ children }: { children: ReactNode }) {
	return (
		<OnView className="sc">
			<div className="sc-stage" aria-hidden="true">
				{children}
			</div>
		</OnView>
	);
}

// One picture for each of the three points on a product page.
const points: Record<Product, ReactNode[]> = {
	apps: [
		<>
			<Card x={10} y={10} w={80} app="gmail" title="Work">
				<Switch on />
			</Card>
			<Card x={10} y={35} w={80} app="gmail" title="Personal" off>
				<Switch />
			</Card>
		</>,
		<>
			<div className="sc-at sc-field" style={at({ x: 10, y: 9, w: 80 })}>
				refund
			</div>
			<Card x={10} y={27} w={80} app="stripe" title="Create a refund" />
			<Card x={10} y={43} w={80} app="stripe" title="List refunds" off />
		</>,
		<>
			<Wires d="M50 8V22M26 40V22H74V40" />
			<Tile id="claude" x={42} y={4} w={16} />
			<Tile id="linear" x={17} y={30} w={18} tag="Can write" tone="pen" />
			<Tile id="stripe" x={65} y={30} w={18} tag="Read only" />
		</>,
	],
	agents: [
		<>
			<Wires d="M30 27H70" />
			<Tile id="claude" x={12} y={17} w={20} />
			<Tile id="gmail" x={66} y={8} w={17} />
			<Tile id="slack" x={72} y={30} w={17} />
			<div className="sc-at" style={at({ x: 37, y: 23.5 })}>
				<Tag tone="pen">Signed in</Tag>
			</div>
		</>,
		<>
			<Card x={10} y={9} w={80} app="linear" title="Checkout bug" lines={2} />
			<Card
				x={22}
				y={35}
				w={68}
				app="claude"
				title="Moved to Done"
				tag="10:02"
				tone="pen"
			/>
		</>,
		<>
			<Wires
				d="M50 46V34M22 34H50M78 34V24M22 34V24M50 34H78"
				cut="M50 34V24"
			/>
			<Tile id="claude" x={13} y={8} w={18} />
			<Tile id="cursor" x={41} y={8} w={18} off />
			<Tile id="chatgpt" x={69} y={8} w={18} />
			<div className="sc-at sc-url" style={at({ x: 20, y: 43, w: 60 })}>
				Your link
			</div>
		</>,
	],
	team: [
		<>
			<Tile id="notion" x={8} y={20} w={20} off />
			<Tile id="github" x={36} y={14} w={28} tag="Shared" tone="pen" />
			<Tile id="slack" x={72} y={20} w={20} off />
		</>,
		<div
			className="sc-at sc-month"
			key="month"
			style={at({ x: 14, y: 8, w: 72 })}
		>
			{Array.from({ length: 28 }, (_, i) => (
				<i key={i} data-on={i >= 9 && i < 16} data-end={i === 15}>
					{i + 1}
				</i>
			))}
		</div>,
		<>
			<Tile id="github" x={42} y={4} w={16} />
			<Wires d="M50 20V27" />
			<Card x={10} y={25} w={80} title="On your link">
				<Switch on />
			</Card>
			<Card x={10} y={42} w={80} title="Hidden" off>
				<Switch />
			</Card>
		</>,
	],
	board: [
		<>
			<Card
				x={14}
				y={8}
				w={72}
				app="stripe"
				title="Find the charge"
				lines={2}
			/>
			<Tile id="claude" x={24} y={33} w={17} tag="Has it" tone="pen" />
			<Tile id="chatgpt" x={59} y={33} w={17} tag="Waits" off />
		</>,
		<>
			<Wires d="M22 28V46H34" />
			<Card
				x={10}
				y={9}
				w={80}
				app="github"
				title="Fix checkout"
				tag="#214"
				lines={1}
			/>
			<Card x={30} y={36} w={60} app="claude" title="Why we did it" lines={1} />
		</>,
		<>
			<Card
				x={10}
				y={8}
				w={80}
				app="claude"
				title="Found both charges"
				lines={1}
			/>
			<Tile id="stripe" x={14} y={36} w={15} />
			<Tile id="linear" x={33} y={36} w={15} />
			<Tile id="slack" x={52} y={36} w={15} />
			<div className="sc-at" style={at({ x: 71, y: 40 })}>
				<Tag tone="pen">3 calls</Tag>
			</div>
		</>,
	],
};
export function PointScene({
	product,
	index,
}: {
	product: Product;
	index: number;
}) {
	return <Scene>{points[product][index]}</Scene>;
}

// What you have once the job is done.
const results: Record<string, ReactNode> = {
	'draft-gmail-replies-with-claude': (
		<>
			<Card
				x={10}
				y={8}
				w={80}
				app="gmail"
				title="Pilot start date"
				tag="Inbox"
			>
				<small>Can we start on Tuesday?</small>
			</Card>
			<Card
				x={10}
				y={36}
				w={80}
				app="gmail"
				title="Re: Pilot start date"
				tag="Draft"
				tone="ask"
			>
				<small>What time on Tuesday works for you?</small>
			</Card>
		</>
	),
	'slack-thread-to-linear-issue': <IssueHandoff />,
	'sales-call-prep-hubspot': (
		<>
			<Card
				x={10}
				y={7}
				w={80}
				app="googlecalendar"
				title="Northpine pilot"
				tag="10 am"
				tone="pen"
			/>
			<Card x={10} y={26} w={38} app="hubspot" title="Deal">
				<small>Contract sent</small>
			</Card>
			<Card x={52} y={26} w={38} app="gmail" title="Emails">
				<small>Jules · Export</small>
			</Card>
		</>
	),
	'github-pull-request-digest-slack': <ReviewDigest />,
	'executive-assistant-morning-briefing': (
		<>
			<Card x={7} y={8} w={40} app="googlecalendar" title="Today">
				<ol>
					<li>10 am pilot</li>
					<li>Ren</li>
				</ol>
			</Card>
			<Card
				x={50}
				y={14}
				w={44}
				app="gmail"
				title="Ren"
				tag="Dec 15"
				tone="ask"
			>
				<small>Export deadline?</small>
			</Card>
		</>
	),
	'weekly-update-notion-from-linear': (
		<Card x={10} y={8} w={80} app="notion" title="Weekly update">
			<ul>
				<li data-on="true">Batch validation shipped</li>

				<li>Retry test blocked</li>
			</ul>
		</Card>
	),
	'summarize-slack-channels': (
		<>
			<Card x={10} y={8} w={80} app="slack" title="#launch">
				<small>Friday pilot confirmed · Ren</small>
			</Card>
			<Card
				x={10}
				y={35}
				w={80}
				app="slack"
				title="Still open"
				tag="Jules"
				tone="ask"
			>
				<small>Who will join the pilot?</small>
			</Card>
		</>
	),
	'github-issues-to-linear': (
		<>
			<Wires d="M24 26V43H34" />
			<Card x={10} y={8} w={66} app="github" title="Export fails">
				<small>Issue #214</small>
			</Card>
			<Card
				x={30}
				y={33}
				w={62}
				app="linear"
				title="Export fails"
				tag="Linked"
				tone="pen"
			>
				<small>ENG-78</small>
			</Card>
		</>
	),
	'slack-reminders': (
		<>
			<Card x={10} y={8} w={80} app="slack" title="9 am Eastern DM">
				<small>Ren and Jules · External</small>
			</Card>
			<Wires d="M17 30V43H24" />
			<Card
				x={24}
				y={35}
				w={66}
				app="googlecalendar"
				title="Northpine pilot"
				tag="10 am"
				tone="pen"
			/>
		</>
	),
};
export const hasResult = (slug: string) => slug in results;
export function ResultScene({ slug }: { slug: string }) {
	return <Scene>{results[slug]}</Scene>;
}

// The approvals page: where a setting applies, then one held call.
const approvals: ReactNode[] = [
	<>
		<Card x={14} y={9} w={72} title="Everything" tag="Open" tone="pen" />
		<Wires d="M50 23.5V29M20 35V29H80V35M40 29V35M60 29V35" />
		{['gmail', 'slack', 'notion', 'stripe'].map((id, i) => (
			<Tile key={id} id={id} x={14 + i * 20} y={35} w={12} />
		))}
	</>,
	<>
		<Card
			x={10}
			y={8}
			w={80}
			app="gmail"
			title="Gmail"
			tag="Strict"
			tone="ask"
		/>
		<Card
			x={10}
			y={25}
			w={80}
			app="slack"
			title="Slack"
			tag="Open"
			tone="pen"
		/>
		<Card
			x={10}
			y={42}
			w={80}
			app="notion"
			title="Notion"
			tag="Open"
			tone="pen"
		/>
	</>,
	<>
		<Wires d="M18 22V51H24M18 33H24" />
		<Tile id="gmail" x={10} y={7} w={15} />
		<Card x={24} y={26} w={66} title="Work inbox" tag="Strict" tone="ask" />
		<Card x={24} y={44} w={66} title="Personal inbox" tag="Read" tone="pen" />
	</>,
	<>
		<Tile id="claude" x={9} y={22} w={15} />
		<Wires d="M24 29.5H45" cut="M55 29.5H76" ask="M47 22V37M52 22V37" />
		<Tile id="gmail" x={76} y={22} w={15} off />
	</>,
	<Card key="details" x={10} y={7} w={80} app="gmail" title="Send an email">
		<div className="sc-fields">
			<span>To</span>
			<b>maya@northwind.studio</b>
			<span>About</span>
			<b>Revised proposal</b>
		</div>
		<small>Please review the attached proposal.</small>
	</Card>,
	<>
		<Card
			x={10}
			y={8}
			w={80}
			app="gmail"
			title="Revised proposal"
			tag="Sent"
			tone="pen"
		/>
		<Card
			x={10}
			y={25}
			w={80}
			app="gmail"
			title="Follow-up"
			tag="Ask first"
			tone="ask"
		/>
		<Card
			x={10}
			y={42}
			w={80}
			app="gmail"
			title="Newsletter"
			tag="Ask first"
			tone="ask"
		/>
	</>,
];
export function ApprovalScene({ index }: { index: number }) {
	return <Scene>{approvals[index]}</Scene>;
}
