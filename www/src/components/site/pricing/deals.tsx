import { YCMark } from '../shell/marks';
import './deals.css';

const startup = {
	id: 'startup',
	title: 'Startup or open source?',
	line: 'Young companies can get the Team plan free.',
	link: ['See the startup deal', '/startups'],
};
const yc = {
	id: 'yc',
	title: 'In YC?',
	line: 'We are a YC company too. You get Team free for longer.',
	link: ['See the YC deal', '/yc'],
};

function Deal({ id, title, line, link: [label, href] }: typeof startup) {
	return (
		<div data-deal={id}>
			<h2>
				{id === 'yc' && <YCMark />}
				{title}
			</h2>
			<p>{line}</p>
			<a className="as-copy" href={href}>
				{label}
			</a>
		</div>
	);
}

// The deals for new companies, in two lines each. Their pages have the terms.
export function Deals() {
	return (
		<aside className="dl" id="deals" aria-label="Deals for new companies">
			<div className="as-width">
				<Deal {...startup} />
				<Deal {...yc} />
			</div>
		</aside>
	);
}

// The other deal, on the page of one.
export function OtherDeal({ show }: { show: 'startup' | 'yc' }) {
	return (
		<aside className="dl" aria-label="Another deal">
			<div className="as-width">
				<Deal {...(show === 'yc' ? yc : startup)} />
			</div>
		</aside>
	);
}
