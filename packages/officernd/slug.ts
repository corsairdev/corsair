/**
 * The short name of an organization, also from an address someone copied:
 * an API address (`/organizations/my-space`), an admin page (`app.officernd.com/my-space/...`)
 * or the members portal (`my-space.officernd.com`).
 */
export function slug(value: string): string | undefined {
	const text = value.trim();
	const named = /\/organizations\/([^/?#]+)/.exec(text)?.[1];
	if (named) return valid(named);
	if (!/^https?:\/\/|\.officernd\.com/i.test(text)) return valid(text);
	const address = URL.parse(
		/^https?:\/\//i.test(text) ? text : `https://${text}`,
	);
	const host = /^([a-z0-9-]+)\.officernd\.com$/i.exec(address?.hostname ?? '');
	if (!address || !host) return undefined;
	return valid(
		host[1]!.toLowerCase() === 'app'
			? (address.pathname.split('/')[1] ?? '')
			: host[1]!,
	);
}

const valid = (name: string) =>
	/^[a-z0-9](?:[a-z0-9_-]{0,98}[a-z0-9])?$/i.test(name) ? name : undefined;
