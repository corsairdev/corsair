'use client';

import { useEffect, useState } from 'react';

type App = { id: string; name: string };
const KEY = 'corsair:app';

/** On an app's page: keeps the app for the other pages you open in this tab. */
export function RememberApp({ id, name }: App) {
	useEffect(() => {
		try {
			sessionStorage.setItem(KEY, JSON.stringify({ id, name }));
		} catch {
			// The browser keeps nothing. The other pages then name no app.
		}
	}, [id, name]);
	return null;
}

/** The app you looked at last, once the page runs. */
export function useLastApp() {
	const [app, setApp] = useState<App>();
	useEffect(() => {
		try {
			const saved: Partial<App> | null = JSON.parse(
				sessionStorage.getItem(KEY) ?? 'null',
			);
			if (
				typeof saved?.name === 'string' &&
				typeof saved.id === 'string' &&
				/^[a-z0-9]{1,40}$/.test(saved.id)
			)
				setApp({ id: saved.id, name: saved.name });
		} catch {
			// Nothing saved that we can read.
		}
	}, []);
	return app;
}
