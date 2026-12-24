import { FileInputSchema, FileOutputSchema } from 'corsair/http'; // https://developer.ui.com/llms.txt
import { z } from 'zod';

// Schemas follow the published JSON models. Open properties hold vendor extensions and customer-defined maps.
const pathId = z.union([
	z
		.string()
		.min(1)
		.refine((v) => !/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(v)),
	z.number().int(),
]);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const integerId = z.union([
	z.number().int(),
	z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
]);
const identifier = z.union([z.string(), z.number()]);
const stringId = identifier.transform(String);
export const unifiEndpointInputSchemas = {
	'site.listDevices': z.lazy(() =>
		z.strictObject({
			'hostIds[]': z.array(z.string()).optional(),
			time: z.string().optional(),
			pageSize: z.string().optional(),
			nextToken: z.string().optional(),
		}),
	),
	'site.listHosts': z.lazy(() =>
		z.strictObject({
			pageSize: z.string().optional(),
			nextToken: z.string().optional(),
		}),
	),
	'site.getHost': z.lazy(() => z.strictObject({ id: pathId })),
	'site.getIspMetrics': z.lazy(() =>
		z.strictObject({
			type: pathId,
			beginTimestamp: z.string().optional(),
			endTimestamp: z.string().optional(),
			duration: z.string().optional(),
		}),
	),
	'site.queryIspMetrics': z.lazy(() =>
		z.strictObject({
			type: pathId,
			body: z.strictObject({
				sites: z
					.array(
						z.strictObject({
							beginTimestamp: z.string().optional(),
							hostId: stringId,
							endTimestamp: z.string().optional(),
							siteId: stringId,
						}),
					)
					.optional(),
			}),
		}),
	),
	'site.listSdWanConfigs': z.lazy(() => z.strictObject({})),
	'site.getSdWanConfig': z.lazy(() => z.strictObject({ id: pathId })),
	'site.getSdWanConfigStatus': z.lazy(() => z.strictObject({ id: pathId })),
	'site.listSites': z.lazy(() =>
		z.strictObject({
			pageSize: z.string().optional(),
			nextToken: z.string().optional(),
		}),
	),
	'site.getAccess': z.lazy(() => z.strictObject({})),
	'network.listCountries': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.listDpiApplications': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.listDpiApplicationCategories': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.getApplicationInfo': z.lazy(() =>
		z.strictObject({ consoleId: pathId }),
	),
	'network.listDevicesPendingAdoption': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.listLocalSites': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.listAclRules': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.createAclRule': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.looseObject({
				action: z.enum(['ALLOW', 'BLOCK']),
				description: z.string().optional(),
				destinationFilter: z.json().optional(),
				enabled: z.boolean(),
				enforcingDeviceFilter: z.looseObject({ type: z.string() }).optional(),
				index: z.number().int().optional(),
				name: z.string(),
				sourceFilter: z.json().optional(),
				type: z.string(),
			}),
		}),
	),
	'network.getUserDefinedAclRuleOrdering': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId }),
	),
	'network.reorderUserDefinedAclRules': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.strictObject({ orderedAclRuleIds: z.array(z.string()) }),
		}),
	),
	'network.deleteAclRule': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, aclRuleId: pathId }),
	),
	'network.getAclRule': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, aclRuleId: pathId }),
	),
	'network.updateAclRule': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			aclRuleId: pathId,
			body: z.looseObject({
				action: z.enum(['ALLOW', 'BLOCK']),
				description: z.string().optional(),
				destinationFilter: z.json().optional(),
				enabled: z.boolean(),
				enforcingDeviceFilter: z.looseObject({ type: z.string() }).optional(),
				index: z.number().int().optional(),
				name: z.string(),
				sourceFilter: z.json().optional(),
				type: z.string(),
			}),
		}),
	),
	'network.listConnectedClients': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.getConnectedClientDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, clientId: pathId }),
	),
	'network.executeClientAction': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			clientId: pathId,
			body: z.looseObject({ action: z.string() }),
		}),
	),
	'network.listDeviceTags': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z
				.strictObject({
					entity: z
						.strictObject({
							name: z.string().optional(),
							nestedEntities: z.record(z.string(), z.json()).optional(),
							path: z
								.strictObject({
									depth: z.number().int().optional(),
									name: z.string().optional(),
									names: z.array(z.string()).optional(),
									parent: z.json().optional(),
								})
								.optional(),
							properties: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	),
	'network.listAdoptedDevices': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.adoptDevices': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.strictObject({
				ignoreDeviceLimit: z.boolean(),
				macAddress: z.string(),
			}),
		}),
	),
	'network.removeUnadoptDevice': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, deviceId: pathId }),
	),
	'network.getAdoptedDeviceDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, deviceId: pathId }),
	),
	'network.executeAdoptedDeviceAction': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			deviceId: pathId,
			body: z.looseObject({ action: z.string() }),
		}),
	),
	'network.executePortAction': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			deviceId: pathId,
			portIdx: pathId,
			body: z.looseObject({ action: z.string() }),
		}),
	),
	'network.getLatestAdoptedDeviceStatistics': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, deviceId: pathId }),
	),
	'network.listDnsPolicies': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.createDnsPolicy': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.looseObject({ enabled: z.boolean(), type: z.string() }),
		}),
	),
	'network.deleteDnsPolicy': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, dnsPolicyId: pathId }),
	),
	'network.getDnsPolicy': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, dnsPolicyId: pathId }),
	),
	'network.updateDnsPolicy': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			dnsPolicyId: pathId,
			body: z.looseObject({ enabled: z.boolean(), type: z.string() }),
		}),
	),
	'network.listFirewallPolicies': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.createFirewallPolicy': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.strictObject({
				action: z.looseObject({ type: z.string() }),
				connectionStateFilter: z
					.array(z.enum(['NEW', 'INVALID', 'ESTABLISHED', 'RELATED']))
					.optional(),
				description: z.string().optional(),
				destination: z.strictObject({
					trafficFilter: z.looseObject({ type: z.string() }).optional(),
					zoneId: stringId,
				}),
				enabled: z.boolean(),
				ipProtocolScope: z.looseObject({ ipVersion: z.string() }),
				ipsecFilter: z
					.enum(['MATCH_ENCRYPTED', 'MATCH_NOT_ENCRYPTED'])
					.optional(),
				loggingEnabled: z.boolean(),
				name: z.string(),
				reportFlowEnabled: z.boolean().optional(),
				schedule: z.looseObject({ mode: z.string() }).optional(),
				source: z.strictObject({
					trafficFilter: z.looseObject({ type: z.string() }).optional(),
					zoneId: stringId,
				}),
			}),
		}),
	),
	'network.getUserDefinedFirewallPolicyOrdering': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			sourceFirewallZoneId: stringId,
			destinationFirewallZoneId: stringId,
		}),
	),
	'network.reorderUserDefinedFirewallPolicies': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			sourceFirewallZoneId: stringId,
			destinationFirewallZoneId: stringId,
			body: z.strictObject({
				orderedFirewallPolicyIds: z.strictObject({
					afterSystemDefined: z.array(z.string()),
					beforeSystemDefined: z.array(z.string()),
				}),
			}),
		}),
	),
	'network.deleteFirewallPolicy': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			firewallPolicyId: pathId,
		}),
	),
	'network.getFirewallPolicy': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			firewallPolicyId: pathId,
		}),
	),
	'network.patchFirewallPolicy': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			firewallPolicyId: pathId,
			body: z.strictObject({
				loggingEnabled: z.boolean().optional(),
				reportFlowEnabled: z.boolean().optional(),
			}),
		}),
	),
	'network.listFirewallZones': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.createCustomFirewallZone': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.strictObject({
				name: z.string(),
				networkIds: z.array(z.string()),
			}),
		}),
	),
	'network.deleteCustomFirewallZone': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			firewallZoneId: pathId,
		}),
	),
	'network.getFirewallZone': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			firewallZoneId: pathId,
		}),
	),
	'network.updateFirewallZone': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			firewallZoneId: pathId,
			body: z.strictObject({
				name: z.string(),
				networkIds: z.array(z.string()),
			}),
		}),
	),
	'network.endHotspotGuestAccessByFilter': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, filter: z.string() }),
	),
	'network.listHotspotGuests': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.endHotspotGuestAccess': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, guestId: pathId }),
	),
	'network.getHotspotGuestDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, guestId: pathId }),
	),
	'network.revokePersonalWiFiPassword': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, guestId: pathId }),
	),
	'network.deleteVouchers': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, filter: z.string() }),
	),
	'network.listVouchers': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.generateVouchers': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.strictObject({
				authorizedGuestLimit: z.number().int().optional(),
				count: z.number().int().optional(),
				dataUsageLimitMBytes: z.number().int().optional(),
				name: z.string(),
				rxRateLimitKbps: z.number().int().optional(),
				timeLimitMinutes: z.number().int(),
				txRateLimitKbps: z.number().int().optional(),
			}),
		}),
	),
	'network.deleteVoucher': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, voucherId: pathId }),
	),
	'network.getVoucherDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, voucherId: pathId }),
	),
	'network.listNetworks': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.createNetwork': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.looseObject({
				dhcpGuarding: z
					.strictObject({ trustedDhcpServerIpAddresses: z.array(z.string()) })
					.optional(),
				enabled: z.boolean(),
				management: z.string(),
				name: z.string(),
				vlanId: integerId,
			}),
		}),
	),
	'network.deleteNetwork': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			networkId: pathId,
			force: z.boolean().optional(),
		}),
	),
	'network.getNetworkDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, networkId: pathId }),
	),
	'network.updateNetwork': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			networkId: pathId,
			body: z.looseObject({
				dhcpGuarding: z
					.strictObject({ trustedDhcpServerIpAddresses: z.array(z.string()) })
					.optional(),
				enabled: z.boolean(),
				management: z.string(),
				name: z.string(),
				vlanId: integerId,
			}),
		}),
	),
	'network.getNetworkReferences': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, networkId: pathId }),
	),
	'network.listRadiusProfiles': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.listLaGs': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.getLagDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: pathId, lagId: pathId }),
	),
	'network.listMcLagDomains': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.getMcLagDomain': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			mcLagDomainId: pathId,
		}),
	),
	'network.listSwitchStacks': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.getSwitchStack': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			switchStackId: pathId,
		}),
	),
	'network.listTrafficMatchingLists': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.createTrafficMatchingList': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.looseObject({ name: z.string(), type: z.string() }),
		}),
	),
	'network.deleteTrafficMatchingList': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			trafficMatchingListId: pathId,
		}),
	),
	'network.getTrafficMatchingList': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			trafficMatchingListId: pathId,
		}),
	),
	'network.updateTrafficMatchingList': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			trafficMatchingListId: pathId,
			body: z.looseObject({ name: z.string(), type: z.string() }),
		}),
	),
	'network.listVpnServers': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.listSiteToSiteVpnTunnels': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.listWanInterfaces': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'network.listWifiBroadcasts': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			filter: z.string().optional(),
		}),
	),
	'network.createWifiBroadcast': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			body: z.looseObject({
				basicDataRateKbpsByFrequencyGHz: z
					.strictObject({ '5': z.number().int(), '2.4': z.number().int() })
					.optional(),
				blackoutScheduleConfiguration: z
					.strictObject({
						days: z.array(
							z.looseObject({
								day: z.enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']),
								type: z.string(),
							}),
						),
					})
					.optional(),
				broadcastingDeviceFilter: z
					.looseObject({ type: z.string() })
					.optional(),
				channel2gLockedTo6: z.boolean(),
				clientFilteringPolicy: z
					.strictObject({
						action: z.enum(['ALLOW', 'BLOCK']),
						macAddressFilter: z.array(z.string()),
					})
					.optional(),
				clientIsolationEnabled: z.boolean(),
				dtimPeriod2gLockedTo3: z.boolean(),
				enabled: z.boolean(),
				hideName: z.boolean(),
				mdnsProxyConfiguration: z.looseObject({ mode: z.string() }).optional(),
				multicastFilteringPolicy: z
					.looseObject({ action: z.string() })
					.optional(),
				multicastToUnicastConversionEnabled: z.boolean(),
				name: z.string(),
				network: z.looseObject({ type: z.string() }).optional(),
				securityConfiguration: z.looseObject({
					radiusConfiguration: z.json().optional(),
					type: z.string(),
				}),
				type: z.string(),
				uapsdEnabled: z.boolean(),
			}),
		}),
	),
	'network.deleteWifiBroadcast': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			wifiBroadcastId: pathId,
			force: z.boolean().optional(),
		}),
	),
	'network.getWifiBroadcastDetails': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			wifiBroadcastId: pathId,
		}),
	),
	'network.updateWifiBroadcast': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			siteId: pathId,
			wifiBroadcastId: pathId,
			body: z.looseObject({
				basicDataRateKbpsByFrequencyGHz: z
					.strictObject({ '5': z.number().int(), '2.4': z.number().int() })
					.optional(),
				blackoutScheduleConfiguration: z
					.strictObject({
						days: z.array(
							z.looseObject({
								day: z.enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']),
								type: z.string(),
							}),
						),
					})
					.optional(),
				broadcastingDeviceFilter: z
					.looseObject({ type: z.string() })
					.optional(),
				channel2gLockedTo6: z.boolean(),
				clientFilteringPolicy: z
					.strictObject({
						action: z.enum(['ALLOW', 'BLOCK']),
						macAddressFilter: z.array(z.string()),
					})
					.optional(),
				clientIsolationEnabled: z.boolean(),
				dtimPeriod2gLockedTo3: z.boolean(),
				enabled: z.boolean(),
				hideName: z.boolean(),
				mdnsProxyConfiguration: z.looseObject({ mode: z.string() }).optional(),
				multicastFilteringPolicy: z
					.looseObject({ action: z.string() })
					.optional(),
				multicastToUnicastConversionEnabled: z.boolean(),
				name: z.string(),
				network: z.looseObject({ type: z.string() }).optional(),
				securityConfiguration: z.looseObject({
					radiusConfiguration: z.json().optional(),
					type: z.string(),
				}),
				type: z.string(),
				uapsdEnabled: z.boolean(),
			}),
		}),
	),
	'protect.getApplicationInformation': z.lazy(() =>
		z.strictObject({ consoleId: pathId }),
	),
	'protect.getViewerDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchViewerSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				liveview: z.union([z.string(), z.json()]).optional(),
			}),
		}),
	),
	'protect.listViewers': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.getLiveViewDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchLiveViewConfiguration': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				id: stringId,
				modelKey: z.string(),
				name: z.string(),
				isDefault: z.boolean(),
				isGlobal: z.literal(false),
				owner: z.string(),
				layout: z.number(),
				slots: z.array(
					z.strictObject({
						cameras: z.array(z.string()),
						cycleMode: z.enum(['motion', 'time']),
						cycleInterval: z.number(),
					}),
				),
			}),
		}),
	),
	'protect.listLiveViews': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.createLiveView': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			body: z.strictObject({
				id: stringId,
				modelKey: z.string(),
				name: z.string(),
				isDefault: z.boolean(),
				isGlobal: z.literal(false),
				owner: z.string(),
				layout: z.number(),
				slots: z.array(
					z.strictObject({
						cameras: z.array(z.string()),
						cycleMode: z.enum(['motion', 'time']),
						cycleInterval: z.number(),
					}),
				),
			}),
		}),
	),
	'protect.startACameraPtzPatrol': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId, slot: pathId }),
	),
	'protect.stopActiveCameraPtzPatrol': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.movePtzCameraToPreset': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId, slot: pathId }),
	),
	'protect.sendAWebhookToTheAlarmManager': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.listArmProfiles': z.lazy(() =>
		z.strictObject({ consoleId: pathId }),
	),
	'protect.createArmProfile': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			body: z.strictObject({
				name: z.string(),
				automations: z.array(z.string()),
				schedules: z.array(
					z.strictObject({ start: z.string(), end: z.string() }),
				),
				recordEverything: z.boolean(),
				activationDelay: z.union([
					z.number(),
					z.number(),
					z.number(),
					z.number(),
				]),
			}),
		}),
	),
	'protect.setCurrentArmProfile': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			body: z.strictObject({ armProfileId: stringId }),
		}),
	),
	'protect.updateArmProfile': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				automations: z.array(z.string()).optional(),
				schedules: z
					.array(z.strictObject({ start: z.string(), end: z.string() }))
					.optional(),
				recordEverything: z.boolean().optional(),
				activationDelay: z
					.union([z.number(), z.number(), z.number(), z.number()])
					.optional(),
			}),
		}),
	),
	'protect.deleteArmProfile': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.enableArmAlarm': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.disableArmAlarm': z.lazy(() =>
		z.strictObject({ consoleId: pathId }),
	),
	'protect.getExternalArmProfiles': z.lazy(() =>
		z.strictObject({ consoleId: pathId }),
	),
	'protect.createAnExternalArmProfile': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			body: z.strictObject({
				title: z.string(),
				activation_delay: z.number().int().optional(),
				deactivation_delay: z.number().int().optional(),
				schedule: z
					.strictObject({
						sun: z
							.union([
								z.looseObject({
									type: z.string(),
									entries: z.array(
										z.strictObject({ start: z.json(), end: z.json() }),
									),
								}),
								z.looseObject({ type: z.string() }),
							])
							.optional(),
						mon: z
							.union([
								z.looseObject({
									type: z.string(),
									entries: z.array(
										z.strictObject({ start: z.json(), end: z.json() }),
									),
								}),
								z.looseObject({ type: z.string() }),
							])
							.optional(),
						tue: z
							.union([
								z.looseObject({
									type: z.string(),
									entries: z.array(
										z.strictObject({ start: z.json(), end: z.json() }),
									),
								}),
								z.looseObject({ type: z.string() }),
							])
							.optional(),
						wed: z
							.union([
								z.looseObject({
									type: z.string(),
									entries: z.array(
										z.strictObject({ start: z.json(), end: z.json() }),
									),
								}),
								z.looseObject({ type: z.string() }),
							])
							.optional(),
						thu: z
							.union([
								z.looseObject({
									type: z.string(),
									entries: z.array(
										z.strictObject({ start: z.json(), end: z.json() }),
									),
								}),
								z.looseObject({ type: z.string() }),
							])
							.optional(),
						fri: z
							.union([
								z.looseObject({
									type: z.string(),
									entries: z.array(
										z.strictObject({ start: z.json(), end: z.json() }),
									),
								}),
								z.looseObject({ type: z.string() }),
							])
							.optional(),
						sat: z
							.union([
								z.looseObject({
									type: z.string(),
									entries: z.array(
										z.strictObject({ start: z.json(), end: z.json() }),
									),
								}),
								z.looseObject({ type: z.string() }),
							])
							.optional(),
					})
					.optional(),
				alarm_ids: z.array(z.string()).optional(),
				pin_code: z.union([z.string(), z.json()]).optional(),
				pin_codes: z
					.union([
						z.array(z.strictObject({ title: z.string(), code: z.string() })),
						z.json(),
					])
					.optional(),
			}),
		}),
	),
	'protect.getAnExternalArmProfile': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.updateAnExternalArmProfile': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				title: z.string().optional(),
				activation_delay: z.union([z.number().int(), z.json()]).optional(),
				deactivation_delay: z.union([z.number().int(), z.json()]).optional(),
				schedule: z
					.union([
						z.strictObject({
							sun: z.json().optional(),
							mon: z.json().optional(),
							tue: z.json().optional(),
							wed: z.json().optional(),
							thu: z.json().optional(),
							fri: z.json().optional(),
							sat: z.json().optional(),
						}),
						z.json(),
					])
					.optional(),
				alarm_ids: z.union([z.array(z.string()), z.json()]).optional(),
				pin_code: z.union([z.string(), z.json()]).optional(),
				pin_codes: z
					.union([
						z.array(z.strictObject({ title: z.string(), code: z.string() })),
						z.json(),
					])
					.optional(),
			}),
		}),
	),
	'protect.deleteAnExternalArmProfile': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.armAnExternalArmProfile': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.disarmAnExternalArmProfile': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.getLightDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchLightSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				isLightForceEnabled: z.boolean().optional(),
				lightModeSettings: z
					.strictObject({
						mode: z.union([z.string(), z.string(), z.string()]).optional(),
						enableAt: z.union([z.string(), z.string()]).optional(),
					})
					.optional(),
				lightDeviceSettings: z
					.strictObject({
						isIndicatorEnabled: z.boolean().optional(),
						pirDuration: z.number().optional(),
						pirSensitivity: z.number().optional(),
						ledLevel: z.number().optional(),
					})
					.optional(),
			}),
		}),
	),
	'protect.listLights': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.getCameraDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchCameraSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				osdSettings: z
					.strictObject({
						isNameEnabled: z.boolean().optional(),
						isDateEnabled: z.boolean().optional(),
						isLogoEnabled: z.boolean().optional(),
						isDebugEnabled: z.boolean().optional(),
						overlayLocation: z
							.enum([
								'topLeft',
								'topMiddle',
								'topRight',
								'bottomLeft',
								'bottomMiddle',
								'bottomRight',
							])
							.optional(),
					})
					.optional(),
				ledSettings: z
					.strictObject({
						isEnabled: z.boolean().optional(),
						welcomeLed: z.boolean().optional(),
						floodLed: z.boolean().optional(),
					})
					.optional(),
				lcdMessage: z
					.union([
						z.strictObject({
							type: z.string(),
							resetAt: z.number().nullable().optional(),
						}),
						z.strictObject({
							type: z.string(),
							resetAt: z.number().nullable().optional(),
						}),
						z.strictObject({
							type: z.string(),
							resetAt: z.number().nullable().optional(),
							text: z.string(),
						}),
						z.strictObject({
							type: z.string(),
							resetAt: z.number().nullable().optional(),
							text: z.string(),
						}),
					])
					.optional(),
				micVolume: z.number().optional(),
				videoMode: z
					.enum([
						'default',
						'highFps',
						'sport',
						'slowShutter',
						'lprReflex',
						'lprNoneReflex',
						'antiFlicker',
					])
					.optional(),
				hdrType: z.enum(['auto', 'on', 'off']).optional(),
				smartDetectSettings: z
					.strictObject({
						objectTypes: z
							.array(
								z.enum([
									'person',
									'vehicle',
									'package',
									'licensePlate',
									'face',
									'animal',
								]),
							)
							.optional(),
						audioTypes: z
							.array(
								z.enum([
									'alrmSmoke',
									'alrmCmonx',
									'alrmSiren',
									'alrmBabyCry',
									'alrmSpeak',
									'alrmBark',
									'alrmBurglar',
									'alrmCarHorn',
									'alrmGlassBreak',
								]),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'protect.listCameras': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.getCameraSnapshot': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			channel: z.enum(['main', 'package']).optional(),
			highQuality: z.enum(['true', 'false']).optional(),
		}),
	),
	'protect.permanentlyDisableCameraMicrophone': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.getSensorDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchSensorSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				lightSettings: z
					.strictObject({
						isEnabled: z.boolean().optional(),
						margin: z.number().optional(),
						lowThreshold: z.number().nullable().optional(),
						highThreshold: z.number().nullable().optional(),
					})
					.optional(),
				humiditySettings: z
					.strictObject({
						isEnabled: z.boolean().optional(),
						margin: z.number().optional(),
						lowThreshold: z.number().nullable().optional(),
						highThreshold: z.number().nullable().optional(),
					})
					.optional(),
				temperatureSettings: z
					.strictObject({
						isEnabled: z.boolean().optional(),
						margin: z.number().optional(),
						lowThreshold: z.number().nullable().optional(),
						highThreshold: z.number().nullable().optional(),
					})
					.optional(),
				motionSettings: z
					.strictObject({
						isEnabled: z.boolean().optional(),
						sensitivity: z.number().optional(),
						sensitivityWhenArmed: z.number().optional(),
					})
					.optional(),
				glassBreakSettings: z
					.strictObject({
						isEnabled: z.boolean().optional(),
						sensitivity: z.number().optional(),
						sensitivityWhenArmed: z.number().optional(),
					})
					.optional(),
				scheduleMode: z.enum(['always', 'when_armed']).optional(),
				armProfileIds: z.array(z.string()).nullable().optional(),
				hasCustomSensitivityWhenArmed: z.boolean().optional(),
				alarmSettings: z
					.strictObject({ isEnabled: z.boolean().optional() })
					.optional(),
			}),
		}),
	),
	'protect.listSensors': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.getSirenDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchSirenSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				volume: z.number().int().optional(),
				ledSettings: z.strictObject({ isEnabled: z.boolean() }).optional(),
			}),
		}),
	),
	'protect.listSirens': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.playSiren': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				duration: z
					.union([z.number(), z.number(), z.number(), z.number()])
					.optional(),
			}),
		}),
	),
	'protect.stopSiren': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.testSirenSound': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({ volume: z.number().int().optional() }),
		}),
	),
	'protect.getFobDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchFobSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({ name: z.string().optional() }),
		}),
	),
	'protect.listFobs': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.getRelayDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchRelaySettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				ledSettings: z
					.strictObject({ isEnabled: z.boolean().optional() })
					.optional(),
			}),
		}),
	),
	'protect.listRelays': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.activateRelayOutput': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			outputId: pathId,
			body: z.strictObject({
				state: z.enum(['on', 'off']).optional(),
				pulseDuration: z.number().int().optional(),
			}),
		}),
	),
	'protect.getSpeakerDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchSpeakerSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				volume: z.number().int().optional(),
				micVolume: z.number().int().optional(),
				isMicEnabled: z.boolean().optional(),
			}),
		}),
	),
	'protect.listSpeakers': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.testSpeakerSound': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({ volume: z.number().int().optional() }),
		}),
	),
	'protect.stopSpeakerSiren': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.getBridgeDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchBridgeSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({ name: z.string().optional() }),
		}),
	),
	'protect.listBridges': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.getLinkStationDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchLinkStationSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({ name: z.string().optional() }),
		}),
	),
	'protect.listLinkStations': z.lazy(() =>
		z.strictObject({ consoleId: pathId }),
	),
	'protect.getAlarmHubDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchAlarmHubSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({ name: z.string().optional() }),
		}),
	),
	'protect.listAlarmHubs': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.triggerAlarmHubOutput': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			outputId: pathId,
			body: z.strictObject({
				enable: z.boolean().optional(),
				delay: z.number().int().optional(),
				duration: z.number().int().optional(),
			}),
		}),
	),
	'protect.getNvrDetails': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.uploadDeviceAssetFile': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			fileType: pathId,
			body: FileInputSchema,
		}),
	),
	'protect.getDeviceAssetFiles': z.lazy(() =>
		z.strictObject({ consoleId: pathId, fileType: pathId }),
	),
	'protect.getChimeDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.patchChimeSettings': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				cameraIds: z.array(z.string()).optional(),
				ringSettings: z
					.array(
						z.strictObject({
							cameraId: stringId,
							repeatTimes: z.number(),
							ringtoneId: stringId,
							volume: z.number(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'protect.listChimes': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.getUserDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.listUsers': z.lazy(() => z.strictObject({ consoleId: pathId })),
	'protect.getIdentityUserDetails': z.lazy(() =>
		z.strictObject({ consoleId: pathId, id: pathId }),
	),
	'protect.listIdentityUsers': z.lazy(() =>
		z.strictObject({ consoleId: pathId }),
	),
	'protect.ingestAPosTransaction': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				type: z.enum(['sale', 'refund']),
				externalId: stringId,
				amount: z.number(),
				currency: z.string().optional(),
				lineItems: z
					.array(
						z.strictObject({ title: z.string(), quantity: z.number().int() }),
					)
					.optional(),
				location: z
					.strictObject({ id: stringId, name: z.string().optional() })
					.optional(),
				paymentTypes: z.array(z.string()).optional(),
				timestamp: z.number().int().optional(),
			}),
		}),
	),
	'mobility.listWorkspaces': z.lazy(() => z.strictObject({})),
	'mobility.listWorkspaceAdmins': z.lazy(() =>
		z.strictObject({ workspaceID: pathId }),
	),
	'mobility.listDevices': z.lazy(() =>
		z.strictObject({
			workspaceID: pathId,
			limit: z.number().int().optional(),
			offset: z.number().int().optional(),
		}),
	),
	'mobility.getDeviceDetail': z.lazy(() =>
		z.strictObject({ workspaceID: pathId, deviceID: pathId }),
	),
	'mobility.updateDeviceName': z.lazy(() =>
		z.strictObject({
			workspaceID: pathId,
			deviceID: pathId,
			body: z.strictObject({ name: z.string() }),
		}),
	),
	'mobility.listDeviceClients': z.lazy(() =>
		z.strictObject({
			workspaceID: pathId,
			deviceID: pathId,
			limit: z.number().int().optional(),
			offset: z.number().int().optional(),
		}),
	),
	'mobility.updateLanDhcpSettings': z.lazy(() =>
		z.strictObject({
			workspaceID: pathId,
			deviceID: pathId,
			body: z.strictObject({
				host_address: z.string().nullable().optional(),
				dhcp_mode: z.enum(['dhcp', 'none']).nullable().optional(),
				dhcp_range_start: z.string().nullable().optional(),
				dhcp_range_stop: z.string().nullable().optional(),
				dhcp_lease_time: z.number().int().nullable().optional(),
			}),
		}),
	),
	'mobility.updateWiFiSettings': z.lazy(() =>
		z.strictObject({
			workspaceID: pathId,
			deviceID: pathId,
			body: z.strictObject({ ssid: z.string(), password: z.string() }),
		}),
	),
	'innerSpace.getProjectDataForIntegration': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			mode: z.enum(['3D', '2D']).optional(),
		}),
	),
	'innerSpace.listFloorPlans': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: stringId.optional() }),
	),
	'innerSpace.listAccessPoints': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: stringId.optional() }),
	),
	'innerSpace.listSwitches': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: stringId.optional() }),
	),
	'innerSpace.listUnplacedDeviceInventory': z.lazy(() =>
		z.strictObject({ consoleId: pathId, siteId: stringId.optional() }),
	),
	'innerSpace.downloadPlanAssetFile': z.lazy(() =>
		z.strictObject({ consoleId: pathId, planId: pathId, filename: pathId }),
	),
	'protect.createSharedLiveView': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			body: z.strictObject({
				id: stringId,
				modelKey: z.string(),
				name: z.string(),
				isDefault: z.boolean(),
				isGlobal: z.boolean(),
				owner: z.string(),
				layout: z.number(),
				slots: z.array(
					z.strictObject({
						cameras: z.array(z.string()),
						cycleMode: z.enum(['motion', 'time']),
						cycleInterval: z.number(),
					}),
				),
			}),
		}),
	),
	'protect.changeLiveViewVisibility': z.lazy(() =>
		z.strictObject({
			consoleId: pathId,
			id: pathId,
			body: z.strictObject({
				id: stringId,
				modelKey: z.string(),
				name: z.string(),
				isDefault: z.boolean(),
				isGlobal: z.boolean(),
				owner: z.string(),
				layout: z.number(),
				slots: z.array(
					z.strictObject({
						cameras: z.array(z.string()),
						cycleMode: z.enum(['motion', 'time']),
						cycleInterval: z.number(),
					}),
				),
			}),
		}),
	),
};
export const unifiEndpointOutputSchemas = {
	'site.listDevices': z.lazy(() =>
		z.looseObject({
			code: z.json().nullish(),
			data: z.array(
				z.looseObject({
					hostId: identifier,
					hostName: z.string().nullish(),
					updatedAt: z.string().nullish(),
					devices: z
						.array(
							z.looseObject({
								id: identifier,
								mac: z.string().nullish(),
								name: z.string().nullish(),
								model: z.string().nullish(),
								ip: z.string().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
			nextToken: z.string().nullish(),
		}),
	),
	'site.listHosts': z.lazy(() =>
		z.looseObject({
			code: z.json().nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), type: z.string().nullish() }),
			),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
			nextToken: z.string().nullish(),
		}),
	),
	'site.getHost': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					hardwareId: identifier.nullish(),
					type: z.string().nullish(),
					ipAddress: z.string().nullish(),
					owner: z.boolean().nullish(),
					isBlocked: z.boolean().nullish(),
					registrationTime: z.string().nullish(),
					lastConnectionStateChange: z.string().nullish(),
					latestBackupTime: z.string().nullish(),
					userData: z.json().nullish(),
					reportedState: z.json().nullish(),
				})
				.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
		}),
	),
	'site.getIspMetrics': z.lazy(() =>
		z.looseObject({
			data: z.array(z.looseObject({})),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
		}),
	),
	'site.queryIspMetrics': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					metrics: z.array(z.json()).nullish(),
					message: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
		}),
	),
	'site.listSdWanConfigs': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
		}),
	),
	'site.getSdWanConfig': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					variant: z.string().nullish(),
					settings: z.looseObject({}).nullish(),
					hubs: z.array(z.json()).nullish(),
					spokes: z.array(z.json()).nullish(),
				})
				.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
		}),
	),
	'site.getSdWanConfigStatus': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					fingerprint: z.string().nullish(),
					updatedAt: numeric.nullish(),
					hubs: z.array(z.json()).nullish(),
					spokes: z.array(z.json()).nullish(),
					lastGeneratedAt: numeric.nullish(),
					generateStatus: z.string().nullish(),
					errors: z.array(z.json()).nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
		}),
	),
	'site.listSites': z.lazy(() =>
		z.looseObject({
			code: z.json().nullish(),
			data: z.array(
				z.looseObject({
					siteId: identifier,
					hostId: identifier,
					meta: z
						.looseObject({
							name: z.string().nullish(),
							desc: z.string().nullish(),
							gatewayMac: z.string().nullish(),
							timezone: z.string().nullish(),
						})
						.nullish(),
					permission: z.string().nullish(),
					isOwner: z.boolean().nullish(),
				}),
			),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
			nextToken: z.string().nullish(),
		}),
	),
	'site.getAccess': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					key: z
						.looseObject({
							id: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					principal: z.looseObject({}).nullish(),
					grants: z.looseObject({}).nullish(),
					keyGrants: z.array(z.json()).nullish(),
					reach: z.array(z.json()).nullish(),
				})
				.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
		}),
	),
	'network.listCountries': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(z.looseObject({ name: z.string().nullish() })),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.listDpiApplications': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.listDpiApplicationCategories': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.getApplicationInfo': z.lazy(() =>
		z.looseObject({ applicationVersion: z.string().nullish() }),
	),
	'network.listDevicesPendingAdoption': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					model: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.listLocalSites': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier,
					internalReference: z.string().nullish(),
					name: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.listAclRules': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					description: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.createAclRule': z.lazy(() =>
		z.looseObject({
			action: z.string().nullish(),
			description: z.string().nullish(),
			destinationFilter: z.json().nullish(),
			enabled: z.boolean().nullish(),
			enforcingDeviceFilter: z
				.looseObject({ type: z.string().nullish() })
				.nullish(),
			id: identifier.nullish(),
			index: numeric.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			sourceFilter: z.json().nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.getUserDefinedAclRuleOrdering': z.lazy(() =>
		z.looseObject({ orderedAclRuleIds: z.array(z.string()).nullish() }),
	),
	'network.reorderUserDefinedAclRules': z.lazy(() =>
		z.looseObject({ orderedAclRuleIds: z.array(z.string()).nullish() }),
	),
	'network.deleteAclRule': z.lazy(() => z.null()),
	'network.getAclRule': z.lazy(() =>
		z.looseObject({
			action: z.string().nullish(),
			description: z.string().nullish(),
			destinationFilter: z.json().nullish(),
			enabled: z.boolean().nullish(),
			enforcingDeviceFilter: z
				.looseObject({ type: z.string().nullish() })
				.nullish(),
			id: identifier.nullish(),
			index: numeric.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			sourceFilter: z.json().nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.updateAclRule': z.lazy(() =>
		z.looseObject({
			action: z.string().nullish(),
			description: z.string().nullish(),
			destinationFilter: z.json().nullish(),
			enabled: z.boolean().nullish(),
			enforcingDeviceFilter: z
				.looseObject({ type: z.string().nullish() })
				.nullish(),
			id: identifier.nullish(),
			index: numeric.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			sourceFilter: z.json().nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.listConnectedClients': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.getConnectedClientDetails': z.lazy(() =>
		z.looseObject({
			access: z.json().nullish(),
			connectedAt: z.string().nullish(),
			id: identifier.nullish(),
			ipAddress: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.executeClientAction': z.lazy(() =>
		z.looseObject({ action: z.string().nullish() }),
	),
	'network.listDeviceTags': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.listAdoptedDevices': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier,
					ipAddress: z.string().nullish(),
					macAddress: z.string().nullish(),
					firmwareVersion: z.string().nullish(),
					model: z.string().nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.adoptDevices': z.lazy(() =>
		z.looseObject({
			adoptedAt: z.string().nullish(),
			configurationId: identifier.nullish(),
			features: z
				.looseObject({
					accessPoint: z.json().nullish(),
					switching: z.looseObject({}).nullish(),
				})
				.nullish(),
			firmwareUpdatable: z.boolean().nullish(),
			firmwareVersion: z.string().nullish(),
			id: identifier.nullish(),
			interfaces: z
				.looseObject({
					ports: z.array(z.json()).nullish(),
					radios: z.array(z.json()).nullish(),
				})
				.nullish(),
			ipAddress: z.string().nullish(),
			macAddress: z.string().nullish(),
			model: z.string().nullish(),
			name: z.string().nullish(),
			provisionedAt: z.string().nullish(),
			state: z.string().nullish(),
			supported: z.boolean().nullish(),
			uplink: z.looseObject({ deviceId: identifier.nullish() }).nullish(),
		}),
	),
	'network.removeUnadoptDevice': z.lazy(() => z.null()),
	'network.getAdoptedDeviceDetails': z.lazy(() =>
		z.looseObject({
			adoptedAt: z.string().nullish(),
			configurationId: identifier.nullish(),
			features: z
				.looseObject({
					accessPoint: z.json().nullish(),
					switching: z.looseObject({}).nullish(),
				})
				.nullish(),
			firmwareUpdatable: z.boolean().nullish(),
			firmwareVersion: z.string().nullish(),
			id: identifier.nullish(),
			interfaces: z
				.looseObject({
					ports: z.array(z.json()).nullish(),
					radios: z.array(z.json()).nullish(),
				})
				.nullish(),
			ipAddress: z.string().nullish(),
			macAddress: z.string().nullish(),
			model: z.string().nullish(),
			name: z.string().nullish(),
			provisionedAt: z.string().nullish(),
			state: z.string().nullish(),
			supported: z.boolean().nullish(),
			uplink: z.looseObject({ deviceId: identifier.nullish() }).nullish(),
		}),
	),
	'network.executeAdoptedDeviceAction': z.lazy(() => z.null()),
	'network.executePortAction': z.lazy(() => z.null()),
	'network.getLatestAdoptedDeviceStatistics': z.lazy(() =>
		z.looseObject({
			cpuUtilizationPct: numeric.nullish(),
			interfaces: z
				.looseObject({ radios: z.array(z.json()).nullish() })
				.nullish(),
			lastHeartbeatAt: z.string().nullish(),
			loadAverage15Min: numeric.nullish(),
			loadAverage1Min: numeric.nullish(),
			loadAverage5Min: numeric.nullish(),
			memoryUtilizationPct: numeric.nullish(),
			nextHeartbeatAt: z.string().nullish(),
			uplink: z
				.looseObject({
					rxRateBps: numeric.nullish(),
					txRateBps: numeric.nullish(),
				})
				.nullish(),
			uptimeSec: numeric.nullish(),
		}),
	),
	'network.listDnsPolicies': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), type: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.createDnsPolicy': z.lazy(() =>
		z.looseObject({
			domain: z.string().nullish(),
			enabled: z.boolean().nullish(),
			id: identifier.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.deleteDnsPolicy': z.lazy(() => z.null()),
	'network.getDnsPolicy': z.lazy(() =>
		z.looseObject({
			domain: z.string().nullish(),
			enabled: z.boolean().nullish(),
			id: identifier.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.updateDnsPolicy': z.lazy(() =>
		z.looseObject({
			domain: z.string().nullish(),
			enabled: z.boolean().nullish(),
			id: identifier.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.listFirewallPolicies': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					description: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.createFirewallPolicy': z.lazy(() =>
		z.looseObject({
			action: z.looseObject({ type: z.string().nullish() }).nullish(),
			connectionStateFilter: z.array(z.string()).nullish(),
			description: z.string().nullish(),
			destination: z
				.looseObject({
					trafficFilter: z
						.looseObject({ type: z.string().nullish() })
						.nullish(),
					zoneId: identifier.nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			id: identifier.nullish(),
			index: numeric.nullish(),
			ipProtocolScope: z
				.looseObject({ ipVersion: z.string().nullish() })
				.nullish(),
			ipsecFilter: z.string().nullish(),
			loggingEnabled: z.boolean().nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			reportFlowEnabled: z.boolean().nullish(),
			schedule: z.looseObject({ mode: z.string().nullish() }).nullish(),
			source: z
				.looseObject({
					trafficFilter: z
						.looseObject({ type: z.string().nullish() })
						.nullish(),
					zoneId: identifier.nullish(),
				})
				.nullish(),
		}),
	),
	'network.getUserDefinedFirewallPolicyOrdering': z.lazy(() =>
		z.looseObject({
			orderedFirewallPolicyIds: z
				.looseObject({
					afterSystemDefined: z.array(z.string()).nullish(),
					beforeSystemDefined: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
	),
	'network.reorderUserDefinedFirewallPolicies': z.lazy(() =>
		z.looseObject({
			orderedFirewallPolicyIds: z
				.looseObject({
					afterSystemDefined: z.array(z.string()).nullish(),
					beforeSystemDefined: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
	),
	'network.deleteFirewallPolicy': z.lazy(() => z.null()),
	'network.getFirewallPolicy': z.lazy(() =>
		z.looseObject({
			action: z.looseObject({ type: z.string().nullish() }).nullish(),
			connectionStateFilter: z.array(z.string()).nullish(),
			description: z.string().nullish(),
			destination: z
				.looseObject({
					trafficFilter: z
						.looseObject({ type: z.string().nullish() })
						.nullish(),
					zoneId: identifier.nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			id: identifier.nullish(),
			index: numeric.nullish(),
			ipProtocolScope: z
				.looseObject({ ipVersion: z.string().nullish() })
				.nullish(),
			ipsecFilter: z.string().nullish(),
			loggingEnabled: z.boolean().nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			reportFlowEnabled: z.boolean().nullish(),
			schedule: z.looseObject({ mode: z.string().nullish() }).nullish(),
			source: z
				.looseObject({
					trafficFilter: z
						.looseObject({ type: z.string().nullish() })
						.nullish(),
					zoneId: identifier.nullish(),
				})
				.nullish(),
		}),
	),
	'network.patchFirewallPolicy': z.lazy(() =>
		z.looseObject({
			action: z.looseObject({ type: z.string().nullish() }).nullish(),
			connectionStateFilter: z.array(z.string()).nullish(),
			description: z.string().nullish(),
			destination: z
				.looseObject({
					trafficFilter: z
						.looseObject({ type: z.string().nullish() })
						.nullish(),
					zoneId: identifier.nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			id: identifier.nullish(),
			index: numeric.nullish(),
			ipProtocolScope: z
				.looseObject({ ipVersion: z.string().nullish() })
				.nullish(),
			ipsecFilter: z.string().nullish(),
			loggingEnabled: z.boolean().nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			reportFlowEnabled: z.boolean().nullish(),
			schedule: z.looseObject({ mode: z.string().nullish() }).nullish(),
			source: z
				.looseObject({
					trafficFilter: z
						.looseObject({ type: z.string().nullish() })
						.nullish(),
					zoneId: identifier.nullish(),
				})
				.nullish(),
		}),
	),
	'network.listFirewallZones': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.createCustomFirewallZone': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			networkIds: z.array(z.string()).nullish(),
		}),
	),
	'network.deleteCustomFirewallZone': z.lazy(() => z.null()),
	'network.getFirewallZone': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			networkIds: z.array(z.string()).nullish(),
		}),
	),
	'network.updateFirewallZone': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			networkIds: z.array(z.string()).nullish(),
		}),
	),
	'network.endHotspotGuestAccessByFilter': z.lazy(() =>
		z.looseObject({ unauthorizedGuestDeviceCount: numeric.nullish() }),
	),
	'network.listHotspotGuests': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(z.looseObject({ id: identifier.nullish() })),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.endHotspotGuestAccess': z.lazy(() =>
		z.looseObject({ unauthorizedGuestDeviceCount: numeric.nullish() }),
	),
	'network.getHotspotGuestDetails': z.lazy(() =>
		z.looseObject({
			authorization: z
				.looseObject({
					authorizationMethod: z.string().nullish(),
					authorizedAt: z.string().nullish(),
					dataUsageLimitMBytes: numeric.nullish(),
					expiresAt: z.string().nullish(),
					rxRateLimitKbps: numeric.nullish(),
					txRateLimitKbps: numeric.nullish(),
					usage: z.looseObject({}).nullish(),
					voucherId: identifier.nullish(),
				})
				.nullish(),
			guestDetails: z
				.looseObject({
					email: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					roomNumber: identifier.nullish(),
				})
				.nullish(),
			id: identifier.nullish(),
			macAddress: z.string().nullish(),
		}),
	),
	'network.revokePersonalWiFiPassword': z.lazy(() => z.null()),
	'network.deleteVouchers': z.lazy(() =>
		z.looseObject({ vouchersDeleted: numeric.nullish() }),
	),
	'network.listVouchers': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.generateVouchers': z.lazy(() =>
		z.looseObject({
			vouchers: z
				.array(
					z.looseObject({
						code: identifier.optional(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'network.deleteVoucher': z.lazy(() =>
		z.looseObject({ vouchersDeleted: numeric.nullish() }),
	),
	'network.getVoucherDetails': z.lazy(() =>
		z.looseObject({
			activatedAt: z.string().nullish(),
			authorizedGuestCount: numeric.nullish(),
			authorizedGuestLimit: numeric.nullish(),
			createdAt: z.string().nullish(),
			dataUsageLimitMBytes: numeric.nullish(),
			expired: z.boolean().nullish(),
			expiresAt: z.string().nullish(),
			id: identifier.nullish(),
			name: z.string().nullish(),
			rxRateLimitKbps: numeric.nullish(),
			timeLimitMinutes: numeric.nullish(),
			txRateLimitKbps: numeric.nullish(),
		}),
	),
	'network.listNetworks': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.createNetwork': z.lazy(() =>
		z.looseObject({
			default: z.boolean().nullish(),
			dhcpGuarding: z
				.looseObject({
					trustedDhcpServerIpAddresses: z.array(z.string()).nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			id: identifier.nullish(),
			management: z.string().nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			vlanId: identifier.nullish(),
		}),
	),
	'network.deleteNetwork': z.lazy(() => z.null()),
	'network.getNetworkDetails': z.lazy(() =>
		z.looseObject({
			default: z.boolean().nullish(),
			dhcpGuarding: z
				.looseObject({
					trustedDhcpServerIpAddresses: z.array(z.string()).nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			id: identifier.nullish(),
			management: z.string().nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			vlanId: identifier.nullish(),
		}),
	),
	'network.updateNetwork': z.lazy(() =>
		z.looseObject({
			default: z.boolean().nullish(),
			dhcpGuarding: z
				.looseObject({
					trustedDhcpServerIpAddresses: z.array(z.string()).nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			id: identifier.nullish(),
			management: z.string().nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			vlanId: identifier.nullish(),
		}),
	),
	'network.getNetworkReferences': z.lazy(() =>
		z.looseObject({ referenceResources: z.array(z.looseObject({})).nullish() }),
	),
	'network.listRadiusProfiles': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.listLaGs': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), type: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.getLagDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.listMcLagDomains': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.getMcLagDomain': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			lags: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			peers: z.array(z.looseObject({})).nullish(),
		}),
	),
	'network.listSwitchStacks': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.getSwitchStack': z.lazy(() =>
		z.looseObject({
			deviceId: identifier.nullish(),
			id: identifier.nullish(),
			lags: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			units: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
		}),
	),
	'network.listTrafficMatchingLists': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.createTrafficMatchingList': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.deleteTrafficMatchingList': z.lazy(() => z.null()),
	'network.getTrafficMatchingList': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.updateTrafficMatchingList': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
		}),
	),
	'network.listVpnServers': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.listSiteToSiteVpnTunnels': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.listWanInterfaces': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.listWifiBroadcasts': z.lazy(() =>
		z.looseObject({
			count: numeric.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			totalCount: numeric.nullish(),
		}),
	),
	'network.createWifiBroadcast': z.lazy(() =>
		z.looseObject({
			basicDataRateKbpsByFrequencyGHz: z
				.looseObject({ '5': numeric.nullish(), '2.4': numeric.nullish() })
				.nullish(),
			blackoutScheduleConfiguration: z
				.looseObject({ days: z.array(z.json()).nullish() })
				.nullish(),
			broadcastingDeviceFilter: z
				.looseObject({ type: z.string().nullish() })
				.nullish(),
			channel2gLockedTo6: z.boolean().nullish(),
			clientFilteringPolicy: z
				.looseObject({
					action: z.string().nullish(),
					macAddressFilter: z.array(z.string()).nullish(),
				})
				.nullish(),
			clientIsolationEnabled: z.boolean().nullish(),
			dtimPeriod2gLockedTo3: z.boolean().nullish(),
			enabled: z.boolean().nullish(),
			hideName: z.boolean().nullish(),
			id: identifier.nullish(),
			mdnsProxyConfiguration: z
				.looseObject({ mode: z.string().nullish() })
				.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			multicastFilteringPolicy: z
				.looseObject({ action: z.string().nullish() })
				.nullish(),
			multicastToUnicastConversionEnabled: z.boolean().nullish(),
			name: z.string().nullish(),
			network: z.looseObject({ type: z.string().nullish() }).nullish(),
			securityConfiguration: z
				.looseObject({
					radiusConfiguration: z.json().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
			uapsdEnabled: z.boolean().nullish(),
		}),
	),
	'network.deleteWifiBroadcast': z.lazy(() => z.null()),
	'network.getWifiBroadcastDetails': z.lazy(() =>
		z.looseObject({
			basicDataRateKbpsByFrequencyGHz: z
				.looseObject({ '5': numeric.nullish(), '2.4': numeric.nullish() })
				.nullish(),
			blackoutScheduleConfiguration: z
				.looseObject({ days: z.array(z.json()).nullish() })
				.nullish(),
			broadcastingDeviceFilter: z
				.looseObject({ type: z.string().nullish() })
				.nullish(),
			channel2gLockedTo6: z.boolean().nullish(),
			clientFilteringPolicy: z
				.looseObject({
					action: z.string().nullish(),
					macAddressFilter: z.array(z.string()).nullish(),
				})
				.nullish(),
			clientIsolationEnabled: z.boolean().nullish(),
			dtimPeriod2gLockedTo3: z.boolean().nullish(),
			enabled: z.boolean().nullish(),
			hideName: z.boolean().nullish(),
			id: identifier.nullish(),
			mdnsProxyConfiguration: z
				.looseObject({ mode: z.string().nullish() })
				.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			multicastFilteringPolicy: z
				.looseObject({ action: z.string().nullish() })
				.nullish(),
			multicastToUnicastConversionEnabled: z.boolean().nullish(),
			name: z.string().nullish(),
			network: z.looseObject({ type: z.string().nullish() }).nullish(),
			securityConfiguration: z
				.looseObject({
					radiusConfiguration: z.json().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
			uapsdEnabled: z.boolean().nullish(),
		}),
	),
	'network.updateWifiBroadcast': z.lazy(() =>
		z.looseObject({
			basicDataRateKbpsByFrequencyGHz: z
				.looseObject({ '5': numeric.nullish(), '2.4': numeric.nullish() })
				.nullish(),
			blackoutScheduleConfiguration: z
				.looseObject({ days: z.array(z.json()).nullish() })
				.nullish(),
			broadcastingDeviceFilter: z
				.looseObject({ type: z.string().nullish() })
				.nullish(),
			channel2gLockedTo6: z.boolean().nullish(),
			clientFilteringPolicy: z
				.looseObject({
					action: z.string().nullish(),
					macAddressFilter: z.array(z.string()).nullish(),
				})
				.nullish(),
			clientIsolationEnabled: z.boolean().nullish(),
			dtimPeriod2gLockedTo3: z.boolean().nullish(),
			enabled: z.boolean().nullish(),
			hideName: z.boolean().nullish(),
			id: identifier.nullish(),
			mdnsProxyConfiguration: z
				.looseObject({ mode: z.string().nullish() })
				.nullish(),
			metadata: z.looseObject({ origin: z.string().nullish() }).nullish(),
			multicastFilteringPolicy: z
				.looseObject({ action: z.string().nullish() })
				.nullish(),
			multicastToUnicastConversionEnabled: z.boolean().nullish(),
			name: z.string().nullish(),
			network: z.looseObject({ type: z.string().nullish() }).nullish(),
			securityConfiguration: z
				.looseObject({
					radiusConfiguration: z.json().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
			uapsdEnabled: z.boolean().nullish(),
		}),
	),
	'protect.getApplicationInformation': z.lazy(() =>
		z.looseObject({ applicationVersion: z.string().nullish() }),
	),
	'protect.getViewerDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			liveview: z.json().nullish(),
			streamLimit: numeric.nullish(),
		}),
	),
	'protect.patchViewerSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			liveview: z.json().nullish(),
			streamLimit: numeric.nullish(),
		}),
	),
	'protect.listViewers': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				liveview: z.json().nullish(),
				streamLimit: numeric.nullish(),
			}),
		),
	),
	'protect.getLiveViewDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			isGlobal: z.boolean().nullish(),
			owner: z.string().nullish(),
			layout: numeric.nullish(),
			slots: z.array(z.looseObject({})).nullish(),
		}),
	),
	'protect.patchLiveViewConfiguration': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			isGlobal: z.boolean().nullish(),
			owner: z.string().nullish(),
			layout: numeric.nullish(),
			slots: z.array(z.looseObject({})).nullish(),
		}),
	),
	'protect.listLiveViews': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				name: z.string().nullish(),
				isDefault: z.boolean().nullish(),
				isGlobal: z.boolean().nullish(),
				owner: z.string().nullish(),
				layout: numeric.nullish(),
				slots: z.array(z.json()).nullish(),
			}),
		),
	),
	'protect.createLiveView': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			isGlobal: z.boolean().nullish(),
			owner: z.string().nullish(),
			layout: numeric.nullish(),
			slots: z.array(z.looseObject({})).nullish(),
		}),
	),
	'protect.startACameraPtzPatrol': z.lazy(() => z.null()),
	'protect.stopActiveCameraPtzPatrol': z.lazy(() => z.null()),
	'protect.movePtzCameraToPreset': z.lazy(() => z.null()),
	'protect.sendAWebhookToTheAlarmManager': z.lazy(() => z.null()),
	'protect.listArmProfiles': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				automations: z.array(z.string()).nullish(),
				creator: z.json().nullish(),
				schedules: z.array(z.json()).nullish(),
				recordEverything: z.boolean().nullish(),
				activationDelay: z.json().nullish(),
				createdAt: numeric.nullish(),
				updatedAt: numeric.nullish(),
			}),
		),
	),
	'protect.createArmProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			automations: z.array(z.string()).nullish(),
			creator: z.json().nullish(),
			schedules: z.array(z.looseObject({})).nullish(),
			recordEverything: z.boolean().nullish(),
			activationDelay: z.json().nullish(),
			createdAt: numeric.nullish(),
			updatedAt: numeric.nullish(),
		}),
	),
	'protect.setCurrentArmProfile': z.lazy(() => z.null()),
	'protect.updateArmProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			automations: z.array(z.string()).nullish(),
			creator: z.json().nullish(),
			schedules: z.array(z.looseObject({})).nullish(),
			recordEverything: z.boolean().nullish(),
			activationDelay: z.json().nullish(),
			createdAt: numeric.nullish(),
			updatedAt: numeric.nullish(),
		}),
	),
	'protect.deleteArmProfile': z.lazy(() => z.null()),
	'protect.enableArmAlarm': z.lazy(() => z.null()),
	'protect.disableArmAlarm': z.lazy(() => z.null()),
	'protect.getExternalArmProfiles': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				title: z.string().nullish(),
				alarm_ids: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				state: z.string().nullish(),
				state_set_at: z.string().nullish(),
				state_promotion_due_at: z.string().nullish(),
				schedule: z.looseObject({}).nullish(),
				updated_at: z.string().nullish(),
				created_by: z.string().nullish(),
				updated_by: z.string().nullish(),
				active_breach_id: identifier.nullish(),
				has_pin: z.boolean().nullish(),
				arms_without_pin: z.boolean().nullish(),
				skips_pin_lockout: z.boolean().nullish(),
				activation_delay: numeric.nullish(),
				deactivation_delay: numeric.nullish(),
			}),
		),
	),
	'protect.createAnExternalArmProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			title: z.string().nullish(),
			alarm_ids: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			state: z.string().nullish(),
			state_set_at: z.string().nullish(),
			state_promotion_due_at: z.string().nullish(),
			schedule: z
				.looseObject({
					sun: z.json().nullish(),
					mon: z.json().nullish(),
					tue: z.json().nullish(),
					wed: z.json().nullish(),
					thu: z.json().nullish(),
					fri: z.json().nullish(),
					sat: z.json().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			active_breach_id: identifier.nullish(),
			has_pin: z.boolean().nullish(),
			arms_without_pin: z.boolean().nullish(),
			skips_pin_lockout: z.boolean().nullish(),
			activation_delay: numeric.nullish(),
			deactivation_delay: numeric.nullish(),
		}),
	),
	'protect.getAnExternalArmProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			title: z.string().nullish(),
			alarm_ids: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			state: z.string().nullish(),
			state_set_at: z.string().nullish(),
			state_promotion_due_at: z.string().nullish(),
			schedule: z
				.looseObject({
					sun: z.json().nullish(),
					mon: z.json().nullish(),
					tue: z.json().nullish(),
					wed: z.json().nullish(),
					thu: z.json().nullish(),
					fri: z.json().nullish(),
					sat: z.json().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			active_breach_id: identifier.nullish(),
			has_pin: z.boolean().nullish(),
			arms_without_pin: z.boolean().nullish(),
			skips_pin_lockout: z.boolean().nullish(),
			activation_delay: numeric.nullish(),
			deactivation_delay: numeric.nullish(),
		}),
	),
	'protect.updateAnExternalArmProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			title: z.string().nullish(),
			alarm_ids: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			state: z.string().nullish(),
			state_set_at: z.string().nullish(),
			state_promotion_due_at: z.string().nullish(),
			schedule: z
				.looseObject({
					sun: z.json().nullish(),
					mon: z.json().nullish(),
					tue: z.json().nullish(),
					wed: z.json().nullish(),
					thu: z.json().nullish(),
					fri: z.json().nullish(),
					sat: z.json().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			active_breach_id: identifier.nullish(),
			has_pin: z.boolean().nullish(),
			arms_without_pin: z.boolean().nullish(),
			skips_pin_lockout: z.boolean().nullish(),
			activation_delay: numeric.nullish(),
			deactivation_delay: numeric.nullish(),
		}),
	),
	'protect.deleteAnExternalArmProfile': z.lazy(() => z.null()),
	'protect.armAnExternalArmProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			title: z.string().nullish(),
			alarm_ids: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			state: z.string().nullish(),
			state_set_at: z.string().nullish(),
			state_promotion_due_at: z.string().nullish(),
			schedule: z
				.looseObject({
					sun: z.json().nullish(),
					mon: z.json().nullish(),
					tue: z.json().nullish(),
					wed: z.json().nullish(),
					thu: z.json().nullish(),
					fri: z.json().nullish(),
					sat: z.json().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			active_breach_id: identifier.nullish(),
			has_pin: z.boolean().nullish(),
			arms_without_pin: z.boolean().nullish(),
			skips_pin_lockout: z.boolean().nullish(),
			activation_delay: numeric.nullish(),
			deactivation_delay: numeric.nullish(),
		}),
	),
	'protect.disarmAnExternalArmProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			title: z.string().nullish(),
			alarm_ids: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			state: z.string().nullish(),
			state_set_at: z.string().nullish(),
			state_promotion_due_at: z.string().nullish(),
			schedule: z
				.looseObject({
					sun: z.json().nullish(),
					mon: z.json().nullish(),
					tue: z.json().nullish(),
					wed: z.json().nullish(),
					thu: z.json().nullish(),
					fri: z.json().nullish(),
					sat: z.json().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			active_breach_id: identifier.nullish(),
			has_pin: z.boolean().nullish(),
			arms_without_pin: z.boolean().nullish(),
			skips_pin_lockout: z.boolean().nullish(),
			activation_delay: numeric.nullish(),
			deactivation_delay: numeric.nullish(),
		}),
	),
	'protect.getLightDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			lightModeSettings: z
				.looseObject({ mode: z.json().nullish(), enableAt: z.json().nullish() })
				.nullish(),
			lightDeviceSettings: z
				.looseObject({
					isIndicatorEnabled: z.boolean().nullish(),
					pirDuration: numeric.nullish(),
					pirSensitivity: numeric.nullish(),
					ledLevel: numeric.nullish(),
				})
				.nullish(),
			isDark: z.boolean().nullish(),
			isLightOn: z.boolean().nullish(),
			isLightForceEnabled: z.boolean().nullish(),
			lastMotion: numeric.nullish(),
			isPirMotionDetected: z.boolean().nullish(),
			camera: z.json().nullish(),
		}),
	),
	'protect.patchLightSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			lightModeSettings: z
				.looseObject({ mode: z.json().nullish(), enableAt: z.json().nullish() })
				.nullish(),
			lightDeviceSettings: z
				.looseObject({
					isIndicatorEnabled: z.boolean().nullish(),
					pirDuration: numeric.nullish(),
					pirSensitivity: numeric.nullish(),
					ledLevel: numeric.nullish(),
				})
				.nullish(),
			isDark: z.boolean().nullish(),
			isLightOn: z.boolean().nullish(),
			isLightForceEnabled: z.boolean().nullish(),
			lastMotion: numeric.nullish(),
			isPirMotionDetected: z.boolean().nullish(),
			camera: z.json().nullish(),
		}),
	),
	'protect.listLights': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				lightModeSettings: z.looseObject({}).nullish(),
				lightDeviceSettings: z.looseObject({}).nullish(),
				isDark: z.boolean().nullish(),
				isLightOn: z.boolean().nullish(),
				isLightForceEnabled: z.boolean().nullish(),
				lastMotion: numeric.nullish(),
				isPirMotionDetected: z.boolean().nullish(),
				camera: z.json().nullish(),
			}),
		),
	),
	'protect.getCameraDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			isMicEnabled: z.boolean().nullish(),
			osdSettings: z
				.looseObject({
					isNameEnabled: z.boolean().nullish(),
					isDateEnabled: z.boolean().nullish(),
					isLogoEnabled: z.boolean().nullish(),
					isDebugEnabled: z.boolean().nullish(),
					overlayLocation: z.string().nullish(),
				})
				.nullish(),
			ledSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					welcomeLed: z.boolean().nullish(),
					floodLed: z.boolean().nullish(),
				})
				.nullish(),
			lcdMessage: z
				.looseObject({
					type: z.string().nullish(),
					resetAt: numeric.nullish(),
					text: z.string().nullish(),
				})
				.nullish(),
			micVolume: numeric.nullish(),
			activePatrolSlot: z.json().nullish(),
			videoMode: z.string().nullish(),
			hdrType: z.string().nullish(),
			featureFlags: z
				.looseObject({
					supportFullHdSnapshot: z.boolean().nullish(),
					hasHdr: z.boolean().nullish(),
					smartDetectTypes: z.array(z.string()).nullish(),
					smartDetectAudioTypes: z.array(z.string()).nullish(),
					videoModes: z.array(z.string()).nullish(),
					hasMic: z.boolean().nullish(),
					hasLedStatus: z.boolean().nullish(),
					hasSpeaker: z.boolean().nullish(),
				})
				.nullish(),
			smartDetectSettings: z
				.looseObject({
					objectTypes: z.array(z.string()).nullish(),
					audioTypes: z.array(z.string()).nullish(),
				})
				.nullish(),
			hasPackageCamera: z.boolean().nullish(),
		}),
	),
	'protect.patchCameraSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			isMicEnabled: z.boolean().nullish(),
			osdSettings: z
				.looseObject({
					isNameEnabled: z.boolean().nullish(),
					isDateEnabled: z.boolean().nullish(),
					isLogoEnabled: z.boolean().nullish(),
					isDebugEnabled: z.boolean().nullish(),
					overlayLocation: z.string().nullish(),
				})
				.nullish(),
			ledSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					welcomeLed: z.boolean().nullish(),
					floodLed: z.boolean().nullish(),
				})
				.nullish(),
			lcdMessage: z
				.looseObject({
					type: z.string().nullish(),
					resetAt: numeric.nullish(),
					text: z.string().nullish(),
				})
				.nullish(),
			micVolume: numeric.nullish(),
			activePatrolSlot: z.json().nullish(),
			videoMode: z.string().nullish(),
			hdrType: z.string().nullish(),
			featureFlags: z
				.looseObject({
					supportFullHdSnapshot: z.boolean().nullish(),
					hasHdr: z.boolean().nullish(),
					smartDetectTypes: z.array(z.string()).nullish(),
					smartDetectAudioTypes: z.array(z.string()).nullish(),
					videoModes: z.array(z.string()).nullish(),
					hasMic: z.boolean().nullish(),
					hasLedStatus: z.boolean().nullish(),
					hasSpeaker: z.boolean().nullish(),
				})
				.nullish(),
			smartDetectSettings: z
				.looseObject({
					objectTypes: z.array(z.string()).nullish(),
					audioTypes: z.array(z.string()).nullish(),
				})
				.nullish(),
			hasPackageCamera: z.boolean().nullish(),
		}),
	),
	'protect.listCameras': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				isMicEnabled: z.boolean().nullish(),
				osdSettings: z.looseObject({}).nullish(),
				ledSettings: z.looseObject({}).nullish(),
				lcdMessage: z.looseObject({ type: z.string().nullish() }).nullish(),
				micVolume: numeric.nullish(),
				activePatrolSlot: z.json().nullish(),
				videoMode: z.string().nullish(),
				hdrType: z.string().nullish(),
				featureFlags: z.looseObject({}).nullish(),
				smartDetectSettings: z.looseObject({}).nullish(),
				hasPackageCamera: z.boolean().nullish(),
			}),
		),
	),
	'protect.getCameraSnapshot': z.lazy(() => FileOutputSchema),
	'protect.permanentlyDisableCameraMicrophone': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			isMicEnabled: z.boolean().nullish(),
			osdSettings: z
				.looseObject({
					isNameEnabled: z.boolean().nullish(),
					isDateEnabled: z.boolean().nullish(),
					isLogoEnabled: z.boolean().nullish(),
					isDebugEnabled: z.boolean().nullish(),
					overlayLocation: z.string().nullish(),
				})
				.nullish(),
			ledSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					welcomeLed: z.boolean().nullish(),
					floodLed: z.boolean().nullish(),
				})
				.nullish(),
			lcdMessage: z
				.looseObject({
					type: z.string().nullish(),
					resetAt: numeric.nullish(),
					text: z.string().nullish(),
				})
				.nullish(),
			micVolume: numeric.nullish(),
			activePatrolSlot: z.json().nullish(),
			videoMode: z.string().nullish(),
			hdrType: z.string().nullish(),
			featureFlags: z
				.looseObject({
					supportFullHdSnapshot: z.boolean().nullish(),
					hasHdr: z.boolean().nullish(),
					smartDetectTypes: z.array(z.string()).nullish(),
					smartDetectAudioTypes: z.array(z.string()).nullish(),
					videoModes: z.array(z.string()).nullish(),
					hasMic: z.boolean().nullish(),
					hasLedStatus: z.boolean().nullish(),
					hasSpeaker: z.boolean().nullish(),
				})
				.nullish(),
			smartDetectSettings: z
				.looseObject({
					objectTypes: z.array(z.string()).nullish(),
					audioTypes: z.array(z.string()).nullish(),
				})
				.nullish(),
			hasPackageCamera: z.boolean().nullish(),
		}),
	),
	'protect.getSensorDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			mountType: z.string().nullish(),
			batteryStatus: z
				.looseObject({
					percentage: numeric.nullish(),
					isLow: z.boolean().nullish(),
				})
				.nullish(),
			featureFlags: z
				.looseObject({
					temperature: z.looseObject({}).nullish(),
					humidity: z.looseObject({}).nullish(),
					light: z.looseObject({}).nullish(),
					motion: z.looseObject({}).nullish(),
					waterLeak: z.looseObject({}).nullish(),
					open: z.looseObject({}).nullish(),
					tamper: z.looseObject({}).nullish(),
					smoke: z.looseObject({}).nullish(),
				})
				.nullish(),
			stats: z
				.looseObject({
					light: z
						.looseObject({
							value: z.json().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					humidity: z
						.looseObject({
							value: z.json().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					temperature: z
						.looseObject({
							value: z.json().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			lightSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					margin: numeric.nullish(),
					lowThreshold: numeric.nullish(),
					highThreshold: numeric.nullish(),
				})
				.nullish(),
			humiditySettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					margin: numeric.nullish(),
					lowThreshold: numeric.nullish(),
					highThreshold: numeric.nullish(),
				})
				.nullish(),
			temperatureSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					margin: numeric.nullish(),
					lowThreshold: numeric.nullish(),
					highThreshold: numeric.nullish(),
				})
				.nullish(),
			isOpened: z.boolean().nullish(),
			openStatusChangedAt: numeric.nullish(),
			isMotionDetected: z.boolean().nullish(),
			motionDetectedAt: numeric.nullish(),
			motionSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					sensitivity: numeric.nullish(),
					sensitivityWhenArmed: numeric.nullish(),
				})
				.nullish(),
			glassBreakSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					sensitivity: numeric.nullish(),
					sensitivityWhenArmed: numeric.nullish(),
				})
				.nullish(),
			scheduleMode: z.string().nullish(),
			armProfileIds: z.array(z.string()).nullish(),
			hasCustomSensitivityWhenArmed: z.boolean().nullish(),
			alarmTriggeredAt: numeric.nullish(),
			alarmSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			leakDetectedAt: numeric.nullish(),
			externalLeakDetectedAt: numeric.nullish(),
			leakSettings: z
				.looseObject({
					isInternalEnabled: z.boolean().nullish(),
					isExternalEnabled: z.boolean().nullish(),
				})
				.nullish(),
			tamperingDetectedAt: numeric.nullish(),
			isMountedIncorrectly: z.boolean().nullish(),
			wirelessConnectionState: z
				.looseObject({
					signalState: z.looseObject({}).nullish(),
					batteryStatus: z.looseObject({}).nullish(),
					bridge: z.json().nullish(),
				})
				.nullish(),
		}),
	),
	'protect.patchSensorSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			mountType: z.string().nullish(),
			batteryStatus: z
				.looseObject({
					percentage: numeric.nullish(),
					isLow: z.boolean().nullish(),
				})
				.nullish(),
			featureFlags: z
				.looseObject({
					temperature: z.looseObject({}).nullish(),
					humidity: z.looseObject({}).nullish(),
					light: z.looseObject({}).nullish(),
					motion: z.looseObject({}).nullish(),
					waterLeak: z.looseObject({}).nullish(),
					open: z.looseObject({}).nullish(),
					tamper: z.looseObject({}).nullish(),
					smoke: z.looseObject({}).nullish(),
				})
				.nullish(),
			stats: z
				.looseObject({
					light: z
						.looseObject({
							value: z.json().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					humidity: z
						.looseObject({
							value: z.json().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					temperature: z
						.looseObject({
							value: z.json().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			lightSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					margin: numeric.nullish(),
					lowThreshold: numeric.nullish(),
					highThreshold: numeric.nullish(),
				})
				.nullish(),
			humiditySettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					margin: numeric.nullish(),
					lowThreshold: numeric.nullish(),
					highThreshold: numeric.nullish(),
				})
				.nullish(),
			temperatureSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					margin: numeric.nullish(),
					lowThreshold: numeric.nullish(),
					highThreshold: numeric.nullish(),
				})
				.nullish(),
			isOpened: z.boolean().nullish(),
			openStatusChangedAt: numeric.nullish(),
			isMotionDetected: z.boolean().nullish(),
			motionDetectedAt: numeric.nullish(),
			motionSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					sensitivity: numeric.nullish(),
					sensitivityWhenArmed: numeric.nullish(),
				})
				.nullish(),
			glassBreakSettings: z
				.looseObject({
					isEnabled: z.boolean().nullish(),
					sensitivity: numeric.nullish(),
					sensitivityWhenArmed: numeric.nullish(),
				})
				.nullish(),
			scheduleMode: z.string().nullish(),
			armProfileIds: z.array(z.string()).nullish(),
			hasCustomSensitivityWhenArmed: z.boolean().nullish(),
			alarmTriggeredAt: numeric.nullish(),
			alarmSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			leakDetectedAt: numeric.nullish(),
			externalLeakDetectedAt: numeric.nullish(),
			leakSettings: z
				.looseObject({
					isInternalEnabled: z.boolean().nullish(),
					isExternalEnabled: z.boolean().nullish(),
				})
				.nullish(),
			tamperingDetectedAt: numeric.nullish(),
			isMountedIncorrectly: z.boolean().nullish(),
			wirelessConnectionState: z
				.looseObject({
					signalState: z.looseObject({}).nullish(),
					batteryStatus: z.looseObject({}).nullish(),
					bridge: z.json().nullish(),
				})
				.nullish(),
		}),
	),
	'protect.listSensors': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				mountType: z.string().nullish(),
				batteryStatus: z.looseObject({}).nullish(),
				featureFlags: z.looseObject({}).nullish(),
				stats: z.looseObject({}).nullish(),
				lightSettings: z.looseObject({}).nullish(),
				humiditySettings: z.looseObject({}).nullish(),
				temperatureSettings: z.looseObject({}).nullish(),
				isOpened: z.boolean().nullish(),
				openStatusChangedAt: numeric.nullish(),
				isMotionDetected: z.boolean().nullish(),
				motionDetectedAt: numeric.nullish(),
				motionSettings: z.looseObject({}).nullish(),
				glassBreakSettings: z.looseObject({}).nullish(),
				scheduleMode: z.string().nullish(),
				armProfileIds: z.array(z.string()).nullish(),
				hasCustomSensitivityWhenArmed: z.boolean().nullish(),
				alarmTriggeredAt: numeric.nullish(),
				alarmSettings: z.looseObject({}).nullish(),
				leakDetectedAt: numeric.nullish(),
				externalLeakDetectedAt: numeric.nullish(),
				leakSettings: z.looseObject({}).nullish(),
				tamperingDetectedAt: numeric.nullish(),
				isMountedIncorrectly: z.boolean().nullish(),
				wirelessConnectionState: z.looseObject({}).nullish(),
			}),
		),
	),
	'protect.getSirenDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			volume: numeric.nullish(),
			ledSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			sirenStatus: z
				.looseObject({
					isActive: z.boolean().nullish(),
					activatedAt: numeric.nullish(),
					duration: z.json().nullish(),
				})
				.nullish(),
			connectionType: z.string().nullish(),
			wirelessConnectionState: z
				.looseObject({
					signalState: z.looseObject({}).nullish(),
					batteryStatus: z.looseObject({}).nullish(),
					bridge: z.json().nullish(),
				})
				.nullish(),
		}),
	),
	'protect.patchSirenSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			volume: numeric.nullish(),
			ledSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			sirenStatus: z
				.looseObject({
					isActive: z.boolean().nullish(),
					activatedAt: numeric.nullish(),
					duration: z.json().nullish(),
				})
				.nullish(),
			connectionType: z.string().nullish(),
			wirelessConnectionState: z
				.looseObject({
					signalState: z.looseObject({}).nullish(),
					batteryStatus: z.looseObject({}).nullish(),
					bridge: z.json().nullish(),
				})
				.nullish(),
		}),
	),
	'protect.listSirens': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				volume: numeric.nullish(),
				ledSettings: z.looseObject({}).nullish(),
				sirenStatus: z.looseObject({}).nullish(),
				connectionType: z.string().nullish(),
				wirelessConnectionState: z.looseObject({}).nullish(),
			}),
		),
	),
	'protect.playSiren': z.lazy(() => z.null()),
	'protect.stopSiren': z.lazy(() => z.null()),
	'protect.testSirenSound': z.lazy(() => z.null()),
	'protect.getFobDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			awayState: z.string().nullish(),
			buttonLabels: z.string().nullish(),
			featureFlags: z
				.looseObject({
					buttons: z.array(z.string()).nullish(),
					hasKeypad: z.boolean().nullish(),
				})
				.nullish(),
			armControlSettings: z
				.looseObject({
					enabled: z.boolean().nullish(),
					armProfileId: identifier.nullish(),
					nightProfileId: identifier.nullish(),
				})
				.nullish(),
			keypadSettings: z
				.looseObject({
					beepEnabled: z.boolean().nullish(),
					beepVolume: numeric.nullish(),
					armIndicatorEnabled: z.boolean().nullish(),
					armIndicatorInterval: numeric.nullish(),
					armIndicatorBrightness: numeric.nullish(),
					nightIndicatorEnabled: z.boolean().nullish(),
					nightIndicatorInterval: numeric.nullish(),
					nightIndicatorBrightness: numeric.nullish(),
				})
				.nullish(),
			wirelessConnectionState: z
				.looseObject({
					signalState: z.looseObject({}).nullish(),
					batteryStatus: z.looseObject({}).nullish(),
					bridge: z.json().nullish(),
				})
				.nullish(),
		}),
	),
	'protect.patchFobSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			awayState: z.string().nullish(),
			buttonLabels: z.string().nullish(),
			featureFlags: z
				.looseObject({
					buttons: z.array(z.string()).nullish(),
					hasKeypad: z.boolean().nullish(),
				})
				.nullish(),
			armControlSettings: z
				.looseObject({
					enabled: z.boolean().nullish(),
					armProfileId: identifier.nullish(),
					nightProfileId: identifier.nullish(),
				})
				.nullish(),
			keypadSettings: z
				.looseObject({
					beepEnabled: z.boolean().nullish(),
					beepVolume: numeric.nullish(),
					armIndicatorEnabled: z.boolean().nullish(),
					armIndicatorInterval: numeric.nullish(),
					armIndicatorBrightness: numeric.nullish(),
					nightIndicatorEnabled: z.boolean().nullish(),
					nightIndicatorInterval: numeric.nullish(),
					nightIndicatorBrightness: numeric.nullish(),
				})
				.nullish(),
			wirelessConnectionState: z
				.looseObject({
					signalState: z.looseObject({}).nullish(),
					batteryStatus: z.looseObject({}).nullish(),
					bridge: z.json().nullish(),
				})
				.nullish(),
		}),
	),
	'protect.listFobs': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				awayState: z.string().nullish(),
				buttonLabels: z.string().nullish(),
				featureFlags: z.looseObject({}).nullish(),
				armControlSettings: z.looseObject({}).nullish(),
				keypadSettings: z.looseObject({}).nullish(),
				wirelessConnectionState: z.looseObject({}).nullish(),
			}),
		),
	),
	'protect.getRelayDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			ledSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			outputs: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
			inputs: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
			wirelessConnectionState: z
				.looseObject({
					signalState: z.looseObject({}).nullish(),
					batteryStatus: z.looseObject({}).nullish(),
					bridge: z.json().nullish(),
				})
				.nullish(),
		}),
	),
	'protect.patchRelaySettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			ledSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			outputs: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
			inputs: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
			wirelessConnectionState: z
				.looseObject({
					signalState: z.looseObject({}).nullish(),
					batteryStatus: z.looseObject({}).nullish(),
					bridge: z.json().nullish(),
				})
				.nullish(),
		}),
	),
	'protect.listRelays': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				ledSettings: z.looseObject({}).nullish(),
				outputs: z.array(z.json()).nullish(),
				inputs: z.array(z.json()).nullish(),
				wirelessConnectionState: z.looseObject({}).nullish(),
			}),
		),
	),
	'protect.activateRelayOutput': z.lazy(() => z.null()),
	'protect.getSpeakerDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			volume: numeric.nullish(),
			micVolume: numeric.nullish(),
			isMicEnabled: z.boolean().nullish(),
			speakerState: z
				.looseObject({
					status: z.string().nullish(),
					mode: z.string().nullish(),
				})
				.nullish(),
			featureFlags: z.looseObject({ hasMic: z.boolean().nullish() }).nullish(),
		}),
	),
	'protect.patchSpeakerSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			volume: numeric.nullish(),
			micVolume: numeric.nullish(),
			isMicEnabled: z.boolean().nullish(),
			speakerState: z
				.looseObject({
					status: z.string().nullish(),
					mode: z.string().nullish(),
				})
				.nullish(),
			featureFlags: z.looseObject({ hasMic: z.boolean().nullish() }).nullish(),
		}),
	),
	'protect.listSpeakers': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				volume: numeric.nullish(),
				micVolume: numeric.nullish(),
				isMicEnabled: z.boolean().nullish(),
				speakerState: z.looseObject({ status: z.string().nullish() }).nullish(),
				featureFlags: z.looseObject({}).nullish(),
			}),
		),
	),
	'protect.testSpeakerSound': z.lazy(() => z.null()),
	'protect.stopSpeakerSiren': z.lazy(() => z.null()),
	'protect.getBridgeDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			platform: z.string().nullish(),
			clients: z.array(z.string()).nullish(),
			maxClients: numeric.nullish(),
		}),
	),
	'protect.patchBridgeSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			platform: z.string().nullish(),
			clients: z.array(z.string()).nullish(),
			maxClients: numeric.nullish(),
		}),
	),
	'protect.listBridges': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				platform: z.string().nullish(),
				clients: z.array(z.string()).nullish(),
				maxClients: numeric.nullish(),
			}),
		),
	),
	'protect.getLinkStationDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			isAlarmHub: z.boolean().nullish(),
			ledSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			lastEvent: numeric.nullish(),
			alarmHub: z
				.looseObject({
					armed: z.string().nullish(),
					battery: z.looseObject({}).nullish(),
					buckboost: z.string().nullish(),
					connector: z.looseObject({}).nullish(),
					cover: z.looseObject({ status: z.string().nullish() }).nullish(),
					deviceTamperStatus: z.string().nullish(),
					currentMeterChannelStatus: z.record(z.string(), z.json()).nullish(),
					currentMeterStatus: z.record(z.string(), z.json()).nullish(),
					inputPower: z.looseObject({}).nullish(),
					poeout: z.looseObject({}).nullish(),
					powerMeter: z.record(z.string(), z.json()).nullish(),
					output: z.record(z.string(), z.json()).nullish(),
					input: z.record(z.string(), z.json()).nullish(),
					inputTerminalStatus: z.record(z.string(), z.json()).nullish(),
					outputTerminalStatus: z.record(z.string(), z.json()).nullish(),
					emergencyTerminalStatus: z.looseObject({}).nullish(),
					auxiliaryPowerTerminalStatus: z
						.record(z.string(), z.json())
						.nullish(),
				})
				.nullish(),
			threadState: z.looseObject({ network: z.json().nullish() }).nullish(),
		}),
	),
	'protect.patchLinkStationSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			isAlarmHub: z.boolean().nullish(),
			ledSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			lastEvent: numeric.nullish(),
			alarmHub: z
				.looseObject({
					armed: z.string().nullish(),
					battery: z.looseObject({}).nullish(),
					buckboost: z.string().nullish(),
					connector: z.looseObject({}).nullish(),
					cover: z.looseObject({ status: z.string().nullish() }).nullish(),
					deviceTamperStatus: z.string().nullish(),
					currentMeterChannelStatus: z.record(z.string(), z.json()).nullish(),
					currentMeterStatus: z.record(z.string(), z.json()).nullish(),
					inputPower: z.looseObject({}).nullish(),
					poeout: z.looseObject({}).nullish(),
					powerMeter: z.record(z.string(), z.json()).nullish(),
					output: z.record(z.string(), z.json()).nullish(),
					input: z.record(z.string(), z.json()).nullish(),
					inputTerminalStatus: z.record(z.string(), z.json()).nullish(),
					outputTerminalStatus: z.record(z.string(), z.json()).nullish(),
					emergencyTerminalStatus: z.looseObject({}).nullish(),
					auxiliaryPowerTerminalStatus: z
						.record(z.string(), z.json())
						.nullish(),
				})
				.nullish(),
			threadState: z.looseObject({ network: z.json().nullish() }).nullish(),
		}),
	),
	'protect.listLinkStations': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				isAlarmHub: z.boolean().nullish(),
				ledSettings: z.looseObject({}).nullish(),
				lastEvent: numeric.nullish(),
				alarmHub: z.looseObject({}).nullish(),
				threadState: z.looseObject({}).nullish(),
			}),
		),
	),
	'protect.getAlarmHubDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			isAlarmHub: z.boolean().nullish(),
			ledSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			lastEvent: numeric.nullish(),
			alarmHub: z
				.looseObject({
					armed: z.string().nullish(),
					battery: z.looseObject({}).nullish(),
					buckboost: z.string().nullish(),
					connector: z.looseObject({}).nullish(),
					cover: z.looseObject({ status: z.string().nullish() }).nullish(),
					deviceTamperStatus: z.string().nullish(),
					currentMeterChannelStatus: z.record(z.string(), z.json()).nullish(),
					currentMeterStatus: z.record(z.string(), z.json()).nullish(),
					inputPower: z.looseObject({}).nullish(),
					poeout: z.looseObject({}).nullish(),
					powerMeter: z.record(z.string(), z.json()).nullish(),
					output: z.record(z.string(), z.json()).nullish(),
					input: z.record(z.string(), z.json()).nullish(),
					inputTerminalStatus: z.record(z.string(), z.json()).nullish(),
					outputTerminalStatus: z.record(z.string(), z.json()).nullish(),
					emergencyTerminalStatus: z.looseObject({}).nullish(),
					auxiliaryPowerTerminalStatus: z
						.record(z.string(), z.json())
						.nullish(),
				})
				.nullish(),
			threadState: z.looseObject({ network: z.json().nullish() }).nullish(),
		}),
	),
	'protect.patchAlarmHubSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			isAlarmHub: z.boolean().nullish(),
			ledSettings: z
				.looseObject({ isEnabled: z.boolean().nullish() })
				.nullish(),
			lastEvent: numeric.nullish(),
			alarmHub: z
				.looseObject({
					armed: z.string().nullish(),
					battery: z.looseObject({}).nullish(),
					buckboost: z.string().nullish(),
					connector: z.looseObject({}).nullish(),
					cover: z.looseObject({ status: z.string().nullish() }).nullish(),
					deviceTamperStatus: z.string().nullish(),
					currentMeterChannelStatus: z.record(z.string(), z.json()).nullish(),
					currentMeterStatus: z.record(z.string(), z.json()).nullish(),
					inputPower: z.looseObject({}).nullish(),
					poeout: z.looseObject({}).nullish(),
					powerMeter: z.record(z.string(), z.json()).nullish(),
					output: z.record(z.string(), z.json()).nullish(),
					input: z.record(z.string(), z.json()).nullish(),
					inputTerminalStatus: z.record(z.string(), z.json()).nullish(),
					outputTerminalStatus: z.record(z.string(), z.json()).nullish(),
					emergencyTerminalStatus: z.looseObject({}).nullish(),
					auxiliaryPowerTerminalStatus: z
						.record(z.string(), z.json())
						.nullish(),
				})
				.nullish(),
			threadState: z.looseObject({ network: z.json().nullish() }).nullish(),
		}),
	),
	'protect.listAlarmHubs': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				isAlarmHub: z.boolean().nullish(),
				ledSettings: z.looseObject({}).nullish(),
				lastEvent: numeric.nullish(),
				alarmHub: z.looseObject({}).nullish(),
				threadState: z.looseObject({}).nullish(),
			}),
		),
	),
	'protect.triggerAlarmHubOutput': z.lazy(() => z.null()),
	'protect.getNvrDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			featureFlags: z
				.looseObject({ useExternalAlarmManager: z.boolean().nullish() })
				.nullish(),
			doorbellSettings: z
				.looseObject({
					defaultMessageText: z.string().nullish(),
					defaultMessageResetTimeoutMs: numeric.nullish(),
					customMessages: z.array(z.string()).nullish(),
					customImages: z.array(z.json()).nullish(),
				})
				.nullish(),
			armMode: z
				.looseObject({
					status: z.string().nullish(),
					armProfileId: identifier.nullish(),
					armedAt: numeric.nullish(),
					willBeArmedAt: numeric.nullish(),
					breachDetectedAt: numeric.nullish(),
					breachEventCount: numeric.nullish(),
					breachTriggerEventId: identifier.nullish(),
					breachEventId: identifier.nullish(),
				})
				.nullish(),
		}),
	),
	'protect.uploadDeviceAssetFile': z.lazy(() =>
		z.looseObject({
			name: z.string().nullish(),
			type: z.string().nullish(),
			originalName: z.string().nullish(),
			path: z.string().nullish(),
		}),
	),
	'protect.getDeviceAssetFiles': z.lazy(() =>
		z.array(
			z.looseObject({
				name: z.string().nullish(),
				type: z.string().nullish(),
				originalName: z.string().nullish(),
				path: z.string().nullish(),
			}),
		),
	),
	'protect.getChimeDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			cameraIds: z.array(z.string()).nullish(),
			ringSettings: z.array(z.looseObject({})).nullish(),
		}),
	),
	'protect.patchChimeSettings': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			state: z.string().nullish(),
			name: z.json().nullish(),
			type: z.string().nullish(),
			guid: z.string().nullish(),
			mac: z.string().nullish(),
			cameraIds: z.array(z.string()).nullish(),
			ringSettings: z.array(z.looseObject({})).nullish(),
		}),
	),
	'protect.listChimes': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				modelKey: z.string().nullish(),
				state: z.string().nullish(),
				name: z.json().nullish(),
				type: z.string().nullish(),
				guid: z.string().nullish(),
				mac: z.string().nullish(),
				cameraIds: z.array(z.string()).nullish(),
				ringSettings: z.array(z.json()).nullish(),
			}),
		),
	),
	'protect.getUserDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
			ucoreUserId: identifier.nullish(),
			modelKey: z.string().nullish(),
		}),
	),
	'protect.listUsers': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				email: z.string().nullish(),
				ucoreUserId: identifier.nullish(),
				modelKey: z.string().nullish(),
			}),
		),
	),
	'protect.getIdentityUserDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			fullName: z.string().nullish(),
			email: z.string().nullish(),
			status: z.string().nullish(),
			modelKey: z.string().nullish(),
		}),
	),
	'protect.listIdentityUsers': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				fullName: z.string().nullish(),
				email: z.string().nullish(),
				status: z.string().nullish(),
				modelKey: z.string().nullish(),
			}),
		),
	),
	'protect.ingestAPosTransaction': z.lazy(() =>
		z.looseObject({
			created: z.boolean().nullish(),
			eventId: identifier.nullish(),
		}),
	),
	'mobility.listWorkspaces': z.lazy(() =>
		z.looseObject({
			total: numeric.nullish(),
			offset: numeric.nullish(),
			limit: numeric.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
			data: z.array(
				z.looseObject({
					workspace_id: identifier,
					workspace_name: z.string().nullish(),
					is_owner: z.boolean().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
	),
	'mobility.listWorkspaceAdmins': z.lazy(() =>
		z.looseObject({
			total: numeric.nullish(),
			offset: numeric.nullish(),
			limit: numeric.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
			data: z.array(
				z.looseObject({
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
	),
	'mobility.listDevices': z.lazy(() =>
		z.looseObject({
			total: numeric.nullish(),
			offset: numeric.nullish(),
			limit: numeric.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					model: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		}),
	),
	'mobility.getDeviceDetail': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					model: z.string().nullish(),
					state: z.string().nullish(),
					firmware_version: z.string().nullish(),
					mac_address: z.string().nullish(),
					wan_source: z.string().nullish(),
					wan_ip: z.string().nullish(),
					enabled_wans: z.array(z.string()).nullish(),
					isp: z.string().nullish(),
					lte_signal_level: z.string().nullish(),
					cellular_data_usage_bytes: numeric.nullish(),
					cellular_data_limit_bytes: numeric.nullish(),
					memory_usage_percent: numeric.nullish(),
					uptime_seconds: numeric.nullish(),
					client_count: numeric.nullish(),
					host_address: z.string().nullish(),
					poe_passthrough: z.boolean().nullish(),
					device_mode: z.string().nullish(),
					wifi_enabled: z.boolean().nullish(),
					wifi_ssid: z.string().nullish(),
					tx_power_level: z.string().nullish(),
					vpn_profile_name: z.string().nullish(),
					vpn_status: z.string().nullish(),
					firewall_rule_names: z.array(z.string()).nullish(),
					routing_rule_names: z.array(z.string()).nullish(),
					ddns_profile_names: z.array(z.string()).nullish(),
					subscription_plan: z.string().nullish(),
					subscription_status: z.string().nullish(),
					location: z.looseObject({}).nullish(),
				})
				.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
		}),
	),
	'mobility.updateDeviceName': z.lazy(() => z.null()),
	'mobility.listDeviceClients': z.lazy(() =>
		z.looseObject({
			total: numeric.nullish(),
			offset: numeric.nullish(),
			limit: numeric.nullish(),
			httpStatusCode: numeric.nullish(),
			traceId: identifier.nullish(),
			data: z.array(
				z.looseObject({
					mac: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
		}),
	),
	'mobility.updateLanDhcpSettings': z.lazy(() => z.null()),
	'mobility.updateWiFiSettings': z.lazy(() => z.null()),
	'innerSpace.getProjectDataForIntegration': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					shapes: z.array(z.json()).nullish(),
					plans: z.array(z.json()).nullish(),
					products: z.array(z.json()).nullish(),
					wallTypes: z.array(z.json()).nullish(),
					attenuationObjectTypes: z.array(z.json()).nullish(),
					project: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
		}),
	),
	'innerSpace.listFloorPlans': z.lazy(() =>
		z.looseObject({
			floor_plans: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'innerSpace.listAccessPoints': z.lazy(() =>
		z.looseObject({
			access_points: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						model: z.string().nullish(),
						mac: z.string().nullish(),
						serial: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'innerSpace.listSwitches': z.lazy(() =>
		z.looseObject({
			switches: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						model: z.string().nullish(),
						type: z.string().nullish(),
						mac: z.string().nullish(),
						serial: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'innerSpace.listUnplacedDeviceInventory': z.lazy(() =>
		z.looseObject({
			devices: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						model: z.string().nullish(),
						mac: z.string().nullish(),
						serial: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'innerSpace.downloadPlanAssetFile': z.lazy(() => FileOutputSchema),
	'protect.createSharedLiveView': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			isGlobal: z.boolean().nullish(),
			owner: z.string().nullish(),
			layout: numeric.nullish(),
			slots: z.array(z.looseObject({})).nullish(),
		}),
	),
	'protect.changeLiveViewVisibility': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			modelKey: z.string().nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			isGlobal: z.boolean().nullish(),
			owner: z.string().nullish(),
			layout: numeric.nullish(),
			slots: z.array(z.looseObject({})).nullish(),
		}),
	),
};
