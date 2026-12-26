import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { analyticsDistinctId, track } from '@/lib/claim-analytics';
import type { ClaimApp } from '@/lib/claim-apps';
import { appCatalog } from '@/lib/claim-apps';
import { currentCampaign } from '@/lib/claim-campaign';
import { buildHubUrl, HUB_URL, hubSignInUrl } from '@/lib/claim-hub-url';
import type { PassageEvent, Step } from '@/lib/claim-passage';
import type { StartSkill } from '@/lib/claim-skills';
import type { PassageApi } from './use-passage';
import { usePassage } from './use-passage';

/** Reports the funnel with lug.dev's event names. A name that isn't free never reaches send, so it isn't counted. */
function useFunnelEvents(api: PassageApi): PassageApi {
	const { p, ready, send, claimReady, claimedOnArrival } = api;
	const typed = useRef(false);
	const shownStep = useRef<Step | null>(null);
	const arrivalSent = useRef(false);

	useEffect(() => {
		if (!ready || !claimedOnArrival || arrivalSent.current) return;
		arrivalSent.current = true;
		track('lug_claim_submitted', {});
	}, [ready, claimedOnArrival]);

	useEffect(() => {
		if (!ready || shownStep.current === p.step) return;
		shownStep.current = p.step;
		if (p.step === 'pick') track('lug_apps_step', {});
		if (p.step === 'review') {
			track('lug_client_step', {
				apps: p.apps.length,
				client: p.clients[0] ?? '',
			});
		}
	}, [ready, p.step, p.apps.length, p.clients]);

	const reported = useCallback(
		(e: PassageEvent) => {
			if (e.type === 'typeHandle' && !typed.current) {
				typed.current = true;
				track('lug_handle_typed', {});
			}
			if (e.type === 'next' && p.step === 'claim' && claimReady) {
				track('lug_claim_submitted', {});
			}
			send(e);
		},
		[send, p.step, claimReady],
	);

	return { ...api, send: reported };
}

export type StartProps = {
	apps: ClaimApp[];
	/** The starter skills a Set up link can name, from Hub. */
	skills: readonly StartSkill[];
	skillsUnavailable?: boolean;
	appNames: Record<string, string>;
};

/** /start: name the URL, pick apps, pick agents, then sign in. */
export function useSetup({ apps, skills, skillsUnavailable }: StartProps) {
	const catalog = useMemo(() => appCatalog(apps), [apps]);
	const skillSlugs = useMemo(
		() => new Set(skills.map((s) => s.slug)),
		[skills],
	);
	const api = useFunnelEvents(
		usePassage(catalog.ids, skillSlugs, skillsUnavailable),
	);
	const { p, href } = api;
	const [leaving, setLeaving] = useState(false);

	// Coming Back from Hub can restore this page from the back-forward cache, mid hand-off.
	useEffect(() => {
		const reset = (e: PageTransitionEvent) => {
			if (e.persisted) setLeaving(false);
		};
		window.addEventListener('pageshow', reset);
		return () => window.removeEventListener('pageshow', reset);
	}, []);

	const handOff = () => {
		if (!href || leaving || p.apps.length === 0) return;
		track('lug_handoff', {
			kind: 'claim',
			apps: p.apps.length,
			plugins: p.apps.join(','),
			client: p.clients[0] ?? '',
			clients: p.clients.join(','),
		});
		setLeaving(true);
		window.location.assign(
			buildHubUrl(p, HUB_URL, analyticsDistinctId(), currentCampaign()),
		);
	};

	return {
		api,
		catalog,
		handOff,
		leaving,
		signIn: api.ready
			? hubSignInUrl(
					HUB_URL,
					{ handle: '', apps: [], clients: p.clients, skill: p.skill },
					analyticsDistinctId(),
					currentCampaign(),
				)
			: undefined,
	};
}

export type Flow = ReturnType<typeof useSetup>;
