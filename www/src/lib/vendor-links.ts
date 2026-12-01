// Links from an integration's page on corsair.dev to the vendor's own site,
// for vendors who asked for one (usually with a ref tag so they can see the
// visits came from us). Keyed by plugin id.
export const VENDOR_LINKS: Record<string, { url: string; label: string }> = {
	boxd: { url: 'https://boxd.sh?ref=corsair', label: 'boxd.sh' },
};

export function vendorLink(id: string) {
	// Own keys only: an id like "constructor" must not find Object.prototype's.
	return Object.hasOwn(VENDOR_LINKS, id) ? VENDOR_LINKS[id] : undefined;
}
