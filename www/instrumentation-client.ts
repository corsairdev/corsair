import posthog from 'posthog-js';

import { PREVIEW_PATH } from '@/lib/blog-preview-path';
import { installCampaignLinks } from '@/lib/claim-campaign';
import { scrubEvent } from '@/lib/posthog-privacy';
import { HUB_URL } from '@/lib/site/site';
import { APP_URL } from '@/lib/site-links';
import { installTranslatorGuard } from '@/lib/translator-guard';

installCampaignLinks([HUB_URL, APP_URL]);

// Runs before React hydrates. Browser translators rewrite the page's text
// under React, and without the guard the next re-render can take the whole
// page down (see translator-guard.ts). Report it once per page so we can see
// how many people translate corsair.dev, and into which languages.
let translatorReported = false;
installTranslatorGuard((method) => {
	if (translatorReported || !posthog.__loaded) return;
	translatorReported = true;
	posthog.capture('translator_dom_conflict', {
		method,
		page_lang: document.documentElement.lang,
	});
});

const projectToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if (!projectToken || !host) {
	if (process.env.NODE_ENV === 'development') {
		const missingVariable = !projectToken
			? 'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN'
			: 'NEXT_PUBLIC_POSTHOG_HOST';
		console.error(
			`${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
		);
	}
} else if (!location.pathname.startsWith(PREVIEW_PATH)) {
	// Not on a draft's preview: its address holds the key that opens it.
	posthog.init(projectToken, {
		// Route ingestion through /ingest (see next.config rewrites) so ad
		// blockers — heavily used by our developer audience — don't drop events
		// and skew session/bounce numbers.
		api_host: '/ingest',
		ui_host: host,
		defaults: '2026-01-30',
		capture_exceptions: true,
		// The name typed for an MCP URL rides in /start and /api/lug-handle URLs.
		before_send: scrubEvent,
		// Started below, once our own copy of the recorder is in.
		disable_session_recording: true,
		session_recording: {
			// A closing page can send 64 KB; gzipping each snapshot before the
			// request is gzipped makes the first one bigger than that.
			compress_events: false,
			// Browsers put only <head> and <body> in <html>, so the rest is a
			// browser extension's. Its own styles aren't in the recording, so its
			// panel would fill the replay and push our page out of sight.
			blockSelector: 'html > :not(head):not(body), #monica-content-root',
		},
		debug: process.env.NODE_ENV === 'development',
		// Share the anonymous id across corsair.dev, docs.corsair.dev and
		// hub.corsair.dev so the funnel is one session. Localhost can't set a
		// .corsair.dev cookie, so only apply it in production.
		...(process.env.NODE_ENV === 'production' && {
			cookie_domain: '.corsair.dev',
		}),
	});
	// The SDK's own loader asks for a file ad blockers know by name. It is still
	// what runs if this import fails.
	const startRecording = () => posthog.startSessionRecording();
	import('posthog-js/dist/posthog-recorder').then(
		startRecording,
		startRecording,
	);
}
