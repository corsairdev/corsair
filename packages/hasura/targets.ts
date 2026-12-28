/** Variables with the keys of Hasura itself and of its databases. They should not leave the server. */
export const holdsKeys = (text: string) =>
	/HASURA_GRAPHQL_|DATABASE_URL/i.test(text);

/** Whether an address belongs to the cloud a server runs in, which hands out keys of the server there. */
export function inCloud(address: string) {
	// Where a variable leads is not known here.
	if (address.startsWith('{{')) return false;
	try {
		const { hostname } = new URL(address.replace(/\{\{\w+\}\}/g, 'x'));
		return /^(169\.254\.|\[fe[89ab]|\[::ffff:a9fe:|\[fd00:ec2:|metadata(\.google\.internal)?\.?$)/.test(
			hostname,
		);
	} catch {
		return true;
	}
}
