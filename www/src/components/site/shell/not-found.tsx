import { DOCS_URL } from '@/lib/site-links';
import { Barrier } from '../drawing/instruments';
import { Frame } from './frame';
import { Opening } from './opening';

/** For an address that no page has. */
export function NotFound() {
	return (
		<Frame>
			<div className="ah-edition">
				<Opening
					title="Page not found."
					lead="The address may have a typo, or the page has moved. One of these can help you find it."
					actions={
						<>
							<a className="as-start" href="/">
								Go to the homepage
							</a>
							<a className="as-copy" href="/integrations">
								Browse integrations
							</a>
							<a className="as-copy" href={DOCS_URL}>
								Read the docs
							</a>
						</>
					}
					art={
						<div className="ae-picture">
							<Barrier state="Blocked" />
						</div>
					}
				/>
			</div>
		</Frame>
	);
}
