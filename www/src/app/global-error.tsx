'use client';

import posthog from 'posthog-js';
import { useEffect } from 'react';

// The last resort: the layout itself has failed, so there are no fonts and no
// stylesheets. The colours are the ones of brand-theme.css.
const styles = `
	:root { color-scheme: light dark; --paper: #f2f1ec; --ink: #16181b; --red: #b6411c; }
	@media (prefers-color-scheme: dark) { :root { --paper: #1a1917; --ink: #ece9e2; } }
	body { margin: 0; min-height: 100vh; display: grid; align-content: center; background: var(--paper); color: var(--ink); font: 18px/1.55 system-ui, sans-serif; }
	main { width: min(88%, 34rem); margin: auto; }
	h1 { margin: 0 0 .5em; font-size: clamp(2rem, 6vw, 3.25rem); line-height: 1.08; letter-spacing: -.04em; }
	p { margin: 0 0 1.75em; }
	nav { display: flex; flex-wrap: wrap; gap: 12px; }
	button, a { padding: 13px 20px; border: 1px solid var(--ink); border-radius: 2px; background: none; color: inherit; font: inherit; font-size: 16px; font-weight: 600; text-decoration: none; cursor: pointer; }
	button { background: var(--red); border-color: var(--red); color: #fff; }
	:focus-visible { outline: 2px solid var(--red); outline-offset: 4px; }
`;

export default function GlobalError({
	error,
}: {
	error: Error & { digest?: string };
}) {
	useEffect(() => {
		posthog.captureException(error);
	}, [error]);

	return (
		<html lang="en">
			<head>
				<title>This page didn’t load | Corsair</title>
				<style>{styles}</style>
			</head>
			<body>
				<main role="alert">
					<h1>This page didn’t load.</h1>
					<p>Something went wrong. Try again in a moment.</p>
					<nav aria-label="What to do next">
						<button type="button" onClick={() => window.location.reload()}>
							Try again
						</button>
						<a href="/">Go to the homepage</a>
					</nav>
				</main>
			</body>
		</html>
	);
}
