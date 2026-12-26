import type { ReactNode } from 'react';
import { escapeJsonLd } from '@/lib/integration-seo';
import { Brush } from '../drawing/paint/brush';
import type { Questions } from './faq';
import { QuestionsList } from './faq';
import { Footer } from './footer';
import { Header } from './header';
import { Stars } from './social';

export function Section({
	children,
	band = false,
	className = '',
	id,
}: {
	children: ReactNode;
	band?: boolean;
	className?: string;
	id?: string;
	// Its name in the page's tabs, when the title is too long for them.
	stop?: string;
}) {
	return (
		<section id={id} className={band ? 'as-band' : ''}>
			<div className={'as-width as-slice ' + className}>{children}</div>
		</section>
	);
}
export function FAQ({ groups }: { groups: Questions }) {
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: Object.values(groups)
			.flat()
			.map(([name, text]) => ({
				'@type': 'Question',
				name,
				acceptedAnswer: { '@type': 'Answer', text },
			})),
	};
	return (
		<Section className="as-faq as-half" id="faq">
			<h2>
				Frequently asked
				<br />
				questions.
			</h2>
			<QuestionsList groups={groups} />
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: escapeJsonLd(JSON.stringify(schema)),
				}}
			/>
		</Section>
	);
}
export function Frame({
	children,
	ownMain = false,
	page,
}: {
	children: ReactNode;
	ownMain?: boolean;
	// The homepage has its own width.
	page?: 'home';
}) {
	return (
		<div className="ah" data-page={page}>
			<Brush />
			<Header stars={<Stars />} />
			{ownMain ? children : <main>{children}</main>}
			<Footer />
		</div>
	);
}
