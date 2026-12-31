import { backups, jobs } from './backups';
import { create } from './create';
import { guests } from './guests';
import { account, nodes, rest, storages, tasks } from './nodes';
import type { Loose } from './shapes';
import type { Id, Tools } from './tools';
import type { Raw } from './transport';

const MADE = new Set<Id>([
	'vms.create',
	'vms.setCdrom',
	'vms.setCloudInit',
	'vms.getGuestInfo',
	'vms.runCommand',
	'vms.getCommandResult',
	'containers.create',
]);
const PLACES: Record<
	string,
	(id: Id, args: Loose, tools: Tools) => Promise<Raw>
> = { guests, vms: guests, backups, backupJobs: jobs, storages, nodes, tasks };

/** Runs one operation. The token's id is part of what it answers about itself. */
export function perform(
	id: Id,
	args: Loose,
	tools: Tools,
	name: string,
): Promise<Raw> {
	if (id === 'account.get') return account(name, tools);
	return (MADE.has(id) ? create : (PLACES[id.split('.')[0]!] ?? rest))(
		id,
		args,
		tools,
	);
}
