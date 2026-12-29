import posthog from 'posthog-js';

// lug.dev's event name: PostHog dashboards count it, so keep it. PostHog itself
// starts in instrumentation-client.ts; without its env vars nothing is sent.

type Events = {
	/** First keystroke in a name field. */
	lug_handle_typed: Record<string, never>;
};

/** Properties are plain ids and counts: never the handle or the link name. */
export function track<E extends keyof Events>(
	event: E,
	properties: Events[E],
): void {
	try {
		if (!posthog.__loaded) return;
		posthog.capture(event, properties);
	} catch {
		// Analytics must never fail the action.
	}
}

/** For the hand-off link; undefined when PostHog isn't running. */
export function analyticsDistinctId(): string | undefined {
	try {
		return posthog.__loaded ? posthog.get_distinct_id() : undefined;
	} catch {
		return undefined;
	}
}
