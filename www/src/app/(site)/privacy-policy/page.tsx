import { Frame } from '@/components/site/shell/frame';
import DocumentPage, { metadata } from './document';
import { LegalContents } from './legal-contents';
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
					Looking for call records?{' '}
					<a className="as-link" href="/history">
						Activity
					</a>{' '}
					shows recent calls. For storage and deletion, see section 10 below.
					Section 11 explains how to make a request. Check your agent provider’s
					policy for copies saved in a chat.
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
