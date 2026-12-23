import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const scalar = z.union([z.string(), z.number()]);
const identifier = z.union([z.string().min(1), z.number().int()]);
const segment = identifier.refine(
	(v) => !/^(?:\.|\.\.)$|[/\\\x00-\x1f\x7f]/.test(String(v)),
);
const header = z.string().regex(/^[\x20-\x7e]+$/);
const spotKey = z.looseObject({
	result: z.looseObject({
		api_key_name: z.string().nullish(),
		nonce: z.string().nullish(),
		nonce_window: z.string().nullish(),
		permissions: z.array(z.string()).nullish(),
		iban: z.string().nullish(),
		valid_until: z.string().nullish(),
		query_from: z.string().nullish(),
		query_to: z.string().nullish(),
		created_time: scalar.nullish(),
		modified_time: scalar.nullish(),
		ip_allowlist: z.array(z.string()).nullish(),
		last_used: z.string().nullish(),
		signing_alg: z.string().nullish(),
	}),
	error: z.array(z.string()).nullish(),
});
const futuresKey = z.looseObject({
	accountUid: scalar,
	iiban: z.union([z.string(), z.null()]).nullish(),
	createdAt: z.string().nullish(),
	permissions: z
		.looseObject({
			general: z.string().nullish(),
			transfer: z.string().nullish(),
		})
		.nullish(),
	allowedCidrBlock: z.union([z.string(), z.null()]).nullish(),
	allowedCidrBlocks: z.array(z.string()).nullish(),
});
export const krakenEndpointInputSchemas = {
	'markets.getServerTime': z.strictObject({}),
	'markets.getSystemStatus': z.strictObject({}),
	'markets.getMaintenanceSchedule': z.strictObject({}),
	'markets.getAssetInfo': z.strictObject({
		asset: z.string().min(1).optional(),
		aclass: z.enum(['currency', 'tokenized_asset']).optional(),
		assetVersion: z.number().int().optional(),
	}),
	'markets.getTradableAssetPairs': z.strictObject({
		assetVersion: z.number().int().optional(),
		pair: z.string().min(1).optional(),
		aclass_base: z.enum(['currency', 'tokenized_asset']).optional(),
		info: z.enum(['info', 'leverage', 'fees', 'margin']).optional(),
		country_code: z.string().min(1).optional(),
		execution_venue: z.enum(['international', 'bitnomial_exchange']).optional(),
	}),
	'markets.getTickerInformation': z.strictObject({
		pair: z.string().min(1).optional(),
		assetVersion: z.number().int().optional(),
		asset_class: z.enum(['tokenized_asset', 'forex']).optional(),
	}),
	'markets.getOHLCData': z.strictObject({
		pair: z.string().min(1),
		assetVersion: z.number().int().optional(),
		interval: z.number().int().optional(),
		since: z.number().int().optional(),
		asset_class: z.enum(['tokenized_asset', 'synthetic_pair']).optional(),
	}),
	'markets.getOrderBook': z.strictObject({
		pair: z.string().min(1),
		assetVersion: z.number().int().optional(),
		count: z.number().int().optional(),
		asset_class: z.enum(['tokenized_asset']).optional(),
	}),
	'markets.getLevel3OrderBook': z.strictObject({
		pair: z.string().min(1),
		depth: z.number().int().optional(),
	}),
	'markets.getGroupedOrderBook': z.strictObject({
		pair: z.string().min(1),
		depth: z.number().int().optional(),
		grouping: z.number().int().optional(),
	}),
	'markets.getRecentTrades': z.strictObject({
		pair: z.string().min(1),
		assetVersion: z.number().int().optional(),
		since: z.string().min(1).optional(),
		count: z.number().int().optional(),
		asset_class: z.enum(['tokenized_asset']).optional(),
	}),
	'markets.getRecentSpreads': z.strictObject({
		pair: z.string().min(1),
		assetVersion: z.number().int().optional(),
		since: z.number().int().optional(),
		asset_class: z.enum(['tokenized_asset']).optional(),
	}),
	'account.getAccountBalance': z.strictObject({
		account_id: identifier.optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
		assetVersion: z.number().int().optional(),
	}),
	'account.getExtendedBalance': z.strictObject({
		account_id: identifier.optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getCreditLines': z.strictObject({
		account_id: identifier.optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getTradeBalance': z.strictObject({
		account_id: identifier.optional(),
		asset: z.string().min(1).optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getOpenOrders': z.strictObject({
		account_id: identifier.optional(),
		trades: z.boolean().optional(),
		userref: z.number().int().optional(),
		cl_ord_id: identifier.optional(),
		aclass: z.string().min(1).optional(),
		consolidate_taker: z.boolean().optional(),
		with_cursor: z.boolean().optional(),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getClosedOrders': z.strictObject({
		account_id: identifier.optional(),
		trades: z.boolean().optional(),
		userref: z.number().int().optional(),
		cl_ord_id: identifier.optional(),
		start: z.number().int().optional(),
		end: z.number().int().optional(),
		ofs: z.number().int().optional(),
		with_cursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
		closetime: z.enum(['open', 'close', 'both']).optional(),
		consolidate_taker: z.boolean().optional(),
		without_count: z.boolean().optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getOrdersInfo': z.strictObject({
		account_id: identifier.optional(),
		trades: z.boolean().optional(),
		userref: z.number().int().optional(),
		txid: identifier,
		cl_ord_id: identifier.optional(),
		consolidate_taker: z.boolean().optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getOrderAmends': z.strictObject({
		account_id: identifier.optional(),
		order_id: identifier,
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getTradeHistory': z.strictObject({
		account_id: identifier.optional(),
		type: z
			.enum([
				'all',
				'any position',
				'closed position',
				'closing position',
				'no position',
			])
			.optional(),
		trades: z.boolean().optional(),
		start: z.number().int().optional(),
		end: z.number().int().optional(),
		ofs: z.number().int().optional(),
		without_count: z.boolean().optional(),
		consolidate_taker: z.boolean().optional(),
		ledgers: z.boolean().optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
		aclass: z
			.enum([
				'forex',
				'equity_pair',
				'futures_contract',
				'synthetic_pair',
				'external_pair',
			])
			.optional(),
		pair: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		with_cursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'account.getTradesInfo': z.strictObject({
		account_id: identifier.optional(),
		txid: identifier,
		trades: z.boolean().optional(),
		ledgers: z.boolean().optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getOpenPositions': z.strictObject({
		account_id: identifier.optional(),
		txid: identifier.optional(),
		docalcs: z.boolean().optional(),
		consolidation: z.enum(['market']).optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getLedgers': z.strictObject({
		account_id: identifier.optional(),
		asset: z
			.union([
				z.string().min(1),
				z.array(
					z.strictObject({
						asset: z.string().min(1),
						aclass: z.enum([
							'currency',
							'forex',
							'equity',
							'equity_pair',
							'nft',
							'derivatives',
							'tokenized_asset',
							'futures_contract',
						]),
					}),
				),
			])
			.optional(),
		aclass: z.string().min(1).optional(),
		type: z.string().min(1).optional(),
		start: z.number().int().optional(),
		end: z.number().int().optional(),
		ofs: z.number().int().optional(),
		with_cursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
		without_count: z.boolean().optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
		refids: z
			.array(
				z.strictObject({ type: z.enum(['trade', 'flexline']), id: identifier }),
			)
			.max(10)
			.optional(),
		quote: z
			.strictObject({ asset: z.string().min(1), aclass: z.enum(['currency']) })
			.optional(),
	}),
	'account.getLedgersInfo': z.strictObject({
		account_id: identifier.optional(),
		id: identifier,
		trades: z.boolean().optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'account.getTradeVolume': z.strictObject({
		pair: z
			.union([
				z.string().min(1),
				z.array(
					z.strictObject({
						asset: z.string().min(1),
						aclass: z.enum([
							'currency',
							'forex',
							'equity',
							'equity_pair',
							'nft',
							'derivatives',
							'tokenized_asset',
							'futures_contract',
						]),
					}),
				),
			])
			.optional(),
		'fee-info': z
			.union([z.string().min(1), z.boolean(), z.number()])
			.optional(),
		fee_schedule: z.boolean().optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
	}),
	'exports.addExport': z.strictObject({
		report: z.enum(['trades', 'ledgers']),
		format: z.enum(['CSV', 'TSV']).optional(),
		description: z.string().min(1),
		fields: z.string().min(1).optional(),
		starttm: z.number().int().optional(),
		endtm: z.number().int().optional(),
	}),
	'exports.exportStatus': z.strictObject({
		report: z.enum(['trades', 'ledgers']),
	}),
	'exports.retrieveExport': z.strictObject({
		id: identifier,
		packaging: z.enum(['zip', 'none']).optional(),
	}),
	'exports.removeExport': z.strictObject({
		id: identifier,
		type: z.enum(['cancel', 'delete']),
	}),
	'access.checkSpotKey': z.strictObject({}),
	'account.listWalletAccounts': z.strictObject({}),
	'orders.addOrder': z.strictObject({
		userref: z.number().int().optional(),
		cl_ord_id: identifier.optional(),
		ordertype: z.enum([
			'market',
			'limit',
			'iceberg',
			'stop-loss',
			'take-profit',
			'stop-loss-limit',
			'take-profit-limit',
			'trailing-stop',
			'trailing-stop-limit',
			'settle-position',
		]),
		type: z.enum(['buy', 'sell']),
		volume: z.string().min(1),
		displayvol: z.string().min(1).optional(),
		pair: z.string().min(1),
		asset_class: z.enum(['tokenized_asset']).optional(),
		price: z.string().min(1).optional(),
		price2: z.string().min(1).optional(),
		trigger: z.enum(['index', 'last']).optional(),
		leverage: z.string().min(1).optional(),
		reduce_only: z.boolean().optional(),
		stptype: z
			.enum(['cancel-newest', 'cancel-oldest', 'cancel-both'])
			.optional(),
		oflags: z.string().min(1).optional(),
		timeinforce: z.enum(['GTC', 'IOC', 'GTD', 'FOK']).optional(),
		starttm: z.string().min(1).optional(),
		expiretm: z.string().min(1).optional(),
		deadline: z.string().min(1).optional(),
		validate: z.boolean().optional(),
		broker: z.string().min(1).optional(),
	}),
	'orders.amendOrder': z.strictObject({
		txid: identifier.optional(),
		cl_ord_id: identifier.optional(),
		order_qty: z.string().min(1).optional(),
		display_qty: z.string().min(1).optional(),
		limit_price: z.string().min(1).optional(),
		trigger_price: z.string().min(1).optional(),
		pair: z.string().min(1).optional(),
		post_only: z.boolean().optional(),
		deadline: z.string().min(1).optional(),
	}),
	'orders.cancelOrder': z.strictObject({
		txid: identifier.optional(),
		cl_ord_id: identifier.optional(),
	}),
	'orders.cancelAllOrders': z.strictObject({}),
	'orders.cancelAllOrdersAfter': z.strictObject({ timeout: z.number().int() }),
	'orders.addOrderBatch': z.strictObject({
		orders: z.array(
			z.strictObject({
				userref: z.number().int().optional(),
				cl_ord_id: identifier.optional(),
				ordertype: z.enum([
					'market',
					'limit',
					'iceberg',
					'stop-loss',
					'take-profit',
					'stop-loss-limit',
					'take-profit-limit',
					'trailing-stop',
					'trailing-stop-limit',
					'settle-position',
				]),
				type: z.enum(['buy', 'sell']),
				volume: z.string().min(1),
				displayvol: z.string().min(1).optional(),
				price: z.string().min(1).optional(),
				price2: z.string().min(1).optional(),
				trigger: z.enum(['index', 'last']).optional(),
				leverage: z.string().min(1).optional(),
				reduce_only: z.boolean().optional(),
				stptype: z
					.enum(['cancel-newest', 'cancel-oldest', 'cancel-both'])
					.optional(),
				oflags: z.string().min(1).optional(),
				timeinforce: z.enum(['GTC', 'IOC', 'GTD']).optional(),
				starttm: z.string().min(1).optional(),
				expiretm: z.string().min(1).optional(),
			}),
		),
		pair: z.string().min(1),
		asset_class: z.enum(['tokenized_asset']).optional(),
		deadline: z.string().min(1).optional(),
		validate: z.boolean().optional(),
		broker: z.string().min(1).optional(),
	}),
	'orders.cancelOrderBatch': z.strictObject({
		orders: z
			.array(
				z.union([identifier, z.strictObject({ txid: identifier.optional() })]),
			)
			.min(1)
			.max(50)
			.optional(),
		cl_ord_ids: z
			.array(
				z.union([
					identifier,
					z.strictObject({ cl_ord_id: identifier.optional() }),
				]),
			)
			.min(1)
			.max(50)
			.optional(),
	}),
	'orders.addGroup': z.strictObject({
		group_type: z.enum(['oco', 'oto', 'bracket']),
		primary_order: z
			.strictObject({
				ordertype: z.enum([
					'market',
					'limit',
					'iceberg',
					'stop-loss',
					'take-profit',
					'stop-loss-limit',
					'take-profit-limit',
					'trailing-stop',
					'trailing-stop-limit',
				]),
				type: z.enum(['buy', 'sell']),
				volume: z.string().min(1),
				pair: z.string().min(1),
				asset_class: z.enum(['tokenized_asset']).optional(),
				price: z.string().min(1).optional(),
				price2: z.string().min(1).optional(),
				trigger: z.enum(['last', 'index']).optional(),
				displayvol: z.string().min(1).optional(),
				cl_ord_id: identifier.optional(),
				leverage: z.string().min(1).optional(),
				reduce_only: z.boolean().optional(),
				oflags: z.string().min(1).optional(),
				timeinforce: z.enum(['GTC', 'GTD', 'FOK']).optional(),
				expiretm: z.string().min(1).optional(),
			})
			.optional(),
		orders: z.array(
			z.strictObject({
				ordertype: z.enum([
					'market',
					'limit',
					'iceberg',
					'stop-loss',
					'take-profit',
					'stop-loss-limit',
					'take-profit-limit',
					'trailing-stop',
					'trailing-stop-limit',
				]),
				type: z.enum(['buy', 'sell']),
				volume: z.string().min(1),
				pair: z.string().min(1),
				asset_class: z.enum(['tokenized_asset']).optional(),
				price: z.string().min(1).optional(),
				price2: z.string().min(1).optional(),
				trigger: z.enum(['last', 'index']).optional(),
				displayvol: z.string().min(1).optional(),
				cl_ord_id: identifier.optional(),
				leverage: z.string().min(1).optional(),
				reduce_only: z.boolean().optional(),
				oflags: z.string().min(1).optional(),
				timeinforce: z.enum(['GTC', 'GTD', 'FOK']).optional(),
				expiretm: z.string().min(1).optional(),
			}),
		),
		deadline: z.string().min(1).optional(),
	}),
	'orders.cancelGroup': z.strictObject({ group_id: identifier }),
	'strategies.addStrategy': z.strictObject({
		strategy_type: z.enum(['twap']),
		symbol: z.string().min(1),
		asset_class: z.enum(['forex']),
		validate: z.boolean().optional(),
		side: z.enum(['buy', 'sell']),
		volume: z.string().min(1),
		ordertype: z.enum(['market', 'limit']),
		price: z.string().min(1).optional(),
		starttm: z.string().min(1).optional(),
		expiretm: z.string().min(1),
	}),
	'strategies.cancelStrategy': z.strictObject({ strategy_id: identifier }),
	'strategies.getOpenStrategies': z.strictObject({
		strategy_type: z.enum(['twap']).optional(),
	}),
	'strategies.queryStrategies': z.strictObject({ strategy_ids: identifier }),
	'strategies.getClosedStrategies': z.strictObject({
		asset_class: z
			.enum(['forex', 'tokenized_asset', 'synthetic_pair'])
			.optional(),
		strategy_type: z.enum(['twap']).optional(),
		status: z.enum(['closed', 'expired', 'cancelled']).optional(),
		start: z.number().int().optional(),
		end: z.number().int().optional(),
		query_time_mode: z.enum(['open', 'close', 'both']).optional(),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'funding.calculateFees': z.strictObject({
		method_id: segment,
		amount: z.string().min(1),
		fee_included: z.boolean().optional(),
		withdrawal_fee_token: z.string().min(1).optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
		account_id: identifier.optional(),
	}),
	'funding.claimDepositAddress': z.strictObject({
		account_id: identifier.optional(),
		method_id: identifier,
	}),
	'funding.listAddresses': z.strictObject({
		scope: z
			.union([
				z.strictObject({ method_id: identifier.optional() }),
				z.strictObject({ network_id: identifier.optional() }),
				z.strictObject({ network_group_id: identifier.optional() }),
			])
			.optional(),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		account_id: identifier.optional(),
	}),
	'funding.createAddress': z.strictObject({
		account_id: identifier.optional(),
		scope: z.union([
			z.strictObject({ method_id: identifier.optional() }),
			z.strictObject({ network_id: identifier.optional() }),
			z.strictObject({ network_group_id: identifier.optional() }),
		]),
		address_details: z.strictObject({
			crypto: z
				.strictObject({
					address: z.string().min(1).optional(),
					tag: z.string().min(1).optional(),
					memo: z.string().min(1).optional(),
				})
				.optional(),
		}),
		name: z.string().min(1),
		description: z.string().min(1).optional(),
	}),
	'funding.listWithdrawals': z.strictObject({
		asset: z
			.strictObject({
				class: z.enum(['currency', 'tokenized_asset']),
				name: z.string().min(1).optional(),
			})
			.optional(),
		scope: z
			.union([
				z.strictObject({ method_id: identifier.optional() }),
				z.strictObject({ network_id: identifier.optional() }),
				z.strictObject({ network_group_id: identifier.optional() }),
			])
			.optional(),
		status: z.enum(['pending', 'success', 'failed']).optional(),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		start_time: z.string().min(1).optional(),
		end_time: z.string().min(1).optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
		account_id: identifier.optional(),
	}),
	'funding.createWithdrawal': z.strictObject({
		account_id: identifier.optional(),
		scope: z.union([
			z.strictObject({ method_id: identifier.optional() }),
			z.strictObject({ network_id: identifier.optional() }),
		]),
		address_id: identifier,
		amount: z.strictObject({
			asset_amount: z.strictObject({
				asset: z.strictObject({
					class: z.enum(['currency', 'tokenized_asset']),
					name: z.string().min(1),
				}),
				amount: z.string().min(1),
			}),
			rebase_multiplier: z.enum(['rebased', 'base']).optional(),
		}),
		fee: z
			.union([
				z.strictObject({
					current_fee: z
						.strictObject({
							max_fee: z
								.strictObject({
									asset_amount: z.strictObject({
										asset: z.strictObject({
											class: z.enum(['currency', 'tokenized_asset']),
											name: z.string().min(1),
										}),
										amount: z.string().min(1),
									}),
									rebase_multiplier: z.enum(['rebased', 'base']).optional(),
								})
								.optional(),
						})
						.optional(),
					fee_included: z.boolean().optional(),
				}),
				z.strictObject({
					quoted_fee: z
						.strictObject({
							token: z.string().min(1),
							rebase_multiplier: z.enum(['rebased', 'base']).optional(),
						})
						.optional(),
					fee_included: z.boolean().optional(),
				}),
			])
			.optional(),
		expected_address: z.string().min(1).optional(),
	}),
	'funding.updateAddress': z.strictObject({
		id: segment,
		account_id: identifier.optional(),
		name: z.string().min(1).optional(),
		description: z.string().min(1).optional(),
	}),
	'funding.deleteAddress': z.strictObject({
		id: segment,
		account_id: identifier.optional(),
	}),
	'funding.listAssets': z.strictObject({
		direction: segment,
		asset_class: z.enum(['currency', 'tokenized_asset']).optional(),
		account_id: identifier.optional(),
	}),
	'funding.listClaimedAddresses': z.strictObject({
		scope: z
			.union([
				z.strictObject({ method_id: identifier.optional() }),
				z.strictObject({ network_id: identifier.optional() }),
			])
			.optional(),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		asset: z
			.strictObject({
				class: z.enum(['currency', 'tokenized_asset']),
				name: z.string().min(1).optional(),
			})
			.optional(),
		account_id: identifier.optional(),
	}),
	'funding.listDepositLimits': z.strictObject({
		asset_class: segment,
		asset: segment,
		preferred_asset: z
			.strictObject({
				class: z.enum(['currency', 'tokenized_asset']).optional(),
				name: z.string().min(1),
			})
			.optional(),
		account_id: identifier.optional(),
	}),
	'funding.listDeposits': z.strictObject({
		asset: z
			.strictObject({
				class: z.enum(['currency', 'tokenized_asset']),
				name: z.string().min(1).optional(),
			})
			.optional(),
		scope: z
			.union([
				z.strictObject({ method_id: identifier.optional() }),
				z.strictObject({ network_id: identifier.optional() }),
				z.strictObject({ network_group_id: identifier.optional() }),
			])
			.optional(),
		status: z
			.union([
				z.strictObject({
					list: z
						.array(
							z.enum(['initial', 'pending', 'settled', 'success', 'failure']),
						)
						.optional(),
				}),
				z.strictObject({
					range: z
						.strictObject({
							start: z
								.enum(['initial', 'pending', 'settled', 'success', 'failure'])
								.optional(),
							end: z
								.enum(['initial', 'pending', 'settled', 'success', 'failure'])
								.optional(),
						})
						.optional(),
				}),
			])
			.optional(),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		start_time: z.string().min(1).optional(),
		end_time: z.string().min(1).optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
		account_id: identifier.optional(),
	}),
	'funding.listMethods': z.strictObject({
		direction: segment,
		asset: z
			.strictObject({
				class: z.enum(['currency', 'tokenized_asset']),
				name: z.string().min(1).optional(),
			})
			.optional(),
		rebase_multiplier: z.enum(['rebased', 'base']).optional(),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
		account_id: identifier.optional(),
	}),
	'funding.listNetworks': z.strictObject({ account_id: identifier.optional() }),
	'funding.listWithdrawalLimits': z.strictObject({
		asset_class: segment,
		asset: segment,
		preferred_asset: z
			.strictObject({
				class: z.enum(['currency', 'tokenized_asset']).optional(),
				name: z.string().min(1),
			})
			.optional(),
		account_id: identifier.optional(),
	}),
	'transfers.createAccountTransfer': z.strictObject({
		idempotencyKey: z.uuid().optional(),
		from: z.strictObject({
			account_id: identifier,
			wallet: z
				.strictObject({
					type: z.enum(['default', 'derivatives_multi_collateral']),
				})
				.nullable()
				.optional(),
		}),
		to: z.strictObject({
			account_id: identifier,
			wallet: z
				.strictObject({
					type: z.enum(['default', 'derivatives_multi_collateral']),
				})
				.nullable()
				.optional(),
		}),
		amount: z.strictObject({
			asset_amount: z.strictObject({
				asset: z.strictObject({
					class: z.string().min(1).optional(),
					name: z.string().min(1),
				}),
				amount: z.string().min(1),
			}),
			rebase_multiplier: z.enum(['rebased', 'base_tokens']).optional(),
		}),
		note: z.string().min(1).optional(),
	}),
	'subaccounts.createSubaccount': z.strictObject({
		username: z.string().min(1),
		email: z.string().min(1),
	}),
	'subaccounts.accountTransfer': z.strictObject({
		asset: z.string().min(1),
		asset_class: z.enum(['currency', 'tokenized_asset']).optional(),
		amount: z.string().min(1),
		from: z.string().min(1),
		to: z.string().min(1),
	}),
	'subaccounts.listAccountTransfers': z.strictObject({
		account_id: identifier.optional(),
		xAccountId: header.optional(),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'earn.allocateStrategy': z.strictObject({
		amount: z.string().min(1),
		strategy_id: identifier,
	}),
	'earn.deallocateStrategy': z.strictObject({
		amount: z.string().min(1),
		strategy_id: identifier,
	}),
	'earn.getAllocateStrategyStatus': z.strictObject({ strategy_id: identifier }),
	'earn.getDeallocateStrategyStatus': z.strictObject({
		strategy_id: identifier,
	}),
	'earn.listStrategies': z.strictObject({
		ascending: z.boolean().optional(),
		asset: z.string().min(1).optional(),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		lock_type: z
			.array(z.enum(['flex', 'bonded', 'timed', 'instant']))
			.optional(),
	}),
	'earn.listAllocations': z.strictObject({
		ascending: z.boolean().optional(),
		converted_asset: z.string().min(1).optional(),
		hide_zero_allocations: z.boolean().optional(),
	}),
	'transparency.getPreTrade': z.strictObject({ symbol: z.string().min(1) }),
	'transparency.getPostTrade': z.strictObject({
		symbol: z.string().min(1).optional(),
		from_ts: z.string().min(1).optional(),
		to_ts: z.string().min(1).optional(),
		count: z.number().int().optional(),
	}),
	'futuresMargin.getPnlCurrencyPreference': z.strictObject({}),
	'futuresMargin.setPnlCurrencyPreference': z.strictObject({
		symbol: z.string().min(1).optional(),
		pnlPreference: z.string().min(1),
	}),
	'futuresMargin.deletePnlCurrencyPreference': z.strictObject({
		symbol: z.string().min(1).optional(),
	}),
	'futuresMargin.getLeverageSetting': z.strictObject({}),
	'futuresMargin.setLeverageSetting': z.strictObject({
		symbol: z.string().min(1),
		maxLeverage: z.number().optional(),
		marginMode: z.enum(['isolated', 'cross']).optional(),
	}),
	'futuresSettings.getRfqAssignmentMaxLeverage': z.strictObject({}),
	'futuresSettings.updateRfqAssignmentMaxLeverage': z.strictObject({
		maxLeverage: z.number(),
	}),
	'futuresSettings.deleteRfqAssignmentMaxLeverage': z.strictObject({}),
	'futuresAccount.getAccounts': z.strictObject({}),
	'futuresOrders.sendBatchOrder': z.strictObject({
		algoId: header.optional(),
		processBefore: z.string().min(1).optional(),
		json: z.strictObject({
			batchOrder: z
				.array(
					z.union([
						z.strictObject({
							order: z.enum(['send']),
							order_tag: z.string().min(1),
							orderType: z.enum([
								'lmt',
								'post',
								'ioc',
								'mkt',
								'stp',
								'take_profit',
								'trailing_stop',
								'fok',
							]),
							symbol: z.string().min(1),
							side: z.enum(['buy', 'sell']),
							size: z.number(),
							limitPrice: z.number().optional(),
							stopPrice: z.number().optional(),
							cliOrdId: identifier.optional(),
							triggerSignal: z.enum(['mark', 'index', 'last']).optional(),
							reduceOnly: z.boolean().optional(),
							trailingStopMaxDeviation: z.number().optional(),
							trailingStopDeviationUnit: z
								.enum(['PERCENT', 'QUOTE_CURRENCY'])
								.optional(),
						}),
						z.strictObject({
							order: z.enum(['edit']),
							size: z.number().optional(),
							limitPrice: z.number().optional(),
							stopPrice: z.number().optional(),
							trailingStopMaxDeviation: z.number().optional(),
							trailingStopDeviationUnit: z
								.enum(['PERCENT', 'QUOTE_CURRENCY'])
								.optional(),
							qtyMode: z.enum(['ABSOLUTE', 'RELATIVE']).optional(),
							cliOrdId: z.union([identifier, z.null()]).optional(),
							order_id: identifier,
						}),
						z.strictObject({
							order_id: identifier.optional(),
							cliOrdId: identifier.optional(),
							order: z.enum(['cancel']),
						}),
					]),
				)
				.max(500),
		}),
		broker: z.string().min(1).optional(),
	}),
	'futuresOrders.cancelAllOrders': z.strictObject({
		algoId: header.optional(),
		symbol: z.string().min(1).optional(),
	}),
	'futuresOrders.cancelAllOrdersAfter': z.strictObject({
		algoId: header.optional(),
		timeout: z.number().optional(),
	}),
	'futuresOrders.cancelOrder': z.strictObject({
		algoId: header.optional(),
		processBefore: z.string().min(1).optional(),
		order_id: identifier.optional(),
		cliOrdId: identifier.optional(),
	}),
	'futuresOrders.editOrder': z.strictObject({
		algoId: header.optional(),
		processBefore: z.string().min(1).optional(),
		orderId: identifier.optional(),
		cliOrdId: identifier.optional(),
		size: z.number().optional(),
		limitPrice: z.number().optional(),
		stopPrice: z.number().optional(),
		trailingStopMaxDeviation: z.number().optional(),
		trailingStopDeviationUnit: z.enum(['PERCENT', 'QUOTE_CURRENCY']).optional(),
		qtyMode: z.enum(['ABSOLUTE', 'RELATIVE']).optional(),
	}),
	'futuresHistory.getFills': z.strictObject({
		lastFillTime: z.string().min(1).optional(),
	}),
	'futuresMarkets.getHistory': z.strictObject({
		symbol: z.string().min(1),
		lastTime: z.string().min(1).optional(),
		includeMTFData: z.boolean().optional(),
	}),
	'instruments.getInstruments': z.strictObject({
		contractType: z
			.array(
				z.enum([
					'futures_inverse',
					'futures_vanilla',
					'flexible_futures',
					'options',
					'all',
				]),
			)
			.optional(),
		expired: z.boolean().optional(),
	}),
	'instruments.getTradingInstruments': z.strictObject({
		contractType: z
			.array(
				z.enum([
					'futures_inverse',
					'futures_vanilla',
					'flexible_futures',
					'options',
					'all',
				]),
			)
			.optional(),
	}),
	'instruments.instrumentsStatus': z.strictObject({
		contractType: z
			.array(
				z.enum([
					'futures_inverse',
					'futures_vanilla',
					'flexible_futures',
					'options',
					'all',
				]),
			)
			.optional(),
	}),
	'instruments.instrumentStatus': z.strictObject({ symbol: segment }),
	'futuresAccount.getNotifications': z.strictObject({}),
	'futuresOrders.getOpenOrders': z.strictObject({}),
	'futuresAccount.getOpenPositions': z.strictObject({}),
	'futuresAccount.getUnwindQueue': z.strictObject({}),
	'futuresMarkets.getOrderbook': z.strictObject({ symbol: z.string().min(1) }),
	'futuresOrders.sendOrder': z.strictObject({
		algoId: header.optional(),
		processBefore: z.string().min(1).optional(),
		orderType: z.enum([
			'lmt',
			'post',
			'ioc',
			'mkt',
			'stp',
			'take_profit',
			'trailing_stop',
			'fok',
		]),
		symbol: z.string().min(1),
		side: z.enum(['buy', 'sell']),
		size: z.number(),
		limitPrice: z.number().optional(),
		stopPrice: z.number().optional(),
		cliOrdId: identifier.optional(),
		triggerSignal: z.enum(['mark', 'index', 'last']).optional(),
		reduceOnly: z.boolean().optional(),
		trailingStopMaxDeviation: z.number().optional(),
		trailingStopDeviationUnit: z.enum(['PERCENT', 'QUOTE_CURRENCY']).optional(),
		limitPriceOffsetValue: z.number().optional(),
		limitPriceOffsetUnit: z.enum(['QUOTE_CURRENCY', 'PERCENT']).optional(),
		broker: z.string().min(1).optional(),
	}),
	'futuresSubaccounts.getSubaccountTradingCapability': z.strictObject({
		subaccountUid: segment,
	}),
	'futuresSubaccounts.updateSubaccountTradingCapability': z.strictObject({
		subaccountUid: segment,
		tradingEnabled: z.boolean(),
	}),
	'futuresSubaccounts.listSubaccounts': z.strictObject({}),
	'futuresMarkets.getTickers': z.strictObject({
		contractType: z
			.array(
				z.enum([
					'futures_inverse',
					'futures_vanilla',
					'flexible_futures',
					'options',
					'all',
				]),
			)
			.optional(),
		symbol: z.array(z.string().min(1)).optional(),
	}),
	'futuresMarkets.getTicker': z.strictObject({ symbol: segment }),
	'futuresTransfers.transfer': z.strictObject({
		fromAccount: z.string().min(1),
		toAccount: z.string().min(1),
		unit: z.string().min(1),
		amount: z.number(),
	}),
	'futuresTransfers.subAccountTransfer': z.strictObject({
		fromUser: z.string().min(1),
		toUser: z.string().min(1),
		fromAccount: z.string().min(1),
		toAccount: z.string().min(1),
		unit: z.string().min(1),
		amount: z.string().min(1),
	}),
	'futuresTransfers.getTransferableAssets': z.strictObject({}),
	'assignments.getAssignmentProgramCurrent': z.strictObject({}),
	'assignments.addAssignmentProgram': z.strictObject({
		contractType: z.string().min(1),
		contract: z.string().min(1).optional(),
		maxSize: z.number().optional(),
		maxPosition: z.number().optional(),
		acceptLong: z.boolean(),
		acceptShort: z.boolean(),
		timeFrame: z.enum(['WEEKDAYS', 'WEEKEND', 'ALL']),
		enabled: z.boolean(),
		baseCurrency: z.string().min(1).optional(),
		quoteCurrency: z.string().min(1).optional(),
		cashAccountOpenPositionMaxNotional: z.number().optional(),
		minimumProfitabilityPerAssignmentLongBps: z.number().int().optional(),
		minimumProfitabilityPerAssignmentShortBps: z.number().int().optional(),
	}),
	'assignments.deleteAssignmentProgram': z.strictObject({ id: identifier }),
	'assignments.getAssignmentProgramHistory': z.strictObject({}),
	'futuresOrders.getOrderStatus': z.strictObject({
		orderIds: z.array(identifier).optional(),
		cliOrdIds: z.array(identifier).optional(),
	}),
	'futuresMarkets.historicalFundingRates': z.strictObject({
		symbol: z.string().min(1),
	}),
	'futuresSettings.getSelfTradeStrategy': z.strictObject({}),
	'futuresSettings.setSelfTradeStrategy': z.strictObject({
		strategy: z.enum([
			'REJECT_TAKER',
			'CANCEL_MAKER_SELF',
			'CANCEL_MAKER_CHILD',
			'CANCEL_MAKER_ANY',
		]),
	}),
	'futuresSettings.getOptionsMmGreekLimits': z.strictObject({}),
	'futuresSettings.setOptionsMmGreekLimits': z.strictObject({
		currency: z.string().min(1),
		deltaLimit: z.string().min(1).optional(),
		vegaLimit: z.string().min(1).optional(),
	}),
	'futuresSettings.deleteOptionsMmGreekLimits': z.strictObject({
		currency: z.string().min(1).optional(),
	}),
	'futuresAccount.getPortfolioMarginingParameters': z.strictObject({}),
	'futuresAccount.simulatePortfolio': z.strictObject({
		json: z.strictObject({
			positions: z
				.array(
					z.strictObject({
						instrument: z.string().min(1),
						size: z.number(),
						entryPrice: z.number(),
					}),
				)
				.max(500),
		}),
	}),
	'futuresAccount.simulateIv': z.strictObject({
		json: z.strictObject({
			options: z
				.array(
					z.strictObject({ instrument: z.string().min(1), price: z.number() }),
				)
				.max(500),
		}),
	}),
	'quotes.getOpenRfqs': z.strictObject({}),
	'quotes.getRfq': z.strictObject({ rfqUid: segment }),
	'quotes.getOpenRfqOffers': z.strictObject({}),
	'quotes.getClosedRfqOffers': z.strictObject({}),
	'quotes.placeRfqOffer': z.strictObject({
		rfqUid: segment,
		bid: z.string().min(1).optional(),
		ask: z.string().min(1).optional(),
		bidSide: z.string().min(1).optional(),
		askSide: z.string().min(1).optional(),
	}),
	'quotes.cancelRfqOffer': z.strictObject({
		rfqUid: segment,
		offerUid: identifier.optional(),
	}),
	'quotes.getOpenRfqsForAccount': z.strictObject({}),
	'quotes.createUserRfq': z.strictObject({
		json: z.strictObject({
			legs: z
				.array(
					z.strictObject({ tradeable: z.string().min(1), size: z.number() }),
				)
				.max(100),
			expiry: z.string().min(1).optional(),
		}),
	}),
	'quotes.cancelUserRfq': z.strictObject({ rfqUid: segment }),
	'quotes.acceptRfqOffer': z.strictObject({
		rfqUid: segment,
		bidAccepted: z.string().min(1).optional(),
		askAccepted: z.string().min(1).optional(),
	}),
	'marketHistory.getPublicExecutionEvents': z.strictObject({
		since: z.number().int().optional(),
		before: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
		continuation_token: z.string().min(1).optional(),
		count: z.number().int().optional(),
		tradeable: segment,
	}),
	'marketHistory.getPublicOrderEvents': z.strictObject({
		since: z.number().int().optional(),
		before: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
		continuation_token: z.string().min(1).optional(),
		count: z.number().int().optional(),
		tradeable: segment,
	}),
	'marketHistory.getPublicPriceEvents': z.strictObject({
		since: z.number().int().optional(),
		before: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
		continuation_token: z.string().min(1).optional(),
		count: z.number().int().optional(),
		tradeable: segment,
	}),
	'futuresHistory.getExecutionEvents': z.strictObject({
		since: z.number().int().optional(),
		before: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
		continuation_token: z.string().min(1).optional(),
		count: z.number().int().optional(),
		tradeable: z.string().min(1).optional(),
	}),
	'futuresHistory.getOrderEvents': z.strictObject({
		since: z.number().int().optional(),
		before: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
		continuation_token: z.string().min(1).optional(),
		count: z.number().int().optional(),
		tradeable: z.string().min(1).optional(),
		opened: z.boolean().optional(),
		closed: z.boolean().optional(),
	}),
	'futuresHistory.getRestTransactionEvents': z.strictObject({
		since: z.number().int().optional(),
		before: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
		continuation_token: z.string().min(1).optional(),
		count: z.number().int().optional(),
	}),
	'futuresHistory.getTriggerEvents': z.strictObject({
		since: z.number().int().optional(),
		before: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
		continuation_token: z.string().min(1).optional(),
		count: z.number().int().optional(),
		tradeable: z.string().min(1).optional(),
		opened: z.boolean().optional(),
		closed: z.boolean().optional(),
	}),
	'futuresHistory.getPositionEvents': z.strictObject({
		since: z.number().int().optional(),
		before: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
		continuation_token: z.string().min(1).optional(),
		count: z.number().int().optional(),
		opened: z.boolean().optional(),
		closed: z.boolean().optional(),
		increased: z.boolean().optional(),
		decreased: z.boolean().optional(),
		reversed: z.boolean().optional(),
		no_change: z.boolean().optional(),
		trades: z.boolean().optional(),
		funding_realization: z.boolean().optional(),
		settlement: z.boolean().optional(),
		tradeable: z.string().min(1).optional(),
	}),
	'futuresHistory.accountLog': z.strictObject({
		since: z.number().int().optional(),
		before: z.number().int().optional(),
		from: z.number().int().optional(),
		to: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
		info: z
			.array(
				z.enum([
					'deposit',
					'withdrawal',
					'futures partial liquidation',
					'futures assignment',
					'futures assignor',
					'futures assignee',
					'futures liquidation',
					'futures_unwind',
					'settlement',
					'futures trade',
					'admin transfer',
					'transfer',
					'subaccount transfer',
					'fee credit',
					'legacy',
					'transfers fee',
					'referral',
					'funding rate change',
					'revenue share',
					'cross-exchange transfer',
					'cross-exchange transfer failed',
					'spot trade',
					'spot fee credit',
					'margin trade',
					'margin position settlement',
					'conversion credit',
					'loan transfer',
					'conversion',
					'interest payment',
					'interest payment credit',
					'futures unwind bankrupt',
					'futures unwind counterparty',
					'kfee applied',
					'covered liquidation',
					'position transfer',
					'portfolio auctioning',
					'external custody delegation',
					'external custody undelegation',
					'external custody unbind',
					'futures tax withheld',
					'futures tax refund',
					'tax conversion',
					'options trade',
					'hedging trade',
					'rfq',
					'funding rate payment - cash dividend',
					'funding rate payment - spin off',
					'funding rate payment - rights distribution',
					'funding rate payment - cashflow',
				]),
			)
			.optional(),
		count: z.number().int().optional(),
		conversion_details: z.boolean().optional(),
	}),
	'futuresHistory.accountLogCsv': z.strictObject({
		conversion_details: z.boolean().optional(),
	}),
	'charts.tickTypes': z.strictObject({}),
	'analytics.liquidityPoolStats': z.strictObject({
		since: z.number().int(),
		interval: z.number().int(),
		to: z.number().int().optional(),
	}),
	'analytics.marketAnalytics': z.strictObject({
		symbol: segment,
		analytics_type: segment,
		since: z.number().int(),
		interval: z.number().int(),
		to: z.number().int().optional(),
	}),
	'charts.symbols': z.strictObject({ tick_type: segment }),
	'charts.resolutions': z.strictObject({ tick_type: segment, symbol: segment }),
	'charts.candles': z.strictObject({
		tick_type: segment,
		symbol: segment,
		resolution: segment,
		from: z.number().optional(),
		to: z.number().optional(),
		count: z.number().int().optional(),
	}),
	'access.checkFuturesKey': z.strictObject({}),
	'access.check': z.strictObject({}),
};
// Kraken documents exactly this envelope for Spot accounts with no activity.
// Key checks, public reads and results with an unexpected shape must still fail.
const noActivity = z.strictObject({
	error: z.tuple([]),
	result: z.never().optional(),
});
export const krakenEndpointOutputSchemas = {
	'markets.getServerTime': z.looseObject({
		result: z.looseObject({
			unixtime: scalar.nullish(),
			rfc1123: z.string().nullish(),
		}),
		error: z.array(z.string()).nullish(),
	}),
	'markets.getSystemStatus': z.looseObject({
		result: z.looseObject({
			status: z.string().nullish(),
			timestamp: scalar.nullish(),
			upcoming_maintenance: z.array(z.json()).nullish(),
			emergency: z.array(z.json()).nullish(),
		}),
		error: z.array(z.string()).nullish(),
	}),
	'markets.getMaintenanceSchedule': z.looseObject({
		result: z.looseObject({ events: z.array(z.json()).nullish() }),
		error: z.array(z.string()).nullish(),
	}),
	'markets.getAssetInfo': z.looseObject({
		result: z.record(
			z.string(),
			z.looseObject({
				aclass: z.string().nullish(),
				altname: z.string().nullish(),
				decimals: scalar.nullish(),
				display_decimals: scalar.nullish(),
				collateral_value: scalar.nullish(),
				status: z.string().nullish(),
				margin_rate: scalar.nullish(),
			}),
		),
		error: z.array(z.string()).nullish(),
	}),
	'markets.getTradableAssetPairs': z.looseObject({
		result: z.record(
			z.string(),
			z.looseObject({
				altname: z.string().nullish(),
				wsname: z.string().nullish(),
				aclass_base: z.string().nullish(),
				base: z.string().nullish(),
				aclass_quote: z.string().nullish(),
				quote: z.string().nullish(),
				execution_venue: z.string().nullish(),
				lot: z.string().nullish(),
				pair_decimals: scalar.nullish(),
				cost_decimals: scalar.nullish(),
				lot_decimals: scalar.nullish(),
				lot_multiplier: scalar.nullish(),
				leverage_buy: z.array(z.json()).nullish(),
				leverage_sell: z.array(z.json()).nullish(),
				fees: z.array(z.json()).nullish(),
				fees_maker: z.array(z.json()).nullish(),
				fee_volume_currency: scalar.nullish(),
				margin_call: scalar.nullish(),
				margin_stop: scalar.nullish(),
				ordermin: z.string().nullish(),
				costmin: z.string().nullish(),
				tick_size: scalar.nullish(),
				status: z.string().nullish(),
				long_position_limit: scalar.nullish(),
				short_position_limit: scalar.nullish(),
			}),
		),
		error: z.array(z.string()).nullish(),
	}),
	'markets.getTickerInformation': z.looseObject({
		result: z.record(
			z.string(),
			z.looseObject({
				a: z.array(z.json()).nullish(),
				b: z.array(z.json()).nullish(),
				c: z.array(z.json()).nullish(),
				v: z.array(z.json()).nullish(),
				p: z.array(z.json()).nullish(),
				t: z.array(z.json()).nullish(),
				l: z.array(z.json()).nullish(),
				h: z.array(z.json()).nullish(),
				o: z.string().nullish(),
			}),
		),
		error: z.array(z.string()).nullish(),
	}),
	'markets.getOHLCData': z.looseObject({
		result: z.looseObject({ last: scalar.nullish() }),
		error: z.array(z.string()).nullish(),
	}),
	'markets.getOrderBook': z.looseObject({
		result: z.record(
			z.string(),
			z.looseObject({
				asks: z.array(z.json()).nullish(),
				bids: z.array(z.json()).nullish(),
			}),
		),
		error: z.array(z.string()).nullish(),
	}),
	'markets.getLevel3OrderBook': z.union([
		z.looseObject({
			result: z.looseObject({
				pair: z.string().nullish(),
				bids: z
					.array(
						z.looseObject({
							price: z.json().nullish(),
							qty: z.json().nullish(),
							order_id: z.json().nullish(),
							timestamp: z.json().nullish(),
						}),
					)
					.nullish(),
				asks: z
					.array(
						z.looseObject({
							price: z.json().nullish(),
							qty: z.json().nullish(),
							order_id: z.json().nullish(),
							timestamp: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
			error: z.array(z.array(z.string())).nullish(),
		}),
		noActivity,
	]),
	'markets.getGroupedOrderBook': z.looseObject({
		result: z.looseObject({
			pair: z.string().nullish(),
			grouping: scalar.nullish(),
			bids: z
				.array(
					z.looseObject({ price: z.json().nullish(), qty: z.json().nullish() }),
				)
				.nullish(),
			asks: z
				.array(
					z.looseObject({ price: z.json().nullish(), qty: z.json().nullish() }),
				)
				.nullish(),
		}),
		error: z.array(z.array(z.string())).nullish(),
	}),
	'markets.getRecentTrades': z.looseObject({
		result: z.looseObject({ last: scalar.nullish() }),
		error: z.array(z.string()).nullish(),
	}),
	'markets.getRecentSpreads': z.looseObject({
		result: z.looseObject({ last: scalar.nullish() }),
		error: z.array(z.string()).nullish(),
	}),
	'account.getAccountBalance': z.union([
		z.looseObject({
			result: z.record(z.string(), z.string()),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getExtendedBalance': z.union([
		z.looseObject({
			result: z.record(
				z.string(),
				z.looseObject({
					balance: z.string().nullish(),
					credit: z.string().nullish(),
					credit_used: z.string().nullish(),
					hold_trade: z.string().nullish(),
				}),
			),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getCreditLines': z.union([
		z.looseObject({
			result: z.looseObject({
				asset_details: z
					.record(
						z.string(),
						z.looseObject({
							balance: z.json().nullish(),
							hold_trade: z.json().nullish(),
							credit: z.json().nullish(),
							credit_used: z.json().nullish(),
							collateral_value: z.json().nullish(),
							rollover_fees: z.json().nullish(),
							reserve_fees: z.json().nullish(),
						}),
					)
					.nullish(),
				limits_monitor: z
					.looseObject({
						total_credit_usd: z.string().nullish(),
						total_credit_used_usd: z.string().nullish(),
						total_collateral_value_usd: z.string().nullish(),
						equity_usd: z.string().nullish(),
						ongoing_balance: z.string().nullish(),
						debt_to_equity: z.string().nullish(),
					})
					.nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getTradeBalance': z.union([
		z.looseObject({
			result: z.looseObject({
				eb: z.string().nullish(),
				tb: z.string().nullish(),
				m: z.string().nullish(),
				n: z.string().nullish(),
				c: z.string().nullish(),
				v: z.string().nullish(),
				e: z.string().nullish(),
				mf: z.string().nullish(),
				mfo: z.string().nullish(),
				ml: z.string().nullish(),
				uv: z.string().nullish(),
				cl: z.string().nullish(),
				upl: z.string().nullish(),
				lmr: z.string().nullish(),
				lml: z.string().nullish(),
				lmr_by_product: z
					.looseObject({
						spot_margin: z.string().nullish(),
						credit_line: z.string().nullish(),
						flexline: z.string().nullish(),
						derivatives: z.string().nullish(),
					})
					.nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getOpenOrders': z.union([
		z.looseObject({
			result: z.looseObject({
				open: z.record(z.string(), z.json()).nullish(),
				cursor: z.looseObject({ next: z.string().nullish() }).nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getClosedOrders': z.union([
		z.looseObject({
			result: z.looseObject({
				closed: z.record(z.string(), z.json()).nullish(),
				count: scalar.nullish(),
				cursor: z.looseObject({ next: z.string().nullish() }).nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getOrdersInfo': z.union([
		z.looseObject({
			result: z.record(z.string(), z.json()),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getOrderAmends': z.union([
		z.looseObject({
			result: z.looseObject({
				count: scalar.nullish(),
				amends: z.array(z.json()).nullish(),
			}),
		}),
		noActivity,
	]),
	'account.getTradeHistory': z.union([
		z.looseObject({
			result: z.looseObject({
				count: scalar.nullish(),
				trades: z.record(z.string(), z.json()).nullish(),
				cursor: z.looseObject({ next: z.string().nullish() }).nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getTradesInfo': z.union([
		z.looseObject({
			result: z.record(
				z.string(),
				z.looseObject({
					ordertxid: scalar.nullish(),
					postxid: scalar.nullish(),
					pair: z.string().nullish(),
					time: scalar.nullish(),
					type: z.string().nullish(),
					ordertype: z.string().nullish(),
					price: scalar.nullish(),
					cost: z.string().nullish(),
					fee: z.string().nullish(),
					vol: z.string().nullish(),
					margin: z.string().nullish(),
					leverage: z.string().nullish(),
					misc: z.string().nullish(),
					ledgers: z.array(z.json()).nullish(),
					trade_id: scalar.nullish(),
					maker: z.boolean().nullish(),
					aclass: z.string().nullish(),
					ext_exec_id: scalar.nullish(),
					tradeordertype: z.string().nullish(),
					posstatus: z.string().nullish(),
					cprice: scalar.nullish(),
					ccost: z.string().nullish(),
					cfee: z.string().nullish(),
					cvol: z.string().nullish(),
					cmargin: z.string().nullish(),
					net: z.string().nullish(),
					trades: z.array(z.json()).nullish(),
				}),
			),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getOpenPositions': z.union([
		z.looseObject({
			result: z.union([z.record(z.string(), z.json()), z.array(z.json())]),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getLedgers': z.union([
		z.looseObject({
			result: z.looseObject({
				ledger: z.record(z.string(), z.json()).nullish(),
				count: scalar.nullish(),
				cursor: z.looseObject({ next: z.string().nullish() }).nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getLedgersInfo': z.union([
		z.looseObject({
			result: z.record(
				z.string(),
				z.looseObject({
					amount_token: scalar.nullish(),
					refid: scalar.nullish(),
					time: scalar.nullish(),
					type: z.string().nullish(),
					subtype: z.string().nullish(),
					aclass: z.string().nullish(),
					asset: z.string().nullish(),
					amount: scalar.nullish(),
					fee: z.string().nullish(),
					balance: z.string().nullish(),
				}),
			),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'account.getTradeVolume': z.union([
		z.looseObject({
			result: z.looseObject({
				currency: z.string().nullish(),
				asset_class: z.string().nullish(),
				volume: scalar.nullish(),
				inputs: z
					.looseObject({
						domain_spot_volume_30d: scalar.nullish(),
						domain_futures_volume_30d: scalar.nullish(),
						domain_assets_on_platform: z.string().nullish(),
					})
					.nullish(),
				fees: z.record(z.string(), z.json()).nullish(),
				fees_maker: z.record(z.string(), z.json()).nullish(),
				volume_subaccounts: z
					.array(
						z.looseObject({
							iiban: z.json().nullish(),
							volume: z.json().nullish(),
						}),
					)
					.nullish(),
				schedules: z
					.array(
						z.looseObject({
							pair: z.json().nullish(),
							class: z.json().nullish(),
							tiers: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'exports.addExport': z.union([
		z.looseObject({
			result: z.looseObject({ id: scalar.nullish() }).nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'exports.exportStatus': z.union([
		z.looseObject({
			result: z.array(
				z.looseObject({
					id: scalar.nullish(),
					descr: z.string().nullish(),
					format: z.string().nullish(),
					report: z.string().nullish(),
					subtype: z.string().nullish(),
					status: z.string().nullish(),
					error: z.string().nullish(),
					flags: z.string().nullish(),
					fields: z.string().nullish(),
					createdtm: z.string().nullish(),
					expiretm: z.string().nullish(),
					starttm: z.string().nullish(),
					completedtm: z.string().nullish(),
					datastarttm: z.string().nullish(),
					dataendtm: z.string().nullish(),
					aclass: z.string().nullish(),
					asset: z.string().nullish(),
					asset_classes: z.array(z.json()).nullish(),
					endtm: z.string().nullish(),
					delete: z.boolean().nullish(),
				}),
			),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'exports.retrieveExport': z.union([FileOutputSchema, noActivity]),
	'exports.removeExport': z.union([
		z.looseObject({
			result: z
				.looseObject({
					delete: z.boolean().nullish(),
					cancel: z.boolean().nullish(),
				})
				.nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'access.checkSpotKey': spotKey,
	'account.listWalletAccounts': z.union([
		z.looseObject({
			result: z.looseObject({
				accounts: z
					.array(
						z.looseObject({
							account_id: z.json().nullish(),
							flags: z.json().nullish(),
							status: z.json().nullish(),
							type: z.json().nullish(),
							name: z.json().nullish(),
						}),
					)
					.nullish(),
				cursor: z.looseObject({ next: z.string().nullish() }).nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'orders.addOrder': z.union([
		z.looseObject({
			result: z
				.looseObject({
					descr: z
						.looseObject({
							order: z.string().nullish(),
							close: z.string().nullish(),
						})
						.nullish(),
					txid: z.array(scalar).nullish(),
				})
				.nullish(),
			error: z.array(z.array(z.string())).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'orders.amendOrder': z.union([
		z.looseObject({
			result: z.looseObject({ amend_id: scalar.nullish() }).nullish(),
			error: z.array(z.array(z.string())).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'orders.cancelOrder': z.union([
		z.looseObject({
			result: z
				.looseObject({
					count: scalar.nullish(),
					pending: z.boolean().nullish(),
				})
				.nullish(),
			error: z.array(z.array(z.string())).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'orders.cancelAllOrders': z.union([
		z.looseObject({
			result: z
				.looseObject({
					count: scalar.nullish(),
					pending: z.boolean().nullish(),
				})
				.nullish(),
			error: z.array(z.array(z.string())).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'orders.cancelAllOrdersAfter': z.union([
		z.looseObject({
			result: z
				.looseObject({
					currentTime: scalar.nullish(),
					triggerTime: scalar.nullish(),
				})
				.nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'orders.addOrderBatch': z.union([
		z.looseObject({
			result: z
				.looseObject({
					orders: z
						.array(
							z.looseObject({
								descr: z.json().nullish(),
								error: z.json().nullish(),
								txid: z.json().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			error: z.array(z.array(z.string())).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'orders.cancelOrderBatch': z.union([
		z.looseObject({
			result: z.looseObject({ count: scalar.nullish() }).nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'orders.addGroup': z.union([
		z.looseObject({
			result: z
				.looseObject({
					group_id: scalar.nullish(),
					order_ids: z.array(z.string()).nullish(),
				})
				.nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'orders.cancelGroup': z.union([
		z.looseObject({
			result: z
				.looseObject({ order_ids: z.array(z.string()).nullish() })
				.nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'strategies.addStrategy': z.union([
		z.looseObject({
			result: z.looseObject({ strategy_id: scalar.nullish() }).nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'strategies.cancelStrategy': z.union([
		z.looseObject({
			result: z.looseObject({ strategy_id: scalar.nullish() }).nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'strategies.getOpenStrategies': z.union([
		z.looseObject({
			result: z.looseObject({
				open: z
					.record(
						z.string(),
						z.looseObject({
							strategy_id: z.json().nullish(),
							status: z.json().nullish(),
							reason: z.json().nullish(),
							details: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'strategies.queryStrategies': z.union([
		z.looseObject({
			result: z.looseObject({
				strategies: z
					.record(
						z.string(),
						z.looseObject({
							strategy_id: z.json().nullish(),
							status: z.json().nullish(),
							reason: z.json().nullish(),
							details: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'strategies.getClosedStrategies': z.union([
		z.looseObject({
			result: z.looseObject({
				closed: z
					.array(
						z.looseObject({
							strategy_id: z.json().nullish(),
							status: z.json().nullish(),
							reason: z.json().nullish(),
							details: z.json().nullish(),
						}),
					)
					.nullish(),
				next_cursor: z.string().nullish(),
			}),
			error: z.array(z.string()).nullish(),
		}),
		noActivity,
	]),
	'funding.calculateFees': z.looseObject({
		fee: z
			.looseObject({
				asset: z
					.looseObject({
						class: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				amount: scalar.nullish(),
			})
			.nullish(),
		gross_amount: z
			.looseObject({
				asset: z
					.looseObject({
						class: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				amount: scalar.nullish(),
			})
			.nullish(),
		net_amount: z
			.looseObject({
				asset: z
					.looseObject({
						class: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				amount: scalar.nullish(),
			})
			.nullish(),
		fee_details: z
			.looseObject({
				base_fee: z
					.looseObject({
						asset: z
							.looseObject({
								class: z.json().nullish(),
								name: z.json().nullish(),
							})
							.nullish(),
						amount: scalar.nullish(),
					})
					.nullish(),
				fee_percentage: z.string().nullish(),
			})
			.nullish(),
		withdrawal_fee_token: z.string().nullish(),
	}),
	'funding.claimDepositAddress': z.union([
		z.looseObject({
			address_details: z
				.union([
					z.looseObject({
						crypto: z
							.looseObject({
								address: z.json().nullish(),
								tag: z.json().nullish(),
								memo: z.json().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({ fiat: z.json().nullish() }),
				])
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'funding.listAddresses': z.looseObject({
		addresses: z
			.array(
				z.looseObject({
					address_id: scalar.nullish(),
					scope: z.json().nullish(),
					address_details: z.json().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					modifier: z.string().nullish(),
					verified: z.boolean().nullish(),
				}),
			)
			.nullish(),
		next_cursor: z.string().nullish(),
	}),
	'funding.createAddress': z.union([
		z.looseObject({
			address_id: scalar.nullish(),
			verified: z.boolean().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'funding.listWithdrawals': z.looseObject({
		withdrawals: z
			.array(
				z.looseObject({
					withdrawal_id: scalar.nullish(),
					amount: z
						.looseObject({
							asset: z.json().nullish(),
							amount: z.json().nullish(),
						})
						.nullish(),
					fee: z
						.looseObject({
							asset: z.json().nullish(),
							amount: z.json().nullish(),
						})
						.nullish(),
					method_id: scalar.nullish(),
					status: z.string().nullish(),
					create_time: scalar.nullish(),
					address_id: scalar.nullish(),
					onchain_transaction: z.string().nullish(),
					utxo_vout: z.string().nullish(),
				}),
			)
			.nullish(),
		next_cursor: z.string().nullish(),
	}),
	'funding.createWithdrawal': z.union([
		z.looseObject({
			withdrawal_id: scalar.nullish(),
			net_amount: z
				.looseObject({
					asset_amount: z
						.looseObject({
							asset: z
								.looseObject({
									class: z.json().nullish(),
									name: z.json().nullish(),
								})
								.nullish(),
							amount: scalar.nullish(),
						})
						.nullish(),
					rebase_multiplier: z.string().nullish(),
				})
				.nullish(),
			gross_amount: z
				.looseObject({
					asset_amount: z
						.looseObject({
							asset: z
								.looseObject({
									class: z.json().nullish(),
									name: z.json().nullish(),
								})
								.nullish(),
							amount: scalar.nullish(),
						})
						.nullish(),
					rebase_multiplier: z.string().nullish(),
				})
				.nullish(),
			fee: z
				.looseObject({
					asset_amount: z
						.looseObject({
							asset: z
								.looseObject({
									class: z.json().nullish(),
									name: z.json().nullish(),
								})
								.nullish(),
							amount: scalar.nullish(),
						})
						.nullish(),
					rebase_multiplier: z.string().nullish(),
				})
				.nullish(),
			approval_request_id: scalar.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'funding.updateAddress': z.union([
		z.looseObject({ verified: z.boolean().nullish() }),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'funding.deleteAddress': z.union([
		z.looseObject({ result: z.boolean().nullish() }),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'funding.listAssets': z.looseObject({
		currency: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
		tokenized_asset: z
			.array(z.looseObject({ name: z.string().nullish() }))
			.nullish(),
	}),
	'funding.listClaimedAddresses': z.looseObject({
		addresses: z
			.array(
				z.looseObject({
					method_id: scalar.nullish(),
					id: scalar.nullish(),
					last_used: z.string().nullish(),
					expire_time: scalar.nullish(),
					address_details: z.json().nullish(),
				}),
			)
			.nullish(),
		next_cursor: z.string().nullish(),
	}),
	'funding.listDepositLimits': z.looseObject({
		deposit_limits: z
			.array(
				z.looseObject({
					method_id: scalar.nullish(),
					maximum_amount: z
						.looseObject({
							asset: z.json().nullish(),
							amount: z.json().nullish(),
						})
						.nullish(),
					limits: z.array(z.json()).nullish(),
				}),
			)
			.nullish(),
	}),
	'funding.listDeposits': z.looseObject({
		deposits: z
			.array(
				z.looseObject({
					deposit_id: scalar.nullish(),
					method_id: scalar.nullish(),
					network_id: scalar.nullish(),
					status: z.string().nullish(),
					amount: z
						.looseObject({
							asset: z.json().nullish(),
							amount: z.json().nullish(),
						})
						.nullish(),
					fee: z
						.looseObject({
							asset: z.json().nullish(),
							amount: z.json().nullish(),
						})
						.nullish(),
					create_time: scalar.nullish(),
					onchain_transaction: z.string().nullish(),
				}),
			)
			.nullish(),
		next_cursor: z.string().nullish(),
	}),
	'funding.listMethods': z.looseObject({
		methods: z
			.array(
				z.looseObject({
					deposit: z
						.looseObject({
							shares_addresses_with_method_id: z.json().nullish(),
							address_setup_fee: z.json().nullish(),
							address_generation: z.json().nullish(),
							allow_credit_cards: z.json().nullish(),
							exempted_withdrawal_hold: z.json().nullish(),
						})
						.nullish(),
					withdrawal: z.record(z.string(), z.json()).nullish(),
					asset: z
						.looseObject({
							class: z.json().nullish(),
							name: z.json().nullish(),
						})
						.nullish(),
					method_id: scalar.nullish(),
					method_name: z.string().nullish(),
					minimum_amount: scalar.nullish(),
					maximum_amount: scalar.nullish(),
					fees: z
						.looseObject({
							base: z.json().nullish(),
							percentage: z.json().nullish(),
							included: z.json().nullish(),
							min: z.json().nullish(),
							max: z.json().nullish(),
						})
						.nullish(),
					network: z
						.looseObject({
							network_id: z.json().nullish(),
							network_name: z.json().nullish(),
							contract_address: z.json().nullish(),
							on_chain_asset_symbol: z.json().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		next_cursor: z.string().nullish(),
	}),
	'funding.listNetworks': z.looseObject({
		network_groups: z
			.array(
				z.looseObject({
					network_group_id: scalar.nullish(),
					name: z.string().nullish(),
					network_ids: z.array(z.json()).nullish(),
				}),
			)
			.nullish(),
		networks: z
			.array(
				z.looseObject({
					network_id: scalar.nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'funding.listWithdrawalLimits': z.looseObject({
		available_balance: z
			.looseObject({
				asset: z
					.looseObject({
						class: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				amount: scalar.nullish(),
			})
			.nullish(),
		withdrawal_limits: z
			.array(
				z.looseObject({
					method_id: scalar.nullish(),
					maximum_amount: z
						.looseObject({
							asset: z.json().nullish(),
							amount: z.json().nullish(),
						})
						.nullish(),
					maximum_reason: z.string().nullish(),
					limits: z.array(z.json()).nullish(),
				}),
			)
			.nullish(),
	}),
	'transfers.createAccountTransfer': z.union([
		z.looseObject({
			transfer_id: scalar.nullish(),
			approval_request_id: scalar.nullish(),
			status: z.string().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'subaccounts.createSubaccount': z.union([
		z.looseObject({
			result: z.boolean().nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'subaccounts.accountTransfer': z.union([
		z.looseObject({
			result: z
				.looseObject({
					transfer_id: scalar.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			error: z.array(z.string()).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'subaccounts.listAccountTransfers': z.union([
		z.looseObject({
			error: z.array(z.string()).nullish(),
			result: z.looseObject({
				transfers: z
					.array(
						z.looseObject({
							transfer_id: z.json().nullish(),
							from: z.json().nullish(),
							to: z.json().nullish(),
							amount: z.json().nullish(),
							initiated_at: z.json().nullish(),
						}),
					)
					.nullish(),
				next_cursor: z.string().nullish(),
			}),
		}),
		noActivity,
	]),
	'earn.allocateStrategy': z.union([
		z.looseObject({
			error: z.array(z.string()).nullish(),
			result: z.boolean().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'earn.deallocateStrategy': z.union([
		z.looseObject({
			error: z.array(z.string()).nullish(),
			result: z.boolean().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'earn.getAllocateStrategyStatus': z.union([
		z.looseObject({
			error: z.array(z.string()).nullish(),
			result: z.looseObject({ pending: z.boolean().nullish() }),
		}),
		noActivity,
	]),
	'earn.getDeallocateStrategyStatus': z.union([
		z.looseObject({
			error: z.array(z.string()).nullish(),
			result: z.looseObject({ pending: z.boolean().nullish() }),
		}),
		noActivity,
	]),
	'earn.listStrategies': z.union([
		z.looseObject({
			error: z.array(z.string()).nullish(),
			result: z.looseObject({
				items: z.array(z.json()).nullish(),
				next_cursor: z.string().nullish(),
			}),
		}),
		noActivity,
	]),
	'earn.listAllocations': z.union([
		z.looseObject({
			error: z.array(z.string()).nullish(),
			result: z.looseObject({
				converted_asset: z.string().nullish(),
				items: z
					.array(
						z.looseObject({
							amount_allocated: z.json().nullish(),
							native_asset: z.json().nullish(),
							payout: z.json().nullish(),
							strategy_id: z.json().nullish(),
							total_rewarded: z.json().nullish(),
						}),
					)
					.nullish(),
				total_allocated: z.string().nullish(),
				total_rewarded: z.string().nullish(),
			}),
		}),
		noActivity,
	]),
	'transparency.getPreTrade': z.looseObject({
		result: z.looseObject({
			symbol: z.string().nullish(),
			description: z.string().nullish(),
			base_asset: z.string().nullish(),
			base_dti_code: z.string().nullish(),
			base_dti_short_name: z.string().nullish(),
			quote_dti_code: z.string().nullish(),
			quote_dti_short_name: z.string().nullish(),
			base_notation: z.string().nullish(),
			quote_asset: z.string().nullish(),
			quote_notation: z.string().nullish(),
			venue: z.string().nullish(),
			system: z.string().nullish(),
			bids: z
				.array(
					z.looseObject({
						side: z.json().nullish(),
						price: z.json().nullish(),
						qty: z.json().nullish(),
						count: z.json().nullish(),
						submission_ts: z.json().nullish(),
						publication_ts: z.json().nullish(),
					}),
				)
				.nullish(),
			asks: z
				.array(
					z.looseObject({
						side: z.json().nullish(),
						price: z.json().nullish(),
						qty: z.json().nullish(),
						count: z.json().nullish(),
						submission_ts: z.json().nullish(),
						publication_ts: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
		error: z.array(z.string()).nullish(),
	}),
	'transparency.getPostTrade': z.looseObject({
		result: z.looseObject({
			last_ts: z.string().nullish(),
			count: scalar.nullish(),
			trades: z.array(z.json()).nullish(),
		}),
		error: z.array(z.string()).nullish(),
	}),
	'futuresMargin.getPnlCurrencyPreference': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		accountWidePnlCurrency: z.string().nullish(),
		preferences: z
			.array(
				z.looseObject({
					symbol: z.json().nullish(),
					pnlCurrency: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresMargin.setPnlCurrencyPreference': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresMargin.deletePnlCurrencyPreference': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresMargin.getLeverageSetting': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		leveragePreferences: z
			.array(
				z.looseObject({
					symbol: z.json().nullish(),
					maxLeverage: z.json().nullish(),
					marginMode: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresMargin.setLeverageSetting': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresSettings.getRfqAssignmentMaxLeverage': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		maxLeverage: z.union([scalar, z.null()]).nullish(),
	}),
	'futuresSettings.updateRfqAssignmentMaxLeverage': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			maxLeverage: z.union([scalar, z.null()]).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresSettings.deleteRfqAssignmentMaxLeverage': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			maxLeverage: z.union([scalar, z.null()]).nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresAccount.getAccounts': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		accounts: z
			.looseObject({
				cash: z
					.looseObject({
						type: z.json().nullish(),
						balances: z.json().nullish(),
					})
					.nullish(),
				flex: z.json().nullish(),
			})
			.nullish(),
	}),
	'futuresOrders.sendBatchOrder': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			batchStatus: z
				.array(
					z.looseObject({
						cliOrdId: z.json().nullish(),
						dateTimeReceived: z.json().nullish(),
						orderEvents: z.json().nullish(),
						order_id: z.json().nullish(),
						order_tag: z.json().nullish(),
						status: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresOrders.cancelAllOrders': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			cancelStatus: z
				.looseObject({
					cancelOnly: z.string().nullish(),
					cancelledOrders: z.array(z.json()).nullish(),
					orderEvents: z.array(z.json()).nullish(),
					receivedTime: scalar.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresOrders.cancelAllOrdersAfter': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			status: z
				.looseObject({
					currentTime: scalar.nullish(),
					triggerTime: scalar.nullish(),
				})
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresOrders.cancelOrder': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			cancelStatus: z
				.looseObject({
					cliOrdId: z.union([z.json(), z.json()]).nullish(),
					orderEvents: z.array(z.json()).nullish(),
					order_id: scalar.nullish(),
					receivedTime: scalar.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresOrders.editOrder': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			editStatus: z
				.looseObject({
					orderId: z.union([z.json(), z.json()]).nullish(),
					cliOrdId: z.union([z.json(), z.json()]).nullish(),
					orderEvents: z.array(z.json()).nullish(),
					receivedTime: z.union([z.json(), z.json()]).nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresHistory.getFills': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		fills: z.array(z.json()).nullish(),
	}),
	'futuresMarkets.getHistory': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		history: z.array(z.json()).nullish(),
	}),
	'instruments.getInstruments': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		instruments: z.array(z.json()).nullish(),
	}),
	'instruments.getTradingInstruments': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		instruments: z.array(z.json()).nullish(),
	}),
	'instruments.instrumentsStatus': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		instrumentStatus: z
			.array(
				z.looseObject({
					tradeable: z.json().nullish(),
					experiencingDislocation: z.json().nullish(),
					priceDislocationDirection: z.json().nullish(),
					experiencingExtremeVolatility: z.json().nullish(),
					extremeVolatilityInitialMarginMultiplier: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'instruments.instrumentStatus': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		tradeable: z.string().nullish(),
		experiencingDislocation: z.boolean().nullish(),
		priceDislocationDirection: z.union([scalar, z.null()]).nullish(),
		experiencingExtremeVolatility: z.boolean().nullish(),
		extremeVolatilityInitialMarginMultiplier: scalar.nullish(),
	}),
	'futuresAccount.getNotifications': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		notifications: z
			.array(
				z.looseObject({
					effectiveTime: z.json().nullish(),
					note: z.json().nullish(),
					priority: z.json().nullish(),
					type: z.json().nullish(),
					expectedDowntimeMinutes: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresOrders.getOpenOrders': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		openOrders: z.array(z.json()).nullish(),
	}),
	'futuresAccount.getOpenPositions': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		openPositions: z.array(z.json()).nullish(),
	}),
	'futuresAccount.getUnwindQueue': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		queue: z
			.array(
				z.looseObject({
					symbol: z.json().nullish(),
					percentile: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresMarkets.getOrderbook': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		orderBook: z
			.looseObject({
				asks: z.array(z.json()).nullish(),
				bids: z.array(z.json()).nullish(),
			})
			.nullish(),
	}),
	'futuresOrders.sendOrder': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			sendStatus: z
				.looseObject({
					cliOrdId: scalar.nullish(),
					orderEvents: z.array(z.json()).nullish(),
					order_id: scalar.nullish(),
					receivedTime: scalar.nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresSubaccounts.getSubaccountTradingCapability': z.looseObject({
		tradingEnabled: z.boolean().nullish(),
	}),
	'futuresSubaccounts.updateSubaccountTradingCapability': z.union([
		z.looseObject({ tradingEnabled: z.boolean().nullish() }),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresSubaccounts.listSubaccounts': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		masterAccountUid: scalar.nullish(),
		subaccounts: z
			.array(
				z.looseObject({
					accountUid: z.json().nullish(),
					email: z.json().nullish(),
					fullName: z.json().nullish(),
					holdingAccounts: z.json().nullish(),
					futuresAccounts: z.json().nullish(),
					flexAccount: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresMarkets.getTickers': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		tickers: z.array(z.json()).nullish(),
	}),
	'futuresMarkets.getTicker': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		ticker: z
			.union([
				z.looseObject({
					symbol: z.string().nullish(),
					last: scalar.nullish(),
					lastTime: scalar.nullish(),
					lastSize: scalar.nullish(),
					tag: z.string().nullish(),
					pair: z.string().nullish(),
					markPrice: scalar.nullish(),
					bid: scalar.nullish(),
					bidSize: scalar.nullish(),
					ask: scalar.nullish(),
					askSize: scalar.nullish(),
					vol24h: scalar.nullish(),
					volumeQuote: scalar.nullish(),
					openInterest: scalar.nullish(),
					open24h: scalar.nullish(),
					high24h: scalar.nullish(),
					low24h: scalar.nullish(),
					extrinsicValue: scalar.nullish(),
					fundingRate: scalar.nullish(),
					fundingRatePrediction: scalar.nullish(),
					relativeFundingRate: scalar.nullish(),
					relativeFundingRatePrediction: scalar.nullish(),
					suspended: z.boolean().nullish(),
					indexPrice: scalar.nullish(),
					postOnly: z.boolean().nullish(),
					change24h: scalar.nullish(),
					greeks: z
						.looseObject({
							iv: z.json().nullish(),
							delta: z.json().nullish(),
							gamma: z.json().nullish(),
							vega: z.json().nullish(),
							theta: z.json().nullish(),
							rho: z.json().nullish(),
						})
						.nullish(),
					isUnderlyingMarketClosed: z.boolean().nullish(),
				}),
				z.looseObject({
					symbol: z.string().nullish(),
					last: scalar.nullish(),
					lastTime: scalar.nullish(),
				}),
			])
			.nullish(),
	}),
	'futuresTransfers.transfer': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresTransfers.subAccountTransfer': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresTransfers.getTransferableAssets': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		assets: z
			.array(
				z.looseObject({
					asset: z.json().nullish(),
					minSpotTransferAmount: z.json().nullish(),
					maxSpotTransferAmount: z.json().nullish(),
					allowMtfSpotTransfers: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'assignments.getAssignmentProgramCurrent': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		participants: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					participant: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'assignments.addAssignmentProgram': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			id: scalar.nullish(),
			participant: z
				.looseObject({
					contractType: z.string().nullish(),
					contract: z.union([z.json(), z.json()]).nullish(),
					maxSize: z.union([z.json(), z.json()]).nullish(),
					maxPosition: z.union([z.json(), z.json()]).nullish(),
					acceptLong: z.boolean().nullish(),
					acceptShort: z.boolean().nullish(),
					timeFrame: scalar.nullish(),
					enabled: z.boolean().nullish(),
					cashAccountOpenPositionMaxNotional: z
						.union([z.json(), z.json()])
						.nullish(),
					baseCurrency: z.union([z.json(), z.json()]).nullish(),
					quoteCurrency: z.union([z.json(), z.json()]).nullish(),
					minimumProfitabilityPerAssignmentLongBps: z
						.union([z.json(), z.json()])
						.nullish(),
					minimumProfitabilityPerAssignmentShortBps: z
						.union([z.json(), z.json()])
						.nullish(),
				})
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'assignments.deleteAssignmentProgram': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			id: scalar.nullish(),
			participant: z
				.looseObject({
					contractType: z.string().nullish(),
					contract: z.union([z.json(), z.json()]).nullish(),
					maxSize: z.union([z.json(), z.json()]).nullish(),
					maxPosition: z.union([z.json(), z.json()]).nullish(),
					acceptLong: z.boolean().nullish(),
					acceptShort: z.boolean().nullish(),
					timeFrame: scalar.nullish(),
					enabled: z.boolean().nullish(),
					cashAccountOpenPositionMaxNotional: z
						.union([z.json(), z.json()])
						.nullish(),
					baseCurrency: z.union([z.json(), z.json()]).nullish(),
					quoteCurrency: z.union([z.json(), z.json()]).nullish(),
					minimumProfitabilityPerAssignmentLongBps: z
						.union([z.json(), z.json()])
						.nullish(),
					minimumProfitabilityPerAssignmentShortBps: z
						.union([z.json(), z.json()])
						.nullish(),
				})
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'assignments.getAssignmentProgramHistory': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		participants: z
			.array(
				z.looseObject({
					deleted: z.json().nullish(),
					participant: z.json().nullish(),
					timestamp: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresOrders.getOrderStatus': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		orders: z
			.array(
				z.looseObject({
					order: z.json().nullish(),
					status: z.json().nullish(),
					updateReason: z.json().nullish(),
					error: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresMarkets.historicalFundingRates': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		rates: z
			.array(
				z.looseObject({
					fundingRate: scalar.nullish(),
					relativeFundingRate: scalar.nullish(),
					timestamp: scalar.nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresSettings.getSelfTradeStrategy': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		strategy: z.string().nullish(),
	}),
	'futuresSettings.setSelfTradeStrategy': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			strategy: z.string().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresSettings.getOptionsMmGreekLimits': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		limits: z
			.record(
				z.string(),
				z.looseObject({
					deltaLimit: z.json().nullish(),
					vegaLimit: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresSettings.setOptionsMmGreekLimits': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			limits: z
				.record(
					z.string(),
					z.looseObject({
						deltaLimit: z.json().nullish(),
						vegaLimit: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresSettings.deleteOptionsMmGreekLimits': z.union([
		z.looseObject({
			serverTime: scalar.nullish(),
			result: z.string().nullish(),
			limits: z
				.record(
					z.string(),
					z.looseObject({
						deltaLimit: z.json().nullish(),
						vegaLimit: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'futuresAccount.getPortfolioMarginingParameters': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		crossAssetNettingFactor: scalar.nullish(),
		extremePriceShockMultiplier: scalar.nullish(),
		volShockMultiplicationFactor: scalar.nullish(),
		volShockExponentFactor: scalar.nullish(),
		optionExpiryTimeShockHours: scalar.nullish(),
		optionsInitialMarginFactor: scalar.nullish(),
		totalOptionOrdersConsideredInInitialMarginCalc: scalar.nullish(),
		priceShockLevels: z.array(scalar).nullish(),
		optionsUserLimits: z
			.looseObject({
				maxNetPositionDelta: scalar.nullish(),
				limitsPerBaseCurrency: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		byAsset: z
			.record(
				z.string(),
				z.looseObject({
					extremePriceShockMultiplier: z.json().nullish(),
					volShockMultiplicationFactor: z.json().nullish(),
					volShockExponentFactor: z.json().nullish(),
					optionExpiryTimeShockHours: z.json().nullish(),
					priceShockLevels: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresAccount.simulatePortfolio': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		maintenanceMargin: scalar.nullish(),
		initialMargin: scalar.nullish(),
		pnl: scalar.nullish(),
		portfolioMarginBreakdown: z
			.looseObject({
				totalCrossAssetNettedMarketRisk: scalar.nullish(),
				totalMarketRisk: scalar.nullish(),
				totalScenarioPnls: z.json().nullish(),
				totalAbsoluteOptionPositionDeltaNotional: scalar.nullish(),
				netPortfolioDelta: scalar.nullish(),
				totalPremium: scalar.nullish(),
				isBuyOnly: z.boolean().nullish(),
				futuresMaintenanceMargin: scalar.nullish(),
			})
			.nullish(),
		greeks: z
			.record(
				z.string(),
				z.looseObject({
					iv: z.json().nullish(),
					delta: z.json().nullish(),
					gamma: z.json().nullish(),
					vega: z.json().nullish(),
					theta: z.json().nullish(),
					rho: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresAccount.simulateIv': z.looseObject({
		serverTime: scalar.nullish(),
		result: z.string().nullish(),
		options: z
			.array(
				z.looseObject({
					instrument: z.json().nullish(),
					price: z.json().nullish(),
					iv: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'quotes.getOpenRfqs': z.looseObject({
		rfqs: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					expiry: z.string().nullish(),
					markPrice: scalar.nullish(),
					legs: z.array(z.json()).nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		result: z.string().nullish(),
		serverTime: scalar.nullish(),
	}),
	'quotes.getRfq': z.looseObject({
		rfq: z
			.looseObject({
				uid: scalar.nullish(),
				expiry: z.string().nullish(),
				markPrice: scalar.nullish(),
				legs: z
					.array(
						z.looseObject({
							symbol: z.json().nullish(),
							size: z.json().nullish(),
							markPrice: z.json().nullish(),
						}),
					)
					.nullish(),
				status: z.string().nullish(),
			})
			.nullish(),
		result: z.string().nullish(),
		serverTime: scalar.nullish(),
	}),
	'quotes.getOpenRfqOffers': z.looseObject({
		offers: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					rfqUid: scalar.nullish(),
					placementDate: z.string().nullish(),
					lastUpdateDate: z.string().nullish(),
					bid: scalar.nullish(),
					ask: z.string().nullish(),
					bidSide: z.array(z.json()).nullish(),
					askSide: z.array(z.json()).nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		result: z.string().nullish(),
		serverTime: scalar.nullish(),
	}),
	'quotes.getClosedRfqOffers': z.looseObject({
		offers: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					rfqUid: scalar.nullish(),
					placementDate: z.string().nullish(),
					lastUpdateDate: z.string().nullish(),
					bid: scalar.nullish(),
					ask: z.string().nullish(),
					bidSide: z.array(z.json()).nullish(),
					askSide: z.array(z.json()).nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		result: z.string().nullish(),
		serverTime: scalar.nullish(),
	}),
	'quotes.placeRfqOffer': z.union([
		z.looseObject({
			offerUId: scalar.nullish(),
			result: z.string().nullish(),
			serverTime: scalar.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'quotes.cancelRfqOffer': z.union([
		z.looseObject({
			result: z.string().nullish(),
			serverTime: scalar.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'quotes.getOpenRfqsForAccount': z.looseObject({
		rfqs: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					expiry: z.string().nullish(),
					markPrice: scalar.nullish(),
					legs: z.array(z.json()).nullish(),
					bestBid: scalar.nullish(),
					bestAsk: scalar.nullish(),
					bidSide: z.array(z.json()).nullish(),
					askSide: z.array(z.json()).nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		result: z.string().nullish(),
		serverTime: scalar.nullish(),
	}),
	'quotes.createUserRfq': z.union([
		z.looseObject({
			rfqUid: scalar.nullish(),
			result: z.string().nullish(),
			serverTime: scalar.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'quotes.cancelUserRfq': z.union([
		z.looseObject({
			rfqUid: scalar.nullish(),
			result: z.string().nullish(),
			serverTime: scalar.nullish(),
			status: z.string().nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'quotes.acceptRfqOffer': z.union([
		z.looseObject({
			rfqUid: scalar.nullish(),
			result: z.string().nullish(),
			serverTime: scalar.nullish(),
		}),
		z.record(z.string(), z.json()),
		z.null(),
	]),
	'marketHistory.getPublicExecutionEvents': z.looseObject({
		len: scalar.nullish(),
		elements: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					timestamp: scalar.nullish(),
					event: z.looseObject({ Execution: z.json().nullish() }).nullish(),
				}),
			)
			.nullish(),
		continuationToken: z.string().nullish(),
	}),
	'marketHistory.getPublicOrderEvents': z.looseObject({
		len: scalar.nullish(),
		elements: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					timestamp: scalar.nullish(),
					event: z.json().nullish(),
				}),
			)
			.nullish(),
		continuationToken: z.string().nullish(),
	}),
	'marketHistory.getPublicPriceEvents': z.looseObject({
		len: scalar.nullish(),
		elements: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					timestamp: scalar.nullish(),
					event: z.looseObject({ price: z.json().nullish() }).nullish(),
				}),
			)
			.nullish(),
		continuationToken: z.string().nullish(),
	}),
	'futuresHistory.getExecutionEvents': z.looseObject({
		accountUid: scalar.nullish(),
		len: scalar.nullish(),
		elements: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					timestamp: scalar.nullish(),
					event: z.looseObject({ execution: z.json().nullish() }).nullish(),
				}),
			)
			.nullish(),
		continuationToken: z.string().nullish(),
	}),
	'futuresHistory.getOrderEvents': z.looseObject({
		accountUid: scalar.nullish(),
		len: scalar.nullish(),
		serverTime: scalar.nullish(),
		elements: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					timestamp: scalar.nullish(),
					event: z.json().nullish(),
				}),
			)
			.nullish(),
		continuationToken: z.string().nullish(),
	}),
	'futuresHistory.getRestTransactionEvents': z.looseObject({
		accountUid: scalar.nullish(),
		len: scalar.nullish(),
		continuationToken: z.string().nullish(),
		elements: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					timestamp: scalar.nullish(),
					event: z
						.looseObject({ RestTransaction: z.json().nullish() })
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresHistory.getTriggerEvents': z.looseObject({
		accountUid: scalar.nullish(),
		len: scalar.nullish(),
		serverTime: scalar.nullish(),
		elements: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					timestamp: scalar.nullish(),
					event: z.json().nullish(),
				}),
			)
			.nullish(),
		continuationToken: z.string().nullish(),
	}),
	'futuresHistory.getPositionEvents': z.looseObject({
		accountUid: scalar.nullish(),
		len: scalar.nullish(),
		serverTime: scalar.nullish(),
		elements: z
			.array(
				z.looseObject({
					uid: scalar.nullish(),
					timestamp: scalar.nullish(),
					event: z
						.looseObject({ PositionUpdate: z.json().nullish() })
						.nullish(),
				}),
			)
			.nullish(),
		continuationToken: z.string().nullish(),
	}),
	'futuresHistory.accountLog': z.looseObject({
		accountUid: scalar.nullish(),
		logs: z
			.array(
				z.looseObject({
					asset: z.string().nullish(),
					booking_uid: scalar.nullish(),
					collateral: z.union([z.json(), z.json()]).nullish(),
					contract: z.union([z.json(), z.json()]).nullish(),
					date: z.string().nullish(),
					execution: z.union([z.json(), z.json()]).nullish(),
					fee: z.union([z.json(), z.json()]).nullish(),
					funding_rate: z.union([z.json(), z.json()]).nullish(),
					id: scalar.nullish(),
					info: z.string().nullish(),
					margin_account: z.string().nullish(),
					mark_price: z.union([z.json(), z.json()]).nullish(),
					new_average_entry_price: z.union([z.json(), z.json()]).nullish(),
					new_balance: scalar.nullish(),
					old_average_entry_price: z.union([z.json(), z.json()]).nullish(),
					old_balance: scalar.nullish(),
					realized_funding: z.union([z.json(), z.json()]).nullish(),
					realized_pnl: z.union([z.json(), z.json()]).nullish(),
					trade_price: z.union([z.json(), z.json()]).nullish(),
					conversion_spread_percentage: z.union([z.json(), z.json()]).nullish(),
					liquidation_fee: z.union([z.json(), z.json()]).nullish(),
					exchange_rate: scalar.nullish(),
					conversion_fee: scalar.nullish(),
					exchange_rate_from: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'futuresHistory.accountLogCsv': FileOutputSchema,
	'charts.tickTypes': z.array(z.string()),
	'analytics.liquidityPoolStats': z.looseObject({
		result: z
			.looseObject({
				timestamp: z.array(scalar).nullish(),
				more: z.boolean().nullish(),
				data: z
					.union([
						z.array(z.json()),
						z.looseObject({
							longCount: z.json().nullish(),
							shortCount: z.json().nullish(),
							longPercent: z.json().nullish(),
							shortPercent: z.json().nullish(),
							ratio: z.json().nullish(),
						}),
						z.looseObject({ bid: z.json().nullish(), ask: z.json().nullish() }),
						z.looseObject({
							buyVolume: z.json().nullish(),
							sellVolume: z.json().nullish(),
							cvd: z.json().nullish(),
						}),
						z.looseObject({ top20Percent: z.json().nullish() }),
						z.looseObject({ usdValue: z.json().nullish() }),
						z.looseObject({ basis: z.json().nullish() }),
						z.looseObject({
							rate: z.json().nullish(),
							relativeRate: z.json().nullish(),
						}),
					])
					.nullish(),
			})
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					severity: z.string().nullish(),
					error_class: z.string().nullish(),
					type: z.string().nullish(),
					msg: z.string().nullish(),
					value: z.string().nullish(),
					field: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'analytics.marketAnalytics': z.looseObject({
		result: z
			.looseObject({
				timestamp: z.array(scalar).nullish(),
				more: z.boolean().nullish(),
				data: z
					.union([
						z.array(z.json()),
						z.looseObject({
							longCount: z.json().nullish(),
							shortCount: z.json().nullish(),
							longPercent: z.json().nullish(),
							shortPercent: z.json().nullish(),
							ratio: z.json().nullish(),
						}),
						z.looseObject({ bid: z.json().nullish(), ask: z.json().nullish() }),
						z.looseObject({
							buyVolume: z.json().nullish(),
							sellVolume: z.json().nullish(),
							cvd: z.json().nullish(),
						}),
						z.looseObject({ top20Percent: z.json().nullish() }),
						z.looseObject({ usdValue: z.json().nullish() }),
						z.looseObject({ basis: z.json().nullish() }),
						z.looseObject({
							rate: z.json().nullish(),
							relativeRate: z.json().nullish(),
						}),
					])
					.nullish(),
			})
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					severity: z.string().nullish(),
					error_class: z.string().nullish(),
					type: z.string().nullish(),
					msg: z.string().nullish(),
					value: z.string().nullish(),
					field: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'charts.symbols': z.array(z.string()),
	'charts.resolutions': z.array(z.string()),
	'charts.candles': z.looseObject({
		candles: z
			.array(
				z.looseObject({
					time: scalar.nullish(),
					high: z.string().nullish(),
					low: z.string().nullish(),
					open: z.string().nullish(),
					close: z.string().nullish(),
					volume: scalar.nullish(),
				}),
			)
			.nullish(),
		more_candles: z.boolean().nullish(),
	}),
	'access.checkFuturesKey': futuresKey,
	'access.check': z.union([spotKey, futuresKey]),
};
