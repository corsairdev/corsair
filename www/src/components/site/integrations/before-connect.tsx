import type { ConnectFact } from '@/lib/connect-facts';
import { connectFactsChecked } from '@/lib/connect-facts';
import { Facts } from '../kit/kit';
import { Chapter } from '../shell/edition';

/** Plan, account, limits and the usual mistake, each with the page that says so. */
export function BeforeYouConnect({
	id,
	name,
	facts,
}: {
	id: string;
	name: string;
	facts: ConnectFact[];
}) {
	return (
		<Chapter
			id="before-you-connect"
			title={'What to know before you connect ' + name + '.'}
			intro={<p>Checked on {connectFactsChecked(id)}.</p>}
		>
			<Facts
				facts={facts.map(({ label, text, source }) => [
					label,
					<>
						{text}
						{source && (
							<>
								{' '}
								<a
									className="ae-source"
									href={source}
									target="_blank"
									rel="noopener noreferrer"
								>
									{new URL(source).hostname.replace(/^www\./, '')}
								</a>
							</>
						)}
					</>,
				])}
			/>
		</Chapter>
	);
}
