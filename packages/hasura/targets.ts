/** Variables with the keys of Hasura itself and of its databases. They should not leave the server. */
export const holdsKeys = (text: string) =>
	/HASURA_GRAPHQL_|DATABASE_URL/i.test(text);

/** The same for a text that only gets a variable where it says {{NAME}}. */
export const fillsKeys = (text: string) =>
	(text.match(/\{\{.*?\}\}/g) ?? []).some(holdsKeys);

/** Whether an address belongs to the cloud a server runs in, which hands out keys of the server there. */
export function inCloud(address: string) {
	// Where a variable leads is not known here. What follows it must not be able to become the host.
	if (address.startsWith('{{'))
		return !/^\{\{\w+\}\}(:\d+)?([/?#]|$)/.test(address);
	try {
		const { hostname } = new URL(address.replace(/\{\{\w+\}\}/g, 'x'));
		return /^(169\.254\.|\[fe[89ab]|\[::ffff:a9fe:|\[fd00:ec2:|metadata(\.google\.internal)?\.?$)/.test(
			hostname,
		);
	} catch {
		return true;
	}
}
