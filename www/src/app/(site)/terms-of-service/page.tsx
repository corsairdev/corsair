import { Frame } from '@/components/site/shell/frame';
import { LegalContents } from '../privacy-policy/legal-contents';
import DocumentPage, { metadata } from './document';
import '@/components/site/shell/document.css';

export { metadata };
export default function Page() {
	return (
		<Frame ownMain>
			<div className="as-document [&_h2]:scroll-mt-24" id="legal">
				<LegalContents />
				<aside
					aria-label="Related information"
					className="mx-auto max-w-3xl px-4 text-sm leading-relaxed md:px-6"
				>
					Comparing plans? See{' '}
					<a className="as-link" href="/pricing">
						MCP gateway pricing
					</a>{' '}
					for your own agents or{' '}
					<a className="as-link" href="/developers#pricing">
						developer plans
					</a>{' '}
					for customer integrations. For questions about which terms apply,
					email{' '}
					<a className="as-link" href="mailto:team@corsair.dev">
						team@corsair.dev
					</a>
					.
				</aside>
				<DocumentPage />
				<div className="mx-auto max-w-3xl px-4 pb-12 md:px-6">
					<a className="as-link" href="#legal">
						Back to top
					</a>
				</div>
			</div>
		</Frame>
	);
}
