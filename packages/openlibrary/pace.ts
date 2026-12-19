// Share one request queue across plugin instances in this process. The slot
// stays occupied through body consumption, including for paged queries.
let pending: Promise<void> = Promise.resolve();
let nextRequest = 0;
export function defer(ms: number) {
	nextRequest = Math.max(nextRequest, Date.now() + ms);
}
export function scheduled<T>(run: () => Promise<T>): Promise<T> {
	const result = pending.then(async () => {
		while (nextRequest > Date.now()) {
			const wait = Math.min(nextRequest - Date.now(), 2_147_483_647);
			await new Promise<void>((resolve) => setTimeout(resolve, wait));
		}
		try {
			return await run();
		} finally {
			defer(1050);
		}
	});
	pending = result.then(
		() => {},
		() => {},
	);
	return result;
}
