// Share one request queue across plugin instances in this process. The slot
// stays occupied through body consumption, including for paged queries.
let pending: Promise<void> = Promise.resolve();
let nextRequest = 0;
export function defer(ms: number) {
	nextRequest = Math.max(nextRequest, Date.now() + ms);
}
const queueTimeout = 30_000;
export function scheduled<T>(run: () => Promise<T>): Promise<T> {
	const deadline = Date.now() + queueTimeout;
	const timeout = () =>
		new Error('Open Library queue deadline exceeded before sending');
	return new Promise<T>((resolve, reject) => {
		// Bound time behind active requests too. Never release a running request's
		// slot just because a later caller has timed out.
		// Once the timer fires the caller has lost its slot, even if the
		// system clock moves back before the preceding request finishes.
		let timedOut = false;
		const timer = setTimeout(() => {
			timedOut = true;
			reject(timeout());
		}, queueTimeout);
		pending = pending.then(async () => {
			try {
				while (!timedOut && nextRequest > Date.now()) {
					if (nextRequest >= deadline) throw timeout();
					await new Promise<void>((wake) =>
						setTimeout(wake, nextRequest - Date.now()),
					);
				}
				if (timedOut || Date.now() >= deadline) throw timeout();
				clearTimeout(timer);
				try {
					resolve(await run());
				} finally {
					defer(1050);
				}
			} catch (error) {
				clearTimeout(timer);
				reject(error);
			}
		});
	});
}
