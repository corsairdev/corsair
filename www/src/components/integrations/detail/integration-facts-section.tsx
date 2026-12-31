import { ReadingSection } from '@/components/site/reading/reading-frame';
import { connectFacts, connectFactsChecked } from '@/lib/connect-facts';

/** Plan, account, limits and the usual mistake, each with the page that says so. */
export function IntegrationFactsSection({
	integrationId,
	displayName,
}: {
	integrationId: string;
	displayName: string;
}) {
	const facts = connectFacts(integrationId);
	if (facts.length === 0) return null;

	return (
		<ReadingSection
			id="before-you-connect"
			title={
				<>
					<span>What to know before you connect</span>{' '}
					<span translate="no">{displayName}</span>
				</>
			}
		>
			<table className="reading-table">
				<tbody>
					{facts.map(({ label, text, source }) => (
						<tr key={label}>
							<th scope="row" className="reading-copy w-[34%] sm:w-[11rem]">
								{label}
							</th>
							<td className="reading-copy">
								{text}
								{source ? (
									<>
										{' '}
										<a href={source} target="_blank" rel="noopener noreferrer">
											{new URL(source).hostname.replace(/^www\./, '')}
										</a>
									</>
								) : null}
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<p className="reading-note mt-3">
				Checked on {connectFactsChecked(integrationId)}.
			</p>
		</ReadingSection>
	);
}
