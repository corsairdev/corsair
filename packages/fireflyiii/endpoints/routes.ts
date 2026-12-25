import type { Route } from '../transport';

// https://docs.firefly-iii.org/
export const routes = {
	'charts.accounts': {
		method: 'GET',
		path: '/chart/account/overview',
		query: ['start', 'end', 'period', 'preselected'],
		riskLevel: 'read',
		description:
			'Follows the balance of accounts over a period, point by point.',
	},
	'charts.budgets': {
		method: 'GET',
		path: '/chart/budget/overview',
		query: ['start', 'end'],
		riskLevel: 'read',
		description:
			'Compares budgeted, spent and overspent per budget over a period.',
	},
	'charts.categories': {
		method: 'GET',
		path: '/chart/category/overview',
		query: ['start', 'end'],
		riskLevel: 'read',
		description: 'Compares spent and earned per category over a period.',
	},
	'accounts.listTransactions': {
		method: 'GET',
		path: '/accounts/{accountId}/transactions',
		query: ['page', 'limit', 'start', 'end', 'type'],
		riskLevel: 'read',
		description: 'Lists the transactions of one account.',
	},
	'accounts.listAttachments': {
		method: 'GET',
		path: '/accounts/{accountId}/attachments',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the files attached to an account.',
	},
	'accounts.listPiggyBanks': {
		method: 'GET',
		path: '/accounts/{accountId}/piggy-banks',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the piggy banks of one account.',
	},
	'accounts.list': {
		method: 'GET',
		path: '/accounts',
		query: ['type', 'date', 'page', 'limit'],
		riskLevel: 'read',
		description:
			'Lists accounts: asset, expense and revenue accounts and liabilities, with their balance.',
	},
	'accounts.create': {
		method: 'POST',
		path: '/accounts',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds an account.',
	},
	'accounts.get': {
		method: 'GET',
		path: '/accounts/{accountId}',
		query: ['date'],
		riskLevel: 'read',
		description: 'Reads one account with its balance on a day.',
	},
	'accounts.update': {
		method: 'PUT',
		path: '/accounts/{accountId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes an account. Fields left out stay. A new opening balance changes the balance of every day after it. A new name is refused while an active rule leaves the account out by its name, because that rule would then take it in.',
	},
	'accounts.delete': {
		method: 'DELETE',
		path: '/accounts/{accountId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an account for good, with ALL its transactions (every split of them, also what they say about other accounts), its recurring transactions, attachments and notes. Setting active to false with accounts.update keeps them.',
	},
	'attachments.list': {
		method: 'GET',
		path: '/attachments',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists attached files.',
	},
	'attachments.upload': {
		method: 'POST',
		path: '/attachments',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Attaches a file, such as a receipt, to a transaction split, account, bill, budget, category, piggy bank, tag or recurring transaction.',
	},
	'attachments.get': {
		method: 'GET',
		path: '/attachments/{attachmentId}',
		riskLevel: 'read',
		description: 'Reads what a file is attached to, its name, type and size.',
	},
	'attachments.update': {
		method: 'PUT',
		path: '/attachments/{attachmentId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, title or notes of an attached file. Fields left out stay.',
	},
	'attachments.delete': {
		method: 'DELETE',
		path: '/attachments/{attachmentId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an attached file for good.',
	},
	'attachments.download': {
		method: 'GET',
		path: '/attachments/{attachmentId}/download',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Downloads an attached file.',
	},
	'availableBudgets.list': {
		method: 'GET',
		path: '/available-budgets',
		query: ['start', 'end', 'page', 'limit'],
		riskLevel: 'read',
		description:
			'Lists how much there is to divide over the budgets, for each period.',
	},
	'bills.listRules': {
		method: 'GET',
		path: '/bills/{billId}/rules',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the rules that link transactions to a bill.',
	},
	'bills.listTransactions': {
		method: 'GET',
		path: '/bills/{billId}/transactions',
		query: ['page', 'limit', 'start', 'end', 'type'],
		riskLevel: 'read',
		description: 'Lists the transactions that paid a bill.',
	},
	'bills.list': {
		method: 'GET',
		path: '/bills',
		query: ['start', 'end', 'page', 'limit'],
		riskLevel: 'read',
		description:
			'Lists bills, called subscriptions in newer versions. With start and end, also when they are due and when they were paid.',
	},
	'bills.create': {
		method: 'POST',
		path: '/bills',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a bill you expect again and again, with the least and the most it costs. It pays nothing by itself.',
	},
	'bills.get': {
		method: 'GET',
		path: '/bills/{billId}',
		query: ['start', 'end'],
		riskLevel: 'read',
		description: 'Reads one bill.',
	},
	'bills.update': {
		method: 'PUT',
		path: '/bills/{billId}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Changes a bill. Fields left out stay.',
	},
	'bills.delete': {
		method: 'DELETE',
		path: '/bills/{billId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a bill with its notes and attachments. Its transactions stay and keep showing its name.',
	},
	'budgetLimits.listTransactions': {
		method: 'GET',
		path: '/budgets/{budgetId}/limits/{limitId}/transactions',
		query: ['page', 'limit', 'type'],
		riskLevel: 'read',
		description:
			'Lists the transactions of a budget in the period of one limit.',
	},
	'budgetLimits.listForBudget': {
		method: 'GET',
		path: '/budgets/{budgetId}/limits',
		query: ['start', 'end', 'page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the amounts set aside for one budget.',
	},
	'budgetLimits.create': {
		method: 'POST',
		path: '/budgets/{budgetId}/limits',
		body: 'json',
		riskLevel: 'write',
		description: 'Sets an amount aside for a budget in a period.',
	},
	'budgetLimits.get': {
		method: 'GET',
		path: '/budgets/{budgetId}/limits/{limitId}',
		riskLevel: 'read',
		description:
			'Reads one amount set aside for a budget, with what was spent.',
	},
	'budgetLimits.update': {
		method: 'PUT',
		path: '/budgets/{budgetId}/limits/{limitId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the amount, period, currency or notes of a budget limit. Fields left out stay.',
	},
	'budgetLimits.delete': {
		method: 'DELETE',
		path: '/budgets/{budgetId}/limits/{limitId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an amount set aside for a budget. The budget and its transactions stay.',
	},
	'budgetLimits.list': {
		method: 'GET',
		path: '/budget-limits',
		query: ['start', 'end', 'page', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the amounts set aside for all budgets in a period, with what was spent.',
	},
	'budgets.listTransactions': {
		method: 'GET',
		path: '/budgets/{budgetId}/transactions',
		query: ['page', 'limit', 'start', 'end', 'type'],
		riskLevel: 'read',
		description: 'Lists the transactions of a budget.',
	},
	'budgets.listTransactionsWithout': {
		method: 'GET',
		path: '/budgets/transactions-without-budget',
		query: ['page', 'limit', 'start', 'end'],
		riskLevel: 'read',
		description: 'Lists the withdrawals that have no budget.',
	},
	'budgets.list': {
		method: 'GET',
		path: '/budgets',
		query: ['start', 'end', 'page', 'limit'],
		riskLevel: 'read',
		description: 'Lists budgets. With start and end, also what was spent.',
	},
	'budgets.create': {
		method: 'POST',
		path: '/budgets',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a budget, and if you like an amount it gets by itself each period.',
	},
	'budgets.get': {
		method: 'GET',
		path: '/budgets/{budgetId}',
		query: ['start', 'end'],
		riskLevel: 'read',
		description: 'Reads one budget. With start and end, also what was spent.',
	},
	'budgets.update': {
		method: 'PUT',
		path: '/budgets/{budgetId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a budget. Fields left out stay. Rules that name the budget follow a new name, but one that leaves it out with prohibited then matches nothing.',
	},
	'budgets.delete': {
		method: 'DELETE',
		path: '/budgets/{budgetId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a budget with all its limits, notes and attachments. Its transactions stay, without a budget. Rules that name it stay and match nothing, and their set_budget does nothing.',
	},
	'categories.listTransactions': {
		method: 'GET',
		path: '/categories/{categoryId}/transactions',
		query: ['page', 'limit', 'start', 'end', 'type'],
		riskLevel: 'read',
		description: 'Lists the transactions of a category.',
	},
	'categories.list': {
		method: 'GET',
		path: '/categories',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists categories.',
	},
	'categories.create': {
		method: 'POST',
		path: '/categories',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a category.',
	},
	'categories.get': {
		method: 'GET',
		path: '/categories/{categoryId}',
		query: ['start', 'end'],
		riskLevel: 'read',
		description:
			'Reads one category. With start and end, also what was spent and earned.',
	},
	'categories.update': {
		method: 'PUT',
		path: '/categories/{categoryId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a category. Fields left out stay. Rules and recurring transactions that name it follow a new name. A new name is refused while an active rule leaves the category out, because that rule would then take it in.',
	},
	'categories.delete': {
		method: 'DELETE',
		path: '/categories/{categoryId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a category with its notes and attachments. Its transactions stay, without a category. A rule that sets it makes it again. Refused while an active rule leaves the category out, because that rule would then match far more.',
	},
	'exchangeRates.list': {
		method: 'GET',
		path: '/exchange-rates',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the exchange rates you have.',
	},
	'exchangeRates.get': {
		method: 'GET',
		path: '/exchange-rates/{rateId}',
		riskLevel: 'read',
		description: 'Reads one exchange rate.',
	},
	'exchangeRates.delete': {
		method: 'DELETE',
		path: '/exchange-rates/{rateId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one exchange rate, for one day.',
	},
	'exchangeRates.listForPair': {
		method: 'GET',
		path: '/exchange-rates/{from}/{to}',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the rates between two currencies.',
	},
	'exchangeRates.deleteForPair': {
		method: 'DELETE',
		path: '/exchange-rates/{from}/{to}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes ALL rates from one currency to another, of every day.',
	},
	'exchangeRates.setForDate': {
		method: 'POST',
		path: '/exchange-rates/by-date/{date}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets the rates from one currency to others on a day. Rates already there are replaced; on a server that runs on SQLite they stay beside the new ones, so delete them.',
	},
	'exchangeRates.setForPair': {
		method: 'POST',
		path: '/exchange-rates/by-currencies/{from}/{to}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets the rate between two currencies on one or more days. A rate already there for a day is replaced; on a server that runs on SQLite the old one stays beside it, so delete it.',
	},
	'linkTypes.list': {
		method: 'GET',
		path: '/link-types',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the kinds of link between transactions.',
	},
	'linkTypes.create': {
		method: 'POST',
		path: '/link-types',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a kind of link. Only the owner of the server may.',
	},
	'linkTypes.get': {
		method: 'GET',
		path: '/link-types/{linkTypeId}',
		riskLevel: 'read',
		description: 'Reads one kind of link.',
	},
	'linkTypes.update': {
		method: 'PUT',
		path: '/link-types/{linkTypeId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Renames a kind of link, for every user of the server. Only the owner may.',
	},
	'linkTypes.delete': {
		method: 'DELETE',
		path: '/link-types/{linkTypeId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a kind of link, for every user of the server, with every link of this kind. The transactions stay. Only the owner may.',
	},
	'transactionLinks.list': {
		method: 'GET',
		path: '/transaction-links',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description:
			'Lists links between transactions, such as a refund and what it refunds.',
	},
	'transactionLinks.create': {
		method: 'POST',
		path: '/transaction-links',
		body: 'json',
		riskLevel: 'write',
		description:
			'Links two transactions, such as a refund and what it refunds.',
	},
	'transactionLinks.get': {
		method: 'GET',
		path: '/transaction-links/{linkId}',
		riskLevel: 'read',
		description: 'Reads one link between transactions.',
	},
	'transactionLinks.update': {
		method: 'PUT',
		path: '/transaction-links/{linkId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the kind, the notes or the two sides of a link between transactions.',
	},
	'transactionLinks.delete': {
		method: 'DELETE',
		path: '/transaction-links/{linkId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a link between two transactions. The transactions stay.',
	},
	'groups.listPiggyBanks': {
		method: 'GET',
		path: '/object-groups/{groupId}/piggy-banks',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the piggy banks in a group.',
	},
	'groups.listBills': {
		method: 'GET',
		path: '/object-groups/{groupId}/bills',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the bills in a group.',
	},
	'groups.list': {
		method: 'GET',
		path: '/object-groups',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the groups that piggy banks, bills and accounts are sorted into.',
	},
	'groups.get': {
		method: 'GET',
		path: '/object-groups/{groupId}',
		riskLevel: 'read',
		description: 'Reads one group of piggy banks, bills and accounts.',
	},
	'groups.update': {
		method: 'PUT',
		path: '/object-groups/{groupId}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Renames or moves a group of piggy banks, bills and accounts.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/object-groups/{groupId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a group. The piggy banks, bills and accounts in it stay, without a group.',
	},
	'piggyBanks.listEvents': {
		method: 'GET',
		path: '/piggy-banks/{piggyBankId}/events',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists when money went into and out of a piggy bank.',
	},
	'piggyBanks.list': {
		method: 'GET',
		path: '/piggy-banks',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists piggy banks with their goal and what is in them.',
	},
	'piggyBanks.create': {
		method: 'POST',
		path: '/piggy-banks',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a piggy bank, to set money of one or more accounts aside for a goal.',
	},
	'piggyBanks.get': {
		method: 'GET',
		path: '/piggy-banks/{piggyBankId}',
		riskLevel: 'read',
		description:
			'Reads one piggy bank, with the amount saved from each account.',
	},
	'piggyBanks.update': {
		method: 'PUT',
		path: '/piggy-banks/{piggyBankId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, goal, dates or notes of a piggy bank. Fields left out stay. A goal below what is saved lowers the saved amount.',
	},
	'piggyBanks.setSaved': {
		method: 'PUT',
		path: '/piggy-banks/{piggyBankId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets how much of one account is saved in a piggy bank, to put money in or take it out. No money moves between accounts. Other accounts keep their amount.',
	},
	'piggyBanks.removeAccount': {
		method: 'PUT',
		path: '/piggy-banks/{piggyBankId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Unlinks an account from a piggy bank. What was saved from it is no longer counted. Other accounts keep their amount.',
	},
	'piggyBanks.delete': {
		method: 'DELETE',
		path: '/piggy-banks/{piggyBankId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a piggy bank with its history, notes and attachments. The money stays in the accounts.',
	},
	'recurrences.listTransactions': {
		method: 'GET',
		path: '/recurrences/{recurrenceId}/transactions',
		query: ['page', 'limit', 'start', 'end', 'type'],
		riskLevel: 'read',
		description:
			'Lists the transactions that a recurring transaction recorded.',
	},
	'recurrences.list': {
		method: 'GET',
		path: '/recurrences',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists recurring transactions, with their next dates.',
	},
	'recurrences.create': {
		method: 'POST',
		path: '/recurrences',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a transaction that the server records by itself on a schedule.',
	},
	'recurrences.get': {
		method: 'GET',
		path: '/recurrences/{recurrenceId}',
		riskLevel: 'read',
		description: 'Reads one recurring transaction, with its next dates.',
	},
	'recurrences.update': {
		method: 'PUT',
		path: '/recurrences/{recurrenceId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the title, notes, first date, end or rules of a recurring transaction, or pauses it with active false. Fields left out stay.',
	},
	'recurrences.setSchedule': {
		method: 'PUT',
		path: '/recurrences/{recurrenceId}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Replaces the schedule of a recurring transaction.',
	},
	'recurrences.updateTransaction': {
		method: 'PUT',
		path: '/recurrences/{recurrenceId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes what a recurring transaction records from now on, such as its amount or accounts. Fields left out stay, and so does what it recorded before. An account in another currency is refused.',
	},
	'recurrences.delete': {
		method: 'DELETE',
		path: '/recurrences/{recurrenceId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a recurring transaction. The transactions it recorded stay.',
	},
	'recurrences.trigger': {
		method: 'POST',
		path: '/recurrences/{recurrenceId}/trigger',
		query: ['date'],
		riskLevel: 'write',
		description:
			'Records a recurring transaction now for one of its dates, instead of waiting for the server to do it. It is booked on TODAY, not on that date: transactions.update sets another day. Gives the transactions made, none if the date is not one of its dates or is recorded already.',
	},
	'ruleGroups.listRules': {
		method: 'GET',
		path: '/rule-groups/{ruleGroupId}/rules',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the rules of a group in the order they run.',
	},
	'ruleGroups.test': {
		method: 'GET',
		path: '/rule-groups/{ruleGroupId}/test',
		query: ['start', 'end', 'accounts'],
		riskLevel: 'read',
		description:
			'Lists the transactions in a period that the rules of a group would change, without changing them.',
	},
	'ruleGroups.trigger': {
		method: 'POST',
		path: '/rule-groups/{ruleGroupId}/trigger',
		query: ['start', 'end', 'accounts'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs all active rules of a group on the transactions of a period. It changes them right away, reconciled ones too, and a rule can also delete them. Each rule runs on its own: stop_processing does not stop the next one here. Refused while a rule leaves out a category, tag or account that is not there. See them first with ruleGroups.test.',
	},
	'ruleGroups.list': {
		method: 'GET',
		path: '/rule-groups',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists rule groups in the order they run.',
	},
	'ruleGroups.create': {
		method: 'POST',
		path: '/rule-groups',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a rule group.',
	},
	'ruleGroups.get': {
		method: 'GET',
		path: '/rule-groups/{ruleGroupId}',
		riskLevel: 'read',
		description: 'Reads one rule group.',
	},
	'ruleGroups.update': {
		method: 'PUT',
		path: '/rule-groups/{ruleGroupId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a rule group. Fields left out stay. active false stops all its rules. Switching it on is refused while a rule in it leaves out a name that is gone.',
	},
	'ruleGroups.delete': {
		method: 'DELETE',
		path: '/rule-groups/{ruleGroupId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a rule group with every rule in it. What the rules did stays.',
	},
	'rules.test': {
		method: 'GET',
		path: '/rules/{ruleId}/test',
		query: ['start', 'end', 'accounts'],
		riskLevel: 'read',
		description:
			'Lists the transactions in a period that a rule would change, without changing them.',
	},
	'rules.trigger': {
		method: 'POST',
		path: '/rules/{ruleId}/trigger',
		query: ['start', 'end', 'accounts'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs a rule on the transactions of a period. It changes them right away, reconciled ones too, and with delete_transaction it deletes them. See them first with rules.test. Refused for a rule that is switched off, as the server would do nothing, and for one that leaves out a category, tag or account that is not there, as it would run on far more.',
	},
	'rules.list': {
		method: 'GET',
		path: '/rules',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists rules with their triggers and actions.',
	},
	'rules.create': {
		method: 'POST',
		path: '/rules',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a rule. While it is active, it changes every new or changed transaction that matches, and with delete_transaction it deletes them.',
	},
	'rules.get': {
		method: 'GET',
		path: '/rules/{ruleId}',
		riskLevel: 'read',
		description: 'Reads one rule.',
	},
	'rules.update': {
		method: 'PUT',
		path: '/rules/{ruleId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the title, group, order or moment of a rule, or stops it with active false. Its triggers and actions stay. Switching it on is refused while it leaves out a category, tag or account that is not there.',
	},
	'rules.setTriggers': {
		method: 'PUT',
		path: '/rules/{ruleId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replaces all triggers of a rule, so what it matches. Its actions stay.',
	},
	'rules.setActions': {
		method: 'PUT',
		path: '/rules/{ruleId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replaces all actions of a rule, so what it does. Its triggers stay.',
	},
	'rules.delete': {
		method: 'DELETE',
		path: '/rules/{ruleId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a rule. What it did stays.',
	},
	'tags.listTransactions': {
		method: 'GET',
		path: '/tags/{tagId}/transactions',
		query: ['page', 'limit', 'start', 'end', 'type'],
		riskLevel: 'read',
		description: 'Lists the transactions with a tag.',
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists tags.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a tag.',
	},
	'tags.get': {
		method: 'GET',
		path: '/tags/{tagId}',
		riskLevel: 'read',
		description: 'Reads one tag.',
	},
	'tags.update': {
		method: 'PUT',
		path: '/tags/{tagId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a tag. Fields left out stay. A new name shows on every transaction that has it, but rules keep the old one, and a rule that adds the tag makes the old one again. A new name is refused while an active rule leaves the tag out, because that rule would then take it in.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{tagId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a tag, and takes it off every transaction. The transactions stay. A rule that adds it makes it again. Refused while an active rule leaves the tag out, because that rule would then match far more.',
	},
	'currencies.list': {
		method: 'GET',
		path: '/currencies',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists currencies, and which are switched on.',
	},
	'currencies.create': {
		method: 'POST',
		path: '/currencies',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a currency.',
	},
	'currencies.enable': {
		method: 'POST',
		path: '/currencies/{code}/enable',
		riskLevel: 'write',
		description: 'Switches a currency on.',
	},
	'currencies.disable': {
		method: 'POST',
		path: '/currencies/{code}/disable',
		riskLevel: 'destructive',
		description: 'Switches off a currency that nothing uses.',
	},
	'currencies.setPrimary': {
		method: 'POST',
		path: '/currencies/{code}/primary',
		riskLevel: 'destructive',
		description:
			'Makes a currency the primary one. Totals and overviews then use it, and the server works out all converted amounts again.',
	},
	'currencies.get': {
		method: 'GET',
		path: '/currencies/{code}',
		riskLevel: 'read',
		description: 'Reads one currency.',
	},
	'currencies.update': {
		method: 'PUT',
		path: '/currencies/{code}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, code, symbol or decimals of a currency, for every user of the server. Only the owner may.',
	},
	'currencies.delete': {
		method: 'DELETE',
		path: '/currencies/{code}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a currency that nothing uses, for every user of the server. Only the owner may.',
	},
	'currencies.getPrimary': {
		method: 'GET',
		path: '/currencies/primary',
		riskLevel: 'read',
		description: 'Reads the primary currency.',
	},
	'transactions.listLinks': {
		method: 'GET',
		path: '/transaction-journals/{splitId}/links',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the links between a split and other transactions.',
	},
	'transactions.getBySplit': {
		method: 'GET',
		path: '/transaction-journals/{splitId}',
		riskLevel: 'read',
		description: 'Reads the transaction that a split belongs to.',
	},
	'transactions.deleteSplit': {
		method: 'DELETE',
		path: '/transaction-journals/{splitId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one split of a transaction for good, with its links and attachments. The balances of its accounts change.',
	},
	'transactions.listAttachments': {
		method: 'GET',
		path: '/transactions/{transactionId}/attachments',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the files attached to a transaction.',
	},
	'transactions.listPiggyBankEvents': {
		method: 'GET',
		path: '/transactions/{transactionId}/piggy-bank-events',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description:
			'Lists what a transaction put into or took out of piggy banks.',
	},
	'transactions.list': {
		method: 'GET',
		path: '/transactions',
		query: ['page', 'limit', 'start', 'end', 'type'],
		riskLevel: 'read',
		description:
			'Lists transactions, newest first, each with all its splits. total counts splits, not transactions.',
	},
	'transactions.create': {
		method: 'POST',
		path: '/transactions',
		body: 'json',
		riskLevel: 'write',
		description:
			'Records a withdrawal, deposit or transfer, in one or several splits. Unknown account names, categories and tags are created. Your rules run on it, and webhooks are sent, unless you switch that off.',
	},
	'transactions.get': {
		method: 'GET',
		path: '/transactions/{transactionId}',
		riskLevel: 'read',
		description: 'Reads one transaction with all its splits.',
	},
	'transactions.update': {
		method: 'PUT',
		path: '/transactions/{transactionId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes splits of a transaction, or its title. Splits you do not name stay as they are. All splits share your own account, so a new one has to be given for every split. Between two of your accounts in different currencies, amount and foreign_amount go together. Your rules run on it again, and can change more, unless apply_rules is false.',
	},
	'transactions.addSplit': {
		method: 'PUT',
		path: '/transactions/{transactionId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a split to a transaction, with the same account of your own. The other splits stay. Your rules run on the transaction again, and can change more, unless apply_rules is false.',
	},
	'transactions.delete': {
		method: 'DELETE',
		path: '/transactions/{transactionId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a transaction with all its splits, links and attachments for good. The balances of its accounts change.',
	},
	'accounts.search': {
		method: 'GET',
		path: '/search/accounts',
		query: ['query', 'field', 'type'],
		riskLevel: 'read',
		description: 'Finds accounts by name, IBAN or number.',
	},
	'transactions.search': {
		method: 'GET',
		path: '/search/transactions',
		query: ['query', 'page', 'limit'],
		riskLevel: 'read',
		description:
			'Searches transactions with words and operators such as category_is:Groceries amount_more:50 date_after:2027-01-01. total counts splits, not transactions.',
	},
	'transactions.count': {
		method: 'GET',
		path: '/search/transactions/count',
		query: [
			'external_identifier',
			'internal_reference',
			'notes',
			'description',
			'include_deleted',
		],
		riskLevel: 'read',
		description:
			'Counts the splits with this external id, internal reference, notes or description, to see whether something was imported before. Several values add up.',
	},
	'summary.get': {
		method: 'GET',
		path: '/summary/basic',
		query: ['start', 'end', 'currency_code'],
		riskLevel: 'read',
		description:
			'Sums up a period: earned, spent, balance, bills paid and unpaid, left to spend and net worth, for each currency.',
	},
	'server.getInfo': {
		method: 'GET',
		path: '/about',
		riskLevel: 'read',
		description: 'Reads the version of the Firefly III server.',
	},
	'server.getUser': {
		method: 'GET',
		path: '/about/user',
		riskLevel: 'read',
		description:
			'Reads whose access token this is, and whether they own the server.',
	},
	'webhooks.listMessages': {
		method: 'GET',
		path: '/webhooks/{webhookId}/messages',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the messages of a webhook, and whether they were sent.',
	},
	'webhooks.listAttempts': {
		method: 'GET',
		path: '/webhooks/{webhookId}/messages/{messageId}/attempts',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'Lists the failed attempts to send a message.',
	},
	'webhooks.submit': {
		method: 'POST',
		path: '/webhooks/{webhookId}/submit',
		riskLevel: 'destructive',
		description:
			'Sends up to three waiting messages of a webhook. One that failed is not sent again. sending is false when none was waiting. With true they go out right after the reply: webhooks.listMessages shows whether they arrived.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/webhooks',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description:
			'Lists webhooks. Secrets are left out, and addresses show only the server.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a webhook, which sends your transactions or budgets to an address outside Firefly III from now on.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/webhooks/{webhookId}',
		riskLevel: 'read',
		description:
			'Reads one webhook. The secret is left out, and the address shows only the server.',
	},
	'webhooks.update': {
		method: 'PUT',
		path: '/webhooks/{webhookId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a webhook, or stops it with active false. Fields left out stay.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{webhookId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a webhook with the record of its messages. The program behind it hears nothing any more.',
	},
	'insights.expenses': {
		method: 'GET',
		path: '/insight/expense/{by}',
		query: ['start', 'end', 'accounts'],
		riskLevel: 'read',
		description:
			'Adds up what was spent in a period, by expense account, asset account, bill, budget, category or tag.',
	},
	'insights.income': {
		method: 'GET',
		path: '/insight/income/{by}',
		query: ['start', 'end', 'accounts'],
		riskLevel: 'read',
		description:
			'Adds up what came in during a period, by revenue account, asset account, category or tag.',
	},
	'insights.transfers': {
		method: 'GET',
		path: '/insight/transfer/{by}',
		query: ['start', 'end', 'accounts'],
		riskLevel: 'read',
		description:
			'Adds up what was moved between your own accounts in a period, by account, category or tag.',
	},
	'exports.get': {
		method: 'GET',
		path: '/data/export/{kind}',
		query: ['start', 'end'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Exports transactions, accounts, budgets or other records as a CSV file.',
	},
} as const satisfies Record<string, Route>;
