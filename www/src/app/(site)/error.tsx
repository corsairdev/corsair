'use client';

import posthog from 'posthog-js';
import { useEffect } from 'react';
import { Barrier } from '@/components/site/drawing/instruments';
import { Header } from '@/components/site/shell/header';
import { Opening } from '@/components/site/shell/opening';
import { Stars } from '@/components/site/shell/social';
import { DISCORD_URL } from '@/lib/site-links';

/** A page of the site that failed. The rest of the site still works. */
export default function PageError({
	error,
}: {
	error: Error & { digest?: string };
}) {
	useEffect(() => {
		posthog.captureException(error);
	}, [error]);
	return (
		<div className="ah">
			<Header stars={<Stars />} />
			<main>
				<div className="ah-edition" role="alert">
					<Opening
						title="This page didn’t load."
						lead="Something went wrong. Try again. If it happens again, tell us in Discord."
						actions={
							<>
								<button
									type="button"
									className="as-start"
									onClick={() => window.location.reload()}
								>
									Try again
								</button>
								<a className="as-copy" href="/">
									Go to the homepage
								</a>
								<a className="as-copy" href={DISCORD_URL}>
									Ask in Discord
								</a>
							</>
						}
						facts={
							error.digest && (
								<p className="ae-code">
									Error code: <code>{error.digest}</code>
								</p>
							)
						}
						art={
							<div className="ae-picture">
								<Barrier state="Ask first" />
							</div>
						}
					/>
				</div>
			</main>
		</div>
	);
}
