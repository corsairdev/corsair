import { RichText } from '@/components/site/catalog/rich-text';
import type { IntegrationFaqItem } from '@/lib/site/catalog/types';

/** Questions as native disclosure rows: every answer is in the page, open or not. */
export function Faq({
	faqs,
	heading = 'Questions',
}: {
	faqs: IntegrationFaqItem[];
	heading?: string;
}) {
	if (faqs.length === 0) return null;
	return (
		<section className="pg-sec">
			<h2>{heading}</h2>
			<div className="faq">
				{faqs.map((f) => (
					<details key={f.id}>
						<summary>
							<RichText text={f.question} />
						</summary>
						<p>
							<RichText text={f.answer} />
						</p>
					</details>
				))}
			</div>
		</section>
	);
}
