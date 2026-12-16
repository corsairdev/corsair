import { TextWithInlineCode } from '@/components/integrations/detail/text-with-inline-code';
import {
	FaqList,
	ReadingSection,
} from '@/components/site/reading/reading-frame';
import type { IntegrationDetailData } from '@/lib/integration-page.types';

export function IntegrationFaqSection({
	displayName,
	faqs,
}: {
	displayName: string;
	faqs: IntegrationDetailData['faqs'];
}) {
	if (faqs.length === 0) return null;
	return (
		<ReadingSection id="faq" title={`${displayName} FAQ`}>
			<FaqList
				items={faqs.map((item) => ({
					id: item.id,
					question: item.question,
					answer: (
						<p>
							<TextWithInlineCode text={item.answer} />
						</p>
					),
				}))}
			/>
		</ReadingSection>
	);
}
