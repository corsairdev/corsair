// The folders Dolibarr itself has, so what is before them is where it is installed. Pages of add-ons
// are in the folder custom, which can also be a folder that Dolibarr is in, so that one is kept.
const PAGES =
	/\/(?:(?:accountancy|adherents|admin|api|asset|bookcal|bookmarks|categories|comm|commande|compta|contact|contrat|core|cron|delivery|don|ecm|eventorganization|expedition|expensereport|exports|fichinter|fourn|holiday|hrm|imports|install|intracommreport|knowledgemanagement|loan|margin|modulebuilder|mrp|opensurvey|partnership|product|projet|public|reception|recruitment|resource|salaries|societe|stripe|supplier_proposal|takepos|ticket|user|variants|webhook|website|workstation)\/.*)?[\w-]+\.php(?:\/.*)?$/;

/** Accepts the address as people copy it, and returns it without the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	const folder = url.pathname
		// The API explorer. What is before it is the installation, whatever its name.
		.replace(/\/api\/index\.php(?:\/.*)?$/, '')
		.replace(PAGES, '')
		.replace(/\/+$/, '')
		.replace(/\/api$/, '');
	return url.origin + folder;
}
