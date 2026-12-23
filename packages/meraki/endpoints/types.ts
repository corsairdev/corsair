// https://developer.cisco.com/meraki/api-v1/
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
export const merakiEndpointInputSchemas = {
	'organizations.list': z.lazy(() =>
		z.strictObject({
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'organizations.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				management: z
					.strictObject({
						details: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'devices.get': z.lazy(() => z.strictObject({ serial: pathId })),
	'devices.update': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				name: z.string().nullable().optional(),
				tags: z.array(z.string()).optional(),
				lat: z.number().optional(),
				lng: z.number().optional(),
				address: z.string().nullable().optional(),
				notes: z.string().nullable().optional(),
				moveMapMarker: z.boolean().optional(),
				switchProfileId: stringId.nullable().optional(),
				floorPlanId: stringId.nullable().optional(),
			}),
		}),
	),
	'networks.get': z.lazy(() => z.strictObject({ networkId: pathId })),
	'networks.update': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				timeZone: z.string().optional(),
				tags: z.array(z.string()).optional(),
				enrollmentString: z.string().optional(),
				notes: z.string().nullable().optional(),
			}),
		}),
	),
	'networks.delete': z.lazy(() => z.strictObject({ networkId: pathId })),
	'organizations.get': z.lazy(() => z.strictObject({ organizationId: pathId })),
	'organizations.update': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				management: z
					.strictObject({
						details: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				api: z.strictObject({ enabled: z.boolean().optional() }).optional(),
				privacy: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'devices.reboot': z.lazy(() => z.strictObject({ serial: pathId })),
	'devices.listClients': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			t0: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'devices.listLldpCdp': z.lazy(() => z.strictObject({ serial: pathId })),
	'networks.bind': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				configTemplateId: stringId,
				autoBind: z.boolean().optional(),
			}),
		}),
	),
	'networks.split': z.lazy(() => z.strictObject({ networkId: pathId })),
	'networks.listEvents': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			productType: z
				.enum([
					'appliance',
					'camera',
					'campusGateway',
					'cellularGateway',
					'secureConnect',
					'switch',
					'systemsManager',
					'wireless',
					'wirelessController',
				])
				.optional(),
			includedEventTypes: z.array(z.string()).optional(),
			excludedEventTypes: z.array(z.string()).optional(),
			deviceMac: z.string().optional(),
			deviceSerial: z.string().optional(),
			deviceName: z.string().optional(),
			clientIp: z.string().optional(),
			clientMac: z.string().optional(),
			clientName: z.string().optional(),
			smDeviceMac: z.string().optional(),
			smDeviceName: z.string().optional(),
			eventDetails: z.string().optional(),
			eventSeverity: z.string().optional(),
			isCatalyst: z.boolean().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'networks.unbind': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({ retainConfigs: z.boolean().optional() }),
		}),
	),
	'networks.listClients': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			timespan: z.number().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			statuses: z.array(z.enum(['Offline', 'Online'])).optional(),
			ip: z.string().optional(),
			ip6: z.string().optional(),
			ip6Local: z.string().optional(),
			mac: z.string().optional(),
			os: z.string().optional(),
			pskGroup: z.string().optional(),
			description: z.string().optional(),
			vlan: z.string().optional(),
			namedVlan: z.string().optional(),
			recentDeviceConnections: z
				.array(z.enum(['Wired', 'Wireless']))
				.optional(),
		}),
	),
	'networks.getNetflow': z.lazy(() => z.strictObject({ networkId: pathId })),
	'networks.updateNetflow': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				reportingEnabled: z.boolean().optional(),
				collectorIp: z.string().optional(),
				collectorPort: z.number().int().optional(),
				etaEnabled: z.boolean().optional(),
				etaDstPort: z.number().int().optional(),
			}),
		}),
	),
	'networks.getTraffic': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			timespan: z.number().optional(),
			deviceType: z
				.enum(['appliance', 'combined', 'switch', 'wireless'])
				.optional(),
		}),
	),
	'networks.getSettings': z.lazy(() => z.strictObject({ networkId: pathId })),
	'networks.updateSettings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				localStatusPageEnabled: z.boolean().optional(),
				remoteStatusPageEnabled: z.boolean().optional(),
				localStatusPage: z
					.strictObject({
						authentication: z
							.strictObject({
								enabled: z.boolean().optional(),
								username: z.string().nullable().optional(),
								password: z.string().nullable().optional(),
							})
							.optional(),
					})
					.optional(),
				securePort: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				namedVlans: z.strictObject({ enabled: z.boolean() }).optional(),
			}),
		}),
	),
	'networks.listVlanProfiles': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.createVlanProfile': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				activeVlans: z.string().optional(),
				vlanNames: z.array(
					z.strictObject({
						name: z.string(),
						vlanId: stringId,
						adaptivePolicyGroup: z
							.strictObject({ id: stringId.optional() })
							.optional(),
					}),
				),
				vlanGroups: z.array(
					z.strictObject({ name: z.string(), vlanIds: z.string() }),
				),
				iname: z.string(),
			}),
		}),
	),
	'networks.listGroupPolicies': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.createGroupPolicy': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				scheduling: z
					.strictObject({
						enabled: z.boolean().optional(),
						monday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						tuesday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						wednesday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						thursday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						friday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						saturday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						sunday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				bandwidth: z
					.strictObject({
						settings: z
							.enum(['custom', 'ignore', 'network default'])
							.optional(),
						bandwidthLimits: z
							.strictObject({
								limitUp: z.number().int().nullable().optional(),
								limitDown: z.number().int().nullable().optional(),
							})
							.optional(),
					})
					.optional(),
				firewallAndTrafficShaping: z
					.strictObject({
						settings: z
							.enum(['custom', 'ignore', 'network default'])
							.optional(),
						trafficShapingRules: z
							.array(
								z.strictObject({
									definitions: z.array(
										z.strictObject({
											type: z.enum([
												'application',
												'applicationCategory',
												'host',
												'ipRange',
												'localNet',
												'port',
											]),
											value: z.string(),
										}),
									),
									perClientBandwidthLimits: z
										.strictObject({
											settings: z.string().optional(),
											bandwidthLimits: z
												.strictObject({
													limitUp: z.number().int().optional(),
													limitDown: z.number().int().optional(),
												})
												.optional(),
										})
										.optional(),
									dscpTagValue: z.number().int().nullable().optional(),
									pcpTagValue: z.number().int().nullable().optional(),
									priority: z.string().optional(),
								}),
							)
							.optional(),
						l3FirewallRules: z
							.array(
								z.strictObject({
									comment: z.string().optional(),
									policy: z.string(),
									protocol: z.string(),
									destPort: z.string().optional(),
									destCidr: z.string(),
								}),
							)
							.optional(),
						l7FirewallRules: z
							.array(
								z.strictObject({
									policy: z.enum(['deny']).optional(),
									type: z
										.enum([
											'application',
											'applicationCategory',
											'host',
											'ipRange',
											'port',
										])
										.optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				contentFiltering: z
					.strictObject({
						allowedUrlPatterns: z
							.strictObject({
								settings: z
									.enum(['append', 'network default', 'override'])
									.optional(),
								patterns: z.array(z.string()).optional(),
							})
							.optional(),
						blockedUrlPatterns: z
							.strictObject({
								settings: z
									.enum(['append', 'network default', 'override'])
									.optional(),
								patterns: z.array(z.string()).optional(),
							})
							.optional(),
						blockedUrlCategories: z
							.strictObject({
								settings: z
									.enum(['append', 'network default', 'override'])
									.optional(),
								categories: z.array(z.string()).optional(),
							})
							.optional(),
					})
					.optional(),
				splashAuthSettings: z.enum(['bypass', 'network default']).optional(),
				vlanTagging: z
					.strictObject({
						settings: z
							.enum(['custom', 'ignore', 'network default'])
							.optional(),
						vlanId: stringId.optional(),
					})
					.optional(),
				bonjourForwarding: z
					.strictObject({
						settings: z
							.enum(['custom', 'ignore', 'network default'])
							.optional(),
						rules: z
							.array(
								z.strictObject({
									description: z.string().optional(),
									vlanId: stringId,
									services: z.array(
										z.enum([
											'AFP',
											'AirPlay',
											'All Services',
											'Apple screen share',
											'BitTorrent',
											'Chromecast',
											'FTP',
											'Printers',
											'SSH',
											'Samba',
											'Scanners',
											'Spotify',
											'iChat',
											'iTunes',
										]),
									),
								}),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'devices.getManagementInterface': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'devices.updateManagementInterface': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				wan1: z
					.strictObject({
						wanEnabled: z
							.enum(['disabled', 'enabled', 'not configured'])
							.optional(),
						usingStaticIp: z.boolean().optional(),
						staticIp: z.string().optional(),
						staticGatewayIp: z.string().optional(),
						staticSubnetMask: z.string().optional(),
						staticDns: z.array(z.string()).optional(),
						vlan: z.number().int().nullable().optional(),
					})
					.optional(),
				wan2: z
					.strictObject({
						wanEnabled: z
							.enum(['disabled', 'enabled', 'not configured'])
							.optional(),
						usingStaticIp: z.boolean().optional(),
						staticIp: z.string().optional(),
						staticGatewayIp: z.string().optional(),
						staticSubnetMask: z.string().optional(),
						staticDns: z.array(z.string()).optional(),
						vlan: z.number().int().nullable().optional(),
					})
					.optional(),
			}),
		}),
	),
	'networks.getTrafficAnalysis': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.updateTrafficAnalysis': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				mode: z.enum(['basic', 'detailed', 'disabled']).optional(),
				customPieChartItems: z
					.array(
						z.strictObject({
							name: z.string(),
							type: z.enum(['host', 'ipRange', 'port']),
							value: z.string(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'networks.listBluetoothClients': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			timespan: z.number().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			includeConnectivityHistory: z.boolean().optional(),
		}),
	),
	'networks.getFirmwareUpgrades': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.updateFirmwareUpgrades': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				upgradeWindow: z
					.strictObject({
						dayOfWeek: z.enum([
							'fri',
							'friday',
							'mon',
							'monday',
							'sat',
							'saturday',
							'sun',
							'sunday',
							'thu',
							'thursday',
							'tue',
							'tuesday',
							'wed',
							'wednesday',
						]),
						hourOfDay: z.enum([
							'0:00',
							'10:00',
							'11:00',
							'12:00',
							'13:00',
							'14:00',
							'15:00',
							'16:00',
							'17:00',
							'18:00',
							'19:00',
							'1:00',
							'20:00',
							'21:00',
							'22:00',
							'23:00',
							'2:00',
							'3:00',
							'4:00',
							'5:00',
							'6:00',
							'7:00',
							'8:00',
							'9:00',
						]),
					})
					.optional(),
				timezone: z.string().optional(),
				products: z
					.strictObject({
						wireless: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										strategy: z
											.enum(['minimizeClientDowntime', 'minimizeUpgradeTime'])
											.optional(),
										predownload: z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
						appliance: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
						switch: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
						camera: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
						cellularGateway: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
						sensor: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
						wirelessController: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
						campusGateway: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										strategy: z
											.enum(['minimizeClientDowntime', 'minimizeUpgradeTime'])
											.optional(),
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
						secureConnect: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
						switchCatalyst: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										time: z.string().optional(),
										toVersion: z
											.strictObject({ id: stringId.optional() })
											.optional(),
									})
									.optional(),
								participateInNextBetaRelease: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				featureLossAcknowledgements: z
					.array(
						z.strictObject({
							networkId: stringId,
							productType: z
								.enum([
									'appliance',
									'camera',
									'campusGateway',
									'cellularGateway',
									'secureConnect',
									'sensor',
									'switch',
									'systemsManager',
									'wireless',
									'wirelessController',
								])
								.optional(),
							removedFeatureCheckNames: z.array(
								z.enum(['snmp-auth-and-privacy-check']),
							),
						}),
					)
					.optional(),
			}),
		}),
	),
	'organizations.listAdmins': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
		}),
	),
	'organizations.createAdmin': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				email: z.string(),
				name: z.string(),
				orgAccess: z.enum(['enterprise', 'full', 'none', 'read-only']),
				tags: z
					.array(
						z.strictObject({
							tag: z.string(),
							access: z.enum([
								'full',
								'guest-ambassador',
								'monitor-only',
								'read-only',
							]),
						}),
					)
					.optional(),
				networks: z
					.array(
						z.strictObject({
							id: stringId,
							access: z.string(),
							packetCaptureAllowed: z.boolean().optional(),
							switchPortTags: z.array(z.string()).optional(),
						}),
					)
					.optional(),
				authenticationMethod: z.enum(['Email']).optional(),
			}),
		}),
	),
	'devices.getLossAndLatencyHistory': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
			uplink: z.enum(['cellular', 'wan1', 'wan2', 'wan3', 'wan4']).optional(),
			ip: z.string(),
		}),
	),
	'organizations.listDevices': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			configurationUpdatedAfter: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			productTypes: z
				.array(
					z.enum([
						'appliance',
						'camera',
						'campusGateway',
						'cellularGateway',
						'secureConnect',
						'sensor',
						'switch',
						'systemsManager',
						'wireless',
						'wirelessController',
					]),
				)
				.optional(),
			tags: z.array(z.string()).optional(),
			tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).optional(),
			name: z.string().optional(),
			mac: z.string().optional(),
			serial: z.string().optional(),
			model: z.string().optional(),
			macs: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			sensorMetrics: z
				.array(
					z.enum([
						'apparentPower',
						'battery',
						'button',
						'co2',
						'current',
						'door',
						'downstreamPower',
						'energy',
						'frequency',
						'humidity',
						'indoorAirQuality',
						'noise',
						'pm25',
						'powerFactor',
						'realPower',
						'remoteLockoutSwitch',
						'temperature',
						'tvoc',
						'voltage',
						'water',
					]),
				)
				.optional(),
			sensorAlertProfileIds: z.array(z.string()).optional(),
			models: z.array(z.string()).optional(),
		}),
	),
	'organizations.listNetworks': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			configTemplateId: stringId.optional(),
			isBoundToConfigTemplate: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).optional(),
			productTypes: z
				.array(
					z.enum([
						'appliance',
						'camera',
						'campusGateway',
						'cellularGateway',
						'secureConnect',
						'sensor',
						'switch',
						'systemsManager',
						'wireless',
						'wirelessController',
					]),
				)
				.optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'organizations.createNetwork': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				name: z.string(),
				productTypes: z.array(
					z.enum([
						'appliance',
						'camera',
						'campusGateway',
						'cellularGateway',
						'secureConnect',
						'sensor',
						'switch',
						'systemsManager',
						'wireless',
						'wirelessController',
					]),
				),
				tags: z.array(z.string()).optional(),
				timeZone: z.string().optional(),
				copyFromNetworkId: stringId.optional(),
				notes: z.string().nullable().optional(),
			}),
		}),
	),
	'organizations.listConfigTemplates': z.lazy(() =>
		z.strictObject({ organizationId: pathId }),
	),
	'devices.getCellularSims': z.lazy(() => z.strictObject({ serial: pathId })),
	'devices.updateCellularSims': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				sims: z
					.array(
						z.strictObject({
							slot: z.string().optional(),
							isPrimary: z.boolean().optional(),
							apns: z
								.array(
									z.strictObject({
										name: z.string(),
										allowedIpTypes: z.array(z.string()),
										authentication: z
											.strictObject({
												type: z.enum(['chap', 'none', 'pap']).optional(),
												username: z.string().optional(),
												password: z.string().optional(),
											})
											.optional(),
									}),
								)
								.optional(),
							simOrder: z.number().int().optional(),
						}),
					)
					.optional(),
				simOrdering: z.array(z.string()).optional(),
				simFailover: z
					.strictObject({
						enabled: z.boolean().optional(),
						timeout: z.number().int().nullable().optional(),
					})
					.optional(),
			}),
		}),
	),
	'networks.claimDevices': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			addAtomically: z.boolean().optional(),
			body: z.strictObject({
				serials: z.array(z.string()),
				detailsByDevice: z
					.array(
						z.strictObject({
							serial: z.string(),
							details: z.array(
								z.strictObject({
									name: z.string(),
									value: z.string().optional(),
								}),
							),
						}),
					)
					.optional(),
				addAtomically: z.boolean().optional(),
			}),
		}),
	),
	'networks.getAlertsHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'networks.removeDevices': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({ serial: z.string() }),
		}),
	),
	'networks.getAlertsSettings': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.updateAlertsSettings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				defaultDestinations: z
					.strictObject({
						emails: z.array(z.string()).optional(),
						allAdmins: z.boolean().optional(),
						snmp: z.boolean().optional(),
						httpServerIds: z.array(z.string()).optional(),
					})
					.optional(),
				alerts: z
					.array(
						z.strictObject({
							type: z.string(),
							enabled: z.boolean().optional(),
							alertDestinations: z
								.strictObject({
									emails: z.array(z.string()).optional(),
									smsNumbers: z.array(z.string()).optional(),
									allAdmins: z.boolean().optional(),
									snmp: z.boolean().optional(),
									httpServerIds: z.array(z.string()).optional(),
								})
								.optional(),
							filters: z
								.strictObject({
									conditions: z
										.array(
											z.strictObject({
												type: z.string().optional(),
												unit: z.string().nullable().optional(),
												duration: z.number().int().optional(),
												direction: z.enum(['+', '-']).optional(),
												threshold: z.number().optional(),
											}),
										)
										.optional(),
									failureType: z.string().optional(),
									lookbackWindow: z.number().int().optional(),
									minDuration: z.number().int().optional(),
									name: z.string().optional(),
									period: z.number().int().optional(),
									priority: z.string().optional(),
									regex: z.string().optional(),
									selector: z.string().optional(),
									serials: z.array(z.string()).optional(),
									ssidNum: z.number().int().optional(),
									tag: z.string().optional(),
									threshold: z.number().int().optional(),
									timeout: z.number().int().optional(),
								})
								.optional(),
						}),
					)
					.optional(),
				muting: z
					.strictObject({
						byPortSchedules: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'networks.getClientsOverview': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
		}),
	),
	'networks.provisionClients': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				clients: z.array(
					z.strictObject({ mac: z.string(), name: z.string().optional() }),
				),
				devicePolicy: z.enum([
					'Allowed',
					'Blocked',
					'Group policy',
					'Normal',
					'Per connection',
				]),
				groupPolicyId: stringId.optional(),
				policiesBySecurityAppliance: z
					.strictObject({
						devicePolicy: z.enum(['Allowed', 'Blocked', 'Normal']),
					})
					.optional(),
				policiesBySsid: z
					.strictObject({
						'0': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'1': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'2': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'3': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'4': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'5': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'6': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'7': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'8': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'9': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'10': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'11': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'12': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'13': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
						'14': z
							.strictObject({
								devicePolicy: z.enum([
									'Allowed',
									'Blocked',
									'Group policy',
									'Normal',
								]),
								groupPolicyId: stringId.optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'networks.listEventsEventTypes': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.getClient': z.lazy(() =>
		z.strictObject({ networkId: pathId, clientId: pathId }),
	),
	'networks.listTopologyLinkLayer': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.getVlanProfile': z.lazy(() =>
		z.strictObject({ networkId: pathId, iname: pathId }),
	),
	'networks.updateVlanProfile': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			iname: pathId,
			body: z.strictObject({
				name: z.string(),
				activeVlans: z.string().optional(),
				vlanNames: z.array(
					z.strictObject({
						name: z.string(),
						vlanId: stringId,
						adaptivePolicyGroup: z
							.strictObject({ id: stringId.optional() })
							.optional(),
					}),
				),
				vlanGroups: z.array(
					z.strictObject({ name: z.string(), vlanIds: z.string() }),
				),
			}),
		}),
	),
	'networks.deleteVlanProfile': z.lazy(() =>
		z.strictObject({ networkId: pathId, iname: pathId }),
	),
	'networks.getClientsUsageHistories': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			clients: z.string(),
			ssidNumber: z.number().int().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'networks.getClientsApplicationUsage': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			clients: z.string(),
			ssidNumber: z.number().int().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'networks.createFirmwareUpgradesRollback': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				product: z
					.enum([
						'appliance',
						'camera',
						'campusGateway',
						'cellularGateway',
						'secureConnect',
						'switch',
						'switchCatalyst',
						'wireless',
						'wirelessController',
					])
					.optional(),
				time: z.string().optional(),
				reasons: z.array(
					z.strictObject({
						category: z.enum([
							'broke old features',
							'other',
							'performance',
							'stability',
							'testing',
							'unifying networks versions',
						]),
						comment: z.string(),
					}),
				),
				toVersion: z.strictObject({ id: stringId.optional() }).optional(),
				predownload: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
			}),
		}),
	),
	'networks.getClientsBandwidthUsageHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'networks.getGroupPolicy': z.lazy(() =>
		z.strictObject({ networkId: pathId, groupPolicyId: pathId }),
	),
	'networks.updateGroupPolicy': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			groupPolicyId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				scheduling: z
					.strictObject({
						enabled: z.boolean().optional(),
						monday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						tuesday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						wednesday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						thursday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						friday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						saturday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						sunday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				bandwidth: z
					.strictObject({
						settings: z
							.enum(['custom', 'ignore', 'network default'])
							.optional(),
						bandwidthLimits: z
							.strictObject({
								limitUp: z.number().int().nullable().optional(),
								limitDown: z.number().int().nullable().optional(),
							})
							.optional(),
					})
					.optional(),
				firewallAndTrafficShaping: z
					.strictObject({
						settings: z
							.enum(['custom', 'ignore', 'network default'])
							.optional(),
						trafficShapingRules: z
							.array(
								z.strictObject({
									definitions: z.array(
										z.strictObject({
											type: z.enum([
												'application',
												'applicationCategory',
												'host',
												'ipRange',
												'localNet',
												'port',
											]),
											value: z.string(),
										}),
									),
									perClientBandwidthLimits: z
										.strictObject({
											settings: z.string().optional(),
											bandwidthLimits: z
												.strictObject({
													limitUp: z.number().int().optional(),
													limitDown: z.number().int().optional(),
												})
												.optional(),
										})
										.optional(),
									dscpTagValue: z.number().int().nullable().optional(),
									pcpTagValue: z.number().int().nullable().optional(),
									priority: z.string().optional(),
								}),
							)
							.optional(),
						l3FirewallRules: z
							.array(
								z.strictObject({
									comment: z.string().optional(),
									policy: z.string(),
									protocol: z.string(),
									destPort: z.string().optional(),
									destCidr: z.string(),
								}),
							)
							.optional(),
						l7FirewallRules: z
							.array(
								z.strictObject({
									policy: z.enum(['deny']).optional(),
									type: z
										.enum([
											'application',
											'applicationCategory',
											'host',
											'ipRange',
											'port',
										])
										.optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				contentFiltering: z
					.strictObject({
						allowedUrlPatterns: z
							.strictObject({
								settings: z
									.enum(['append', 'network default', 'override'])
									.optional(),
								patterns: z.array(z.string()).optional(),
							})
							.optional(),
						blockedUrlPatterns: z
							.strictObject({
								settings: z
									.enum(['append', 'network default', 'override'])
									.optional(),
								patterns: z.array(z.string()).optional(),
							})
							.optional(),
						blockedUrlCategories: z
							.strictObject({
								settings: z
									.enum(['append', 'network default', 'override'])
									.optional(),
								categories: z.array(z.string()).optional(),
							})
							.optional(),
					})
					.optional(),
				splashAuthSettings: z.enum(['bypass', 'network default']).optional(),
				vlanTagging: z
					.strictObject({
						settings: z
							.enum(['custom', 'ignore', 'network default'])
							.optional(),
						vlanId: stringId.optional(),
					})
					.optional(),
				bonjourForwarding: z
					.strictObject({
						settings: z
							.enum(['custom', 'ignore', 'network default'])
							.optional(),
						rules: z
							.array(
								z.strictObject({
									description: z.string().optional(),
									vlanId: stringId,
									services: z.array(
										z.enum([
											'AFP',
											'AirPlay',
											'All Services',
											'Apple screen share',
											'BitTorrent',
											'Chromecast',
											'FTP',
											'Printers',
											'SSH',
											'Samba',
											'Scanners',
											'Spotify',
											'iChat',
											'iTunes',
										]),
									),
								}),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'networks.deleteGroupPolicy': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			groupPolicyId: pathId,
			force: z.boolean().optional(),
		}),
	),
	'networks.getNetworkHealthChannelUtilization': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'networks.getTrafficShapingDscpTaggingOptions': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.getBluetoothClient': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			bluetoothClientId: pathId,
			includeConnectivityHistory: z.boolean().optional(),
			connectivityHistoryTimespan: z.number().int().optional(),
		}),
	),
	'networks.getTrafficShapingApplicationCategories': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.vmxDevicesClaim': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				size: z.enum(['100', 'large', 'medium', 'small', 'xlarge']),
			}),
		}),
	),
	'networks.getClientPolicy': z.lazy(() =>
		z.strictObject({ networkId: pathId, clientId: pathId }),
	),
	'networks.updateClientPolicy': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			clientId: pathId,
			body: z.strictObject({
				devicePolicy: z.string(),
				groupPolicyId: stringId.optional(),
			}),
		}),
	),
	'networks.getFirmwareUpgradesStagedEvents': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.createFirmwareUpgradesStagedEvent': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				products: z
					.strictObject({
						switch: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										toVersion: z.strictObject({ id: stringId }).optional(),
									})
									.optional(),
							})
							.optional(),
						switchCatalyst: z
							.strictObject({
								nextUpgrade: z
									.strictObject({
										toVersion: z.strictObject({ id: stringId }).optional(),
									})
									.optional(),
							})
							.optional(),
					})
					.optional(),
				stages: z.array(
					z.strictObject({
						group: z.strictObject({ id: stringId }).optional(),
						milestones: z.strictObject({ scheduledFor: z.string() }).optional(),
					}),
				),
			}),
		}),
	),
	'networks.updateFirmwareUpgradesStagedEvents': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				products: z
					.strictObject({
						switchCatalyst: z
							.strictObject({
								nextUpgrade: z.record(z.string(), z.json()).optional(),
							})
							.optional(),
					})
					.optional(),
				stages: z.array(
					z.strictObject({
						group: z.strictObject({ id: stringId }).optional(),
						milestones: z.strictObject({ scheduledFor: z.string() }).optional(),
					}),
				),
			}),
		}),
	),
	'networks.listFirmwareUpgradesStagedGroups': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.createFirmwareUpgradesStagedGroup': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				description: z.string().optional(),
				isDefault: z.boolean(),
				assignedDevices: z
					.strictObject({
						devices: z
							.array(
								z.strictObject({
									serial: z.string(),
									name: z.string().optional(),
								}),
							)
							.optional(),
						switchStacks: z
							.array(
								z.strictObject({ id: stringId, name: z.string().optional() }),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'networks.getFirmwareUpgradesStagedStages': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.updateFirmwareUpgradesStagedStages': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				_json: z
					.array(
						z.strictObject({
							group: z.strictObject({ id: stringId }).optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'networks.getClientUsageHistory': z.lazy(() =>
		z.strictObject({ networkId: pathId, clientId: pathId }),
	),
	'networks.getClientTrafficHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			clientId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'networks.getVlanProfilesAssignmentsByDevice': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			serials: z.array(z.string()).optional(),
			productTypes: z.array(z.enum(['switch', 'wireless'])).optional(),
			stackIds: z.array(z.string()).optional(),
		}),
	),
	'networks.reassignVlanProfilesAssignments': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				vlanProfile: z.strictObject({ iname: z.string() }).optional(),
				serials: z.array(z.string()),
				stackIds: z.array(z.string()),
			}),
		}),
	),
	'devices.revokeCertificate': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			certificateSerial: pathId,
			body: z.strictObject({
				reason: z
					.enum([
						'aACompromise',
						'affiliationChanged',
						'cACompromise',
						'certificateHold',
						'cessationOfOperation',
						'keyCompromise',
						'privilegeWithdrawn',
						'removeFromCRL',
						'superseded',
						'unspecified',
					])
					.optional(),
			}),
		}),
	),
	'networks.deferFirmwareUpgradesStagedEvents': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'networks.rollbacksFirmwareUpgradesStagedEvents': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				stages: z.array(
					z.strictObject({
						group: z.strictObject({ id: stringId }).optional(),
						milestones: z.strictObject({ scheduledFor: z.string() }).optional(),
					}),
				),
				reasons: z
					.array(
						z.strictObject({
							category: z.enum([
								'broke old features',
								'other',
								'performance',
								'stability',
								'testing',
								'unifying networks versions',
							]),
							comment: z.string(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'networks.getFirmwareUpgradesStagedGroup': z.lazy(() =>
		z.strictObject({ networkId: pathId, groupId: pathId }),
	),
	'networks.updateFirmwareUpgradesStagedGroup': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			groupId: pathId,
			body: z.strictObject({
				name: z.string(),
				description: z.string().optional(),
				isDefault: z.boolean(),
				assignedDevices: z
					.strictObject({
						devices: z
							.array(
								z.strictObject({
									serial: z.string(),
									name: z.string().optional(),
								}),
							)
							.optional(),
						switchStacks: z
							.array(
								z.strictObject({ id: stringId, name: z.string().optional() }),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'networks.deleteFirmwareUpgradesStagedGroup': z.lazy(() =>
		z.strictObject({ networkId: pathId, groupId: pathId }),
	),
	'organizations.listPolicyObjects': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'organizations.createPolicyObject': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				name: z.string(),
				category: z.string(),
				type: z.enum(['adaptivePolicyIpv4Cidr', 'cidr', 'fqdn']),
				cidr: z.string().optional(),
				fqdn: z.string().optional(),
				mask: z.string().optional(),
				ip: z.string().optional(),
				groupIds: z.array(z.string()).optional(),
			}),
		}),
	),
	'switch.listDevicePorts': z.lazy(() => z.strictObject({ serial: pathId })),
	'switch.getNetworkMtu': z.lazy(() => z.strictObject({ networkId: pathId })),
	'switch.updateNetworkMtu': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				defaultMtuSize: z.number().int().optional(),
				overrides: z
					.array(
						z.strictObject({
							switches: z.array(z.string()).optional(),
							switchProfiles: z.array(z.string()).optional(),
							mtuSize: z.number().int(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'switch.getNetworkStp': z.lazy(() => z.strictObject({ networkId: pathId })),
	'switch.updateNetworkStp': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rstpEnabled: z.boolean().optional(),
				stpBridgePriority: z
					.array(
						z.strictObject({
							switchProfiles: z.array(z.string()).optional(),
							switches: z.array(z.string()).optional(),
							stacks: z.array(z.string()).optional(),
							stpPriority: z.number().int(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'wireless.getDeviceStatus': z.lazy(() => z.strictObject({ serial: pathId })),
	'switch.getDeviceWarmSpare': z.lazy(() => z.strictObject({ serial: pathId })),
	'switch.updateDeviceWarmSpare': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				enabled: z.boolean(),
				spareSerial: z.string().optional(),
			}),
		}),
	),
	'switch.listNetworkStacks': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.createNetworkStack': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({ name: z.string(), serials: z.array(z.string()) }),
		}),
	),
	'wireless.listNetworkSsids': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.listNetworkPorts': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.listNetworkSsids': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.listNetworkVlans': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.createNetworkVlan': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				id: stringId,
				name: z.string(),
				subnet: z.string().optional(),
				applianceIp: z.string().optional(),
				groupPolicyId: stringId.nullable().optional(),
				templateVlanType: z.enum(['same', 'unique']).optional(),
				cidr: z.string().optional(),
				mask: z.number().int().optional(),
				ipv6: z
					.strictObject({
						enabled: z.boolean().optional(),
						prefixAssignments: z
							.array(
								z.strictObject({
									autonomous: z.boolean().optional(),
									disabled: z.boolean().optional(),
									staticPrefix: z.string().nullable().optional(),
									staticApplianceIp6: z.string().nullable().optional(),
									origin: z
										.strictObject({
											type: z.enum(['independent', 'internet']),
											interfaces: z.array(z.string()).optional(),
										})
										.optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				dhcpHandling: z
					.enum([
						'Do not respond to DHCP requests',
						'Relay DHCP to another server',
						'Run a DHCP server',
					])
					.optional(),
				dhcpRelayServerIps: z.array(z.string()).optional(),
				dhcpLeaseTime: z
					.enum([
						'1 day',
						'1 hour',
						'1 week',
						'12 hours',
						'30 minutes',
						'4 hours',
					])
					.optional(),
				mandatoryDhcp: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				dhcpBootOptionsEnabled: z.boolean().optional(),
				dhcpBootNextServer: z.string().optional(),
				dhcpBootFilename: z.string().optional(),
				dhcpOptions: z
					.array(
						z.strictObject({
							code: z.string(),
							type: z.enum(['hex', 'integer', 'ip', 'text']),
							value: z.string(),
						}),
					)
					.optional(),
				sgt: z.strictObject({ id: integerId.nullable().optional() }).optional(),
				vrf: z
					.strictObject({ id: stringId.nullable().optional() })
					.nullable()
					.optional(),
				uplinks: z
					.array(
						z.strictObject({
							interface: z.string(),
							nat: z.strictObject({ enabled: z.boolean() }),
						}),
					)
					.optional(),
			}),
		}),
	),
	'switch.listNetworkQosRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.createNetworkQosRule': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				vlan: z.number().int().nullable(),
				protocol: z.enum(['ANY', 'TCP', 'UDP']).optional(),
				srcPort: z.number().int().nullable().optional(),
				srcPortRange: z.string().optional(),
				dstPort: z.number().int().nullable().optional(),
				dstPortRange: z.string().optional(),
				dscp: z.number().int().optional(),
			}),
		}),
	),
	'switch.getNetworkSettings': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.updateNetworkSettings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				vlan: z.number().int().optional(),
				useCombinedPower: z.boolean().optional(),
				powerExceptions: z
					.array(
						z.strictObject({
							serial: z.string(),
							powerType: z.enum(['combined', 'redundant', 'useNetworkSetting']),
						}),
					)
					.optional(),
				uplinkClientSampling: z
					.strictObject({ enabled: z.boolean() })
					.optional(),
				macBlocklist: z.strictObject({ enabled: z.boolean() }).optional(),
				clientTracking: z
					.strictObject({
						deviceConfigMode: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				portChannelFallback: z.boolean().optional(),
				uplinkSelection: z
					.strictObject({
						failback: z.strictObject({ enabled: z.boolean() }),
						candidates: z.enum(['all', 'designated']),
					})
					.optional(),
			}),
		}),
	),
	'wireless.getNetworkBilling': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'wireless.updateNetworkBilling': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				currency: z.string().optional(),
				plans: z
					.array(
						z.strictObject({
							id: stringId.optional(),
							price: z.number(),
							bandwidthLimits: z.strictObject({
								limitUp: z.number().int().nullable().optional(),
								limitDown: z.number().int().nullable().optional(),
							}),
							timeLimit: z.enum(['1 day', '1 hour', '1 week', '30 days']),
						}),
					)
					.optional(),
			}),
		}),
	),
	'appliance.getDevicePerformance': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'wireless.getDeviceLatencyStats': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
			vlan: z.number().int().optional(),
			fields: z.string().optional(),
		}),
	),
	'wireless.getNetworkSettings': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'wireless.updateNetworkSettings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				meshingEnabled: z.boolean().optional(),
				ipv6BridgeEnabled: z.boolean().optional(),
				locationAnalyticsEnabled: z.boolean().optional(),
				upgradeStrategy: z
					.enum(['minimizeClientDowntime', 'minimizeUpgradeTime'])
					.optional(),
				upgrade: z
					.strictObject({
						predownload: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
					})
					.optional(),
				ledLightsOn: z.boolean().optional(),
				multicastToUnicastConversion: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				namedVlans: z
					.strictObject({
						poolDhcpMonitoring: z
							.strictObject({
								enabled: z.boolean().optional(),
								duration: z.number().int().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'appliance.getNetworkSettings': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkSettings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				clientTrackingMethod: z
					.enum(['IP address', 'MAC address', 'Unique client identifier'])
					.optional(),
				deploymentMode: z.enum(['passthrough', 'routed']).optional(),
				dynamicDns: z
					.strictObject({
						prefix: z.string().optional(),
						enabled: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
	),
	'appliance.getNetworkSingleLan': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkSingleLan': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				subnet: z.string().optional(),
				applianceIp: z.string().optional(),
				ipv6: z
					.strictObject({
						enabled: z.boolean().optional(),
						prefixAssignments: z
							.array(
								z.strictObject({
									autonomous: z.boolean().optional(),
									disabled: z.boolean(),
									staticPrefix: z.string().nullable().optional(),
									staticApplianceIp6: z.string().nullable().optional(),
									origin: z
										.strictObject({
											type: z.enum(['independent', 'internet']),
											interfaces: z.array(z.string()).optional(),
										})
										.optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				mandatoryDhcp: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				vrf: z.strictObject({ id: stringId }).optional(),
			}),
		}),
	),
	'appliance.getNetworkWarmSpare': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkWarmSpare': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				enabled: z.boolean(),
				spareSerial: z.string().optional(),
				uplinkMode: z.string().optional(),
				virtualIp1: z.string().optional(),
				virtualIp2: z.string().optional(),
			}),
		}),
	),
	'switch.getNetworkStormControl': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.updateNetworkStormControl': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				broadcastThreshold: z.number().int().optional(),
				multicastThreshold: z.number().int().optional(),
				unknownUnicastThreshold: z.number().int().optional(),
				treatTheseTrafficTypesAsOneThreshold: z.array(z.string()).optional(),
			}),
		}),
	),
	'wireless.listNetworkAirMarshal': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'wireless.listNetworkRfProfiles': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			includeTemplateProfiles: z.boolean().optional(),
		}),
	),
	'wireless.createNetworkRfProfile': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				clientBalancingEnabled: z.boolean().optional(),
				minBitrateType: z.enum(['band', 'ssid']).optional(),
				bandSelectionType: z.enum(['ap', 'ssid']),
				apBandSettings: z
					.strictObject({
						bandOperationMode: z
							.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
							.optional(),
						bands: z
							.strictObject({
								enabled: z
									.array(z.enum(['2.4', '5', '6', 'disabled']))
									.optional(),
							})
							.optional(),
						bandSteeringEnabled: z.boolean().optional(),
					})
					.optional(),
				twoFourGhzSettings: z
					.strictObject({
						maxPower: z.number().int().optional(),
						minPower: z.number().int().optional(),
						minBitrate: z.number().optional(),
						validAutoChannels: z.array(z.number().int()).optional(),
						axEnabled: z.boolean().optional(),
						dot11ax: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						rxsop: z.number().int().nullable().optional(),
					})
					.optional(),
				fiveGhzSettings: z
					.strictObject({
						maxPower: z.number().int().optional(),
						minPower: z.number().int().optional(),
						minBitrate: z.number().int().optional(),
						validAutoChannels: z.array(z.number().int()).optional(),
						channelWidth: z.string().optional(),
						dot11ax: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						rxsop: z.number().int().nullable().optional(),
					})
					.optional(),
				sixGhzSettings: z
					.strictObject({
						maxPower: z.number().int().optional(),
						minPower: z.number().int().optional(),
						minBitrate: z.number().int().optional(),
						validAutoChannels: z.array(z.number().int()).optional(),
						channelWidth: z.string().optional(),
						rxsop: z.number().int().nullable().optional(),
					})
					.optional(),
				transmission: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				perSsidSettings: z
					.strictObject({
						'0': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'1': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'2': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'3': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'4': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'5': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'6': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'7': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'8': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'9': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'10': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'11': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'12': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'13': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'14': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				flexRadios: z
					.strictObject({
						byModel: z
							.array(
								z.strictObject({
									model: z.string().optional(),
									bands: z
										.array(z.enum(['2.4', '5', '6', 'disabled']))
										.optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				dot11be: z
					.strictObject({
						enabled: z.boolean().optional(),
						mode: z.enum(['all SSIDs', 'per SSID group']).optional(),
						ssids: z
							.strictObject({
								groups: z
									.strictObject({
										'1': z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
										'2': z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
										'3': z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
										'4': z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
									})
									.optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'wireless.getDeviceConnectionStats': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
		}),
	),
	'appliance.listNetworkRfProfiles': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.createNetworkRfProfile': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				twoFourGhzSettings: z
					.strictObject({
						minBitrate: z.number().optional(),
						axEnabled: z.boolean().optional(),
					})
					.optional(),
				fiveGhzSettings: z
					.strictObject({
						minBitrate: z.number().int().optional(),
						axEnabled: z.boolean().optional(),
					})
					.optional(),
				perSsidSettings: z
					.strictObject({
						'1': z
							.strictObject({
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'2': z
							.strictObject({
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'3': z
							.strictObject({
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'4': z
							.strictObject({
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'switch.listNetworkPortSchedules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.createNetworkPortSchedule': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				portSchedule: z
					.strictObject({
						monday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						tuesday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						wednesday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						thursday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						friday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						saturday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						sunday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'switch.listNetworkAccessPolicies': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.createNetworkAccessPolicy': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				radiusServers: z.array(
					z.strictObject({
						serverId: stringId.optional(),
						organizationRadiusServerId: stringId.optional(),
						host: z.string().optional(),
						port: z.number().int().optional(),
						secret: z.string().optional(),
						radsec: z.strictObject({ enabled: z.boolean() }).optional(),
					}),
				),
				radius: z
					.strictObject({
						criticalAuth: z
							.strictObject({
								dataVlanId: integerId.nullable().optional(),
								voiceVlanId: integerId.nullable().optional(),
								suspendPortBounce: z.boolean().optional(),
								dataGroupPolicyId: stringId.nullable().optional(),
								voiceGroupPolicyId: stringId.nullable().optional(),
								dataSgtId: integerId.nullable().optional(),
								voiceSgtId: integerId.nullable().optional(),
							})
							.optional(),
						failedAuthVlanId: integerId.nullable().optional(),
						failedAuthGroupPolicyId: stringId.nullable().optional(),
						failedAuthSgtId: integerId.nullable().optional(),
						reAuthenticationInterval: z.number().int().nullable().optional(),
						cache: z
							.strictObject({
								enabled: z.boolean().optional(),
								timeout: z.number().int().optional(),
							})
							.optional(),
						authentication: z
							.strictObject({
								mode: z.enum(['Closed', 'Open']).nullable().optional(),
							})
							.optional(),
						preAuthenticationGroupPolicyId: stringId.nullable().optional(),
					})
					.optional(),
				guestPortBouncing: z.boolean().optional(),
				radiusTestingEnabled: z.boolean().optional(),
				radiusCoaSupportEnabled: z.boolean().optional(),
				radiusAccountingEnabled: z.boolean(),
				radiusAccountingServers: z
					.array(
						z.strictObject({
							serverId: stringId.optional(),
							organizationRadiusServerId: stringId.optional(),
							host: z.string().optional(),
							port: z.number().int().optional(),
							secret: z.string().optional(),
							radsec: z.strictObject({ enabled: z.boolean() }).optional(),
						}),
					)
					.optional(),
				radiusGroupAttribute: z.string().optional(),
				hostMode: z
					.enum(['Multi-Auth', 'Multi-Domain', 'Multi-Host', 'Single-Host'])
					.optional(),
				accessPolicyType: z
					.enum([
						'802.1x',
						'Hybrid authentication',
						'MAC authentication bypass',
					])
					.optional(),
				authenticationMethod: z
					.enum(['Meraki authentication', 'NAC', 'my RADIUS server'])
					.nullable()
					.optional(),
				increaseAccessSpeed: z.boolean().optional(),
				guestVlanId: integerId.nullable().optional(),
				dot1x: z
					.strictObject({
						controlDirection: z.enum(['both', 'inbound']).nullable().optional(),
					})
					.optional(),
				voiceVlanClients: z.boolean().optional(),
				urlRedirectWalledGardenEnabled: z.boolean().optional(),
				urlRedirectWalledGardenRanges: z.array(z.string()).optional(),
				guestGroupPolicyId: stringId.nullable().optional(),
				guestSgtId: integerId.nullable().optional(),
			}),
		}),
	),
	'wireless.getNetworkLatencyStats': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
			vlan: z.number().int().optional(),
			fields: z.string().optional(),
		}),
	),
	'wireless.listNetworkMeshStatuses': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'wireless.getNetworkUsageHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
			autoResolution: z.boolean().optional(),
			clientId: stringId.optional(),
			deviceSerial: z.string().optional(),
			apTag: z.string().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
		}),
	),
	'appliance.listNetworkStaticRoutes': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.createNetworkStaticRoute': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				subnet: z.string(),
				gatewayIp: z.string(),
				gatewayVlanId: integerId.optional(),
				enabled: z.boolean().optional(),
				vrf: z.strictObject({ id: stringId.optional() }).optional(),
			}),
		}),
	),
	'switch.getNetworkDhcpServerPolicy': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.updateNetworkDhcpServerPolicy': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				alerts: z
					.strictObject({
						email: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
					})
					.optional(),
				defaultPolicy: z.enum(['allow', 'block']).optional(),
				allowedServers: z.array(z.string()).optional(),
				blockedServers: z.array(z.string()).optional(),
				arpInspection: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				alwaysAllowedServers: z.array(z.json()).optional(),
			}),
		}),
	),
	'switch.listNetworkLinkAggregations': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.createNetworkLinkAggregation': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				switchPorts: z
					.array(z.strictObject({ serial: z.string(), portId: stringId }))
					.optional(),
				switchProfilePorts: z
					.array(z.strictObject({ profile: z.string(), portId: stringId }))
					.optional(),
			}),
		}),
	),
	'wireless.getNetworkLatencyHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
			autoResolution: z.boolean().optional(),
			clientId: stringId.optional(),
			deviceSerial: z.string().optional(),
			apTag: z.string().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			accessCategory: z
				.enum([
					'backgroundTraffic',
					'bestEffortTraffic',
					'videoTraffic',
					'voiceTraffic',
				])
				.optional(),
		}),
	),
	'appliance.getNetworkTrafficShaping': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkTrafficShaping': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				globalBandwidthLimits: z.strictObject({
					limitUp: z.number().int(),
					limitDown: z.number().int(),
				}),
			}),
		}),
	),
	'switch.getNetworkDscpToCosMappings': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.updateNetworkDscpToCosMappings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				mappings: z.array(
					z.strictObject({
						dscp: z.number().int(),
						cos: z.number().int(),
						title: z.string().optional(),
					}),
				),
			}),
		}),
	),
	'wireless.getNetworkConnectionStats': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
		}),
	),
	'wireless.getNetworkDataRateHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
			autoResolution: z.boolean().optional(),
			clientId: stringId.optional(),
			deviceSerial: z.string().optional(),
			apTag: z.string().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
		}),
	),
	'organizations.getClientsSearch': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			mac: z.string(),
		}),
	),
	'organizations.createNetworkMove': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				network: z.strictObject({ id: stringId }),
				organizations: z.strictObject({
					target: z.strictObject({ id: stringId }),
				}),
				simulate: z.boolean().optional(),
			}),
		}),
	),
	'organizations.getNetworkMoves': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			moveIds: z.array(z.string()).optional(),
		}),
	),
	'wireless.getDeviceElectronicShelfLabel': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'wireless.updateDeviceElectronicShelfLabel': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				channel: z.string().optional(),
				enabled: z.boolean().optional(),
			}),
		}),
	),
	'switch.getNetworkAccessControlLists': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.updateNetworkAccessControlLists': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rules: z.array(
					z.strictObject({
						comment: z.string().optional(),
						policy: z.enum(['allow', 'deny']),
						ipVersion: z.enum(['any', 'ipv4', 'ipv6']).optional(),
						protocol: z.enum(['any', 'tcp', 'udp']),
						srcCidr: z.string(),
						srcPort: z.string().optional(),
						dstCidr: z.string(),
						dstPort: z.string().optional(),
						vlan: z.string().optional(),
					}),
				),
			}),
		}),
	),
	'organizations.listAlertsProfiles': z.lazy(() =>
		z.strictObject({ organizationId: pathId }),
	),
	'organizations.createAlertsProfile': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				type: z.enum([
					'appOutage',
					'voipJitter',
					'voipMos',
					'voipPacketLoss',
					'wanLatency',
					'wanPacketLoss',
					'wanStatus',
					'wanUtilization',
				]),
				alertCondition: z.strictObject({
					duration: z.number().int().optional(),
					window: z.number().int().optional(),
					bit_rate_bps: z.number().int().optional(),
					loss_ratio: z.number().optional(),
					latency_ms: z.number().int().optional(),
					jitter_ms: z.number().int().optional(),
					mos: z.number().optional(),
					interface: z
						.enum(['cellular', 'wan1', 'wan2', 'wan3', 'wan4'])
						.optional(),
				}),
				recipients: z.strictObject({
					emails: z.array(z.string()).optional(),
					httpServerIds: z.array(z.string()).optional(),
				}),
				networkTags: z.array(z.string()),
				description: z.string().optional(),
			}),
		}),
	),
	'organizations.claimIntoOrganizationInventory': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				orders: z.array(z.string()).optional(),
				serials: z.array(z.string()).optional(),
				licenses: z
					.array(
						z.strictObject({
							key: z.string(),
							mode: z.enum(['addDevices', 'renew']).optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'organizations.listNetworksGroups': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			groupIds: z.array(z.string()).optional(),
			search: z.string().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'organizations.createNetworksGroup': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({ name: z.string() }),
		}),
	),
	'appliance.getNetworkContentFiltering': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkContentFiltering': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				allowedUrlPatterns: z.array(z.string()).optional(),
				blockedUrlPatterns: z.array(z.string()).optional(),
				blockedUrlCategories: z.array(z.string()).optional(),
				urlCategoryListSize: z.enum(['fullList', 'topSites']).optional(),
			}),
		}),
	),
	'wireless.listNetworkFailedConnections': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
			serial: z.string().optional(),
			clientId: stringId.optional(),
		}),
	),
	'organizations.updateAdmin': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			adminId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				orgAccess: z
					.enum(['enterprise', 'full', 'none', 'read-only'])
					.optional(),
				tags: z
					.array(
						z.strictObject({
							tag: z.string(),
							access: z.enum([
								'full',
								'guest-ambassador',
								'monitor-only',
								'read-only',
							]),
						}),
					)
					.optional(),
				networks: z
					.array(
						z.strictObject({
							id: stringId,
							access: z.string(),
							packetCaptureAllowed: z.boolean().optional(),
							switchPortTags: z.array(z.string()).optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'organizations.deleteAdmin': z.lazy(() =>
		z.strictObject({ organizationId: pathId, adminId: pathId }),
	),
	'organizations.getClientsOverview': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'organizations.combineNetworks': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				name: z.string(),
				networkIds: z.array(z.string()),
				enrollmentString: z.string().optional(),
			}),
		}),
	),
	'organizations.listUplinksStatuses': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			iccids: z.array(z.string()).optional(),
		}),
	),
	'wireless.getNetworkClientCountHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
			autoResolution: z.boolean().optional(),
			clientId: stringId.optional(),
			deviceSerial: z.string().optional(),
			apTag: z.string().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
		}),
	),
	'organizations.getFirmwareUpgrades': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			status: z.array(z.string()).optional(),
			productTypes: z.array(z.string()).optional(),
		}),
	),
	'organizations.getInventoryDevices': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			usedState: z.enum(['unused', 'used']).optional(),
			search: z.string().optional(),
			macs: z.array(z.string()).optional(),
			networkIds: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			models: z.array(z.string()).optional(),
			orderNumbers: z.array(z.string()).optional(),
			tags: z.array(z.string()).optional(),
			tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).optional(),
			productTypes: z
				.array(
					z.enum([
						'appliance',
						'camera',
						'campusGateway',
						'cellularGateway',
						'secureConnect',
						'sensor',
						'switch',
						'systemsManager',
						'wireless',
						'wirelessController',
					]),
				)
				.optional(),
			eoxStatuses: z
				.array(
					z.enum(['endOfSale', 'endOfSupport', 'nearEndOfSupport', 'null']),
				)
				.optional(),
		}),
	),
	'organizations.releaseFromOrganizationInventory': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({ serials: z.array(z.string()).optional() }),
		}),
	),
	'wireless.getNetworkElectronicShelfLabel': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'wireless.updateNetworkElectronicShelfLabel': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				hostname: z.string().optional(),
				enabled: z.boolean().optional(),
				mode: z.enum(['Bluetooth', 'high frequency']).optional(),
			}),
		}),
	),
	'wireless.getNetworkSignalQualityHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
			autoResolution: z.boolean().optional(),
			clientId: stringId.optional(),
			deviceSerial: z.string().optional(),
			apTag: z.string().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
		}),
	),
	'organizations.listEarlyAccessFeatures': z.lazy(() =>
		z.strictObject({ organizationId: pathId }),
	),
	'organizations.listPolicyObjectsGroups': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'organizations.createPolicyObjectsGroup': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				name: z.string(),
				category: z.string().optional(),
				objectIds: z.array(z.string()).optional(),
			}),
		}),
	),
	'organizations.listDevicesAvailabilities': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			productTypes: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			tags: z.array(z.string()).optional(),
			tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).optional(),
			statuses: z
				.array(z.enum(['alerting', 'dormant', 'offline', 'online']))
				.optional(),
		}),
	),
	'wireless.getNetworkChannelUtilizationHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
			autoResolution: z.boolean().optional(),
			clientId: stringId.optional(),
			deviceSerial: z.string().optional(),
			apTag: z.string().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
		}),
	),
	'switch.getNetworkAlternateManagementInterface': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.updateNetworkAlternateManagementInterface': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				enabled: z.boolean().optional(),
				vlanId: integerId.optional(),
				protocols: z.array(z.enum(['radius', 'snmp', 'syslog'])).optional(),
				switches: z
					.array(
						z.strictObject({
							serial: z.string(),
							alternateManagementIp: z.string(),
							subnetMask: z.string().optional(),
							gateway: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'wireless.getNetworkAlternateManagementInterface': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'wireless.updateNetworkAlternateManagementInterface': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				enabled: z.boolean().optional(),
				vlanId: integerId.optional(),
				protocols: z
					.array(z.enum(['ldap', 'radius', 'snmp', 'syslog']))
					.optional(),
				accessPoints: z
					.array(
						z.strictObject({
							serial: z.string(),
							alternateManagementIp: z.string(),
							subnetMask: z.string().optional(),
							gateway: z.string().optional(),
							dns1: z.string().optional(),
							dns2: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'organizations.getClientsBandwidthUsageHistory': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkTag: z.string().optional(),
			deviceTag: z.string().optional(),
			ssidName: z.string().optional(),
			usageUplink: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'organizations.getDevicesUplinksLossAndLatency': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			uplink: z.enum(['cellular', 'wan1', 'wan2', 'wan3']).optional(),
			ip: z.string().optional(),
		}),
	),
	'organizations.getPolicyObject': z.lazy(() =>
		z.strictObject({ organizationId: pathId, policyObjectId: pathId }),
	),
	'organizations.updatePolicyObject': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			policyObjectId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				cidr: z.string().optional(),
				fqdn: z.string().optional(),
				mask: z.string().optional(),
				ip: z.string().optional(),
				groupIds: z.array(z.string()).optional(),
			}),
		}),
	),
	'organizations.deletePolicyObject': z.lazy(() =>
		z.strictObject({ organizationId: pathId, policyObjectId: pathId }),
	),
	'appliance.getNetworkConnectivityMonitoringDestinations': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkConnectivityMonitoringDestinations': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				destinations: z
					.array(
						z.strictObject({
							ip: z.string(),
							description: z.string().nullable().optional(),
							default: z.boolean().optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'organizations.getConfigTemplate': z.lazy(() =>
		z.strictObject({ organizationId: pathId, configTemplateId: pathId }),
	),
	'organizations.updateConfigTemplate': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			configTemplateId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				timeZone: z.string().optional(),
			}),
		}),
	),
	'organizations.deleteConfigTemplate': z.lazy(() =>
		z.strictObject({ organizationId: pathId, configTemplateId: pathId }),
	),
	'switch.getDevicePortsStatuses': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			t0: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'switch.getDevicePort': z.lazy(() =>
		z.strictObject({ serial: pathId, portId: pathId }),
	),
	'switch.updateDevicePort': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			portId: pathId,
			body: z.strictObject({
				name: z.string().nullable().optional(),
				tags: z.array(z.string()).optional(),
				enabled: z.boolean().optional(),
				poeEnabled: z.boolean().optional(),
				perpetualPoe: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				fastPoe: z.strictObject({ enabled: z.boolean().optional() }).optional(),
				type: z
					.enum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'])
					.optional(),
				vlan: z.number().int().nullable().optional(),
				voiceVlan: z.number().int().nullable().optional(),
				allowedVlans: z.string().optional(),
				isolationEnabled: z.boolean().optional(),
				rstpEnabled: z.boolean().optional(),
				stpGuard: z
					.enum(['bpdu guard', 'disabled', 'loop guard', 'root guard'])
					.optional(),
				stpPortFastTrunk: z.boolean().optional(),
				linkNegotiation: z.string().optional(),
				portScheduleId: stringId.nullable().optional(),
				udld: z.enum(['Alert only', 'Enforce']).optional(),
				accessPolicyType: z
					.enum([
						'Custom access policy',
						'MAC allow list',
						'Open',
						'Sticky MAC allow list',
					])
					.optional(),
				accessPolicyNumber: z.number().int().optional(),
				macAllowList: z.array(z.string()).optional(),
				macWhitelistLimit: z.number().int().nullable().optional(),
				stickyMacAllowList: z.array(z.string()).optional(),
				stickyMacAllowListLimit: z.number().int().optional(),
				stormControlEnabled: z.boolean().optional(),
				adaptivePolicyGroupId: stringId.nullable().optional(),
				peerSgtCapable: z.boolean().optional(),
				flexibleStackingEnabled: z.boolean().optional(),
				daiTrusted: z.boolean().optional(),
				profile: z
					.strictObject({
						enabled: z.boolean().optional(),
						id: stringId.nullable().optional(),
						iname: z.string().nullable().optional(),
					})
					.optional(),
				dot3az: z.strictObject({ enabled: z.boolean().optional() }).optional(),
				highSpeed: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
			}),
		}),
	),
	'appliance.getDeviceDhcpSubnets': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'wireless.updateNetworkSsidsOwe': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				transitions: z.array(
					z.strictObject({
						ssids: z.strictObject({
							legacy: z.strictObject({ number: z.number().int() }).optional(),
							encrypted: z.strictObject({ number: z.number().int() }),
						}),
					}),
				),
			}),
		}),
	),
	'wireless.getDeviceRadioSettings': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'wireless.updateDeviceRadioSettings': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				rfProfileId: stringId.nullable().optional(),
				twoFourGhzSettings: z
					.strictObject({
						channel: z.number().int().nullable().optional(),
						targetPower: z.number().int().nullable().optional(),
					})
					.optional(),
				fiveGhzSettings: z
					.strictObject({
						channel: z.number().int().nullable().optional(),
						channelWidth: z.number().int().nullable().optional(),
						targetPower: z.number().int().nullable().optional(),
					})
					.optional(),
			}),
		}),
	),
	'switch.getNetworkRoutingOspf': z.lazy(() =>
		z.strictObject({ networkId: pathId, vrf: z.string().optional() }),
	),
	'switch.updateNetworkRoutingOspf': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			vrf: z.string().optional(),
			body: z.strictObject({
				enabled: z.boolean().optional(),
				helloTimerInSeconds: z.number().int().optional(),
				deadTimerInSeconds: z.number().int().optional(),
				areas: z
					.array(
						z.strictObject({
							areaId: stringId,
							areaName: z.string(),
							areaType: z.enum(['normal', 'nssa', 'stub']),
						}),
					)
					.optional(),
				v3: z
					.strictObject({
						enabled: z.boolean().optional(),
						helloTimerInSeconds: z.number().int().optional(),
						deadTimerInSeconds: z.number().int().optional(),
						areas: z
							.array(
								z.strictObject({
									areaId: stringId,
									areaName: z.string(),
									areaType: z.enum(['normal', 'nssa', 'stub']),
								}),
							)
							.optional(),
					})
					.optional(),
				md5AuthenticationEnabled: z.boolean().optional(),
				md5AuthenticationKey: z
					.strictObject({
						id: integerId.optional(),
						passphrase: z.string().optional(),
					})
					.optional(),
				vrf: z.string().optional(),
			}),
		}),
	),
	'appliance.getDeviceRadioSettings': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'appliance.updateDeviceRadioSettings': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				rfProfileId: stringId.nullable().optional(),
				twoFourGhzSettings: z
					.strictObject({
						channel: z.number().int().nullable().optional(),
						targetPower: z.number().int().nullable().optional(),
					})
					.optional(),
				fiveGhzSettings: z
					.strictObject({
						channel: z.number().int().nullable().optional(),
						channelWidth: z.number().int().nullable().optional(),
						targetPower: z.number().int().nullable().optional(),
					})
					.optional(),
			}),
		}),
	),
	'switch.listDeviceRoutingInterfaces': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			mode: z.enum(['loopback', 'oob_management', 'routed', 'vlan']).optional(),
			protocol: z.enum(['ipv4', 'ipv6']).optional(),
		}),
	),
	'switch.createDeviceRoutingInterface': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				name: z.string(),
				mode: z
					.enum(['loopback', 'oob_management', 'routed', 'vlan'])
					.optional(),
				subnet: z.string().nullable().optional(),
				switchPortId: stringId.nullable().optional(),
				interfaceIp: z.string().nullable().optional(),
				mtu: z.number().int().nullable().optional(),
				multicastRouting: z
					.enum(['IGMP snooping querier', 'disabled', 'enabled'])
					.optional(),
				vlanId: integerId.nullable().optional(),
				defaultGateway: z.string().optional(),
				ospfSettings: z
					.strictObject({
						area: z.string().optional(),
						cost: z.number().int().optional(),
						isPassiveEnabled: z.boolean().optional(),
						networkType: z.enum(['broadcast', 'point-to-point']).optional(),
					})
					.optional(),
				ipv6: z
					.strictObject({
						assignmentMode: z.string().nullable().optional(),
						prefix: z.string().nullable().optional(),
						address: z.string().nullable().optional(),
						gateway: z.string().optional(),
					})
					.optional(),
				vrf: z.strictObject({ name: z.string().optional() }).optional(),
				loopback: z.record(z.string(), z.json()).optional(),
				bidirectionalForwardingDetection: z
					.strictObject({
						enabled: z.boolean().optional(),
						intervalInterface: z
							.strictObject({
								msecs: z.number().int().nullable().optional(),
								minRx: z.number().int().nullable().optional(),
								multiplier: z.number().int().nullable().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'switch.getNetworkQosRulesOrder': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.updateNetworkQosRulesOrder': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({ ruleIds: z.array(z.string()) }),
		}),
	),
	'appliance.getDeviceUplinksSettings': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'appliance.updateDeviceUplinksSettings': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				interfaces: z.strictObject({
					wan1: z
						.strictObject({
							enabled: z.boolean().optional(),
							vlanTagging: z
								.strictObject({
									enabled: z.boolean().optional(),
									vlanId: integerId.optional(),
								})
								.optional(),
							svis: z
								.strictObject({
									ipv4: z
										.strictObject({
											assignmentMode: z.enum(['dynamic', 'static']).optional(),
											address: z.string().optional(),
											gateway: z.string().optional(),
											nameservers: z
												.strictObject({ addresses: z.json().optional() })
												.optional(),
										})
										.optional(),
									ipv6: z
										.strictObject({
											assignmentMode: z.enum(['dynamic', 'static']).optional(),
											address: z.string().optional(),
											gateway: z.string().optional(),
											nameservers: z
												.strictObject({ addresses: z.json().optional() })
												.optional(),
										})
										.optional(),
								})
								.optional(),
							pppoe: z
								.strictObject({
									enabled: z.boolean().optional(),
									authentication: z
										.strictObject({
											enabled: z.boolean().optional(),
											username: z.string().optional(),
											password: z.string().optional(),
										})
										.optional(),
								})
								.optional(),
							transition: z
								.strictObject({
									enabled: z.boolean().optional(),
									mode: z
										.enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
										.optional(),
									authentication: z
										.strictObject({
											enabled: z.boolean().optional(),
											username: z.string().nullable().optional(),
											password: z.string().optional(),
										})
										.optional(),
									ipv4: z
										.strictObject({
											local: z
												.strictObject({
													address: z.string().nullable().optional(),
												})
												.optional(),
										})
										.optional(),
									ipv6: z
										.strictObject({
											borderRelay: z
												.strictObject({
													mode: z.string().optional(),
													address: z.string().nullable().optional(),
												})
												.optional(),
											interfaceId: stringId.nullable().optional(),
										})
										.optional(),
									isp: z
										.strictObject({ name: z.string().nullable().optional() })
										.optional(),
									map: z
										.strictObject({
											rules: z
												.strictObject({
													source: z
														.enum(['DHCPv6', 'HTTPS', 'manual'])
														.nullable()
														.optional(),
													entries: z.json().optional(),
												})
												.optional(),
											draft: z
												.strictObject({
													enabled: z.boolean().nullable().optional(),
												})
												.optional(),
										})
										.optional(),
								})
								.optional(),
						})
						.optional(),
					wan2: z
						.strictObject({
							enabled: z.boolean().optional(),
							vlanTagging: z
								.strictObject({
									enabled: z.boolean().optional(),
									vlanId: integerId.optional(),
								})
								.optional(),
							svis: z
								.strictObject({
									ipv4: z
										.strictObject({
											assignmentMode: z.enum(['dynamic', 'static']).optional(),
											address: z.string().optional(),
											gateway: z.string().optional(),
											nameservers: z
												.strictObject({ addresses: z.json().optional() })
												.optional(),
										})
										.optional(),
									ipv6: z
										.strictObject({
											assignmentMode: z.enum(['dynamic', 'static']).optional(),
											address: z.string().optional(),
											gateway: z.string().optional(),
											nameservers: z
												.strictObject({ addresses: z.json().optional() })
												.optional(),
										})
										.optional(),
								})
								.optional(),
							pppoe: z
								.strictObject({
									enabled: z.boolean().optional(),
									authentication: z
										.strictObject({
											enabled: z.boolean().optional(),
											username: z.string().optional(),
											password: z.string().optional(),
										})
										.optional(),
								})
								.optional(),
							transition: z
								.strictObject({
									enabled: z.boolean().optional(),
									mode: z
										.enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
										.optional(),
									authentication: z
										.strictObject({
											enabled: z.boolean().optional(),
											username: z.string().nullable().optional(),
											password: z.string().optional(),
										})
										.optional(),
									ipv4: z
										.strictObject({
											local: z
												.strictObject({
													address: z.string().nullable().optional(),
												})
												.optional(),
										})
										.optional(),
									ipv6: z
										.strictObject({
											borderRelay: z
												.strictObject({
													mode: z.string().optional(),
													address: z.string().nullable().optional(),
												})
												.optional(),
											interfaceId: stringId.nullable().optional(),
										})
										.optional(),
									isp: z
										.strictObject({ name: z.string().nullable().optional() })
										.optional(),
									map: z
										.strictObject({
											rules: z
												.strictObject({
													source: z
														.enum(['DHCPv6', 'HTTPS', 'manual'])
														.nullable()
														.optional(),
													entries: z.json().optional(),
												})
												.optional(),
											draft: z
												.strictObject({
													enabled: z.boolean().nullable().optional(),
												})
												.optional(),
										})
										.optional(),
								})
								.optional(),
						})
						.optional(),
					wan3: z
						.strictObject({
							mtu: z
								.strictObject({ limit: z.number().int().optional() })
								.optional(),
						})
						.optional(),
				}),
			}),
		}),
	),
	'switch.listDeviceRoutingStaticRoutes': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'switch.createDeviceRoutingStaticRoute': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				subnet: z.string(),
				nextHopIp: z.string(),
				advertiseViaOspfEnabled: z.boolean().optional(),
				preferOverOspfRoutesEnabled: z.boolean().optional(),
				vrf: z
					.strictObject({
						name: z.string().optional(),
						leakRouteToDefaultVrf: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
	),
	'wireless.getDeviceBluetoothSettings': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'wireless.updateDeviceBluetoothSettings': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				uuid: z.string().nullable().optional(),
				major: z.number().int().nullable().optional(),
				minor: z.number().int().nullable().optional(),
			}),
		}),
	),
	'wireless.getNetworkSsid': z.lazy(() =>
		z.strictObject({ networkId: pathId, number: pathId }),
	),
	'wireless.updateNetworkSsid': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			number: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				enabled: z.boolean().optional(),
				authMode: z
					.enum([
						'8021x-entra',
						'8021x-google',
						'8021x-localradius',
						'8021x-meraki',
						'8021x-nac',
						'8021x-radius',
						'ipsk-with-nac',
						'ipsk-with-radius',
						'ipsk-with-radius-easy-psk',
						'ipsk-without-radius',
						'open',
						'open-enhanced',
						'open-enhanced-with-radius',
						'open-with-nac',
						'open-with-radius',
						'psk',
					])
					.optional(),
				enterpriseAdminAccess: z
					.enum(['access disabled', 'access enabled'])
					.optional(),
				ssidAdminAccessible: z.boolean().optional(),
				encryptionMode: z.enum(['open', 'wep', 'wpa', 'wpa-eap']).optional(),
				psk: z.string().optional(),
				wpaEncryptionMode: z
					.enum([
						'WPA1 and WPA2',
						'WPA1 only',
						'WPA2 only',
						'WPA3 192-bit Security',
						'WPA3 Transition Mode',
						'WPA3 only',
					])
					.optional(),
				dot11w: z
					.strictObject({
						enabled: z.boolean(),
						required: z.boolean().optional(),
					})
					.optional(),
				dot11r: z
					.strictObject({
						enabled: z.boolean(),
						adaptive: z.boolean().optional(),
					})
					.optional(),
				dot11k: z.strictObject({ enabled: z.boolean() }).optional(),
				splashPage: z
					.enum([
						'Billing',
						'Cisco ISE',
						'Click-through splash page',
						'Facebook Wi-Fi',
						'Google OAuth',
						'Microsoft Entra ID',
						'None',
						'Password-protected with Active Directory',
						'Password-protected with LDAP',
						'Password-protected with Meraki RADIUS',
						'Password-protected with custom RADIUS',
						'SMS authentication',
						'Sponsored guest',
						'Systems Manager Sentry',
					])
					.optional(),
				splashGuestSponsorDomains: z.array(z.string()).optional(),
				oauth: z
					.strictObject({ allowedDomains: z.array(z.string()).optional() })
					.optional(),
				localRadius: z
					.strictObject({
						cacheTimeout: z.number().int().optional(),
						passwordAuthentication: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						certificateAuthentication: z
							.strictObject({
								enabled: z.boolean().optional(),
								useLdap: z.boolean().optional(),
								useOcsp: z.boolean().optional(),
								ocspResponderUrl: z.string().nullable().optional(),
								clientRootCaCertificate: z
									.strictObject({ contents: z.string().nullable().optional() })
									.optional(),
							})
							.optional(),
					})
					.optional(),
				ldap: z
					.strictObject({
						servers: z
							.array(
								z.strictObject({ host: z.string(), port: z.number().int() }),
							)
							.optional(),
						credentials: z
							.strictObject({
								distinguishedName: z.string().nullable().optional(),
								password: z.string().nullable().optional(),
							})
							.optional(),
						baseDistinguishedName: z.string().nullable().optional(),
						serverCaCertificate: z
							.strictObject({ contents: z.string().nullable().optional() })
							.optional(),
					})
					.optional(),
				activeDirectory: z
					.strictObject({
						servers: z
							.array(
								z.strictObject({
									host: z.string(),
									port: z.number().int().optional(),
								}),
							)
							.optional(),
						credentials: z
							.strictObject({
								logonName: z.string().nullable().optional(),
								password: z.string().nullable().optional(),
							})
							.optional(),
					})
					.optional(),
				radiusServers: z
					.array(
						z.strictObject({
							host: z.string(),
							port: z.number().int().optional(),
							secret: z.string().optional(),
							radsecEnabled: z.boolean().optional(),
							openRoamingCertificateId: integerId.nullable().optional(),
							caCertificate: z.string().nullable().optional(),
						}),
					)
					.optional(),
				radiusProxyEnabled: z.boolean().optional(),
				radiusTestingEnabled: z.boolean().optional(),
				radiusCalledStationId: stringId.optional(),
				radiusAuthenticationNasId: stringId.optional(),
				radiusServerTimeout: z.number().int().optional(),
				radiusServerAttemptsLimit: z.number().int().optional(),
				radiusFallbackEnabled: z.boolean().optional(),
				radiusRadsec: z
					.strictObject({
						tlsTunnel: z
							.strictObject({ timeout: z.number().int().optional() })
							.optional(),
					})
					.optional(),
				radiusCoaEnabled: z.boolean().optional(),
				radiusFailoverPolicy: z
					.enum(['Allow access', 'Deny access'])
					.optional(),
				radiusLoadBalancingPolicy: z
					.enum(['Round robin', 'Strict priority order'])
					.optional(),
				radiusAccountingEnabled: z.boolean().optional(),
				radiusAccountingServers: z
					.array(
						z.strictObject({
							host: z.string(),
							port: z.number().int().optional(),
							secret: z.string().optional(),
							radsecEnabled: z.boolean().optional(),
							caCertificate: z.string().nullable().optional(),
						}),
					)
					.optional(),
				radiusAccountingInterimInterval: z.number().int().optional(),
				radiusAttributeForGroupPolicies: z
					.enum([
						'Airespace-ACL-Name',
						'Aruba-User-Role',
						'Filter-Id',
						'Reply-Message',
					])
					.optional(),
				ipAssignmentMode: z.string().optional(),
				campusGateway: z
					.strictObject({
						cluster: z.strictObject({ id: stringId.optional() }).optional(),
					})
					.optional(),
				useVlanTagging: z.boolean().optional(),
				concentratorNetworkId: stringId.optional(),
				secondaryConcentratorNetworkId: stringId.optional(),
				disassociateClientsOnVpnFailover: z.boolean().optional(),
				vlanId: integerId.optional(),
				defaultVlanId: integerId.optional(),
				apTagsAndVlanIds: z
					.array(
						z.strictObject({
							tags: z.array(z.string()).optional(),
							vlanId: integerId.optional(),
						}),
					)
					.optional(),
				walledGardenEnabled: z.boolean().optional(),
				walledGardenRanges: z.array(z.string()).optional(),
				gre: z
					.strictObject({
						concentrator: z.strictObject({ host: z.string() }).optional(),
						key: z.number().int().nullable().optional(),
					})
					.optional(),
				radiusOverride: z.boolean().optional(),
				radiusGuestVlanEnabled: z.boolean().optional(),
				radiusGuestVlanId: integerId.optional(),
				minBitrate: z.number().optional(),
				bandSelection: z.string().optional(),
				perClientBandwidthLimitUp: z.number().int().optional(),
				perClientBandwidthLimitDown: z.number().int().optional(),
				perSsidBandwidthLimitUp: z.number().int().optional(),
				perSsidBandwidthLimitDown: z.number().int().optional(),
				lanIsolationEnabled: z.boolean().optional(),
				visible: z.boolean().optional(),
				availableOnAllAps: z.boolean().optional(),
				availabilityTags: z.array(z.string()).optional(),
				adaptivePolicyGroupId: stringId.optional(),
				mandatoryDhcpEnabled: z.boolean().optional(),
				adultContentFilteringEnabled: z.boolean().optional(),
				dnsRewrite: z
					.strictObject({
						enabled: z.boolean().optional(),
						dnsCustomNameservers: z.array(z.string()).optional(),
					})
					.optional(),
				speedBurst: z.strictObject({ enabled: z.boolean() }).optional(),
				namedVlans: z
					.strictObject({
						tagging: z
							.strictObject({
								enabled: z.boolean().optional(),
								defaultVlanName: z.string().optional(),
								byApTags: z
									.array(
										z.strictObject({
											tags: z.array(z.string()).optional(),
											vlanName: z.string().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
						radius: z
							.strictObject({
								guestVlan: z
									.strictObject({
										enabled: z.boolean().optional(),
										name: z.string().optional(),
									})
									.optional(),
							})
							.optional(),
					})
					.optional(),
				security: z
					.strictObject({
						encryption: z
							.strictObject({
								ciphers: z.array(z.enum(['CCMP 128', 'GCMP 256'])).optional(),
								akms: z.array(z.enum(['SAE', 'SAE-EXT'])).optional(),
							})
							.optional(),
					})
					.optional(),
				localAuthFallback: z
					.strictObject({
						cacheTimeout: z.number().int().optional(),
						enabled: z.boolean().optional(),
						serverCaCertificate: z
							.strictObject({ contents: z.string().nullable().optional() })
							.optional(),
					})
					.optional(),
				radiusAccountingStartDelay: z.number().int().optional(),
			}),
		}),
	),
	'appliance.getDevicePrefixesDelegated': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'appliance.getNetworkPort': z.lazy(() =>
		z.strictObject({ networkId: pathId, portId: pathId }),
	),
	'appliance.updateNetworkPort': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			portId: pathId,
			body: z.strictObject({
				enabled: z.boolean().optional(),
				dropUntaggedTraffic: z.boolean().optional(),
				type: z.string().optional(),
				vlan: z.number().int().optional(),
				allowedVlans: z.string().optional(),
				accessPolicy: z.string().optional(),
				sgt: z
					.strictObject({
						id: integerId.nullable().optional(),
						enabled: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
	),
	'appliance.getNetworkSsid': z.lazy(() =>
		z.strictObject({ networkId: pathId, number: pathId }),
	),
	'appliance.updateNetworkSsid': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			number: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				enabled: z.boolean().optional(),
				defaultVlanId: integerId.optional(),
				authMode: z
					.enum(['8021x-meraki', '8021x-nac', '8021x-radius', 'open', 'psk'])
					.optional(),
				psk: z.string().optional(),
				radiusServers: z
					.array(
						z.strictObject({
							host: z.string().optional(),
							port: z.number().int().optional(),
							secret: z.string().optional(),
						}),
					)
					.optional(),
				encryptionMode: z.enum(['wep', 'wpa']).optional(),
				wpaEncryptionMode: z
					.enum([
						'WPA1 and WPA2',
						'WPA2 only',
						'WPA3 Transition Mode',
						'WPA3 only',
					])
					.optional(),
				visible: z.boolean().optional(),
				dhcpEnforcedDeauthentication: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				dot11w: z
					.strictObject({
						enabled: z.boolean(),
						required: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
	),
	'appliance.getNetworkVlansSettings': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkVlansSettings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({ vlansEnabled: z.boolean().optional() }),
		}),
	),
	'appliance.getNetworkVlan': z.lazy(() =>
		z.strictObject({ networkId: pathId, vlanId: pathId }),
	),
	'appliance.updateNetworkVlan': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			vlanId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				subnet: z.string().optional(),
				applianceIp: z.string().optional(),
				groupPolicyId: stringId.nullable().optional(),
				vpnNatSubnet: z.string().optional(),
				dhcpHandling: z
					.enum([
						'Do not respond to DHCP requests',
						'Relay DHCP to another server',
						'Run a DHCP server',
					])
					.optional(),
				dhcpRelayServerIps: z.array(z.string()).optional(),
				dhcpLeaseTime: z
					.enum([
						'1 day',
						'1 hour',
						'1 week',
						'12 hours',
						'30 minutes',
						'4 hours',
					])
					.optional(),
				dhcpBootOptionsEnabled: z.boolean().optional(),
				dhcpBootNextServer: z.string().optional(),
				dhcpBootFilename: z.string().optional(),
				fixedIpAssignments: z
					.record(
						z.string(),
						z.strictObject({ ip: z.string(), name: z.string().optional() }),
					)
					.optional(),
				reservedIpRanges: z
					.array(
						z.strictObject({
							start: z.string(),
							end: z.string(),
							comment: z.string(),
						}),
					)
					.optional(),
				dnsNameservers: z.string().optional(),
				dhcpOptions: z
					.array(
						z.strictObject({
							code: z.string(),
							type: z.enum(['hex', 'integer', 'ip', 'text']),
							value: z.string(),
						}),
					)
					.optional(),
				templateVlanType: z.enum(['same', 'unique']).optional(),
				cidr: z.string().optional(),
				mask: z.number().int().optional(),
				ipv6: z
					.strictObject({
						enabled: z.boolean().optional(),
						prefixAssignments: z
							.array(
								z.strictObject({
									autonomous: z.boolean().optional(),
									staticPrefix: z.string().nullable().optional(),
									staticApplianceIp6: z.string().nullable().optional(),
									origin: z
										.strictObject({
											type: z.enum(['independent', 'internet']),
											interfaces: z.array(z.string()).optional(),
										})
										.optional(),
									disabled: z.boolean().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				mandatoryDhcp: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				sgt: z.strictObject({ id: integerId.nullable().optional() }).optional(),
				vrf: z
					.strictObject({
						id: stringId.nullable().optional(),
						name: z.string().optional(),
					})
					.nullable()
					.optional(),
				uplinks: z
					.array(
						z.strictObject({
							interface: z.string(),
							nat: z.strictObject({ enabled: z.boolean() }),
						}),
					)
					.optional(),
				network: z
					.strictObject({
						id: stringId.optional(),
						name: z.string().optional(),
					})
					.optional(),
				vpn: z
					.strictObject({
						advertisement: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
					})
					.optional(),
				adaptivePolicyGroupId: stringId.optional(),
			}),
		}),
	),
	'appliance.deleteNetworkVlan': z.lazy(() =>
		z.strictObject({ networkId: pathId, vlanId: pathId }),
	),
	'appliance.swapNetworkWarmSpare': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.getNetworkRoutingMulticast': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.updateNetworkRoutingMulticast': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				defaultSettings: z
					.strictObject({
						igmpSnoopingEnabled: z.boolean(),
						floodUnknownMulticastTrafficEnabled: z.boolean(),
					})
					.optional(),
				overrides: z
					.array(
						z.strictObject({
							switchProfiles: z.array(z.string()).optional(),
							switches: z.array(z.string()).optional(),
							stacks: z.array(z.string()).optional(),
							igmpSnoopingEnabled: z.boolean(),
							floodUnknownMulticastTrafficEnabled: z.boolean(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'appliance.listNetworkSecurityEvents': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			sortOrder: z.enum(['ascending', 'descending']).optional(),
		}),
	),
	'appliance.listNetworkSecurityMalware': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkSecurityMalware': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				mode: z.enum(['disabled', 'enabled']),
				allowedUrls: z
					.array(z.strictObject({ url: z.string(), comment: z.string() }))
					.optional(),
				allowedFiles: z
					.array(z.strictObject({ sha256: z.string(), comment: z.string() }))
					.optional(),
			}),
		}),
	),
	'appliance.getNetworkFirewallSettings': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkFirewallSettings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				spoofingProtection: z
					.strictObject({
						ipSourceGuard: z
							.strictObject({ mode: z.enum(['block', 'log']).optional() })
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'switch.getNetworkQosRule': z.lazy(() =>
		z.strictObject({ networkId: pathId, qosRuleId: pathId }),
	),
	'switch.deleteNetworkQosRule': z.lazy(() =>
		z.strictObject({ networkId: pathId, qosRuleId: pathId }),
	),
	'switch.updateNetworkQosRule': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			qosRuleId: pathId,
			body: z.strictObject({
				vlan: z.number().int().nullable().optional(),
				protocol: z.enum(['ANY', 'TCP', 'UDP']).optional(),
				srcPort: z.number().int().nullable().optional(),
				srcPortRange: z.string().optional(),
				dstPort: z.number().int().nullable().optional(),
				dstPortRange: z.string().optional(),
				dscp: z.number().int().optional(),
			}),
		}),
	),
	'wireless.getNetworkBluetoothSettings': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'wireless.updateNetworkBluetoothSettings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				scanningEnabled: z.boolean().optional(),
				advertisingEnabled: z.boolean().optional(),
				uuid: z.string().optional(),
				majorMinorAssignmentMode: z.enum(['Non-unique', 'Unique']).optional(),
				major: z.number().int().optional(),
				minor: z.number().int().optional(),
			}),
		}),
	),
	'appliance.updateNetworkDevicesRedundancy': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				enabled: z.boolean(),
				mode: z
					.enum(['active-active', 'active-passive', 'disabled'])
					.optional(),
				designations: z
					.array(
						z.strictObject({
							serial: z.string().optional(),
							priority: z.number().int().optional(),
						}),
					)
					.optional(),
				uplink: z
					.strictObject({
						mode: z.enum(['public', 'virtual']).nullable().optional(),
						interfaces: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									addresses: z
										.array(
											z.strictObject({
												address: z.string().optional(),
												subnet: z.string().optional(),
											}),
										)
										.optional(),
								}),
							)
							.optional(),
						sharing: z
							.strictObject({
								enabled: z.boolean().optional(),
								vlanId: stringId.nullable().optional(),
								byInterface: z
									.array(
										z.strictObject({
											name: z.string().optional(),
											parent: z.string().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'appliance.listNetworkSecurityIntrusion': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkSecurityIntrusion': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				mode: z.enum(['detection', 'disabled', 'prevention']).optional(),
				idsRulesets: z
					.enum(['balanced', 'connectivity', 'security'])
					.optional(),
				policy: z.strictObject({ id: stringId }).optional(),
				protectedNetworks: z
					.strictObject({
						useDefault: z.boolean(),
						includedCidr: z.array(z.string()).optional(),
						excludedCidr: z.array(z.string()).optional(),
					})
					.optional(),
			}),
		}),
	),
	'wireless.updateNetworkAirMarshalSettings': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				defaultPolicy: z.enum(['allow', 'block']).optional(),
			}),
		}),
	),
	'switch.updateNetworkStack': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			switchStackId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				members: z.array(z.strictObject({ serial: z.string() })).optional(),
			}),
		}),
	),
	'switch.getNetworkStack': z.lazy(() =>
		z.strictObject({ networkId: pathId, switchStackId: pathId }),
	),
	'switch.deleteNetworkStack': z.lazy(() =>
		z.strictObject({ networkId: pathId, switchStackId: pathId }),
	),
	'wireless.getNetworkClientsLatencyStats': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
			vlan: z.number().int().optional(),
			fields: z.string().optional(),
		}),
	),
	'wireless.getNetworkDevicesLatencyStats': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
			vlan: z.number().int().optional(),
			fields: z.string().optional(),
		}),
	),
	'appliance.updateNetworkTrafficShapingRules': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				defaultRulesEnabled: z.boolean().optional(),
				rules: z
					.array(
						z.strictObject({
							definitions: z.array(
								z.strictObject({
									type: z.enum([
										'application',
										'applicationCategory',
										'destination',
										'destination_port',
										'host',
										'ipRange',
										'localNet',
										'port',
										'source',
										'source_port',
									]),
									value: z.string(),
								}),
							),
							perClientBandwidthLimits: z
								.strictObject({
									settings: z
										.enum(['custom', 'ignore', 'network default'])
										.optional(),
									bandwidthLimits: z
										.strictObject({
											limitUp: z.number().int().optional(),
											limitDown: z.number().int().optional(),
										})
										.optional(),
								})
								.optional(),
							dscpTagValue: z.number().int().nullable().optional(),
							priority: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'appliance.getNetworkTrafficShapingRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.getNetworkUplinksUsageHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
		}),
	),
	'switch.cloneOrganizationDevices': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				sourceSerial: z.string(),
				targetSerials: z.array(z.string()),
			}),
		}),
	),
	'switch.listOrganizationPortsBy': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			configurationUpdatedAfter: z.string().optional(),
			mac: z.string().optional(),
			macs: z.array(z.string()).optional(),
			name: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			portProfileIds: z.array(z.string()).optional(),
			serial: z.string().optional(),
			serials: z.array(z.string()).optional(),
		}),
	),
	'switch.getOrganizationPortsOverview': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'appliance.updateNetworkSdwanInternetPolicies': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				wanTrafficUplinkPreferences: z
					.array(
						z.strictObject({
							preferredUplink: z.string(),
							failOverCriterion: z
								.enum(['poorPerformance', 'uplinkDown'])
								.optional(),
							performanceClass: z
								.strictObject({
									type: z.enum(['builtin', 'custom']).nullable().optional(),
									builtinPerformanceClassName: z
										.enum(['VoIP'])
										.nullable()
										.optional(),
									customPerformanceClassId: stringId.nullable().optional(),
								})
								.optional(),
							trafficFilters: z.array(
								z.strictObject({
									type: z.enum(['application', 'custom', 'majorApplication']),
									value: z.strictObject({
										protocol: z.enum(['any', 'icmp6', 'tcp', 'udp']).optional(),
										source: z.json(),
										destination: z.json(),
									}),
								}),
							),
							vrf: z.strictObject({ id: stringId }).optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'wireless.getNetworkClientsConnectionStats': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
		}),
	),
	'wireless.getNetworkDevicesConnectionStats': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
		}),
	),
	'wireless.updateNetworkRfProfile': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			rfProfileId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				isIndoorDefault: z.boolean().optional(),
				isOutdoorDefault: z.boolean().optional(),
				clientBalancingEnabled: z.boolean().optional(),
				minBitrateType: z.enum(['band', 'ssid']).optional(),
				bandSelectionType: z.enum(['ap', 'ssid']).optional(),
				apBandSettings: z
					.strictObject({
						bandOperationMode: z
							.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
							.optional(),
						bands: z
							.strictObject({
								enabled: z
									.array(z.enum(['2.4', '5', '6', 'disabled']))
									.optional(),
							})
							.optional(),
						bandSteeringEnabled: z.boolean().optional(),
					})
					.optional(),
				twoFourGhzSettings: z
					.strictObject({
						maxPower: z.number().int().optional(),
						minPower: z.number().int().optional(),
						minBitrate: z.number().optional(),
						validAutoChannels: z.array(z.number().int()).optional(),
						axEnabled: z.boolean().optional(),
						dot11ax: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						rxsop: z.number().int().nullable().optional(),
					})
					.optional(),
				fiveGhzSettings: z
					.strictObject({
						maxPower: z.number().int().optional(),
						minPower: z.number().int().optional(),
						minBitrate: z.number().int().optional(),
						validAutoChannels: z.array(z.number().int()).optional(),
						channelWidth: z.string().optional(),
						dot11ax: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						rxsop: z.number().int().nullable().optional(),
					})
					.optional(),
				sixGhzSettings: z
					.strictObject({
						maxPower: z.number().int().optional(),
						minPower: z.number().int().optional(),
						minBitrate: z.number().int().optional(),
						validAutoChannels: z.array(z.number().int()).optional(),
						channelWidth: z.string().optional(),
						rxsop: z.number().int().nullable().optional(),
					})
					.optional(),
				transmission: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				perSsidSettings: z
					.strictObject({
						'0': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'1': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'2': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'3': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'4': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'5': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'6': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'7': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'8': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'9': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'10': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'11': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'12': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'13': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'14': z
							.strictObject({
								minBitrate: z.number().optional(),
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bands: z
									.strictObject({
										enabled: z
											.array(z.enum(['2.4', '5', '6', 'disabled']))
											.optional(),
									})
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				flexRadios: z
					.strictObject({
						byModel: z
							.array(
								z.strictObject({
									model: z.string().optional(),
									bands: z
										.array(z.enum(['2.4', '5', '6', 'disabled']))
										.optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				dot11be: z
					.strictObject({
						enabled: z.boolean().optional(),
						mode: z.enum(['all SSIDs', 'per SSID group']).optional(),
						ssids: z
							.strictObject({
								groups: z
									.strictObject({
										'1': z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
										'2': z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
										'3': z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
										'4': z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
									})
									.optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'wireless.deleteNetworkRfProfile': z.lazy(() =>
		z.strictObject({ networkId: pathId, rfProfileId: pathId }),
	),
	'wireless.getNetworkRfProfile': z.lazy(() =>
		z.strictObject({ networkId: pathId, rfProfileId: pathId }),
	),
	'wireless.getOrganizationSsidsProfiles': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			name: z.string().optional(),
			sortBy: z.enum(['name']).optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
			profileIds: z.array(z.number().int()).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'wireless.listOrganizationZigbeeDevices': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			isEnrolled: z.boolean().optional(),
			search: z.string().optional(),
		}),
	),
	'appliance.getNetworkFirewallL3FirewallRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkFirewallL3FirewallRules': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rules: z
					.array(
						z.strictObject({
							comment: z.string().optional(),
							policy: z.enum(['allow', 'deny']),
							protocol: z.enum(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
							srcPort: z.string().optional(),
							srcCidr: z.string(),
							destPort: z.string().optional(),
							destCidr: z.string(),
							syslogEnabled: z.boolean().optional(),
						}),
					)
					.optional(),
				syslogDefaultRule: z.boolean().optional(),
			}),
		}),
	),
	'appliance.listNetworkFirewallL7FirewallRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkFirewallL7FirewallRules': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rules: z
					.array(
						z.strictObject({
							policy: z.enum(['deny']).optional(),
							type: z
								.enum([
									'allowedCountries',
									'application',
									'applicationCategory',
									'blacklistedCountries',
									'blockedCountries',
									'host',
									'ipRange',
									'port',
									'whitelistedCountries',
								])
								.optional(),
							value: z.json().optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'appliance.updateNetworkRfProfile': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			rfProfileId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				twoFourGhzSettings: z
					.strictObject({
						minBitrate: z.number().optional(),
						axEnabled: z.boolean().optional(),
					})
					.optional(),
				fiveGhzSettings: z
					.strictObject({
						minBitrate: z.number().int().optional(),
						axEnabled: z.boolean().optional(),
					})
					.optional(),
				perSsidSettings: z
					.strictObject({
						'1': z
							.strictObject({
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'2': z
							.strictObject({
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'3': z
							.strictObject({
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
						'4': z
							.strictObject({
								bandOperationMode: z
									.enum(['2.4ghz', '5ghz', '6ghz', 'dual', 'multi'])
									.optional(),
								bandSteeringEnabled: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'appliance.deleteNetworkRfProfile': z.lazy(() =>
		z.strictObject({ networkId: pathId, rfProfileId: pathId }),
	),
	'appliance.getNetworkRfProfile': z.lazy(() =>
		z.strictObject({ networkId: pathId, rfProfileId: pathId }),
	),
	'appliance.updateNetworkSecurityHttpsInspection': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				enabled: z.boolean(),
				allowLists: z
					.strictObject({
						l3: z.array(z.string()).optional(),
						l7: z.array(z.string()).optional(),
						applications: z
							.array(
								z.strictObject({ id: stringId, name: z.string().optional() }),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'appliance.getNetworkFirewallOneToOneNatRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkFirewallOneToOneNatRules': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rules: z.array(
					z.strictObject({
						name: z.string().optional(),
						publicIp: z.string().optional(),
						lanIp: z.string(),
						uplink: z.string().optional(),
						allowedInbound: z
							.array(
								z.strictObject({
									protocol: z
										.enum(['any', 'icmp-ping', 'tcp', 'udp'])
										.optional(),
									destinationPorts: z.array(z.string()).optional(),
									allowedIps: z.array(z.string()).optional(),
								}),
							)
							.optional(),
					}),
				),
			}),
		}),
	),
	'appliance.listOrganizationSecurityEvents': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			sortOrder: z.enum(['ascending', 'descending']).optional(),
		}),
	),
	'appliance.httpsiOrganizationSecurity': z.lazy(() =>
		z.strictObject({ organizationId: pathId }),
	),
	'appliance.listOrganizationUplinkStatuses': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			iccids: z.array(z.string()).optional(),
		}),
	),
	'organizations.getDevicesStatusesOverview': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			productTypes: z
				.array(
					z.enum([
						'appliance',
						'camera',
						'campusGateway',
						'cellularGateway',
						'secureConnect',
						'sensor',
						'switch',
						'systemsManager',
						'wireless',
						'wirelessController',
					]),
				)
				.optional(),
			networkIds: z.array(z.string()).optional(),
		}),
	),
	'organizations.getIntegrationsXdrNetworks': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'organizations.updateNetworksGroup': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			groupId: pathId,
			body: z.strictObject({ name: z.string() }),
		}),
	),
	'organizations.deleteNetworksGroup': z.lazy(() =>
		z.strictObject({ organizationId: pathId, groupId: pathId }),
	),
	'wireless.getOrganizationAirMarshalRules': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'wireless.getOrganizationZigbeeByNetwork': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
		}),
	),
	'wireless.getOrganizationZigbeeDoorLocks': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			serial: z.string().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'appliance.getNetworkFirewallOneToManyNatRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkFirewallOneToManyNatRules': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rules: z.array(
					z.strictObject({
						publicIp: z.string(),
						uplink: z.string(),
						portRules: z.array(
							z.strictObject({
								name: z.string().optional(),
								protocol: z.enum(['tcp', 'udp']).optional(),
								publicPort: z.string().optional(),
								localIp: z.string().optional(),
								localPort: z.string().optional(),
								allowedIps: z.array(z.string()).optional(),
							}),
						),
					}),
				),
			}),
		}),
	),
	'organizations.getFirmwareUpgradesByDevice': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			macs: z.array(z.string()).optional(),
			firmwareUpgradeBatchIds: z.array(z.string()).optional(),
			upgradeStatuses: z
				.array(z.enum(['canceled', 'completed', 'scheduled', 'started']))
				.optional(),
			currentUpgradesOnly: z.boolean().optional(),
			limitPerDevice: z.number().int().optional(),
		}),
	),
	'organizations.getInventoryDevice': z.lazy(() =>
		z.strictObject({ organizationId: pathId, serial: pathId }),
	),
	'appliance.listNetworkContentFilteringCategories': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.listNetworkFirewallFirewalledServices': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.deleteNetworkPortSchedule': z.lazy(() =>
		z.strictObject({ networkId: pathId, portScheduleId: pathId }),
	),
	'switch.updateNetworkPortSchedule': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			portScheduleId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				portSchedule: z
					.strictObject({
						monday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						tuesday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						wednesday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						thursday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						friday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						saturday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
						sunday: z
							.strictObject({
								active: z.boolean().optional(),
								from: z.string().optional(),
								to: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'organizations.listEarlyAccessFeaturesOptIns': z.lazy(() =>
		z.strictObject({ organizationId: pathId }),
	),
	'organizations.createEarlyAccessFeaturesOptIn': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				shortName: z.string(),
				limitScopeToNetworks: z.array(z.string()).optional(),
			}),
		}),
	),
	'switch.listOrganizationRoutingStaticRoutes': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			staticRouteIds: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			switchStackIds: z.array(z.string()).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'wireless.updateDeviceAlternateManagementInterfaceIpv6': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z.strictObject({
				addresses: z
					.array(
						z.strictObject({
							protocol: z.enum(['ipv4', 'ipv6']).optional(),
							assignmentMode: z.enum(['dynamic', 'static']).optional(),
							address: z.string().optional(),
							gateway: z.string().optional(),
							prefix: z.string().optional(),
							nameservers: z
								.strictObject({ addresses: z.array(z.string()).optional() })
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'appliance.updateNetworkFirewallMulticastForwarding': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rules: z.array(
					z.strictObject({
						description: z.string(),
						address: z.string(),
						vlanIds: z.array(z.string()),
					}),
				),
			}),
		}),
	),
	'appliance.getNetworkFirewallPortForwardingRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkFirewallPortForwardingRules': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rules: z.array(
					z.strictObject({
						name: z.string().optional(),
						lanIp: z.string(),
						uplink: z
							.enum([
								'all',
								'both',
								'internet1',
								'internet2',
								'internet3',
								'internet4',
							])
							.optional(),
						publicPort: z.string(),
						localPort: z.string(),
						allowedIps: z.array(z.string()),
						protocol: z.enum(['tcp', 'udp']),
					}),
				),
			}),
		}),
	),
	'appliance.getNetworkStaticRoute': z.lazy(() =>
		z.strictObject({ networkId: pathId, staticRouteId: pathId }),
	),
	'appliance.updateNetworkStaticRoute': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			staticRouteId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				subnet: z.string().optional(),
				gatewayIp: z.string().optional(),
				gatewayVlanId: integerId.nullable().optional(),
				enabled: z.boolean().optional(),
				fixedIpAssignments: z.record(z.string(), z.json()).optional(),
				reservedIpRanges: z
					.array(
						z.strictObject({
							start: z.string(),
							end: z.string(),
							comment: z.string(),
						}),
					)
					.optional(),
				vrf: z.strictObject({ id: stringId.optional() }).optional(),
			}),
		}),
	),
	'appliance.deleteNetworkStaticRoute': z.lazy(() =>
		z.strictObject({ networkId: pathId, staticRouteId: pathId }),
	),
	'appliance.listOrganizationSecurityIntrusion': z.lazy(() =>
		z.strictObject({ organizationId: pathId }),
	),
	'appliance.updateOrganizationSecurityIntrusion': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				allowedRules: z.array(
					z.strictObject({
						ruleId: stringId,
						message: z.string().nullable().optional(),
					}),
				),
			}),
		}),
	),
	'appliance.getNetworkFirewallInboundFirewallRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'organizations.listDevicesProvisioningStatuses': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			productTypes: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			status: z.enum(['complete', 'incomplete', 'unprovisioned']).optional(),
			tags: z.array(z.string()).optional(),
			tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).optional(),
		}),
	),
	'appliance.getNetworkFirewallCellularFirewallRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkFirewallCellularFirewallRules': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rules: z
					.array(
						z.strictObject({
							comment: z.string().optional(),
							policy: z.enum(['allow', 'deny']),
							protocol: z.enum(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
							srcPort: z.string().optional(),
							srcCidr: z.string(),
							destPort: z.string().optional(),
							destCidr: z.string(),
							syslogEnabled: z.boolean().optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'appliance.getNetworkTrafficShapingUplinkBandwidth': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkTrafficShapingUplinkBandwidth': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				bandwidthLimits: z
					.strictObject({
						wan1: z
							.strictObject({
								limitUp: z.number().int().nullable().optional(),
								limitDown: z.number().int().nullable().optional(),
							})
							.optional(),
						wan2: z
							.strictObject({
								limitUp: z.number().int().nullable().optional(),
								limitDown: z.number().int().nullable().optional(),
							})
							.optional(),
						cellular: z
							.strictObject({
								limitUp: z.number().int().nullable().optional(),
								limitDown: z.number().int().nullable().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'appliance.getNetworkTrafficShapingUplinkSelection': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkTrafficShapingUplinkSelection': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				activeActiveAutoVpnEnabled: z.boolean().optional(),
				defaultUplink: z.string().optional(),
				loadBalancingEnabled: z.boolean().optional(),
				failoverAndFailback: z
					.strictObject({ immediate: z.strictObject({ enabled: z.boolean() }) })
					.optional(),
				wanTrafficUplinkPreferences: z
					.array(
						z.strictObject({
							trafficFilters: z.array(
								z.strictObject({
									type: z.enum(['custom']),
									value: z.strictObject({
										protocol: z.enum(['any', 'icmp6', 'tcp', 'udp']).optional(),
										source: z.json(),
										destination: z.json(),
									}),
								}),
							),
							preferredUplink: z.string(),
							vrf: z.strictObject({ id: stringId }).optional(),
						}),
					)
					.optional(),
				vpnTrafficUplinkPreferences: z
					.array(
						z.strictObject({
							trafficFilters: z.array(
								z.strictObject({
									type: z.enum([
										'application',
										'applicationCategory',
										'custom',
									]),
									value: z.strictObject({
										id: stringId.optional(),
										protocol: z
											.enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
											.optional(),
										source: z.json().optional(),
										destination: z.json().optional(),
									}),
								}),
							),
							preferredUplink: z.string(),
							vrf: z.strictObject({ id: stringId }).optional(),
							failOverCriterion: z
								.enum(['poorPerformance', 'uplinkDown'])
								.optional(),
							performanceClass: z
								.strictObject({
									type: z.enum(['builtin', 'custom']),
									builtinPerformanceClassName: z.enum(['VoIP']).optional(),
									customPerformanceClassId: stringId.optional(),
								})
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'organizations.updateAlertsProfile': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			alertConfigId: pathId,
			body: z.strictObject({
				enabled: z.boolean().optional(),
				type: z
					.enum([
						'appOutage',
						'voipJitter',
						'voipMos',
						'voipPacketLoss',
						'wanLatency',
						'wanPacketLoss',
						'wanStatus',
						'wanUtilization',
					])
					.optional(),
				alertCondition: z
					.strictObject({
						duration: z.number().int().optional(),
						window: z.number().int().optional(),
						bit_rate_bps: z.number().int().optional(),
						loss_ratio: z.number().optional(),
						latency_ms: z.number().int().optional(),
						jitter_ms: z.number().int().optional(),
						mos: z.number().optional(),
						interface: z
							.enum(['cellular', 'wan1', 'wan2', 'wan3', 'wan4'])
							.optional(),
					})
					.optional(),
				recipients: z
					.strictObject({
						emails: z.array(z.string()).optional(),
						httpServerIds: z.array(z.string()).optional(),
					})
					.optional(),
				networkTags: z.array(z.string()).optional(),
				description: z.string().optional(),
			}),
		}),
	),
	'organizations.deleteAlertsProfile': z.lazy(() =>
		z.strictObject({ organizationId: pathId, alertConfigId: pathId }),
	),
	'switch.getNetworkAccessPolicy': z.lazy(() =>
		z.strictObject({ networkId: pathId, accessPolicyNumber: pathId }),
	),
	'switch.updateNetworkAccessPolicy': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			accessPolicyNumber: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				radiusServers: z
					.array(
						z.strictObject({
							serverId: stringId.optional(),
							organizationRadiusServerId: stringId.optional(),
							host: z.string().optional(),
							port: z.number().int().optional(),
							secret: z.string().optional(),
							radsec: z.strictObject({ enabled: z.boolean() }).optional(),
						}),
					)
					.optional(),
				radius: z
					.strictObject({
						criticalAuth: z
							.strictObject({
								dataVlanId: integerId.nullable().optional(),
								voiceVlanId: integerId.nullable().optional(),
								suspendPortBounce: z.boolean().optional(),
								dataGroupPolicyId: stringId.nullable().optional(),
								voiceGroupPolicyId: stringId.nullable().optional(),
								dataSgtId: integerId.nullable().optional(),
								voiceSgtId: integerId.nullable().optional(),
							})
							.optional(),
						failedAuthVlanId: integerId.nullable().optional(),
						failedAuthGroupPolicyId: stringId.nullable().optional(),
						failedAuthSgtId: integerId.nullable().optional(),
						reAuthenticationInterval: z.number().int().nullable().optional(),
						cache: z
							.strictObject({
								enabled: z.boolean().optional(),
								timeout: z.number().int().optional(),
							})
							.optional(),
						authentication: z
							.strictObject({
								mode: z.enum(['Closed', 'Open']).nullable().optional(),
							})
							.optional(),
						preAuthenticationGroupPolicyId: stringId.nullable().optional(),
					})
					.optional(),
				guestPortBouncing: z.boolean().optional(),
				radiusTestingEnabled: z.boolean().optional(),
				radiusCoaSupportEnabled: z.boolean().optional(),
				radiusAccountingEnabled: z.boolean().optional(),
				radiusAccountingServers: z
					.array(
						z.strictObject({
							serverId: stringId.optional(),
							organizationRadiusServerId: stringId.optional(),
							host: z.string().optional(),
							port: z.number().int().optional(),
							secret: z.string().optional(),
							radsec: z.strictObject({ enabled: z.boolean() }).optional(),
						}),
					)
					.optional(),
				radiusGroupAttribute: z.string().optional(),
				hostMode: z
					.enum(['Multi-Auth', 'Multi-Domain', 'Multi-Host', 'Single-Host'])
					.optional(),
				accessPolicyType: z
					.enum([
						'802.1x',
						'Hybrid authentication',
						'MAC authentication bypass',
					])
					.optional(),
				authenticationMethod: z
					.enum(['Meraki authentication', 'NAC', 'my RADIUS server'])
					.nullable()
					.optional(),
				increaseAccessSpeed: z.boolean().optional(),
				guestVlanId: integerId.nullable().optional(),
				dot1x: z
					.strictObject({
						controlDirection: z.enum(['both', 'inbound']).nullable().optional(),
					})
					.optional(),
				voiceVlanClients: z.boolean().optional(),
				urlRedirectWalledGardenEnabled: z.boolean().optional(),
				urlRedirectWalledGardenRanges: z.array(z.string()).optional(),
				guestGroupPolicyId: stringId.nullable().optional(),
				guestSgtId: integerId.nullable().optional(),
			}),
		}),
	),
	'switch.deleteNetworkAccessPolicy': z.lazy(() =>
		z.strictObject({ networkId: pathId, accessPolicyNumber: pathId }),
	),
	'switch.updateNetworkLinkAggregation': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			linkAggregationId: pathId,
			body: z.strictObject({
				switchPorts: z
					.array(z.strictObject({ serial: z.string(), portId: stringId }))
					.optional(),
				switchProfilePorts: z
					.array(z.strictObject({ profile: z.string(), portId: stringId }))
					.optional(),
			}),
		}),
	),
	'switch.deleteNetworkLinkAggregation': z.lazy(() =>
		z.strictObject({ networkId: pathId, linkAggregationId: pathId }),
	),
	'organizations.listDevicesAvailabilitiesChangeHistory': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			serials: z.array(z.string()).optional(),
			productTypes: z.array(z.string()).optional(),
			networkIds: z.array(z.string()).optional(),
			statuses: z
				.array(z.enum(['alerting', 'dormant', 'offline', 'online']))
				.optional(),
		}),
	),
	'appliance.getNetworkFirewallInboundCellularFirewallRules': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.updateNetworkFirewallInboundCellularFirewallRules': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				rules: z
					.array(
						z.strictObject({
							comment: z.string().optional(),
							policy: z.enum(['allow', 'deny']),
							protocol: z.enum(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
							srcPort: z.string().optional(),
							srcCidr: z.string(),
							destPort: z.string().optional(),
							destCidr: z.string(),
							syslogEnabled: z.boolean().optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'wireless.getNetworkElectronicShelfLabelConfiguredDevices': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.listNetworkTrafficShapingCustomPerformanceClasses': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.createNetworkTrafficShapingCustomPerformanceClass': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				maxLatency: z.number().int().nullable().optional(),
				maxJitter: z.number().int().nullable().optional(),
				maxLossPercentage: z.number().int().nullable().optional(),
			}),
		}),
	),
	'organizations.getPolicyObjectsGroup': z.lazy(() =>
		z.strictObject({ organizationId: pathId, policyObjectGroupId: pathId }),
	),
	'organizations.updatePolicyObjectsGroup': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			policyObjectGroupId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				objectIds: z.array(z.string()).optional(),
			}),
		}),
	),
	'organizations.deletePolicyObjectsGroup': z.lazy(() =>
		z.strictObject({ organizationId: pathId, policyObjectGroupId: pathId }),
	),
	'switch.getDevicePortsStatusesPackets': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			t0: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'wireless.listNetworkEthernetPortsProfiles': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'wireless.createNetworkEthernetPortsProfile': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				name: z.string(),
				ports: z.array(
					z.strictObject({
						name: z.string(),
						enabled: z.boolean().optional(),
						ssid: integerId.nullable().optional(),
						pskGroupId: stringId.optional(),
					}),
				),
				usbPorts: z
					.array(
						z.strictObject({
							name: z.string(),
							enabled: z.boolean(),
							ssid: integerId.nullable().optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'appliance.createNetworkDevicesRedundancySwap': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.addNetworkStack': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			switchStackId: pathId,
			body: z.strictObject({ serial: z.string() }),
		}),
	),
	'wireless.getNetworkSsidHotspot20': z.lazy(() =>
		z.strictObject({ networkId: pathId, number: pathId }),
	),
	'wireless.updateNetworkSsidHotspot20': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			number: pathId,
			body: z.strictObject({
				enabled: z.boolean().optional(),
				operator: z.strictObject({ name: z.string().optional() }).optional(),
				venue: z
					.strictObject({
						name: z.string().optional(),
						type: z
							.enum([
								'Airplane',
								'Alcohol and Drug Rehabilitation Center',
								'Amphitheater',
								'Amusement Park',
								'Arena',
								'Attorney Office',
								'Automobile or Truck',
								'Automotive Service Station',
								'Bank',
								'Bar',
								'Boarding House',
								'Bus',
								'Bus Stop',
								'City Park',
								'Coffee Shop',
								'Convention Center',
								'Doctor or Dentist office',
								'Dormitory',
								'Emergency Coordination Center',
								'Factory',
								'Ferry',
								'Fire Station',
								'Gas Station',
								'Grocery Market',
								'Group Home',
								'Hospital',
								'Hotel or Motel',
								'Kiosk',
								'Library',
								'Long-Term Care Facility',
								'Motor Bike',
								'Muni-mesh Network',
								'Museum',
								'Passenger Terminal',
								'Place of Worship',
								'Police Station',
								'Post Office',
								'Prison or Jail',
								'Private Residence',
								'Professional Office',
								'Research and Development Facility',
								'Rest Area',
								'Restaurant',
								'Retail Store',
								'School, Primary',
								'School, Secondary',
								'Ship or Boat',
								'Shopping Mall',
								'Stadium',
								'Theater',
								'Traffic Control',
								'Train',
								'University or College',
								'Unspecified',
								'Unspecified Assembly',
								'Unspecified Business',
								'Unspecified Educational',
								'Unspecified Factory and Industrial',
								'Unspecified Institutional',
								'Unspecified Mercantile',
								'Unspecified Outdoor',
								'Unspecified Residential',
								'Unspecified Storage',
								'Unspecified Utility and Miscellaneous',
								'Unspecified Vehicular',
								'Zoo or Aquarium',
							])
							.optional(),
					})
					.optional(),
				networkAccessType: z
					.enum([
						'Chargeable public network',
						'Emergency services only network',
						'Free public network',
						'Personal device network',
						'Private network',
						'Private network with guest access',
						'Test or experimental',
						'Wildcard',
					])
					.optional(),
				domains: z.array(z.string()).optional(),
				roamConsortOis: z.array(z.string()).optional(),
				mccMncs: z
					.array(
						z.strictObject({
							mcc: z.string().optional(),
							mnc: z.string().optional(),
						}),
					)
					.optional(),
				naiRealms: z
					.array(
						z.strictObject({
							format: z.enum(['0', '1']).optional(),
							realm: z.string().optional(),
							methods: z
								.array(
									z.strictObject({
										id: stringId.optional(),
										authenticationTypes: z
											.strictObject({
												nonEapInnerAuthentication: z.json().optional(),
												eapInnerAuthentication: z.json().optional(),
												credentials: z.json().optional(),
												tunneledEapMethodCredentials: z.json().optional(),
											})
											.optional(),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
	),
	'wireless.getNetworkSsidOverrides': z.lazy(() =>
		z.strictObject({ networkId: pathId, number: pathId }),
	),
	'wireless.updateNetworkSsidOverrides': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			number: pathId,
			body: z.strictObject({ ccxNameIeEnabled: z.boolean().optional() }),
		}),
	),
	'wireless.listNetworkSsidSchedules': z.lazy(() =>
		z.strictObject({ networkId: pathId, number: pathId }),
	),
	'wireless.updateNetworkSsidSchedules': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			number: pathId,
			body: z.strictObject({
				enabled: z.boolean().optional(),
				ranges: z
					.array(
						z.strictObject({
							startDay: z.string(),
							startTime: z.string(),
							endDay: z.string(),
							endTime: z.string(),
						}),
					)
					.optional(),
				rangesInSeconds: z
					.array(
						z.strictObject({ start: z.number().int(), end: z.number().int() }),
					)
					.optional(),
			}),
		}),
	),
	'switch.getDeviceRoutingInterface': z.lazy(() =>
		z.strictObject({ serial: pathId, interfaceId: pathId }),
	),
	'switch.updateDeviceRoutingInterface': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			interfaceId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				subnet: z.string().nullable().optional(),
				switchPortId: stringId.nullable().optional(),
				interfaceIp: z.string().nullable().optional(),
				mtu: z.number().int().nullable().optional(),
				multicastRouting: z
					.enum(['IGMP snooping querier', 'disabled', 'enabled'])
					.optional(),
				vlanId: integerId.nullable().optional(),
				defaultGateway: z.string().optional(),
				ospfSettings: z
					.strictObject({
						area: z.string().optional(),
						cost: z.number().int().optional(),
						isPassiveEnabled: z.boolean().optional(),
						networkType: z.enum(['broadcast', 'point-to-point']).optional(),
					})
					.optional(),
				ipv6: z
					.strictObject({
						assignmentMode: z.string().nullable().optional(),
						prefix: z.string().nullable().optional(),
						address: z.string().nullable().optional(),
						gateway: z.string().optional(),
					})
					.optional(),
				vrf: z.strictObject({ name: z.string().optional() }).optional(),
				loopback: z.record(z.string(), z.json()).optional(),
				bidirectionalForwardingDetection: z
					.strictObject({
						enabled: z.boolean().optional(),
						intervalInterface: z
							.strictObject({
								msecs: z.number().int().nullable().optional(),
								minRx: z.number().int().nullable().optional(),
								multiplier: z.number().int().nullable().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'switch.deleteDeviceRoutingInterface': z.lazy(() =>
		z.strictObject({ serial: pathId, interfaceId: pathId }),
	),
	'wireless.getNetworkSsidEapOverride': z.lazy(() =>
		z.strictObject({ networkId: pathId, number: pathId }),
	),
	'wireless.updateNetworkSsidEapOverride': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			number: pathId,
			body: z.strictObject({
				timeout: z.number().int().optional(),
				identity: z
					.strictObject({
						retries: z.number().int().optional(),
						timeout: z.number().int().optional(),
					})
					.optional(),
				maxRetries: z.number().int().optional(),
				eapolKey: z
					.strictObject({
						retries: z.number().int().optional(),
						timeoutInMs: z.number().int().optional(),
					})
					.optional(),
			}),
		}),
	),
	'wireless.updateNetworkSsidOpenRoaming': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			number: pathId,
			body: z.strictObject({
				enabled: z.boolean().optional(),
				tenantId: stringId.optional(),
			}),
		}),
	),
	'organizations.getSummaryTopSsidsByUsage': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkTag: z.string().optional(),
			deviceTag: z.string().optional(),
			quantity: z.number().int().optional(),
			ssidName: z.string().optional(),
			usageUplink: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'appliance.listNetworkPrefixesDelegatedStatics': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'appliance.createNetworkPrefixesDelegatedStatic': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				prefix: z.string(),
				origin: z.strictObject({
					type: z.enum(['independent', 'internet']),
					interfaces: z.array(z.string()).optional(),
				}),
				description: z.string().optional(),
			}),
		}),
	),
	'switch.removeNetworkStack': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			switchStackId: pathId,
			body: z.strictObject({ serial: z.string() }),
		}),
	),
	'appliance.getOrganizationDnsLocalRecords': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			profileIds: z.array(z.string()).optional(),
		}),
	),
	'appliance.createOrganizationDnsLocalRecord': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				hostname: z.string(),
				address: z.string(),
				profile: z.strictObject({ id: stringId }),
			}),
		}),
	),
	'organizations.getSummaryTopClientsByUsage': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkTag: z.string().optional(),
			deviceTag: z.string().optional(),
			quantity: z.number().int().optional(),
			ssidName: z.string().optional(),
			usageUplink: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'organizations.getSummaryTopDevicesByUsage': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkTag: z.string().optional(),
			deviceTag: z.string().optional(),
			quantity: z.number().int().optional(),
			ssidName: z.string().optional(),
			usageUplink: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'appliance.getOrganizationDnsLocalProfiles': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			profileIds: z.array(z.string()).optional(),
		}),
	),
	'appliance.createOrganizationDnsLocalProfile': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({ name: z.string() }),
		}),
	),
	'appliance.getOrganizationDnsSplitProfiles': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			profileIds: z.array(z.string()).optional(),
		}),
	),
	'appliance.createOrganizationDnsSplitProfile': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				name: z.string(),
				hostnames: z.array(z.string()),
				nameservers: z.strictObject({ addresses: z.array(z.string()) }),
			}),
		}),
	),
	'organizations.createInventoryDevicesSwapsBulk': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				swaps: z.array(
					z.strictObject({
						devices: z.strictObject({ old: z.string(), new: z.string() }),
						afterAction: z.enum([
							'release from organization inventory',
							'remove from network',
						]),
					}),
				),
			}),
		}),
	),
	'switch.getOrganizationSummaryPowerHistory': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'wireless.listOrganizationRadioRrmByNetwork': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			perPage: z.number().int().optional(),
			sortOrder: z.enum(['ascending', 'descending']).optional(),
		}),
	),
	'wireless.getOrganizationSsidsOweByNetwork': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
		}),
	),
	'wireless.updateOrganizationSsidsProfile': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				ssid: z
					.strictObject({
						name: z.string().optional(),
						advertisement: z
							.strictObject({ enabled: z.boolean().optional() })
							.optional(),
						security: z
							.strictObject({
								mode: z
									.enum([
										'8021x-entra',
										'8021x-google',
										'8021x-localradius',
										'8021x-meraki',
										'8021x-radius',
										'ipsk-with-radius',
										'ipsk-with-radius-easy-psk',
										'ipsk-without-radius',
										'open',
										'open-enhanced',
										'open-with-radius',
										'psk',
									])
									.optional(),
								protocol: z
									.enum([
										'WPA1 and WPA2',
										'WPA2 only',
										'WPA3 192-bit Security',
										'WPA3 Transition Mode',
										'WPA3 only',
									])
									.optional(),
								encryption: z
									.strictObject({
										ciphers: z
											.array(z.enum(['CCMP 128', 'GCMP 256']))
											.optional(),
										akms: z.array(z.enum(['SAE', 'SAE-EXT'])).optional(),
										passphrase: z.string().optional(),
										dot11w: z
											.strictObject({
												enabled: z.boolean().optional(),
												required: z.boolean().optional(),
											})
											.optional(),
										dot11r: z
											.strictObject({
												enabled: z.boolean().optional(),
												adaptive: z.boolean().optional(),
											})
											.optional(),
									})
									.optional(),
								identityPassphrase: z
									.strictObject({
										personalNetwork: z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
									})
									.optional(),
							})
							.optional(),
						radius: z
							.strictObject({
								servers: z
									.array(z.strictObject({ id: stringId.optional() }))
									.optional(),
								accounting: z
									.strictObject({
										enabled: z.boolean().optional(),
										updateInterval: z.number().int().optional(),
									})
									.optional(),
								policies: z
									.strictObject({
										failover: z
											.strictObject({
												mode: z.enum(['allow', 'deny']).optional(),
											})
											.optional(),
										loadBalancing: z
											.strictObject({
												mode: z.enum(['priority', 'round_robin']).optional(),
											})
											.optional(),
										fallback: z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
										attribute: z
											.enum([
												'Airespace-ACL-Name',
												'Aruba-User-Role',
												'Filter-Id',
												'Reply-Message',
											])
											.optional(),
									})
									.optional(),
								proxy: z
									.strictObject({ enabled: z.boolean().optional() })
									.optional(),
								testing: z
									.strictObject({ enabled: z.boolean().optional() })
									.optional(),
								identifiers: z
									.strictObject({
										calledStation: z.string().optional(),
										nas: z.string().optional(),
									})
									.optional(),
								das: z
									.strictObject({
										coa: z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
									})
									.optional(),
								eapTimers: z
									.strictObject({
										timeout: z.number().int().optional(),
										identity: z
											.strictObject({
												maxRetries: z.number().int().optional(),
												timeout: z.number().int().optional(),
											})
											.optional(),
										maxRetries: z.number().int().optional(),
										eapolKey: z
											.strictObject({
												maxRetries: z.number().int().optional(),
												timeoutInMs: z.number().int().optional(),
											})
											.optional(),
									})
									.optional(),
							})
							.optional(),
						addressing: z
							.strictObject({
								bonjourForwarding: z
									.strictObject({
										enabled: z.boolean().optional(),
										rules: z
											.array(
												z.strictObject({
													description: z.string().optional(),
													vlan: z.json(),
													services: z.json().optional(),
												}),
											)
											.optional(),
									})
									.optional(),
								mdns: z
									.strictObject({
										enabled: z.boolean().optional(),
										rules: z
											.array(z.strictObject({ services: z.json().optional() }))
											.optional(),
									})
									.optional(),
								radius: z
									.strictObject({
										guest: z
											.strictObject({
												vlan: z
													.strictObject({ enabled: z.boolean().optional() })
													.optional(),
											})
											.optional(),
										overrideVlanTag: z.boolean().optional(),
									})
									.optional(),
							})
							.optional(),
						splash: z
							.strictObject({
								mode: z
									.enum([
										'cisco-ise',
										'click-through',
										'custom-radius',
										'disabled',
										'google-oauth',
										'microsoft-entra-id',
									])
									.optional(),
								captivePortal: z
									.strictObject({
										provider: z.enum(['external', 'hosted']).optional(),
										external: z
											.strictObject({ url: z.string().optional() })
											.optional(),
										hosted: z
											.strictObject({
												theme: z
													.strictObject({ id: stringId.optional() })
													.optional(),
												language: z
													.strictObject({
														code: z
															.enum([
																'DA',
																'DE',
																'EL',
																'EN',
																'ES',
																'FI',
																'FR',
																'GL',
																'IT',
																'JA',
																'KO',
																'NL',
																'NO',
																'PL',
																'PT',
																'RU',
																'SK',
																'SV',
																'UK',
																'ZH',
															])
															.optional(),
													})
													.optional(),
												consent: z
													.strictObject({
														required: z.boolean().optional(),
														message: z.string().optional(),
													})
													.optional(),
											})
											.optional(),
									})
									.optional(),
								redirect: z
									.strictObject({
										override: z
											.strictObject({
												enabled: z.boolean().optional(),
												url: z.string().optional(),
											})
											.optional(),
									})
									.optional(),
								timeout: z.number().int().optional(),
								auth: z
									.strictObject({
										simultaneousLogins: z
											.strictObject({ enabled: z.boolean().optional() })
											.optional(),
										oauth: z
											.strictObject({ domains: z.array(z.string()).optional() })
											.optional(),
									})
									.optional(),
								controllerUnreachable: z
									.strictObject({
										mode: z.enum(['default', 'open', 'restricted']).optional(),
									})
									.optional(),
								preAccess: z
									.strictObject({
										mode: z.enum(['allow-non-http', 'block-all']).optional(),
										walledGarden: z
											.strictObject({
												enabled: z.boolean().optional(),
												ranges: z.array(z.string()).optional(),
											})
											.optional(),
									})
									.optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	),
	'switch.getDeviceRoutingStaticRoute': z.lazy(() =>
		z.strictObject({ serial: pathId, staticRouteId: pathId }),
	),
	'switch.updateDeviceRoutingStaticRoute': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			staticRouteId: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				subnet: z.string().optional(),
				nextHopIp: z.string().optional(),
				managementNextHop: z.string().nullable().optional(),
				advertiseViaOspfEnabled: z.boolean().optional(),
				preferOverOspfRoutesEnabled: z.boolean().optional(),
				vrf: z
					.strictObject({
						name: z.string().optional(),
						leakRouteToDefaultVrf: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
	),
	'switch.deleteDeviceRoutingStaticRoute': z.lazy(() =>
		z.strictObject({ serial: pathId, staticRouteId: pathId }),
	),
	'organizations.listSummaryTopNetworksByStatus': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkTag: z.string().optional(),
			deviceTag: z.string().optional(),
			quantity: z.number().int().optional(),
			ssidName: z.string().optional(),
			usageUplink: z.string().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'wireless.getOrganizationClientsUsageBySsid': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			ssidNames: z.array(z.string()).optional(),
			networkIds: z.array(z.string()).optional(),
			networkGroupIds: z.array(z.string()).optional(),
			gatewayNetworkIds: z.array(z.string()).optional(),
			usageUnits: z.enum(['GB', 'KB', 'MB', 'TB']).optional(),
		}),
	),
	'appliance.getDevicePrefixesDelegatedVlanAssignments': z.lazy(() =>
		z.strictObject({ serial: pathId }),
	),
	'wireless.getNetworkClientLatencyStats': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			clientId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
			vlan: z.number().int().optional(),
			fields: z.string().optional(),
		}),
	),
	'organizations.listDevicesCellularDataProfiles': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			profileIds: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'organizations.getInventoryDevicesEoxOverview': z.lazy(() =>
		z.strictObject({ organizationId: pathId }),
	),
	'switch.listOrganizationPortsStatusesBy': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			configurationUpdatedAfter: z.string().optional(),
			mac: z.string().optional(),
			macs: z.array(z.string()).optional(),
			name: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			portProfileIds: z.array(z.string()).optional(),
			serial: z.string().optional(),
			serials: z.array(z.string()).optional(),
		}),
	),
	'switch.listNetworkRoutingMulticastRendezvousPoints': z.lazy(() =>
		z.strictObject({ networkId: pathId }),
	),
	'switch.createNetworkRoutingMulticastRendezvousPoint': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z.strictObject({
				interfaceIp: z.string(),
				multicastGroup: z.string(),
				vrf: z.strictObject({ name: z.string().optional() }).optional(),
			}),
		}),
	),
	'wireless.listNetworkSsidBonjourForwarding': z.lazy(() =>
		z.strictObject({ networkId: pathId, number: pathId }),
	),
	'wireless.updateNetworkSsidBonjourForwarding': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			number: pathId,
			body: z.strictObject({
				enabled: z.boolean().optional(),
				rules: z
					.array(
						z.strictObject({
							description: z.string().optional(),
							vlanId: stringId,
							services: z.array(
								z.enum([
									'AFP',
									'AirPlay',
									'All Services',
									'Apple screen share',
									'BitTorrent',
									'Chromecast',
									'FTP',
									'Printers',
									'SSH',
									'Samba',
									'Scanners',
									'Spotify',
									'iChat',
									'iTunes',
								]),
							),
						}),
					)
					.optional(),
				exception: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
			}),
		}),
	),
	'appliance.getOrganizationRoutingVrfsSettings': z.lazy(() =>
		z.strictObject({ organizationId: pathId }),
	),
	'appliance.updateOrganizationRoutingVrfsSettings': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({ enabled: z.boolean() }),
		}),
	),
	'appliance.getOrganizationUplinksNatByNetwork': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			interfaces: z.array(z.string()).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'wireless.getNetworkClientLatencyHistory': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			clientId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			resolution: z.number().int().optional(),
		}),
	),
	'organizations.enableIntegrationsXdrNetworks': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				networks: z.array(
					z.strictObject({
						networkId: stringId,
						productTypes: z.array(z.enum(['appliance'])),
					}),
				),
			}),
		}),
	),
	'organizations.listNetworksGroupsOverviewByGroup': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			sortBy: z.enum(['status']).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'organizations.getSummaryTopApplicationsByUsage': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkTag: z.string().optional(),
			device: z.string().optional(),
			networkId: stringId.optional(),
			quantity: z.number().int().optional(),
			ssidName: z.string().optional(),
			usageUplink: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'wireless.getOrganizationClientsUsageByNetwork': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			networkIds: z.array(z.string()).optional(),
			networkGroupIds: z.array(z.string()).optional(),
			gatewayNetworkIds: z.array(z.string()).optional(),
			usageUnits: z.enum(['GB', 'KB', 'MB', 'TB']).optional(),
		}),
	),
	'wireless.listOrganizationSsidsStatusesByDevice': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			bssids: z.array(z.string()).optional(),
			hideDisabled: z.boolean().optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'wireless.getNetworkClientConnectionStats': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			clientId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssid: integerId.optional(),
			apTag: z.string().optional(),
		}),
	),
	'appliance.getOrganizationUplinksUsageByNetwork': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'organizations.disableIntegrationsXdrNetworks': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				networks: z.array(
					z.strictObject({
						networkId: stringId,
						productTypes: z.array(z.enum(['appliance'])),
					}),
				),
			}),
		}),
	),
	'appliance.listOrganizationSecurityIntrusionRules': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			policyIds: z.array(z.string()).optional(),
			parentRuleGroupIds: z.array(z.string()).optional(),
			search: z.string().optional(),
		}),
	),
	'organizations.listDevicesUplinksAddressesByDevice': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
			productTypes: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			tags: z.array(z.string()).optional(),
			tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).optional(),
		}),
	),
	'organizations.getSummaryTopSwitchesByEnergyUsage': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkTag: z.string().optional(),
			deviceTag: z.string().optional(),
			quantity: z.number().int().optional(),
			ssidName: z.string().optional(),
			usageUplink: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'wireless.listOrganizationClientsOverviewByDevice': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			campusGatewayClusterIds: z.array(z.string()).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'wireless.listOrganizationDevicesEthernetStatuses': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			networkIds: z.array(z.string()).optional(),
		}),
	),
	'appliance.getOrganizationUplinksStatusesOverview': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
		}),
	),
	'wireless.listOrganizationSsidsProfilesAssignments': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			ssidIds: z.array(z.string()).optional(),
			profileIds: z.array(z.string()).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
		}),
	),
	'wireless.createOrganizationSsidsProfilesAssignment': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				profile: z.strictObject({ id: stringId }),
				ssid: z.strictObject({
					id: stringId.optional(),
					number: z.number().int().optional(),
				}),
				network: z.strictObject({ id: stringId.optional() }).optional(),
			}),
		}),
	),
	'wireless.deleteOrganizationSsidsProfilesAssignments': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				ssid: z.strictObject({
					id: stringId.optional(),
					number: z.number().int().optional(),
				}),
				network: z.strictObject({ id: stringId.optional() }).optional(),
			}),
		}),
	),
	'wireless.listNetworkClientConnectivityEvents': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			clientId: pathId,
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			sortOrder: z.enum(['ascending', 'descending']).optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
			types: z
				.array(
					z.enum([
						'assoc',
						'auth',
						'connection',
						'deauth',
						'dhcp',
						'disassoc',
						'dns',
						'roam',
						'sticky',
					]),
				)
				.optional(),
			band: z.enum(['2.4', '5', '6']).optional(),
			ssidNumber: z.number().int().optional(),
			includedSeverities: z
				.array(z.enum(['bad', 'good', 'info', 'warn']))
				.optional(),
			deviceSerial: z.string().optional(),
		}),
	),
	'organizations.bulkNetworksGroupAssign': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			groupId: pathId,
			body: z.strictObject({ networkIds: z.array(z.string()) }),
		}),
	),
	'organizations.getSummaryTopAppliancesByUtilization': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkTag: z.string().optional(),
			deviceTag: z.string().optional(),
			quantity: z.number().int().optional(),
			ssidName: z.string().optional(),
			usageUplink: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'wireless.getOrganizationDevicesPacketLossByDevice': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			networkIds: z.array(z.string()).optional(),
			serials: z.array(z.string()).optional(),
			ssids: z.array(z.number().int()).optional(),
			bands: z.array(z.string()).optional(),
			perPage: z.number().int().optional(),
			startingAfter: z.string().optional(),
			endingBefore: z.string().optional(),
			t0: z.string().optional(),
			t1: z.string().optional(),
			timespan: z.number().optional(),
		}),
	),
	'devices.editDetails': z.lazy(() =>
		z.strictObject({
			serial: pathId,
			body: z
				.strictObject({
					name: z.string().optional(),
					tags: z.array(z.string()).optional(),
					notes: z.string().optional(),
					address: z.string().optional(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
	),
	'networks.editDetails': z.lazy(() =>
		z.strictObject({
			networkId: pathId,
			body: z
				.strictObject({
					name: z.string().optional(),
					tags: z.array(z.string()).optional(),
					notes: z.string().optional(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
	),
	'organizations.copyConfigTemplate': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				name: z.string(),
				timeZone: z.string().optional(),
				copyFromNetworkId: stringId.optional(),
			}),
		}),
	),
	'organizations.createConfigTemplate': z.lazy(() =>
		z.strictObject({
			organizationId: pathId,
			body: z.strictObject({
				name: z.string().min(1),
				timeZone: z.string().optional(),
			}),
		}),
	),
};
export const merakiEndpointOutputSchemas = {
	'organizations.list': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					url: z.string().nullish(),
					api: z.looseObject({}).nullish(),
					licensing: z.looseObject({ model: z.string().nullish() }).nullish(),
					cloud: z.looseObject({}).nullish(),
					management: z.looseObject({}).nullish(),
					privacy: z.record(z.string(), z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.create': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			api: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			licensing: z.looseObject({ model: z.string().nullish() }).nullish(),
			cloud: z
				.looseObject({
					region: z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
			management: z
				.looseObject({ details: z.array(z.json()).nullish() })
				.nullish(),
			privacy: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'devices.get': z.lazy(() =>
		z.looseObject({
			name: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
			address: z.string().nullish(),
			notes: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			networkId: identifier.nullish(),
			serial: z.string().nullish(),
			model: z.string().nullish(),
			mac: z.string().nullish(),
			lanIp: z.string().nullish(),
			firmware: z.string().nullish(),
			floorPlanId: identifier.nullish(),
			url: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			beaconIdParams: z
				.looseObject({
					uuid: z.string().nullish(),
					major: numeric.nullish(),
					minor: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'devices.update': z.lazy(() =>
		z.looseObject({
			name: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
			address: z.string().nullish(),
			notes: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			networkId: identifier.nullish(),
			serial: z.string().nullish(),
			model: z.string().nullish(),
			mac: z.string().nullish(),
			lanIp: z.string().nullish(),
			firmware: z.string().nullish(),
			floorPlanId: identifier.nullish(),
			url: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			beaconIdParams: z
				.looseObject({
					uuid: z.string().nullish(),
					major: numeric.nullish(),
					minor: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'networks.get': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			organizationId: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			enrollmentString: z.string().nullish(),
			url: z.string().nullish(),
			notes: z.string().nullish(),
			isBoundToConfigTemplate: z.boolean().nullish(),
		}),
	),
	'networks.update': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			organizationId: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			enrollmentString: z.string().nullish(),
			url: z.string().nullish(),
			notes: z.string().nullish(),
			isBoundToConfigTemplate: z.boolean().nullish(),
		}),
	),
	'networks.delete': z.lazy(() => z.null()),
	'organizations.get': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			api: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			licensing: z.looseObject({ model: z.string().nullish() }).nullish(),
			cloud: z
				.looseObject({
					region: z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
			management: z
				.looseObject({ details: z.array(z.json()).nullish() })
				.nullish(),
			privacy: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'organizations.update': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			api: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			licensing: z.looseObject({ model: z.string().nullish() }).nullish(),
			cloud: z
				.looseObject({
					region: z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
			management: z
				.looseObject({ details: z.array(z.json()).nullish() })
				.nullish(),
			privacy: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'devices.reboot': z.lazy(() =>
		z.looseObject({ success: z.boolean().nullish() }),
	),
	'devices.listClients': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				mac: z.string().nullish(),
				description: z.string().nullish(),
				mdnsName: z.string().nullish(),
				dhcpHostname: z.string().nullish(),
				user: z.string().nullish(),
				ip: z.string().nullish(),
				vlan: z.string().nullish(),
				namedVlan: z.string().nullish(),
				switchport: z.string().nullish(),
				adaptivePolicyGroup: z.string().nullish(),
				usage: z.looseObject({}).nullish(),
			}),
		),
	),
	'devices.listLldpCdp': z.lazy(() =>
		z.looseObject({
			sourceMac: z.string().nullish(),
			ports: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'networks.bind': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			organizationId: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			enrollmentString: z.string().nullish(),
			url: z.string().nullish(),
			notes: z.string().nullish(),
			isBoundToConfigTemplate: z.boolean().nullish(),
			configTemplateId: identifier.nullish(),
		}),
	),
	'networks.split': z.lazy(() =>
		z.looseObject({
			resultingNetworks: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						tags: z.json().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'networks.listEvents': z.lazy(() =>
		z.object({
			items: z.looseObject({
				message: z.string().nullish(),
				pageStartAt: z.string().nullish(),
				pageEndAt: z.string().nullish(),
				events: z
					.array(
						z.looseObject({
							networkId: identifier.nullish(),
							type: z.string().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.unbind': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			organizationId: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			enrollmentString: z.string().nullish(),
			url: z.string().nullish(),
			notes: z.string().nullish(),
			isBoundToConfigTemplate: z.boolean().nullish(),
		}),
	),
	'networks.listClients': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					mac: z.string().nullish(),
					ip: z.string().nullish(),
					ip6: z.string().nullish(),
					description: z.string().nullish(),
					firstSeen: numeric.nullish(),
					lastSeen: numeric.nullish(),
					manufacturer: z.string().nullish(),
					os: z.string().nullish(),
					user: z.string().nullish(),
					vlan: z.string().nullish(),
					ssid: z.string().nullish(),
					switchport: z.string().nullish(),
					wirelessCapabilities: z.string().nullish(),
					smInstalled: z.boolean().nullish(),
					recentDeviceMac: z.string().nullish(),
					status: z.string().nullish(),
					usage: z.looseObject({}).nullish(),
					namedVlan: z.string().nullish(),
					adaptivePolicyGroup: z.string().nullish(),
					deviceTypePrediction: z.string().nullish(),
					recentDeviceSerial: z.string().nullish(),
					recentDeviceName: z.string().nullish(),
					recentDeviceConnection: z.string().nullish(),
					notes: z.string().nullish(),
					ip6Local: z.string().nullish(),
					groupPolicy8021x: z.string().nullish(),
					pskGroup: z.string().nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.getNetflow': z.lazy(() =>
		z.looseObject({
			reportingEnabled: z.boolean().nullish(),
			collectorIp: z.string().nullish(),
			collectorPort: numeric.nullish(),
			etaEnabled: z.boolean().nullish(),
			etaDstPort: numeric.nullish(),
		}),
	),
	'networks.updateNetflow': z.lazy(() =>
		z.looseObject({
			reportingEnabled: z.boolean().nullish(),
			collectorIp: z.string().nullish(),
			collectorPort: numeric.nullish(),
			etaEnabled: z.boolean().nullish(),
			etaDstPort: numeric.nullish(),
		}),
	),
	'networks.getTraffic': z.lazy(() =>
		z.array(
			z.looseObject({
				application: z.string().nullish(),
				destination: z.string().nullish(),
				protocol: z.string().nullish(),
				port: numeric.nullish(),
				sent: numeric.nullish(),
				recv: numeric.nullish(),
				numClients: numeric.nullish(),
				activeTime: numeric.nullish(),
				flows: numeric.nullish(),
			}),
		),
	),
	'networks.getSettings': z.lazy(() =>
		z.looseObject({
			localStatusPageEnabled: z.boolean().nullish(),
			remoteStatusPageEnabled: z.boolean().nullish(),
			localStatusPage: z
				.looseObject({ authentication: z.looseObject({}).nullish() })
				.nullish(),
			securePort: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			fips: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			namedVlans: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		}),
	),
	'networks.updateSettings': z.lazy(() =>
		z.looseObject({
			localStatusPageEnabled: z.boolean().nullish(),
			remoteStatusPageEnabled: z.boolean().nullish(),
			localStatusPage: z
				.looseObject({ authentication: z.looseObject({}).nullish() })
				.nullish(),
			securePort: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			fips: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			namedVlans: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		}),
	),
	'networks.listVlanProfiles': z.lazy(() =>
		z.array(
			z.looseObject({
				iname: z.string().nullish(),
				name: z.string().nullish(),
				isDefault: z.boolean().nullish(),
				activeVlans: z.string().nullish(),
				vlanNames: z.array(z.json()).nullish(),
				vlanGroups: z.array(z.json()).nullish(),
			}),
		),
	),
	'networks.createVlanProfile': z.lazy(() =>
		z.looseObject({
			iname: z.string().nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			activeVlans: z.string().nullish(),
			vlanNames: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			vlanGroups: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		}),
	),
	'networks.listGroupPolicies': z.lazy(() =>
		z.array(
			z.looseObject({
				groupPolicyId: identifier.nullish(),
				scheduling: z.looseObject({}).nullish(),
				bandwidth: z.looseObject({}).nullish(),
				firewallAndTrafficShaping: z.looseObject({}).nullish(),
				contentFiltering: z.looseObject({}).nullish(),
				splashAuthSettings: z.string().nullish(),
				vlanTagging: z.looseObject({}).nullish(),
				bonjourForwarding: z.looseObject({}).nullish(),
			}),
		),
	),
	'networks.createGroupPolicy': z.lazy(() =>
		z.looseObject({
			groupPolicyId: identifier.nullish(),
			scheduling: z
				.looseObject({
					enabled: z.boolean().nullish(),
					monday: z.looseObject({}).nullish(),
					tuesday: z.looseObject({}).nullish(),
					wednesday: z.looseObject({}).nullish(),
					thursday: z.looseObject({}).nullish(),
					friday: z.looseObject({}).nullish(),
					saturday: z.looseObject({}).nullish(),
					sunday: z.looseObject({}).nullish(),
				})
				.nullish(),
			bandwidth: z
				.looseObject({
					settings: z.string().nullish(),
					bandwidthLimits: z.looseObject({}).nullish(),
				})
				.nullish(),
			firewallAndTrafficShaping: z
				.looseObject({
					settings: z.string().nullish(),
					trafficShapingRules: z.array(z.json()).nullish(),
					l3FirewallRules: z.array(z.json()).nullish(),
					l7FirewallRules: z.array(z.json()).nullish(),
				})
				.nullish(),
			contentFiltering: z
				.looseObject({
					allowedUrlPatterns: z.looseObject({}).nullish(),
					blockedUrlPatterns: z.looseObject({}).nullish(),
					blockedUrlCategories: z.looseObject({}).nullish(),
				})
				.nullish(),
			splashAuthSettings: z.string().nullish(),
			vlanTagging: z
				.looseObject({
					settings: z.string().nullish(),
					vlanId: identifier.nullish(),
				})
				.nullish(),
			bonjourForwarding: z
				.looseObject({
					settings: z.string().nullish(),
					rules: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'devices.getManagementInterface': z.lazy(() =>
		z.looseObject({
			ddnsHostnames: z
				.looseObject({
					activeDdnsHostname: z.string().nullish(),
					ddnsHostnameWan1: z.string().nullish(),
					ddnsHostnameWan2: z.string().nullish(),
				})
				.nullish(),
			wan1: z
				.looseObject({
					wanEnabled: z.string().nullish(),
					usingStaticIp: z.boolean().nullish(),
					staticIp: z.string().nullish(),
					staticSubnetMask: z.string().nullish(),
					staticGatewayIp: z.string().nullish(),
					staticDns: z.array(z.string()).nullish(),
					vlan: numeric.nullish(),
					vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
			wan2: z
				.looseObject({
					wanEnabled: z.string().nullish(),
					usingStaticIp: z.boolean().nullish(),
					staticIp: z.string().nullish(),
					staticSubnetMask: z.string().nullish(),
					staticGatewayIp: z.string().nullish(),
					staticDns: z.array(z.string()).nullish(),
					vlan: numeric.nullish(),
					vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
		}),
	),
	'devices.updateManagementInterface': z.lazy(() =>
		z.looseObject({
			ddnsHostnames: z
				.looseObject({
					activeDdnsHostname: z.string().nullish(),
					ddnsHostnameWan1: z.string().nullish(),
					ddnsHostnameWan2: z.string().nullish(),
				})
				.nullish(),
			wan1: z
				.looseObject({
					wanEnabled: z.string().nullish(),
					usingStaticIp: z.boolean().nullish(),
					staticIp: z.string().nullish(),
					staticSubnetMask: z.string().nullish(),
					staticGatewayIp: z.string().nullish(),
					staticDns: z.array(z.string()).nullish(),
					vlan: numeric.nullish(),
					vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
			wan2: z
				.looseObject({
					wanEnabled: z.string().nullish(),
					usingStaticIp: z.boolean().nullish(),
					staticIp: z.string().nullish(),
					staticSubnetMask: z.string().nullish(),
					staticGatewayIp: z.string().nullish(),
					staticDns: z.array(z.string()).nullish(),
					vlan: numeric.nullish(),
					vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
		}),
	),
	'networks.getTrafficAnalysis': z.lazy(() =>
		z.looseObject({
			mode: z.string().nullish(),
			customPieChartItems: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'networks.updateTrafficAnalysis': z.lazy(() =>
		z.looseObject({
			mode: z.string().nullish(),
			customPieChartItems: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'networks.listBluetoothClients': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					mac: z.string().nullish(),
					networkId: identifier.nullish(),
					name: z.string().nullish(),
					deviceName: z.string().nullish(),
					manufacturer: z.string().nullish(),
					lastSeen: numeric.nullish(),
					seenByDeviceMac: z.string().nullish(),
					inSightAlert: z.boolean().nullish(),
					outOfSightAlert: z.boolean().nullish(),
					tags: z.array(z.string()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.getFirmwareUpgrades': z.lazy(() =>
		z.looseObject({
			upgradeWindow: z
				.looseObject({
					dayOfWeek: z.string().nullish(),
					hourOfDay: z.string().nullish(),
				})
				.nullish(),
			timezone: z.string().nullish(),
			products: z
				.looseObject({
					wireless: z.looseObject({}).nullish(),
					appliance: z.looseObject({}).nullish(),
					switch: z.looseObject({}).nullish(),
					camera: z.looseObject({}).nullish(),
					cellularGateway: z.looseObject({}).nullish(),
					sensor: z.looseObject({}).nullish(),
					wirelessController: z.looseObject({}).nullish(),
					campusGateway: z.looseObject({}).nullish(),
					secureConnect: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'networks.updateFirmwareUpgrades': z.lazy(() =>
		z.looseObject({
			upgradeWindow: z
				.looseObject({
					dayOfWeek: z.string().nullish(),
					hourOfDay: z.string().nullish(),
				})
				.nullish(),
			timezone: z.string().nullish(),
			products: z
				.looseObject({
					wireless: z.looseObject({}).nullish(),
					appliance: z.looseObject({}).nullish(),
					switch: z.looseObject({}).nullish(),
					camera: z.looseObject({}).nullish(),
					cellularGateway: z.looseObject({}).nullish(),
					sensor: z.looseObject({}).nullish(),
					wirelessController: z.looseObject({}).nullish(),
					campusGateway: z.looseObject({}).nullish(),
					secureConnect: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.listAdmins': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				orgAccess: z.string().nullish(),
				accountStatus: z.string().nullish(),
				twoFactorAuthEnabled: z.boolean().nullish(),
				hasApiKey: z.boolean().nullish(),
				lastActive: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				networks: z.array(z.json()).nullish(),
				authenticationMethod: z.string().nullish(),
			}),
		),
	),
	'organizations.createAdmin': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			orgAccess: z.string().nullish(),
			accountStatus: z.string().nullish(),
			twoFactorAuthEnabled: z.boolean().nullish(),
			hasApiKey: z.boolean().nullish(),
			lastActive: z.string().nullish(),
			tags: z.array(z.looseObject({})).nullish(),
			networks: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			authenticationMethod: z.string().nullish(),
		}),
	),
	'devices.getLossAndLatencyHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				startTime: z.string().nullish(),
				endTime: z.string().nullish(),
				lossPercent: numeric.nullish(),
				latencyMs: numeric.nullish(),
				goodput: numeric.nullish(),
				jitter: numeric.nullish(),
			}),
		),
	),
	'organizations.listDevices': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					name: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
					address: z.string().nullish(),
					notes: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					networkId: identifier.nullish(),
					serial: z.string().nullish(),
					model: z.string().nullish(),
					imei: z.string().nullish(),
					mac: z.string().nullish(),
					lanIp: z.string().nullish(),
					firmware: z.string().nullish(),
					productType: z.string().nullish(),
					details: z.array(z.json()).nullish(),
					configurationUpdatedAt: z.string().nullish(),
					conversion: z.looseObject({ status: z.string().nullish() }).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.listNetworks': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					organizationId: identifier.nullish(),
					name: z.string().nullish(),
					productTypes: z.array(z.string()).nullish(),
					timeZone: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					enrollmentString: z.string().nullish(),
					url: z.string().nullish(),
					notes: z.string().nullish(),
					isBoundToConfigTemplate: z.boolean().nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.createNetwork': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			organizationId: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			enrollmentString: z.string().nullish(),
			url: z.string().nullish(),
			notes: z.string().nullish(),
			isBoundToConfigTemplate: z.boolean().nullish(),
		}),
	),
	'organizations.listConfigTemplates': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				productTypes: z.array(z.string()).nullish(),
				timeZone: z.string().nullish(),
				url: z.string().nullish(),
			}),
		),
	),
	'devices.getCellularSims': z.lazy(() =>
		z.looseObject({
			sims: z.array(z.looseObject({ status: z.string().nullish() })).nullish(),
			simOrdering: z.array(z.string()).nullish(),
			simFailover: z
				.looseObject({
					enabled: z.boolean().nullish(),
					timeout: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'devices.updateCellularSims': z.lazy(() =>
		z.looseObject({
			sims: z.array(z.looseObject({ status: z.string().nullish() })).nullish(),
			simOrdering: z.array(z.string()).nullish(),
			simFailover: z
				.looseObject({
					enabled: z.boolean().nullish(),
					timeout: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'networks.claimDevices': z.lazy(() =>
		z.looseObject({
			serials: z.array(z.string()).nullish(),
			errors: z
				.array(z.looseObject({ serial: z.string().nullish() }))
				.nullish(),
		}),
	),
	'networks.getAlertsHistory': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					occurredAt: z.string().nullish(),
					alertTypeId: identifier.nullish(),
					alertType: z.string().nullish(),
					device: z.looseObject({ serial: z.string().nullish() }).nullish(),
					destinations: z.looseObject({}).nullish(),
					alertData: z.record(z.string(), z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.removeDevices': z.lazy(() => z.null()),
	'networks.getAlertsSettings': z.lazy(() =>
		z.looseObject({
			defaultDestinations: z
				.looseObject({
					emails: z.array(z.string()).nullish(),
					allAdmins: z.boolean().nullish(),
					snmp: z.boolean().nullish(),
					httpServerIds: z.array(z.string()).nullish(),
				})
				.nullish(),
			alerts: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			muting: z
				.looseObject({ byPortSchedules: z.looseObject({}).nullish() })
				.nullish(),
		}),
	),
	'networks.updateAlertsSettings': z.lazy(() =>
		z.looseObject({
			defaultDestinations: z
				.looseObject({
					emails: z.array(z.string()).nullish(),
					allAdmins: z.boolean().nullish(),
					snmp: z.boolean().nullish(),
					httpServerIds: z.array(z.string()).nullish(),
				})
				.nullish(),
			alerts: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			muting: z
				.looseObject({ byPortSchedules: z.looseObject({}).nullish() })
				.nullish(),
		}),
	),
	'networks.getClientsOverview': z.lazy(() =>
		z.looseObject({
			counts: z
				.looseObject({
					total: numeric.nullish(),
					withHeavyUsage: numeric.nullish(),
				})
				.nullish(),
			usages: z
				.looseObject({
					average: numeric.nullish(),
					withHeavyUsageAverage: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'networks.provisionClients': z.lazy(() =>
		z.looseObject({
			clients: z
				.array(
					z.looseObject({
						mac: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			devicePolicy: z.string().nullish(),
			groupPolicyId: identifier.nullish(),
		}),
	),
	'networks.listEventsEventTypes': z.lazy(() =>
		z.array(
			z.looseObject({
				category: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		),
	),
	'networks.getClient': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			mac: z.string().nullish(),
			ip: z.string().nullish(),
			ip6: z.string().nullish(),
			ip6Local: z.string().nullish(),
			description: z.string().nullish(),
			firstSeen: numeric.nullish(),
			lastSeen: numeric.nullish(),
			manufacturer: z.string().nullish(),
			model: z.string().nullish(),
			os: z.string().nullish(),
			user: z.string().nullish(),
			vlan: z.string().nullish(),
			namedVlan: z.string().nullish(),
			ssid: z.string().nullish(),
			switchport: z.string().nullish(),
			wirelessCapabilities: z.string().nullish(),
			smInstalled: z.boolean().nullish(),
			recentDeviceMac: z.string().nullish(),
			recentDeviceId: identifier.nullish(),
			recentDeviceName: z.string().nullish(),
			recentDeviceSerial: z.string().nullish(),
			recentDeviceConnection: z.string().nullish(),
			clientVpnConnections: z.array(z.looseObject({})).nullish(),
			lldp: z.array(z.array(z.string())).nullish(),
			cdp: z.array(z.array(z.string())).nullish(),
			status: z.string().nullish(),
			notes: z.string().nullish(),
			deviceTypePrediction: z.string().nullish(),
		}),
	),
	'networks.listTopologyLinkLayer': z.lazy(() =>
		z.looseObject({
			nodes: z
				.array(
					z.looseObject({
						mac: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			links: z.array(z.looseObject({})).nullish(),
			errors: z.array(z.string()).nullish(),
		}),
	),
	'networks.getVlanProfile': z.lazy(() =>
		z.looseObject({
			iname: z.string().nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			activeVlans: z.string().nullish(),
			vlanNames: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			vlanGroups: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		}),
	),
	'networks.updateVlanProfile': z.lazy(() =>
		z.looseObject({
			iname: z.string().nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			activeVlans: z.string().nullish(),
			vlanNames: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			vlanGroups: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		}),
	),
	'networks.deleteVlanProfile': z.lazy(() => z.null()),
	'networks.getClientsUsageHistories': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					clientId: identifier.nullish(),
					clientIp: z.string().nullish(),
					clientMac: z.string().nullish(),
					usageHistory: z.array(z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.getClientsApplicationUsage': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					clientId: identifier.nullish(),
					clientIp: z.string().nullish(),
					clientMac: z.string().nullish(),
					applicationUsage: z.array(z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.createFirmwareUpgradesRollback': z.lazy(() =>
		z.looseObject({
			product: z.string().nullish(),
			status: z.string().nullish(),
			upgradeBatchId: identifier.nullish(),
			time: z.string().nullish(),
			toVersion: z
				.looseObject({
					id: identifier.nullish(),
					firmware: z.string().nullish(),
					shortName: z.string().nullish(),
					releaseType: z.string().nullish(),
					releaseDate: z.string().nullish(),
				})
				.nullish(),
			reasons: z.array(z.looseObject({})).nullish(),
			predownload: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		}),
	),
	'networks.getClientsBandwidthUsageHistory': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					ts: z.string().nullish(),
					total: numeric.nullish(),
					upstream: numeric.nullish(),
					downstream: numeric.nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.getGroupPolicy': z.lazy(() =>
		z.looseObject({
			groupPolicyId: identifier.nullish(),
			scheduling: z
				.looseObject({
					enabled: z.boolean().nullish(),
					monday: z.looseObject({}).nullish(),
					tuesday: z.looseObject({}).nullish(),
					wednesday: z.looseObject({}).nullish(),
					thursday: z.looseObject({}).nullish(),
					friday: z.looseObject({}).nullish(),
					saturday: z.looseObject({}).nullish(),
					sunday: z.looseObject({}).nullish(),
				})
				.nullish(),
			bandwidth: z
				.looseObject({
					settings: z.string().nullish(),
					bandwidthLimits: z.looseObject({}).nullish(),
				})
				.nullish(),
			firewallAndTrafficShaping: z
				.looseObject({
					settings: z.string().nullish(),
					trafficShapingRules: z.array(z.json()).nullish(),
					l3FirewallRules: z.array(z.json()).nullish(),
					l7FirewallRules: z.array(z.json()).nullish(),
				})
				.nullish(),
			contentFiltering: z
				.looseObject({
					allowedUrlPatterns: z.looseObject({}).nullish(),
					blockedUrlPatterns: z.looseObject({}).nullish(),
					blockedUrlCategories: z.looseObject({}).nullish(),
				})
				.nullish(),
			splashAuthSettings: z.string().nullish(),
			vlanTagging: z
				.looseObject({
					settings: z.string().nullish(),
					vlanId: identifier.nullish(),
				})
				.nullish(),
			bonjourForwarding: z
				.looseObject({
					settings: z.string().nullish(),
					rules: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'networks.updateGroupPolicy': z.lazy(() =>
		z.looseObject({
			groupPolicyId: identifier.nullish(),
			scheduling: z
				.looseObject({
					enabled: z.boolean().nullish(),
					monday: z.looseObject({}).nullish(),
					tuesday: z.looseObject({}).nullish(),
					wednesday: z.looseObject({}).nullish(),
					thursday: z.looseObject({}).nullish(),
					friday: z.looseObject({}).nullish(),
					saturday: z.looseObject({}).nullish(),
					sunday: z.looseObject({}).nullish(),
				})
				.nullish(),
			bandwidth: z
				.looseObject({
					settings: z.string().nullish(),
					bandwidthLimits: z.looseObject({}).nullish(),
				})
				.nullish(),
			firewallAndTrafficShaping: z
				.looseObject({
					settings: z.string().nullish(),
					trafficShapingRules: z.array(z.json()).nullish(),
					l3FirewallRules: z.array(z.json()).nullish(),
					l7FirewallRules: z.array(z.json()).nullish(),
				})
				.nullish(),
			contentFiltering: z
				.looseObject({
					allowedUrlPatterns: z.looseObject({}).nullish(),
					blockedUrlPatterns: z.looseObject({}).nullish(),
					blockedUrlCategories: z.looseObject({}).nullish(),
				})
				.nullish(),
			splashAuthSettings: z.string().nullish(),
			vlanTagging: z
				.looseObject({
					settings: z.string().nullish(),
					vlanId: identifier.nullish(),
				})
				.nullish(),
			bonjourForwarding: z
				.looseObject({
					settings: z.string().nullish(),
					rules: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'networks.deleteGroupPolicy': z.lazy(() => z.null()),
	'networks.getNetworkHealthChannelUtilization': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					serial: z.string().nullish(),
					model: z.string().nullish(),
					tags: z.string().nullish(),
					wifi0: z.array(z.json()).nullish(),
					wifi1: z.array(z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.getTrafficShapingDscpTaggingOptions': z.lazy(() =>
		z.array(
			z.looseObject({
				dscpTagValue: numeric.nullish(),
				description: z.string().nullish(),
			}),
		),
	),
	'networks.getBluetoothClient': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			mac: z.string().nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			deviceName: z.string().nullish(),
			manufacturer: z.string().nullish(),
			lastSeen: numeric.nullish(),
			seenByDeviceMac: z.string().nullish(),
			inSightAlert: z.boolean().nullish(),
			outOfSightAlert: z.boolean().nullish(),
			tags: z.array(z.string()).nullish(),
		}),
	),
	'networks.getTrafficShapingApplicationCategories': z.lazy(() =>
		z.looseObject({
			applicationCategories: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'networks.vmxDevicesClaim': z.lazy(() =>
		z.looseObject({
			name: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
			address: z.string().nullish(),
			notes: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			networkId: identifier.nullish(),
			serial: z.string().nullish(),
			model: z.string().nullish(),
			imei: z.string().nullish(),
			mac: z.string().nullish(),
			lanIp: z.string().nullish(),
			firmware: z.string().nullish(),
			productType: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			configurationUpdatedAt: z.string().nullish(),
		}),
	),
	'networks.getClientPolicy': z.lazy(() =>
		z.looseObject({
			mac: z.string().nullish(),
			devicePolicy: z.string().nullish(),
			groupPolicyId: identifier.nullish(),
			policiesBySsid: z.array(z.looseObject({})).nullish(),
		}),
	),
	'networks.updateClientPolicy': z.lazy(() =>
		z.looseObject({
			mac: z.string().nullish(),
			devicePolicy: z.string().nullish(),
			groupPolicyId: identifier.nullish(),
			policiesBySsid: z.array(z.looseObject({})).nullish(),
		}),
	),
	'networks.getFirmwareUpgradesStagedEvents': z.lazy(() =>
		z.looseObject({
			products: z
				.looseObject({
					switch: z.looseObject({}).nullish(),
					switchCatalyst: z.looseObject({}).nullish(),
				})
				.nullish(),
			stages: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			reasons: z.array(z.looseObject({})).nullish(),
		}),
	),
	'networks.createFirmwareUpgradesStagedEvent': z.lazy(() =>
		z.looseObject({
			products: z
				.looseObject({
					switch: z.looseObject({}).nullish(),
					switchCatalyst: z.looseObject({}).nullish(),
				})
				.nullish(),
			stages: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			reasons: z.array(z.looseObject({})).nullish(),
		}),
	),
	'networks.updateFirmwareUpgradesStagedEvents': z.lazy(() =>
		z.looseObject({
			products: z
				.looseObject({
					switch: z.looseObject({}).nullish(),
					switchCatalyst: z.looseObject({}).nullish(),
				})
				.nullish(),
			stages: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			reasons: z.array(z.looseObject({})).nullish(),
		}),
	),
	'networks.listFirmwareUpgradesStagedGroups': z.lazy(() =>
		z.array(
			z.looseObject({
				groupId: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				isDefault: z.boolean().nullish(),
				assignedDevices: z.looseObject({}).nullish(),
			}),
		),
	),
	'networks.createFirmwareUpgradesStagedGroup': z.lazy(() =>
		z.looseObject({
			groupId: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			assignedDevices: z
				.looseObject({
					devices: z.array(z.json()).nullish(),
					switchStacks: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'networks.getFirmwareUpgradesStagedStages': z.lazy(() =>
		z.array(
			z.looseObject({
				group: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
			}),
		),
	),
	'networks.updateFirmwareUpgradesStagedStages': z.lazy(() =>
		z.array(
			z.looseObject({
				group: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
			}),
		),
	),
	'networks.getClientUsageHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				received: numeric.nullish(),
				sent: numeric.nullish(),
				ts: z.string().nullish(),
			}),
		),
	),
	'networks.getClientTrafficHistory': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					ts: z.string().nullish(),
					application: z.string().nullish(),
					destination: z.string().nullish(),
					protocol: z.string().nullish(),
					port: numeric.nullish(),
					recv: numeric.nullish(),
					sent: numeric.nullish(),
					numFlows: numeric.nullish(),
					activeSeconds: numeric.nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.getVlanProfilesAssignmentsByDevice': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					name: z.string().nullish(),
					serial: z.string().nullish(),
					mac: z.string().nullish(),
					productType: z.string().nullish(),
					configurationSource: z.string().nullish(),
					vlanProfile: z.looseObject({ name: z.string().nullish() }).nullish(),
					stack: z.looseObject({ id: identifier.nullish() }).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'networks.reassignVlanProfilesAssignments': z.lazy(() =>
		z.looseObject({
			vlanProfile: z
				.looseObject({
					iname: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			serials: z.array(z.string()).nullish(),
			stackIds: z.array(z.string()).nullish(),
		}),
	),
	'devices.revokeCertificate': z.lazy(() =>
		z.looseObject({
			message: z.string().nullish(),
			result: z
				.looseObject({
					certificate: z.looseObject({ id: identifier.nullish() }).nullish(),
					serial: z.string().nullish(),
					feature: z.looseObject({ type: z.string().nullish() }).nullish(),
				})
				.nullish(),
		}),
	),
	'networks.deferFirmwareUpgradesStagedEvents': z.lazy(() =>
		z.looseObject({
			products: z
				.looseObject({
					switch: z.looseObject({}).nullish(),
					switchCatalyst: z.looseObject({}).nullish(),
				})
				.nullish(),
			stages: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			reasons: z.array(z.looseObject({})).nullish(),
		}),
	),
	'networks.rollbacksFirmwareUpgradesStagedEvents': z.lazy(() =>
		z.looseObject({
			products: z
				.looseObject({
					switch: z.looseObject({}).nullish(),
					switchCatalyst: z.looseObject({}).nullish(),
				})
				.nullish(),
			stages: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			reasons: z.array(z.looseObject({})).nullish(),
		}),
	),
	'networks.getFirmwareUpgradesStagedGroup': z.lazy(() =>
		z.looseObject({
			groupId: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			assignedDevices: z
				.looseObject({
					devices: z.array(z.json()).nullish(),
					switchStacks: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'networks.updateFirmwareUpgradesStagedGroup': z.lazy(() =>
		z.looseObject({
			groupId: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			assignedDevices: z
				.looseObject({
					devices: z.array(z.json()).nullish(),
					switchStacks: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'networks.deleteFirmwareUpgradesStagedGroup': z.lazy(() => z.null()),
	'organizations.listPolicyObjects': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					category: z.string().nullish(),
					type: z.string().nullish(),
					cidr: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					groupIds: z.array(z.string()).nullish(),
					networkIds: z.array(z.string()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.createPolicyObject': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			type: z.string().nullish(),
			cidr: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			groupIds: z.array(z.string()).nullish(),
			networkIds: z.array(z.string()).nullish(),
		}),
	),
	'switch.listDevicePorts': z.lazy(() =>
		z.array(
			z.looseObject({
				portId: identifier.nullish(),
				name: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				enabled: z.boolean().nullish(),
				poeEnabled: z.boolean().nullish(),
				perpetualPoe: z.looseObject({}).nullish(),
				fastPoe: z.looseObject({}).nullish(),
				type: z.string().nullish(),
				vlan: numeric.nullish(),
				voiceVlan: numeric.nullish(),
				allowedVlans: z.string().nullish(),
				isolationEnabled: z.boolean().nullish(),
				rstpEnabled: z.boolean().nullish(),
				stpGuard: z.string().nullish(),
				stpPortFastTrunk: z.boolean().nullish(),
				linkNegotiation: z.string().nullish(),
				linkNegotiationCapabilities: z.array(z.string()).nullish(),
				portScheduleId: identifier.nullish(),
				schedule: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				udld: z.string().nullish(),
				accessPolicyType: z.string().nullish(),
				accessPolicyNumber: numeric.nullish(),
				macAllowList: z.array(z.string()).nullish(),
				macWhitelistLimit: numeric.nullish(),
				stickyMacAllowList: z.array(z.string()).nullish(),
				stickyMacAllowListLimit: numeric.nullish(),
				stormControlEnabled: z.boolean().nullish(),
				adaptivePolicyGroupId: identifier.nullish(),
				adaptivePolicyGroup: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				peerSgtCapable: z.boolean().nullish(),
				flexibleStackingEnabled: z.boolean().nullish(),
				daiTrusted: z.boolean().nullish(),
				profile: z.looseObject({ id: identifier.nullish() }).nullish(),
				module: z
					.looseObject({
						model: z.string().nullish(),
						serial: z.string().nullish(),
					})
					.nullish(),
				mirror: z.looseObject({}).nullish(),
				dot3az: z.looseObject({}).nullish(),
				highSpeed: z.looseObject({}).nullish(),
			}),
		),
	),
	'switch.getNetworkMtu': z.lazy(() =>
		z.looseObject({
			defaultMtuSize: numeric.nullish(),
			overrides: z.array(z.looseObject({})).nullish(),
		}),
	),
	'switch.updateNetworkMtu': z.lazy(() =>
		z.looseObject({
			defaultMtuSize: numeric.nullish(),
			overrides: z.array(z.looseObject({})).nullish(),
		}),
	),
	'switch.getNetworkStp': z.lazy(() =>
		z.looseObject({
			rstpEnabled: z.boolean().nullish(),
			stpBridgePriority: z.array(z.looseObject({})).nullish(),
		}),
	),
	'switch.updateNetworkStp': z.lazy(() =>
		z.looseObject({
			rstpEnabled: z.boolean().nullish(),
			stpBridgePriority: z.array(z.looseObject({})).nullish(),
		}),
	),
	'wireless.getDeviceStatus': z.lazy(() =>
		z.looseObject({ basicServiceSets: z.array(z.looseObject({})).nullish() }),
	),
	'switch.getDeviceWarmSpare': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			primarySerial: z.string().nullish(),
			spareSerial: z.string().nullish(),
		}),
	),
	'switch.updateDeviceWarmSpare': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			primarySerial: z.string().nullish(),
			spareSerial: z.string().nullish(),
		}),
	),
	'switch.listNetworkStacks': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				serials: z.array(z.string()).nullish(),
				isMonitorOnly: z.boolean().nullish(),
				virtualMac: z.string().nullish(),
				members: z.array(z.json()).nullish(),
			}),
		),
	),
	'switch.createNetworkStack': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			serials: z.array(z.string()).nullish(),
			workflowId: identifier.nullish(),
		}),
	),
	'wireless.listNetworkSsids': z.lazy(() =>
		z.array(
			z.looseObject({
				number: numeric.nullish(),
				name: z.string().nullish(),
				enabled: z.boolean().nullish(),
				wlanIdentifier: numeric.nullish(),
				splashPage: z.string().nullish(),
				ssidAdminAccessible: z.boolean().nullish(),
				localAuth: z.boolean().nullish(),
				authMode: z.string().nullish(),
				encryptionMode: z.string().nullish(),
				wpaEncryptionMode: z.string().nullish(),
				radiusServers: z.array(z.json()).nullish(),
				radiusAccountingServers: z.array(z.json()).nullish(),
				radiusAccountingEnabled: z.boolean().nullish(),
				radiusEnabled: z.boolean().nullish(),
				radiusAttributeForGroupPolicies: z.string().nullish(),
				radiusFailoverPolicy: z.string().nullish(),
				radiusLoadBalancingPolicy: z.string().nullish(),
				ipAssignmentMode: z.string().nullish(),
				adminSplashUrl: z.string().nullish(),
				splashTimeout: z.string().nullish(),
				walledGardenEnabled: z.boolean().nullish(),
				walledGardenRanges: z.array(z.string()).nullish(),
				minBitrate: numeric.nullish(),
				bandSelection: z.string().nullish(),
				perClientBandwidthLimitUp: numeric.nullish(),
				perClientBandwidthLimitDown: numeric.nullish(),
				visible: z.boolean().nullish(),
				availableOnAllAps: z.boolean().nullish(),
				availabilityTags: z.array(z.string()).nullish(),
				perSsidBandwidthLimitUp: numeric.nullish(),
				perSsidBandwidthLimitDown: numeric.nullish(),
				adaptivePolicyGroupId: identifier.nullish(),
				mandatoryDhcpEnabled: z.boolean().nullish(),
				dot11w: z.looseObject({}).nullish(),
				dot11r: z.looseObject({}).nullish(),
				dot11k: z.looseObject({}).nullish(),
				enterpriseAdminAccess: z.string().nullish(),
				radiusTestingEnabled: z.boolean().nullish(),
				radiusCalledStationId: identifier.nullish(),
				radiusAuthenticationNasId: identifier.nullish(),
				radiusServerTimeout: numeric.nullish(),
				radiusServerAttemptsLimit: numeric.nullish(),
				radiusFallbackEnabled: z.boolean().nullish(),
				radiusProxyEnabled: z.boolean().nullish(),
				radiusCoaEnabled: z.boolean().nullish(),
				radiusOverride: z.boolean().nullish(),
				useVlanTagging: z.boolean().nullish(),
				defaultVlanId: identifier.nullish(),
				adultContentFilteringEnabled: z.boolean().nullish(),
				dnsRewrite: z.looseObject({}).nullish(),
				gre: z.looseObject({}).nullish(),
				campusGateway: z.looseObject({}).nullish(),
				lanIsolationEnabled: z.boolean().nullish(),
				oauth: z.looseObject({}).nullish(),
				localAuthFallback: z.looseObject({}).nullish(),
				namedVlans: z.looseObject({}).nullish(),
				speedBurst: z.looseObject({}).nullish(),
				wifiPersonalNetworkEnabled: z.boolean().nullish(),
				security: z.looseObject({}).nullish(),
			}),
		),
	),
	'appliance.listNetworkPorts': z.lazy(() =>
		z.array(
			z.looseObject({
				number: numeric.nullish(),
				enabled: z.boolean().nullish(),
				type: z.string().nullish(),
				dropUntaggedTraffic: z.boolean().nullish(),
				vlan: numeric.nullish(),
				allowedVlans: z.string().nullish(),
				accessPolicy: z.string().nullish(),
				sgt: z.looseObject({ id: identifier.nullish() }).nullish(),
			}),
		),
	),
	'appliance.listNetworkSsids': z.lazy(() =>
		z.array(
			z.looseObject({
				number: numeric.nullish(),
				name: z.string().nullish(),
				enabled: z.boolean().nullish(),
				defaultVlanId: identifier.nullish(),
				authMode: z.string().nullish(),
				radiusServers: z.array(z.json()).nullish(),
				encryptionMode: z.string().nullish(),
				wpaEncryptionMode: z.string().nullish(),
				visible: z.boolean().nullish(),
			}),
		),
	),
	'appliance.listNetworkVlans': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				interfaceId: identifier.nullish(),
				name: z.string().nullish(),
				subnet: z.string().nullish(),
				applianceIp: z.string().nullish(),
				groupPolicyId: identifier.nullish(),
				templateVlanType: z.string().nullish(),
				cidr: z.string().nullish(),
				mask: numeric.nullish(),
				dhcpRelayServerIps: z.array(z.string()).nullish(),
				dhcpHandling: z.string().nullish(),
				dhcpLeaseTime: z.string().nullish(),
				dhcpBootOptionsEnabled: z.boolean().nullish(),
				dhcpBootNextServer: z.string().nullish(),
				dhcpBootFilename: z.string().nullish(),
				fixedIpAssignments: z.record(z.string(), z.json()).nullish(),
				reservedIpRanges: z.array(z.json()).nullish(),
				dnsNameservers: z.string().nullish(),
				dhcpOptions: z.array(z.json()).nullish(),
				vpnNatSubnet: z.string().nullish(),
				mandatoryDhcp: z.looseObject({}).nullish(),
				sgt: z.looseObject({ id: identifier.nullish() }).nullish(),
				ipv6: z.looseObject({}).nullish(),
				vrf: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
			}),
		),
	),
	'appliance.createNetworkVlan': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			interfaceId: identifier.nullish(),
			name: z.string().nullish(),
			subnet: z.string().nullish(),
			applianceIp: z.string().nullish(),
			groupPolicyId: identifier.nullish(),
			templateVlanType: z.string().nullish(),
			cidr: z.string().nullish(),
			mask: numeric.nullish(),
			mandatoryDhcp: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			sgt: z.looseObject({ id: identifier.nullish() }).nullish(),
			ipv6: z
				.looseObject({
					enabled: z.boolean().nullish(),
					prefixAssignments: z.array(z.json()).nullish(),
				})
				.nullish(),
			vrf: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'switch.listNetworkQosRules': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				vlan: numeric.nullish(),
				protocol: z.string().nullish(),
				srcPort: numeric.nullish(),
				srcPortRange: z.string().nullish(),
				dstPort: numeric.nullish(),
				dstPortRange: z.string().nullish(),
				dscp: numeric.nullish(),
			}),
		),
	),
	'switch.createNetworkQosRule': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			vlan: numeric.nullish(),
			protocol: z.string().nullish(),
			srcPort: numeric.nullish(),
			srcPortRange: z.string().nullish(),
			dstPort: numeric.nullish(),
			dstPortRange: z.string().nullish(),
			dscp: numeric.nullish(),
		}),
	),
	'switch.getNetworkSettings': z.lazy(() =>
		z.looseObject({
			vlan: numeric.nullish(),
			useCombinedPower: z.boolean().nullish(),
			powerExceptions: z
				.array(z.looseObject({ serial: z.string().nullish() }))
				.nullish(),
			uplinkClientSampling: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			macBlocklist: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			clientTracking: z
				.looseObject({
					deviceConfigMode: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			portChannelFallback: z.boolean().nullish(),
			uplinkSelection: z
				.looseObject({
					failback: z.looseObject({}).nullish(),
					candidates: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'switch.updateNetworkSettings': z.lazy(() =>
		z.looseObject({
			vlan: numeric.nullish(),
			useCombinedPower: z.boolean().nullish(),
			powerExceptions: z
				.array(z.looseObject({ serial: z.string().nullish() }))
				.nullish(),
			uplinkClientSampling: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			macBlocklist: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			clientTracking: z
				.looseObject({
					deviceConfigMode: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			portChannelFallback: z.boolean().nullish(),
			uplinkSelection: z
				.looseObject({
					failback: z.looseObject({}).nullish(),
					candidates: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'wireless.getNetworkBilling': z.lazy(() =>
		z.looseObject({
			currency: z.string().nullish(),
			plans: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
		}),
	),
	'wireless.updateNetworkBilling': z.lazy(() =>
		z.looseObject({
			currency: z.string().nullish(),
			plans: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
		}),
	),
	'appliance.getDevicePerformance': z.lazy(() =>
		z.looseObject({ perfScore: numeric.nullish() }),
	),
	'wireless.getDeviceLatencyStats': z.lazy(() =>
		z.looseObject({
			serial: z.string().nullish(),
			latencyStats: z
				.looseObject({
					backgroundTraffic: z.looseObject({}).nullish(),
					bestEffortTraffic: z.looseObject({}).nullish(),
					videoTraffic: z.looseObject({}).nullish(),
					voiceTraffic: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'wireless.getNetworkSettings': z.lazy(() =>
		z.looseObject({
			meshingEnabled: z.boolean().nullish(),
			ipv6BridgeEnabled: z.boolean().nullish(),
			locationAnalyticsEnabled: z.boolean().nullish(),
			upgradeStrategy: z.string().nullish(),
			upgrade: z
				.looseObject({ predownload: z.looseObject({}).nullish() })
				.nullish(),
			ledLightsOn: z.boolean().nullish(),
			multicastToUnicastConversion: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			namedVlans: z
				.looseObject({ poolDhcpMonitoring: z.looseObject({}).nullish() })
				.nullish(),
			regulatoryDomain: z
				.looseObject({
					name: z.string().nullish(),
					countryCode: z.string().nullish(),
					permits6e: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'wireless.updateNetworkSettings': z.lazy(() =>
		z.looseObject({
			meshingEnabled: z.boolean().nullish(),
			ipv6BridgeEnabled: z.boolean().nullish(),
			locationAnalyticsEnabled: z.boolean().nullish(),
			upgradeStrategy: z.string().nullish(),
			upgrade: z
				.looseObject({ predownload: z.looseObject({}).nullish() })
				.nullish(),
			ledLightsOn: z.boolean().nullish(),
			multicastToUnicastConversion: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			namedVlans: z
				.looseObject({ poolDhcpMonitoring: z.looseObject({}).nullish() })
				.nullish(),
			regulatoryDomain: z
				.looseObject({
					name: z.string().nullish(),
					countryCode: z.string().nullish(),
					permits6e: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.getNetworkSettings': z.lazy(() =>
		z.looseObject({
			clientTrackingMethod: z.string().nullish(),
			deploymentMode: z.string().nullish(),
			sdwanCellular: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			dynamicDns: z
				.looseObject({
					enabled: z.boolean().nullish(),
					prefix: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.updateNetworkSettings': z.lazy(() =>
		z.looseObject({
			clientTrackingMethod: z.string().nullish(),
			deploymentMode: z.string().nullish(),
			sdwanCellular: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			dynamicDns: z
				.looseObject({
					enabled: z.boolean().nullish(),
					prefix: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.getNetworkSingleLan': z.lazy(() =>
		z.looseObject({
			subnet: z.string().nullish(),
			applianceIp: z.string().nullish(),
			mandatoryDhcp: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			ipv6: z
				.looseObject({
					enabled: z.boolean().nullish(),
					prefixAssignments: z.array(z.json()).nullish(),
				})
				.nullish(),
			vrf: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'appliance.updateNetworkSingleLan': z.lazy(() =>
		z.looseObject({
			subnet: z.string().nullish(),
			applianceIp: z.string().nullish(),
			mandatoryDhcp: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			ipv6: z
				.looseObject({
					enabled: z.boolean().nullish(),
					prefixAssignments: z.array(z.json()).nullish(),
				})
				.nullish(),
			vrf: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'appliance.getNetworkWarmSpare': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			primarySerial: z.string().nullish(),
			spareSerial: z.string().nullish(),
			uplinkMode: z.string().nullish(),
			wan1: z
				.looseObject({ ip: z.string().nullish(), subnet: z.string().nullish() })
				.nullish(),
			wan2: z
				.looseObject({ ip: z.string().nullish(), subnet: z.string().nullish() })
				.nullish(),
		}),
	),
	'appliance.updateNetworkWarmSpare': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			primarySerial: z.string().nullish(),
			spareSerial: z.string().nullish(),
			uplinkMode: z.string().nullish(),
			wan1: z
				.looseObject({ ip: z.string().nullish(), subnet: z.string().nullish() })
				.nullish(),
			wan2: z
				.looseObject({ ip: z.string().nullish(), subnet: z.string().nullish() })
				.nullish(),
		}),
	),
	'switch.getNetworkStormControl': z.lazy(() =>
		z.looseObject({
			broadcastThreshold: numeric.nullish(),
			multicastThreshold: numeric.nullish(),
			unknownUnicastThreshold: numeric.nullish(),
			treatTheseTrafficTypesAsOneThreshold: z.array(z.string()).nullish(),
		}),
	),
	'switch.updateNetworkStormControl': z.lazy(() =>
		z.looseObject({
			broadcastThreshold: numeric.nullish(),
			multicastThreshold: numeric.nullish(),
			unknownUnicastThreshold: numeric.nullish(),
			treatTheseTrafficTypesAsOneThreshold: z.array(z.string()).nullish(),
		}),
	),
	'wireless.listNetworkAirMarshal': z.lazy(() =>
		z.array(
			z.looseObject({
				ssid: z.string().nullish(),
				bssids: z.array(z.json()).nullish(),
				channels: z.array(numeric).nullish(),
				firstSeen: numeric.nullish(),
				lastSeen: numeric.nullish(),
				wiredMacs: z.array(z.string()).nullish(),
				wiredVlans: z.array(numeric).nullish(),
				wiredLastSeen: numeric.nullish(),
				manufacturers: z.array(z.string()).nullish(),
				encryption: z.string().nullish(),
				types: z.array(z.string()).nullish(),
			}),
		),
	),
	'wireless.listNetworkRfProfiles': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			clientBalancingEnabled: z.boolean().nullish(),
			minBitrateType: z.string().nullish(),
			bandSelectionType: z.string().nullish(),
			apBandSettings: z
				.looseObject({
					bandOperationMode: z.string().nullish(),
					bands: z.looseObject({}).nullish(),
					bandSteeringEnabled: z.boolean().nullish(),
				})
				.nullish(),
			twoFourGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					axEnabled: z.boolean().nullish(),
					dot11ax: z.looseObject({}).nullish(),
					rxsop: numeric.nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					channelWidth: z.string().nullish(),
					rxsop: numeric.nullish(),
					dot11ax: z.looseObject({}).nullish(),
				})
				.nullish(),
			sixGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					channelWidth: z.string().nullish(),
					rxsop: numeric.nullish(),
				})
				.nullish(),
			transmission: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			perSsidSettings: z
				.looseObject({
					'0': z.looseObject({ name: z.string().nullish() }).nullish(),
					'1': z.looseObject({ name: z.string().nullish() }).nullish(),
					'2': z.looseObject({ name: z.string().nullish() }).nullish(),
					'3': z.looseObject({ name: z.string().nullish() }).nullish(),
					'4': z.looseObject({ name: z.string().nullish() }).nullish(),
					'5': z.looseObject({ name: z.string().nullish() }).nullish(),
					'6': z.looseObject({ name: z.string().nullish() }).nullish(),
					'7': z.looseObject({ name: z.string().nullish() }).nullish(),
					'8': z.looseObject({ name: z.string().nullish() }).nullish(),
					'9': z.looseObject({ name: z.string().nullish() }).nullish(),
					'10': z.looseObject({ name: z.string().nullish() }).nullish(),
					'11': z.looseObject({ name: z.string().nullish() }).nullish(),
					'12': z.looseObject({ name: z.string().nullish() }).nullish(),
					'13': z.looseObject({ name: z.string().nullish() }).nullish(),
					'14': z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
			isIndoorDefault: z.boolean().nullish(),
			isOutdoorDefault: z.boolean().nullish(),
			dot11be: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		}),
	),
	'wireless.createNetworkRfProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			clientBalancingEnabled: z.boolean().nullish(),
			minBitrateType: z.string().nullish(),
			bandSelectionType: z.string().nullish(),
			apBandSettings: z
				.looseObject({
					bandOperationMode: z.string().nullish(),
					bands: z.looseObject({}).nullish(),
					bandSteeringEnabled: z.boolean().nullish(),
				})
				.nullish(),
			twoFourGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					axEnabled: z.boolean().nullish(),
					dot11ax: z.looseObject({}).nullish(),
					rxsop: numeric.nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					channelWidth: z.string().nullish(),
					rxsop: numeric.nullish(),
					dot11ax: z.looseObject({}).nullish(),
				})
				.nullish(),
			sixGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					channelWidth: z.string().nullish(),
					rxsop: numeric.nullish(),
				})
				.nullish(),
			transmission: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			perSsidSettings: z
				.looseObject({
					'0': z.looseObject({ name: z.string().nullish() }).nullish(),
					'1': z.looseObject({ name: z.string().nullish() }).nullish(),
					'2': z.looseObject({ name: z.string().nullish() }).nullish(),
					'3': z.looseObject({ name: z.string().nullish() }).nullish(),
					'4': z.looseObject({ name: z.string().nullish() }).nullish(),
					'5': z.looseObject({ name: z.string().nullish() }).nullish(),
					'6': z.looseObject({ name: z.string().nullish() }).nullish(),
					'7': z.looseObject({ name: z.string().nullish() }).nullish(),
					'8': z.looseObject({ name: z.string().nullish() }).nullish(),
					'9': z.looseObject({ name: z.string().nullish() }).nullish(),
					'10': z.looseObject({ name: z.string().nullish() }).nullish(),
					'11': z.looseObject({ name: z.string().nullish() }).nullish(),
					'12': z.looseObject({ name: z.string().nullish() }).nullish(),
					'13': z.looseObject({ name: z.string().nullish() }).nullish(),
					'14': z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
			isIndoorDefault: z.boolean().nullish(),
			isOutdoorDefault: z.boolean().nullish(),
			dot11be: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		}),
	),
	'wireless.getDeviceConnectionStats': z.lazy(() =>
		z.looseObject({
			serial: z.string().nullish(),
			connectionStats: z
				.looseObject({
					assoc: numeric.nullish(),
					auth: numeric.nullish(),
					dhcp: numeric.nullish(),
					dns: numeric.nullish(),
					success: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.listNetworkRfProfiles': z.lazy(() =>
		z.looseObject({
			assigned: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						networkId: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'appliance.createNetworkRfProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			twoFourGhzSettings: z
				.looseObject({
					minBitrate: numeric.nullish(),
					axEnabled: z.boolean().nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					minBitrate: numeric.nullish(),
					axEnabled: z.boolean().nullish(),
				})
				.nullish(),
			perSsidSettings: z
				.looseObject({
					'1': z.looseObject({}).nullish(),
					'2': z.looseObject({}).nullish(),
					'3': z.looseObject({}).nullish(),
					'4': z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'switch.listNetworkPortSchedules': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				networkId: identifier.nullish(),
				name: z.string().nullish(),
				portSchedule: z.looseObject({}).nullish(),
			}),
		),
	),
	'switch.createNetworkPortSchedule': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			portSchedule: z
				.looseObject({
					monday: z.looseObject({}).nullish(),
					tuesday: z.looseObject({}).nullish(),
					wednesday: z.looseObject({}).nullish(),
					thursday: z.looseObject({}).nullish(),
					friday: z.looseObject({}).nullish(),
					saturday: z.looseObject({}).nullish(),
					sunday: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'switch.listNetworkAccessPolicies': z.lazy(() =>
		z.array(
			z.looseObject({
				accessPolicyNumber: z.string().nullish(),
				name: z.string().nullish(),
				radiusServers: z.array(z.json()).nullish(),
				radius: z.looseObject({}).nullish(),
				enforceRadiusMonitoring: z.boolean().nullish(),
				guestPortBouncing: z.boolean().nullish(),
				radiusTestingEnabled: z.boolean().nullish(),
				radiusCoaSupportEnabled: z.boolean().nullish(),
				radiusAccountingEnabled: z.boolean().nullish(),
				radiusAccountingServers: z.array(z.json()).nullish(),
				radiusGroupAttribute: z.string().nullish(),
				hostMode: z.string().nullish(),
				accessPolicyType: z.string().nullish(),
				authenticationMethod: z.string().nullish(),
				increaseAccessSpeed: z.boolean().nullish(),
				guestVlanId: identifier.nullish(),
				dot1x: z.looseObject({}).nullish(),
				voiceVlanClients: z.boolean().nullish(),
				urlRedirectWalledGardenEnabled: z.boolean().nullish(),
				urlRedirectWalledGardenRanges: z.array(z.string()).nullish(),
				counts: z.looseObject({}).nullish(),
				guestGroupPolicyId: identifier.nullish(),
				guestSgtId: identifier.nullish(),
			}),
		),
	),
	'switch.createNetworkAccessPolicy': z.lazy(() =>
		z.looseObject({
			accessPolicyNumber: z.string().nullish(),
			name: z.string().nullish(),
			radiusServers: z.array(z.looseObject({})).nullish(),
			radius: z
				.looseObject({
					criticalAuth: z.looseObject({}).nullish(),
					failedAuthVlanId: identifier.nullish(),
					failedAuthGroupPolicyId: identifier.nullish(),
					failedAuthSgtId: identifier.nullish(),
					reAuthenticationInterval: numeric.nullish(),
					cache: z.looseObject({}).nullish(),
					authentication: z.looseObject({}).nullish(),
					preAuthenticationGroupPolicyId: identifier.nullish(),
				})
				.nullish(),
			enforceRadiusMonitoring: z.boolean().nullish(),
			guestPortBouncing: z.boolean().nullish(),
			radiusTestingEnabled: z.boolean().nullish(),
			radiusCoaSupportEnabled: z.boolean().nullish(),
			radiusAccountingEnabled: z.boolean().nullish(),
			radiusAccountingServers: z.array(z.looseObject({})).nullish(),
			radiusGroupAttribute: z.string().nullish(),
			hostMode: z.string().nullish(),
			accessPolicyType: z.string().nullish(),
			authenticationMethod: z.string().nullish(),
			increaseAccessSpeed: z.boolean().nullish(),
			guestVlanId: identifier.nullish(),
			dot1x: z
				.looseObject({ controlDirection: z.string().nullish() })
				.nullish(),
			voiceVlanClients: z.boolean().nullish(),
			urlRedirectWalledGardenEnabled: z.boolean().nullish(),
			urlRedirectWalledGardenRanges: z.array(z.string()).nullish(),
			counts: z.looseObject({ ports: z.looseObject({}).nullish() }).nullish(),
			guestGroupPolicyId: identifier.nullish(),
			guestSgtId: identifier.nullish(),
		}),
	),
	'wireless.getNetworkLatencyStats': z.lazy(() =>
		z.looseObject({
			backgroundTraffic: z
				.looseObject({
					rawDistribution: z.record(z.string(), z.json()).nullish(),
					avg: numeric.nullish(),
				})
				.nullish(),
			bestEffortTraffic: z
				.looseObject({
					rawDistribution: z.record(z.string(), z.json()).nullish(),
					avg: numeric.nullish(),
				})
				.nullish(),
			videoTraffic: z
				.looseObject({
					rawDistribution: z.record(z.string(), z.json()).nullish(),
					avg: numeric.nullish(),
				})
				.nullish(),
			voiceTraffic: z
				.looseObject({
					rawDistribution: z.record(z.string(), z.json()).nullish(),
					avg: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'wireless.listNetworkMeshStatuses': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					serial: z.string().nullish(),
					meshRoute: z.array(z.string()).nullish(),
					latestMeshPerformance: z.looseObject({}).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getNetworkUsageHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				startTs: z.string().nullish(),
				endTs: z.string().nullish(),
				totalKbps: numeric.nullish(),
				sentKbps: numeric.nullish(),
				receivedKbps: numeric.nullish(),
			}),
		),
	),
	'appliance.listNetworkStaticRoutes': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				ipVersion: numeric.nullish(),
				networkId: identifier.nullish(),
				enabled: z.boolean().nullish(),
				name: z.string().nullish(),
				subnet: z.string().nullish(),
				gatewayIp: z.string().nullish(),
				fixedIpAssignments: z.record(z.string(), z.json()).nullish(),
				reservedIpRanges: z.array(z.json()).nullish(),
				gatewayVlanId: identifier.nullish(),
				vrf: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
			}),
		),
	),
	'appliance.createNetworkStaticRoute': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			ipVersion: numeric.nullish(),
			networkId: identifier.nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
			subnet: z.string().nullish(),
			gatewayIp: z.string().nullish(),
			fixedIpAssignments: z.record(z.string(), z.json()).nullish(),
			reservedIpRanges: z.array(z.looseObject({})).nullish(),
			gatewayVlanId: identifier.nullish(),
			vrf: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'switch.getNetworkDhcpServerPolicy': z.lazy(() =>
		z.looseObject({
			alerts: z.looseObject({ email: z.looseObject({}).nullish() }).nullish(),
			defaultPolicy: z.string().nullish(),
			blockedServers: z.array(z.string()).nullish(),
			allowedServers: z.array(z.string()).nullish(),
			alwaysAllowedServers: z.array(z.string()).nullish(),
			arpInspection: z
				.looseObject({
					enabled: z.boolean().nullish(),
					unsupportedModels: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
	),
	'switch.updateNetworkDhcpServerPolicy': z.lazy(() =>
		z.looseObject({
			alerts: z.looseObject({ email: z.looseObject({}).nullish() }).nullish(),
			defaultPolicy: z.string().nullish(),
			blockedServers: z.array(z.string()).nullish(),
			allowedServers: z.array(z.string()).nullish(),
			alwaysAllowedServers: z.array(z.string()).nullish(),
			arpInspection: z
				.looseObject({
					enabled: z.boolean().nullish(),
					unsupportedModels: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
	),
	'switch.listNetworkLinkAggregations': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				switchPorts: z.array(z.json()).nullish(),
			}),
		),
	),
	'switch.createNetworkLinkAggregation': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			switchPorts: z
				.array(z.looseObject({ serial: z.string().nullish() }))
				.nullish(),
		}),
	),
	'wireless.getNetworkLatencyHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				startTs: z.string().nullish(),
				endTs: z.string().nullish(),
				avgLatencyMs: numeric.nullish(),
			}),
		),
	),
	'appliance.getNetworkTrafficShaping': z.lazy(() =>
		z.looseObject({
			globalBandwidthLimits: z
				.looseObject({
					limitUp: numeric.nullish(),
					limitDown: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.updateNetworkTrafficShaping': z.lazy(() =>
		z.looseObject({
			globalBandwidthLimits: z
				.looseObject({
					limitUp: numeric.nullish(),
					limitDown: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'switch.getNetworkDscpToCosMappings': z.lazy(() =>
		z.looseObject({ mappings: z.array(z.looseObject({})).nullish() }),
	),
	'switch.updateNetworkDscpToCosMappings': z.lazy(() =>
		z.looseObject({ mappings: z.array(z.looseObject({})).nullish() }),
	),
	'wireless.getNetworkConnectionStats': z.lazy(() =>
		z.looseObject({
			assoc: numeric.nullish(),
			auth: numeric.nullish(),
			dhcp: numeric.nullish(),
			dns: numeric.nullish(),
			success: numeric.nullish(),
		}),
	),
	'wireless.getNetworkDataRateHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				startTs: z.string().nullish(),
				endTs: z.string().nullish(),
				averageKbps: numeric.nullish(),
				downloadKbps: numeric.nullish(),
				uploadKbps: numeric.nullish(),
			}),
		),
	),
	'organizations.getClientsSearch': z.lazy(() =>
		z.object({
			items: z.looseObject({
				clientId: identifier.nullish(),
				mac: z.string().nullish(),
				manufacturer: z.string().nullish(),
				records: z
					.array(
						z.looseObject({
							ip: z.string().nullish(),
							description: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.createNetworkMove': z.lazy(() =>
		z.looseObject({
			moveId: identifier.nullish(),
			initiator: z
				.looseObject({
					admin: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			organizations: z
				.looseObject({
					source: z.looseObject({ id: identifier.nullish() }).nullish(),
					target: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			network: z.looseObject({ id: identifier.nullish() }).nullish(),
			createdAt: z.string().nullish(),
			lastUpdatedAt: z.string().nullish(),
			result: z
				.looseObject({
					status: z.string().nullish(),
					reason: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.getNetworkMoves': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(z.looseObject({})),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getDeviceElectronicShelfLabel': z.lazy(() =>
		z.looseObject({
			apEslId: identifier.nullish(),
			serial: z.string().nullish(),
			channel: z.string().nullish(),
			enabled: z.boolean().nullish(),
			networkId: identifier.nullish(),
			hostname: z.string().nullish(),
			provider: z.string().nullish(),
		}),
	),
	'wireless.updateDeviceElectronicShelfLabel': z.lazy(() =>
		z.looseObject({
			apEslId: identifier.nullish(),
			serial: z.string().nullish(),
			channel: z.string().nullish(),
			enabled: z.boolean().nullish(),
			networkId: identifier.nullish(),
			hostname: z.string().nullish(),
			provider: z.string().nullish(),
		}),
	),
	'switch.getNetworkAccessControlLists': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'switch.updateNetworkAccessControlLists': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'organizations.listAlertsProfiles': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				enabled: z.boolean().nullish(),
				alertCondition: z.looseObject({}).nullish(),
				recipients: z.looseObject({}).nullish(),
				networkTags: z.array(z.string()).nullish(),
				description: z.string().nullish(),
			}),
		),
	),
	'organizations.createAlertsProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			type: z.string().nullish(),
			enabled: z.boolean().nullish(),
			alertCondition: z
				.looseObject({
					duration: numeric.nullish(),
					window: numeric.nullish(),
					bit_rate_bps: numeric.nullish(),
					interface: z.string().nullish(),
				})
				.nullish(),
			recipients: z
				.looseObject({
					emails: z.array(z.string()).nullish(),
					httpServerIds: z.array(z.string()).nullish(),
				})
				.nullish(),
			networkTags: z.array(z.string()).nullish(),
			description: z.string().nullish(),
		}),
	),
	'organizations.claimIntoOrganizationInventory': z.lazy(() =>
		z.looseObject({
			orders: z.array(z.string()).nullish(),
			serials: z.array(z.string()).nullish(),
			licenses: z.array(z.looseObject({})).nullish(),
		}),
	),
	'organizations.listNetworksGroups': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(z.looseObject({ name: z.string().nullish() })),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.createNetworksGroup': z.lazy(() =>
		z.looseObject({
			groupId: identifier.nullish(),
			organizationId: identifier.nullish(),
			name: z.string().nullish(),
		}),
	),
	'appliance.getNetworkContentFiltering': z.lazy(() =>
		z.looseObject({
			allowedUrlPatterns: z.array(z.string()).nullish(),
			blockedUrlPatterns: z.array(z.string()).nullish(),
			blockedUrlCategories: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			urlCategoryListSize: z.string().nullish(),
		}),
	),
	'appliance.updateNetworkContentFiltering': z.lazy(() =>
		z.looseObject({
			allowedUrlPatterns: z.array(z.string()).nullish(),
			blockedUrlPatterns: z.array(z.string()).nullish(),
			blockedUrlCategories: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			urlCategoryListSize: z.string().nullish(),
		}),
	),
	'wireless.listNetworkFailedConnections': z.lazy(() =>
		z.array(
			z.looseObject({
				ssidNumber: numeric.nullish(),
				vlan: numeric.nullish(),
				clientMac: z.string().nullish(),
				serial: z.string().nullish(),
				radio: numeric.nullish(),
				failureStep: z.string().nullish(),
				type: z.string().nullish(),
				ts: z.string().nullish(),
			}),
		),
	),
	'organizations.updateAdmin': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			orgAccess: z.string().nullish(),
			accountStatus: z.string().nullish(),
			twoFactorAuthEnabled: z.boolean().nullish(),
			hasApiKey: z.boolean().nullish(),
			lastActive: z.string().nullish(),
			tags: z.array(z.looseObject({})).nullish(),
			networks: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			authenticationMethod: z.string().nullish(),
		}),
	),
	'organizations.deleteAdmin': z.lazy(() => z.null()),
	'organizations.getClientsOverview': z.lazy(() =>
		z.looseObject({
			usage: z
				.looseObject({
					overall: z.looseObject({}).nullish(),
					average: numeric.nullish(),
				})
				.nullish(),
			counts: z.looseObject({ total: numeric.nullish() }).nullish(),
		}),
	),
	'organizations.combineNetworks': z.lazy(() =>
		z.looseObject({
			resultingNetwork: z
				.looseObject({
					id: identifier.nullish(),
					organizationId: identifier.nullish(),
					name: z.string().nullish(),
					productTypes: z.array(z.string()).nullish(),
					timeZone: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					enrollmentString: z.string().nullish(),
					url: z.string().nullish(),
					notes: z.string().nullish(),
					isBoundToConfigTemplate: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.listUplinksStatuses': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					networkId: identifier.nullish(),
					serial: z.string().nullish(),
					model: z.string().nullish(),
					lastReportedAt: z.string().nullish(),
					highAvailability: z.looseObject({}).nullish(),
					uplinks: z.array(z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getNetworkClientCountHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				startTs: z.string().nullish(),
				endTs: z.string().nullish(),
				clientCount: numeric.nullish(),
			}),
		),
	),
	'organizations.getFirmwareUpgrades': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					upgradeId: identifier.nullish(),
					upgradeBatchId: identifier.nullish(),
					network: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					time: z.string().nullish(),
					completedAt: z.string().nullish(),
					productTypes: z.string().nullish(),
					toVersion: z.looseObject({ id: identifier.nullish() }).nullish(),
					fromVersion: z.looseObject({ id: identifier.nullish() }).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.getInventoryDevices': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					mac: z.string().nullish(),
					serial: z.string().nullish(),
					name: z.string().nullish(),
					address: z.string().nullish(),
					model: z.string().nullish(),
					sku: z.string().nullish(),
					networkId: identifier.nullish(),
					orderNumber: z.string().nullish(),
					claimedAt: z.string().nullish(),
					licenseExpirationDate: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					productType: z.string().nullish(),
					countryCode: z.string().nullish(),
					details: z.array(z.json()).nullish(),
					eox: z.looseObject({ status: z.string().nullish() }).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.releaseFromOrganizationInventory': z.lazy(() =>
		z.looseObject({ serials: z.array(z.string()).nullish() }),
	),
	'wireless.getNetworkElectronicShelfLabel': z.lazy(() =>
		z.looseObject({
			hostname: z.string().nullish(),
			enabled: z.boolean().nullish(),
			mode: z.string().nullish(),
		}),
	),
	'wireless.updateNetworkElectronicShelfLabel': z.lazy(() =>
		z.looseObject({
			hostname: z.string().nullish(),
			enabled: z.boolean().nullish(),
			mode: z.string().nullish(),
		}),
	),
	'wireless.getNetworkSignalQualityHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				startTs: z.string().nullish(),
				endTs: z.string().nullish(),
				snr: numeric.nullish(),
				rssi: numeric.nullish(),
			}),
		),
	),
	'organizations.listEarlyAccessFeatures': z.lazy(() =>
		z.array(
			z.looseObject({
				shortName: z.string().nullish(),
				name: z.string().nullish(),
				descriptions: z.looseObject({}).nullish(),
				topic: z.string().nullish(),
				isOrgScopedOnly: z.boolean().nullish(),
				documentationLink: z.string().nullish(),
				supportLink: z.string().nullish(),
				privacyLink: z.string().nullish(),
				advantage: z.boolean().nullish(),
				advantageTrial: z.boolean().nullish(),
			}),
		),
	),
	'organizations.listPolicyObjectsGroups': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					category: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					objectIds: z.array(numeric).nullish(),
					networkIds: z.array(z.string()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.createPolicyObjectsGroup': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			objectIds: z.array(numeric).nullish(),
			networkIds: z.array(z.string()).nullish(),
		}),
	),
	'organizations.listDevicesAvailabilities': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					mac: z.string().nullish(),
					name: z.string().nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					productType: z.string().nullish(),
					serial: z.string().nullish(),
					status: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getNetworkChannelUtilizationHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				startTs: z.string().nullish(),
				endTs: z.string().nullish(),
				utilizationTotal: numeric.nullish(),
				utilization80211: numeric.nullish(),
				utilizationNon80211: numeric.nullish(),
			}),
		),
	),
	'switch.getNetworkAlternateManagementInterface': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			useOobMgmt: z.boolean().nullish(),
			vlanId: identifier.nullish(),
			protocols: z.array(z.string()).nullish(),
			switches: z
				.array(z.looseObject({ serial: z.string().nullish() }))
				.nullish(),
		}),
	),
	'switch.updateNetworkAlternateManagementInterface': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			useOobMgmt: z.boolean().nullish(),
			vlanId: identifier.nullish(),
			protocols: z.array(z.string()).nullish(),
			switches: z
				.array(z.looseObject({ serial: z.string().nullish() }))
				.nullish(),
		}),
	),
	'wireless.getNetworkAlternateManagementInterface': z.lazy(() =>
		z.record(z.string(), z.json()),
	),
	'wireless.updateNetworkAlternateManagementInterface': z.lazy(() =>
		z.record(z.string(), z.json()),
	),
	'organizations.getClientsBandwidthUsageHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				ts: z.string().nullish(),
				total: numeric.nullish(),
				upstream: numeric.nullish(),
				downstream: numeric.nullish(),
			}),
		),
	),
	'organizations.getDevicesUplinksLossAndLatency': z.lazy(() =>
		z.array(
			z.looseObject({
				networkId: identifier.nullish(),
				serial: z.string().nullish(),
				uplink: z.string().nullish(),
				ip: z.string().nullish(),
				timeSeries: z.array(z.json()).nullish(),
			}),
		),
	),
	'organizations.getPolicyObject': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			type: z.string().nullish(),
			cidr: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			groupIds: z.array(z.string()).nullish(),
			networkIds: z.array(z.string()).nullish(),
		}),
	),
	'organizations.updatePolicyObject': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			type: z.string().nullish(),
			cidr: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			groupIds: z.array(z.string()).nullish(),
			networkIds: z.array(z.string()).nullish(),
		}),
	),
	'organizations.deletePolicyObject': z.lazy(() => z.null()),
	'appliance.getNetworkConnectivityMonitoringDestinations': z.lazy(() =>
		z.looseObject({
			destinations: z
				.array(
					z.looseObject({
						ip: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'appliance.updateNetworkConnectivityMonitoringDestinations': z.lazy(() =>
		z.looseObject({
			destinations: z
				.array(
					z.looseObject({
						ip: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'organizations.getConfigTemplate': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			url: z.string().nullish(),
		}),
	),
	'organizations.updateConfigTemplate': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			url: z.string().nullish(),
		}),
	),
	'organizations.deleteConfigTemplate': z.lazy(() => z.null()),
	'switch.getDevicePortsStatuses': z.lazy(() =>
		z.array(
			z.looseObject({
				portId: identifier.nullish(),
				enabled: z.boolean().nullish(),
				status: z.string().nullish(),
				isUplink: z.boolean().nullish(),
				errors: z.array(z.string()).nullish(),
				warnings: z.array(z.string()).nullish(),
				speed: z.string().nullish(),
				duplex: z.string().nullish(),
				spanningTree: z.looseObject({}).nullish(),
				poe: z.looseObject({}).nullish(),
				usageInKb: z.looseObject({}).nullish(),
				cdp: z.looseObject({}).nullish(),
				lldp: z.looseObject({}).nullish(),
				clientCount: numeric.nullish(),
				powerUsageInWh: numeric.nullish(),
				trafficInKbps: z.looseObject({}).nullish(),
				securePort: z.looseObject({}).nullish(),
			}),
		),
	),
	'switch.getDevicePort': z.lazy(() =>
		z.looseObject({
			portId: identifier.nullish(),
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			enabled: z.boolean().nullish(),
			poeEnabled: z.boolean().nullish(),
			perpetualPoe: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			fastPoe: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			type: z.string().nullish(),
			vlan: numeric.nullish(),
			voiceVlan: numeric.nullish(),
			allowedVlans: z.string().nullish(),
			isolationEnabled: z.boolean().nullish(),
			rstpEnabled: z.boolean().nullish(),
			stpGuard: z.string().nullish(),
			stpPortFastTrunk: z.boolean().nullish(),
			linkNegotiation: z.string().nullish(),
			linkNegotiationCapabilities: z.array(z.string()).nullish(),
			portScheduleId: identifier.nullish(),
			schedule: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
			udld: z.string().nullish(),
			accessPolicyType: z.string().nullish(),
			accessPolicyNumber: numeric.nullish(),
			macAllowList: z.array(z.string()).nullish(),
			macWhitelistLimit: numeric.nullish(),
			stickyMacAllowList: z.array(z.string()).nullish(),
			stickyMacAllowListLimit: numeric.nullish(),
			stormControlEnabled: z.boolean().nullish(),
			adaptivePolicyGroupId: identifier.nullish(),
			adaptivePolicyGroup: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
			peerSgtCapable: z.boolean().nullish(),
			flexibleStackingEnabled: z.boolean().nullish(),
			daiTrusted: z.boolean().nullish(),
			profile: z
				.looseObject({
					enabled: z.boolean().nullish(),
					id: identifier.nullish(),
					iname: z.string().nullish(),
				})
				.nullish(),
			module: z
				.looseObject({
					model: z.string().nullish(),
					serial: z.string().nullish(),
					slot: numeric.nullish(),
				})
				.nullish(),
			mirror: z.looseObject({ mode: z.string().nullish() }).nullish(),
			dot3az: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			highSpeed: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		}),
	),
	'switch.updateDevicePort': z.lazy(() =>
		z.looseObject({
			portId: identifier.nullish(),
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			enabled: z.boolean().nullish(),
			poeEnabled: z.boolean().nullish(),
			perpetualPoe: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			fastPoe: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			type: z.string().nullish(),
			vlan: numeric.nullish(),
			voiceVlan: numeric.nullish(),
			allowedVlans: z.string().nullish(),
			isolationEnabled: z.boolean().nullish(),
			rstpEnabled: z.boolean().nullish(),
			stpGuard: z.string().nullish(),
			stpPortFastTrunk: z.boolean().nullish(),
			linkNegotiation: z.string().nullish(),
			linkNegotiationCapabilities: z.array(z.string()).nullish(),
			portScheduleId: identifier.nullish(),
			schedule: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
			udld: z.string().nullish(),
			accessPolicyType: z.string().nullish(),
			accessPolicyNumber: numeric.nullish(),
			macAllowList: z.array(z.string()).nullish(),
			macWhitelistLimit: numeric.nullish(),
			stickyMacAllowList: z.array(z.string()).nullish(),
			stickyMacAllowListLimit: numeric.nullish(),
			stormControlEnabled: z.boolean().nullish(),
			adaptivePolicyGroupId: identifier.nullish(),
			adaptivePolicyGroup: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
			peerSgtCapable: z.boolean().nullish(),
			flexibleStackingEnabled: z.boolean().nullish(),
			daiTrusted: z.boolean().nullish(),
			profile: z
				.looseObject({
					enabled: z.boolean().nullish(),
					id: identifier.nullish(),
					iname: z.string().nullish(),
				})
				.nullish(),
			module: z
				.looseObject({
					model: z.string().nullish(),
					serial: z.string().nullish(),
					slot: numeric.nullish(),
				})
				.nullish(),
			mirror: z.looseObject({ mode: z.string().nullish() }).nullish(),
			dot3az: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			highSpeed: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		}),
	),
	'appliance.getDeviceDhcpSubnets': z.lazy(() =>
		z.array(
			z.looseObject({
				subnet: z.string().nullish(),
				vlanId: identifier.nullish(),
				usedCount: numeric.nullish(),
				freeCount: numeric.nullish(),
			}),
		),
	),
	'wireless.updateNetworkSsidsOwe': z.lazy(() =>
		z.looseObject({ items: z.array(z.looseObject({})) }),
	),
	'wireless.getDeviceRadioSettings': z.lazy(() =>
		z.looseObject({
			serial: z.string().nullish(),
			rfProfileId: identifier.nullish(),
			twoFourGhzSettings: z
				.looseObject({
					channel: numeric.nullish(),
					targetPower: numeric.nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					channel: numeric.nullish(),
					channelWidth: numeric.nullish(),
					targetPower: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'wireless.updateDeviceRadioSettings': z.lazy(() =>
		z.looseObject({
			serial: z.string().nullish(),
			rfProfileId: identifier.nullish(),
			twoFourGhzSettings: z
				.looseObject({
					channel: numeric.nullish(),
					targetPower: numeric.nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					channel: numeric.nullish(),
					channelWidth: numeric.nullish(),
					targetPower: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'switch.getNetworkRoutingOspf': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			helloTimerInSeconds: numeric.nullish(),
			deadTimerInSeconds: numeric.nullish(),
			areas: z.array(z.looseObject({})).nullish(),
			v3: z
				.looseObject({
					enabled: z.boolean().nullish(),
					helloTimerInSeconds: numeric.nullish(),
					deadTimerInSeconds: numeric.nullish(),
					areas: z.array(z.json()).nullish(),
				})
				.nullish(),
			md5AuthenticationEnabled: z.boolean().nullish(),
			md5AuthenticationKey: z
				.looseObject({ id: identifier.nullish() })
				.nullish(),
			vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
		}),
	),
	'switch.updateNetworkRoutingOspf': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			helloTimerInSeconds: numeric.nullish(),
			deadTimerInSeconds: numeric.nullish(),
			areas: z.array(z.looseObject({})).nullish(),
			v3: z
				.looseObject({
					enabled: z.boolean().nullish(),
					helloTimerInSeconds: numeric.nullish(),
					deadTimerInSeconds: numeric.nullish(),
					areas: z.array(z.json()).nullish(),
				})
				.nullish(),
			md5AuthenticationEnabled: z.boolean().nullish(),
			md5AuthenticationKey: z
				.looseObject({ id: identifier.nullish() })
				.nullish(),
			vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
		}),
	),
	'appliance.getDeviceRadioSettings': z.lazy(() =>
		z.looseObject({
			serial: z.string().nullish(),
			rfProfileId: identifier.nullish(),
			twoFourGhzSettings: z
				.looseObject({
					channel: numeric.nullish(),
					targetPower: numeric.nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					channel: numeric.nullish(),
					channelWidth: numeric.nullish(),
					targetPower: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.updateDeviceRadioSettings': z.lazy(() =>
		z.looseObject({
			serial: z.string().nullish(),
			rfProfileId: identifier.nullish(),
			twoFourGhzSettings: z
				.looseObject({
					channel: numeric.nullish(),
					targetPower: numeric.nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					channel: numeric.nullish(),
					channelWidth: numeric.nullish(),
					targetPower: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'switch.listDeviceRoutingInterfaces': z.lazy(() =>
		z.array(
			z.looseObject({
				interfaceId: identifier.nullish(),
				name: z.string().nullish(),
				mode: z.string().nullish(),
				subnet: z.string().nullish(),
				interfaceIp: z.string().nullish(),
				mtu: numeric.nullish(),
				serial: z.string().nullish(),
				switchPortId: identifier.nullish(),
				multicastRouting: z.string().nullish(),
				vlanId: identifier.nullish(),
				uplinkV4: z.boolean().nullish(),
				uplinkV6: z.boolean().nullish(),
				ospfSettings: z.looseObject({}).nullish(),
				ospfV3: z.looseObject({}).nullish(),
				ipv6: z.looseObject({}).nullish(),
				vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
				loopback: z.record(z.string(), z.json()).nullish(),
				bidirectionalForwardingDetection: z.looseObject({}).nullish(),
				defaultGateway: z.string().nullish(),
			}),
		),
	),
	'switch.createDeviceRoutingInterface': z.lazy(() =>
		z.looseObject({
			interfaceId: identifier.nullish(),
			name: z.string().nullish(),
			mode: z.string().nullish(),
			subnet: z.string().nullish(),
			interfaceIp: z.string().nullish(),
			mtu: numeric.nullish(),
			serial: z.string().nullish(),
			switchPortId: identifier.nullish(),
			multicastRouting: z.string().nullish(),
			vlanId: identifier.nullish(),
			uplinkV4: z.boolean().nullish(),
			uplinkV6: z.boolean().nullish(),
			ospfSettings: z
				.looseObject({
					area: z.string().nullish(),
					cost: numeric.nullish(),
					isPassiveEnabled: z.boolean().nullish(),
					networkType: z.string().nullish(),
				})
				.nullish(),
			ospfV3: z
				.looseObject({
					area: z.string().nullish(),
					cost: numeric.nullish(),
					isPassiveEnabled: z.boolean().nullish(),
					networkType: z.string().nullish(),
				})
				.nullish(),
			ipv6: z
				.looseObject({
					assignmentMode: z.string().nullish(),
					address: z.string().nullish(),
					prefix: z.string().nullish(),
					gateway: z.string().nullish(),
				})
				.nullish(),
			vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
			loopback: z.record(z.string(), z.json()).nullish(),
			bidirectionalForwardingDetection: z
				.looseObject({
					enabled: z.boolean().nullish(),
					intervalInterface: z.looseObject({}).nullish(),
				})
				.nullish(),
			defaultGateway: z.string().nullish(),
		}),
	),
	'switch.getNetworkQosRulesOrder': z.lazy(() =>
		z.looseObject({ ruleIds: z.array(z.string()).nullish() }),
	),
	'switch.updateNetworkQosRulesOrder': z.lazy(() =>
		z.looseObject({ ruleIds: z.array(z.string()).nullish() }),
	),
	'appliance.getDeviceUplinksSettings': z.lazy(() =>
		z.looseObject({
			interfaces: z
				.looseObject({
					wan1: z.looseObject({}).nullish(),
					wan2: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.updateDeviceUplinksSettings': z.lazy(() =>
		z.looseObject({
			interfaces: z
				.looseObject({
					wan1: z.looseObject({}).nullish(),
					wan2: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'switch.listDeviceRoutingStaticRoutes': z.lazy(() =>
		z.array(
			z.looseObject({
				staticRouteId: identifier.nullish(),
				name: z.string().nullish(),
				subnet: z.string().nullish(),
				nextHopIp: z.string().nullish(),
				managementNextHop: z.string().nullish(),
				vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
				advertiseViaOspfEnabled: z.boolean().nullish(),
				preferOverOspfRoutesEnabled: z.boolean().nullish(),
			}),
		),
	),
	'switch.createDeviceRoutingStaticRoute': z.lazy(() =>
		z.looseObject({
			staticRouteId: identifier.nullish(),
			name: z.string().nullish(),
			subnet: z.string().nullish(),
			nextHopIp: z.string().nullish(),
			managementNextHop: z.string().nullish(),
			vrf: z
				.looseObject({
					name: z.string().nullish(),
					leakRouteToDefaultVrf: z.boolean().nullish(),
				})
				.nullish(),
			advertiseViaOspfEnabled: z.boolean().nullish(),
			preferOverOspfRoutesEnabled: z.boolean().nullish(),
		}),
	),
	'wireless.getDeviceBluetoothSettings': z.lazy(() =>
		z.looseObject({
			uuid: z.string().nullish(),
			major: numeric.nullish(),
			minor: numeric.nullish(),
		}),
	),
	'wireless.updateDeviceBluetoothSettings': z.lazy(() =>
		z.looseObject({
			uuid: z.string().nullish(),
			major: numeric.nullish(),
			minor: numeric.nullish(),
		}),
	),
	'wireless.getNetworkSsid': z.lazy(() =>
		z.looseObject({
			number: numeric.nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			wlanIdentifier: numeric.nullish(),
			splashPage: z.string().nullish(),
			ssidAdminAccessible: z.boolean().nullish(),
			localAuth: z.boolean().nullish(),
			authMode: z.string().nullish(),
			encryptionMode: z.string().nullish(),
			wpaEncryptionMode: z.string().nullish(),
			radiusServers: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
			radiusAccountingServers: z.array(z.looseObject({})).nullish(),
			radiusAccountingEnabled: z.boolean().nullish(),
			radiusEnabled: z.boolean().nullish(),
			radiusAttributeForGroupPolicies: z.string().nullish(),
			radiusFailoverPolicy: z.string().nullish(),
			radiusLoadBalancingPolicy: z.string().nullish(),
			ipAssignmentMode: z.string().nullish(),
			adminSplashUrl: z.string().nullish(),
			splashTimeout: z.string().nullish(),
			walledGardenEnabled: z.boolean().nullish(),
			walledGardenRanges: z.array(z.string()).nullish(),
			minBitrate: numeric.nullish(),
			bandSelection: z.string().nullish(),
			perClientBandwidthLimitUp: numeric.nullish(),
			perClientBandwidthLimitDown: numeric.nullish(),
			visible: z.boolean().nullish(),
			availableOnAllAps: z.boolean().nullish(),
			availabilityTags: z.array(z.string()).nullish(),
			perSsidBandwidthLimitUp: numeric.nullish(),
			perSsidBandwidthLimitDown: numeric.nullish(),
			adaptivePolicyGroupId: identifier.nullish(),
			mandatoryDhcpEnabled: z.boolean().nullish(),
			dot11w: z
				.looseObject({
					enabled: z.boolean().nullish(),
					required: z.boolean().nullish(),
				})
				.nullish(),
			dot11r: z
				.looseObject({
					enabled: z.boolean().nullish(),
					adaptive: z.boolean().nullish(),
				})
				.nullish(),
			dot11k: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			enterpriseAdminAccess: z.string().nullish(),
			radiusTestingEnabled: z.boolean().nullish(),
			radiusCalledStationId: identifier.nullish(),
			radiusAuthenticationNasId: identifier.nullish(),
			radiusServerTimeout: numeric.nullish(),
			radiusServerAttemptsLimit: numeric.nullish(),
			radiusFallbackEnabled: z.boolean().nullish(),
			radiusProxyEnabled: z.boolean().nullish(),
			radiusCoaEnabled: z.boolean().nullish(),
			radiusOverride: z.boolean().nullish(),
			useVlanTagging: z.boolean().nullish(),
			defaultVlanId: identifier.nullish(),
			adultContentFilteringEnabled: z.boolean().nullish(),
			dnsRewrite: z
				.looseObject({
					enabled: z.boolean().nullish(),
					dnsCustomNameservers: z.array(z.string()).nullish(),
				})
				.nullish(),
			gre: z
				.looseObject({
					concentrator: z.looseObject({}).nullish(),
					key: numeric.nullish(),
					clientIsolation: z.boolean().nullish(),
				})
				.nullish(),
			campusGateway: z
				.looseObject({
					cluster: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			lanIsolationEnabled: z.boolean().nullish(),
			oauth: z
				.looseObject({ allowedDomains: z.array(z.string()).nullish() })
				.nullish(),
			localAuthFallback: z
				.looseObject({
					enabled: z.boolean().nullish(),
					cacheTimeout: numeric.nullish(),
					serverCaCertificate: z.looseObject({}).nullish(),
				})
				.nullish(),
			namedVlans: z
				.looseObject({
					tagging: z.looseObject({}).nullish(),
					radius: z.looseObject({}).nullish(),
				})
				.nullish(),
			speedBurst: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			wifiPersonalNetworkEnabled: z.boolean().nullish(),
			security: z
				.looseObject({ encryption: z.looseObject({}).nullish() })
				.nullish(),
		}),
	),
	'wireless.updateNetworkSsid': z.lazy(() =>
		z.looseObject({
			number: numeric.nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			wlanIdentifier: numeric.nullish(),
			splashPage: z.string().nullish(),
			ssidAdminAccessible: z.boolean().nullish(),
			localAuth: z.boolean().nullish(),
			authMode: z.string().nullish(),
			encryptionMode: z.string().nullish(),
			wpaEncryptionMode: z.string().nullish(),
			radiusServers: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
			radiusAccountingServers: z.array(z.looseObject({})).nullish(),
			radiusAccountingEnabled: z.boolean().nullish(),
			radiusEnabled: z.boolean().nullish(),
			radiusAttributeForGroupPolicies: z.string().nullish(),
			radiusFailoverPolicy: z.string().nullish(),
			radiusLoadBalancingPolicy: z.string().nullish(),
			ipAssignmentMode: z.string().nullish(),
			adminSplashUrl: z.string().nullish(),
			splashTimeout: z.string().nullish(),
			walledGardenEnabled: z.boolean().nullish(),
			walledGardenRanges: z.array(z.string()).nullish(),
			minBitrate: numeric.nullish(),
			bandSelection: z.string().nullish(),
			perClientBandwidthLimitUp: numeric.nullish(),
			perClientBandwidthLimitDown: numeric.nullish(),
			visible: z.boolean().nullish(),
			availableOnAllAps: z.boolean().nullish(),
			availabilityTags: z.array(z.string()).nullish(),
			perSsidBandwidthLimitUp: numeric.nullish(),
			perSsidBandwidthLimitDown: numeric.nullish(),
			adaptivePolicyGroupId: identifier.nullish(),
			mandatoryDhcpEnabled: z.boolean().nullish(),
			dot11w: z
				.looseObject({
					enabled: z.boolean().nullish(),
					required: z.boolean().nullish(),
				})
				.nullish(),
			dot11r: z
				.looseObject({
					enabled: z.boolean().nullish(),
					adaptive: z.boolean().nullish(),
				})
				.nullish(),
			dot11k: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			enterpriseAdminAccess: z.string().nullish(),
			radiusTestingEnabled: z.boolean().nullish(),
			radiusCalledStationId: identifier.nullish(),
			radiusAuthenticationNasId: identifier.nullish(),
			radiusServerTimeout: numeric.nullish(),
			radiusServerAttemptsLimit: numeric.nullish(),
			radiusFallbackEnabled: z.boolean().nullish(),
			radiusProxyEnabled: z.boolean().nullish(),
			radiusCoaEnabled: z.boolean().nullish(),
			radiusOverride: z.boolean().nullish(),
			useVlanTagging: z.boolean().nullish(),
			defaultVlanId: identifier.nullish(),
			adultContentFilteringEnabled: z.boolean().nullish(),
			dnsRewrite: z
				.looseObject({
					enabled: z.boolean().nullish(),
					dnsCustomNameservers: z.array(z.string()).nullish(),
				})
				.nullish(),
			gre: z
				.looseObject({
					concentrator: z.looseObject({}).nullish(),
					key: numeric.nullish(),
					clientIsolation: z.boolean().nullish(),
				})
				.nullish(),
			campusGateway: z
				.looseObject({
					cluster: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			lanIsolationEnabled: z.boolean().nullish(),
			oauth: z
				.looseObject({ allowedDomains: z.array(z.string()).nullish() })
				.nullish(),
			localAuthFallback: z
				.looseObject({
					enabled: z.boolean().nullish(),
					cacheTimeout: numeric.nullish(),
					serverCaCertificate: z.looseObject({}).nullish(),
				})
				.nullish(),
			namedVlans: z
				.looseObject({
					tagging: z.looseObject({}).nullish(),
					radius: z.looseObject({}).nullish(),
				})
				.nullish(),
			speedBurst: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			wifiPersonalNetworkEnabled: z.boolean().nullish(),
			security: z
				.looseObject({ encryption: z.looseObject({}).nullish() })
				.nullish(),
		}),
	),
	'appliance.getDevicePrefixesDelegated': z.lazy(() =>
		z.array(
			z.looseObject({
				origin: z.looseObject({}).nullish(),
				prefix: z.string().nullish(),
				counts: z.looseObject({}).nullish(),
				method: z.string().nullish(),
				staticDelegatedPrefixId: identifier.nullish(),
				description: z.string().nullish(),
				isPreferred: z.boolean().nullish(),
				expiresAt: z.string().nullish(),
			}),
		),
	),
	'appliance.getNetworkPort': z.lazy(() =>
		z.looseObject({
			number: numeric.nullish(),
			enabled: z.boolean().nullish(),
			type: z.string().nullish(),
			dropUntaggedTraffic: z.boolean().nullish(),
			vlan: numeric.nullish(),
			allowedVlans: z.string().nullish(),
			accessPolicy: z.string().nullish(),
			sgt: z
				.looseObject({
					id: identifier.nullish(),
					enabled: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.updateNetworkPort': z.lazy(() =>
		z.looseObject({
			number: numeric.nullish(),
			enabled: z.boolean().nullish(),
			type: z.string().nullish(),
			dropUntaggedTraffic: z.boolean().nullish(),
			vlan: numeric.nullish(),
			allowedVlans: z.string().nullish(),
			accessPolicy: z.string().nullish(),
			sgt: z
				.looseObject({
					id: identifier.nullish(),
					enabled: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.getNetworkSsid': z.lazy(() =>
		z.looseObject({
			number: numeric.nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			defaultVlanId: identifier.nullish(),
			authMode: z.string().nullish(),
			radiusServers: z.array(z.looseObject({})).nullish(),
			encryptionMode: z.string().nullish(),
			wpaEncryptionMode: z.string().nullish(),
			visible: z.boolean().nullish(),
		}),
	),
	'appliance.updateNetworkSsid': z.lazy(() =>
		z.looseObject({
			number: numeric.nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			defaultVlanId: identifier.nullish(),
			authMode: z.string().nullish(),
			radiusServers: z.array(z.looseObject({})).nullish(),
			encryptionMode: z.string().nullish(),
			wpaEncryptionMode: z.string().nullish(),
			visible: z.boolean().nullish(),
		}),
	),
	'appliance.getNetworkVlansSettings': z.lazy(() =>
		z.looseObject({ vlansEnabled: z.boolean().nullish() }),
	),
	'appliance.updateNetworkVlansSettings': z.lazy(() =>
		z.looseObject({ vlansEnabled: z.boolean().nullish() }),
	),
	'appliance.getNetworkVlan': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			interfaceId: identifier.nullish(),
			name: z.string().nullish(),
			subnet: z.string().nullish(),
			applianceIp: z.string().nullish(),
			groupPolicyId: identifier.nullish(),
			templateVlanType: z.string().nullish(),
			cidr: z.string().nullish(),
			mask: numeric.nullish(),
			dhcpRelayServerIps: z.array(z.string()).nullish(),
			dhcpHandling: z.string().nullish(),
			dhcpLeaseTime: z.string().nullish(),
			dhcpBootOptionsEnabled: z.boolean().nullish(),
			dhcpBootNextServer: z.string().nullish(),
			dhcpBootFilename: z.string().nullish(),
			fixedIpAssignments: z.record(z.string(), z.json()).nullish(),
			reservedIpRanges: z.array(z.looseObject({})).nullish(),
			dnsNameservers: z.string().nullish(),
			dhcpOptions: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			vpnNatSubnet: z.string().nullish(),
			mandatoryDhcp: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			sgt: z.looseObject({ id: identifier.nullish() }).nullish(),
			ipv6: z
				.looseObject({
					enabled: z.boolean().nullish(),
					prefixAssignments: z.array(z.json()).nullish(),
				})
				.nullish(),
			vrf: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'appliance.updateNetworkVlan': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			interfaceId: identifier.nullish(),
			name: z.string().nullish(),
			subnet: z.string().nullish(),
			applianceIp: z.string().nullish(),
			groupPolicyId: identifier.nullish(),
			templateVlanType: z.string().nullish(),
			cidr: z.string().nullish(),
			mask: numeric.nullish(),
			dhcpRelayServerIps: z.array(z.string()).nullish(),
			dhcpHandling: z.string().nullish(),
			dhcpLeaseTime: z.string().nullish(),
			dhcpBootOptionsEnabled: z.boolean().nullish(),
			dhcpBootNextServer: z.string().nullish(),
			dhcpBootFilename: z.string().nullish(),
			fixedIpAssignments: z.record(z.string(), z.json()).nullish(),
			reservedIpRanges: z.array(z.looseObject({})).nullish(),
			dnsNameservers: z.string().nullish(),
			dhcpOptions: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			vpnNatSubnet: z.string().nullish(),
			mandatoryDhcp: z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			sgt: z.looseObject({ id: identifier.nullish() }).nullish(),
			ipv6: z
				.looseObject({
					enabled: z.boolean().nullish(),
					prefixAssignments: z.array(z.json()).nullish(),
				})
				.nullish(),
			vrf: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'appliance.deleteNetworkVlan': z.lazy(() => z.null()),
	'appliance.swapNetworkWarmSpare': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			primarySerial: z.string().nullish(),
			spareSerial: z.string().nullish(),
			uplinkMode: z.string().nullish(),
			wan1: z
				.looseObject({ ip: z.string().nullish(), subnet: z.string().nullish() })
				.nullish(),
			wan2: z
				.looseObject({ ip: z.string().nullish(), subnet: z.string().nullish() })
				.nullish(),
		}),
	),
	'switch.getNetworkRoutingMulticast': z.lazy(() =>
		z.looseObject({
			defaultSettings: z
				.looseObject({
					igmpSnoopingEnabled: z.boolean().nullish(),
					floodUnknownMulticastTrafficEnabled: z.boolean().nullish(),
				})
				.nullish(),
			overrides: z.array(z.looseObject({})).nullish(),
		}),
	),
	'switch.updateNetworkRoutingMulticast': z.lazy(() =>
		z.looseObject({
			defaultSettings: z
				.looseObject({
					igmpSnoopingEnabled: z.boolean().nullish(),
					floodUnknownMulticastTrafficEnabled: z.boolean().nullish(),
				})
				.nullish(),
			overrides: z.array(z.looseObject({})).nullish(),
		}),
	),
	'appliance.listNetworkSecurityEvents': z.lazy(() =>
		z.object({
			items: z.array(z.record(z.string(), z.json())),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'appliance.listNetworkSecurityMalware': z.lazy(() =>
		z.looseObject({
			mode: z.string().nullish(),
			allowedUrls: z
				.array(z.looseObject({ url: z.string().nullish() }))
				.nullish(),
			allowedFiles: z.array(z.looseObject({})).nullish(),
		}),
	),
	'appliance.updateNetworkSecurityMalware': z.lazy(() =>
		z.looseObject({
			mode: z.string().nullish(),
			allowedUrls: z
				.array(z.looseObject({ url: z.string().nullish() }))
				.nullish(),
			allowedFiles: z.array(z.looseObject({})).nullish(),
		}),
	),
	'appliance.getNetworkFirewallSettings': z.lazy(() =>
		z.looseObject({
			spoofingProtection: z
				.looseObject({ ipSourceGuard: z.looseObject({}).nullish() })
				.nullish(),
		}),
	),
	'appliance.updateNetworkFirewallSettings': z.lazy(() =>
		z.looseObject({
			spoofingProtection: z
				.looseObject({ ipSourceGuard: z.looseObject({}).nullish() })
				.nullish(),
		}),
	),
	'switch.getNetworkQosRule': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			vlan: numeric.nullish(),
			protocol: z.string().nullish(),
			srcPort: numeric.nullish(),
			srcPortRange: z.string().nullish(),
			dstPort: numeric.nullish(),
			dstPortRange: z.string().nullish(),
			dscp: numeric.nullish(),
		}),
	),
	'switch.deleteNetworkQosRule': z.lazy(() => z.null()),
	'switch.updateNetworkQosRule': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			vlan: numeric.nullish(),
			protocol: z.string().nullish(),
			srcPort: numeric.nullish(),
			srcPortRange: z.string().nullish(),
			dstPort: numeric.nullish(),
			dstPortRange: z.string().nullish(),
			dscp: numeric.nullish(),
		}),
	),
	'wireless.getNetworkBluetoothSettings': z.lazy(() =>
		z.looseObject({
			scanningEnabled: z.boolean().nullish(),
			advertisingEnabled: z.boolean().nullish(),
			uuid: z.string().nullish(),
			majorMinorAssignmentMode: z.string().nullish(),
			major: numeric.nullish(),
			minor: numeric.nullish(),
			eslEnabled: z.boolean().nullish(),
		}),
	),
	'wireless.updateNetworkBluetoothSettings': z.lazy(() =>
		z.looseObject({
			scanningEnabled: z.boolean().nullish(),
			advertisingEnabled: z.boolean().nullish(),
			uuid: z.string().nullish(),
			majorMinorAssignmentMode: z.string().nullish(),
			major: numeric.nullish(),
			minor: numeric.nullish(),
			eslEnabled: z.boolean().nullish(),
		}),
	),
	'appliance.updateNetworkDevicesRedundancy': z.lazy(() =>
		z.looseObject({
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			mode: z.string().nullish(),
			designations: z
				.array(z.looseObject({ serial: z.string().nullish() }))
				.nullish(),
			uplink: z
				.looseObject({
					mode: z.string().nullish(),
					interfaces: z.array(z.json()).nullish(),
					sharing: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.listNetworkSecurityIntrusion': z.lazy(() =>
		z.looseObject({
			mode: z.string().nullish(),
			idsRulesets: z.string().nullish(),
			policy: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			protectedNetworks: z
				.looseObject({
					useDefault: z.boolean().nullish(),
					includedCidr: z.array(z.string()).nullish(),
					excludedCidr: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.updateNetworkSecurityIntrusion': z.lazy(() =>
		z.looseObject({
			mode: z.string().nullish(),
			idsRulesets: z.string().nullish(),
			policy: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			protectedNetworks: z
				.looseObject({
					useDefault: z.boolean().nullish(),
					includedCidr: z.array(z.string()).nullish(),
					excludedCidr: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
	),
	'wireless.updateNetworkAirMarshalSettings': z.lazy(() =>
		z.looseObject({
			networkId: identifier.nullish(),
			defaultPolicy: z.string().nullish(),
		}),
	),
	'switch.updateNetworkStack': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			serials: z.array(z.string()).nullish(),
			isMonitorOnly: z.boolean().nullish(),
			virtualMac: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						serial: z.string().nullish(),
						name: z.string().nullish(),
						model: z.string().nullish(),
						mac: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'switch.getNetworkStack': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			serials: z.array(z.string()).nullish(),
			isMonitorOnly: z.boolean().nullish(),
			virtualMac: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						serial: z.string().nullish(),
						name: z.string().nullish(),
						model: z.string().nullish(),
						mac: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'switch.deleteNetworkStack': z.lazy(() => z.null()),
	'wireless.getNetworkClientsLatencyStats': z.lazy(() =>
		z.array(
			z.looseObject({
				mac: z.string().nullish(),
				latencyStats: z.looseObject({}).nullish(),
			}),
		),
	),
	'wireless.getNetworkDevicesLatencyStats': z.lazy(() =>
		z.array(
			z.looseObject({
				serial: z.string().nullish(),
				latencyStats: z.looseObject({}).nullish(),
			}),
		),
	),
	'appliance.updateNetworkTrafficShapingRules': z.lazy(() =>
		z.looseObject({
			defaultRulesEnabled: z.boolean().nullish(),
			rules: z.array(z.looseObject({})).nullish(),
		}),
	),
	'appliance.getNetworkTrafficShapingRules': z.lazy(() =>
		z.looseObject({
			defaultRulesEnabled: z.boolean().nullish(),
			rules: z.array(z.looseObject({})).nullish(),
		}),
	),
	'appliance.getNetworkUplinksUsageHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				startTime: z.string().nullish(),
				endTime: z.string().nullish(),
				byInterface: z.array(z.json()).nullish(),
			}),
		),
	),
	'switch.cloneOrganizationDevices': z.lazy(() =>
		z.looseObject({
			sourceSerial: z.string().nullish(),
			targetSerials: z.array(z.string()).nullish(),
		}),
	),
	'switch.listOrganizationPortsBy': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					name: z.string().nullish(),
					serial: z.string().nullish(),
					mac: z.string().nullish(),
					network: z
						.looseObject({
							name: z.string().nullish(),
							id: identifier.nullish(),
						})
						.nullish(),
					model: z.string().nullish(),
					ports: z.array(z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'switch.getOrganizationPortsOverview': z.lazy(() =>
		z.looseObject({
			counts: z
				.looseObject({
					total: numeric.nullish(),
					byStatus: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.updateNetworkSdwanInternetPolicies': z.lazy(() =>
		z.looseObject({
			wanTrafficUplinkPreferences: z.array(z.looseObject({})).nullish(),
		}),
	),
	'wireless.getNetworkClientsConnectionStats': z.lazy(() =>
		z.array(
			z.looseObject({
				mac: z.string().nullish(),
				connectionStats: z.looseObject({}).nullish(),
			}),
		),
	),
	'wireless.getNetworkDevicesConnectionStats': z.lazy(() =>
		z.array(
			z.looseObject({
				serial: z.string().nullish(),
				connectionStats: z.looseObject({}).nullish(),
			}),
		),
	),
	'wireless.updateNetworkRfProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			clientBalancingEnabled: z.boolean().nullish(),
			minBitrateType: z.string().nullish(),
			bandSelectionType: z.string().nullish(),
			apBandSettings: z
				.looseObject({
					bandOperationMode: z.string().nullish(),
					bands: z.looseObject({}).nullish(),
					bandSteeringEnabled: z.boolean().nullish(),
				})
				.nullish(),
			twoFourGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					axEnabled: z.boolean().nullish(),
					dot11ax: z.looseObject({}).nullish(),
					rxsop: numeric.nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					channelWidth: z.string().nullish(),
					rxsop: numeric.nullish(),
					dot11ax: z.looseObject({}).nullish(),
				})
				.nullish(),
			sixGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					channelWidth: z.string().nullish(),
					rxsop: numeric.nullish(),
				})
				.nullish(),
			transmission: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			perSsidSettings: z
				.looseObject({
					'0': z.looseObject({ name: z.string().nullish() }).nullish(),
					'1': z.looseObject({ name: z.string().nullish() }).nullish(),
					'2': z.looseObject({ name: z.string().nullish() }).nullish(),
					'3': z.looseObject({ name: z.string().nullish() }).nullish(),
					'4': z.looseObject({ name: z.string().nullish() }).nullish(),
					'5': z.looseObject({ name: z.string().nullish() }).nullish(),
					'6': z.looseObject({ name: z.string().nullish() }).nullish(),
					'7': z.looseObject({ name: z.string().nullish() }).nullish(),
					'8': z.looseObject({ name: z.string().nullish() }).nullish(),
					'9': z.looseObject({ name: z.string().nullish() }).nullish(),
					'10': z.looseObject({ name: z.string().nullish() }).nullish(),
					'11': z.looseObject({ name: z.string().nullish() }).nullish(),
					'12': z.looseObject({ name: z.string().nullish() }).nullish(),
					'13': z.looseObject({ name: z.string().nullish() }).nullish(),
					'14': z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
			isIndoorDefault: z.boolean().nullish(),
			isOutdoorDefault: z.boolean().nullish(),
			dot11be: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		}),
	),
	'wireless.deleteNetworkRfProfile': z.lazy(() => z.null()),
	'wireless.getNetworkRfProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			clientBalancingEnabled: z.boolean().nullish(),
			minBitrateType: z.string().nullish(),
			bandSelectionType: z.string().nullish(),
			apBandSettings: z
				.looseObject({
					bandOperationMode: z.string().nullish(),
					bands: z.looseObject({}).nullish(),
					bandSteeringEnabled: z.boolean().nullish(),
				})
				.nullish(),
			twoFourGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					axEnabled: z.boolean().nullish(),
					dot11ax: z.looseObject({}).nullish(),
					rxsop: numeric.nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					channelWidth: z.string().nullish(),
					rxsop: numeric.nullish(),
					dot11ax: z.looseObject({}).nullish(),
				})
				.nullish(),
			sixGhzSettings: z
				.looseObject({
					maxPower: numeric.nullish(),
					minPower: numeric.nullish(),
					minBitrate: numeric.nullish(),
					validAutoChannels: z.array(numeric).nullish(),
					channelWidth: z.string().nullish(),
					rxsop: numeric.nullish(),
				})
				.nullish(),
			transmission: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			perSsidSettings: z
				.looseObject({
					'0': z.looseObject({ name: z.string().nullish() }).nullish(),
					'1': z.looseObject({ name: z.string().nullish() }).nullish(),
					'2': z.looseObject({ name: z.string().nullish() }).nullish(),
					'3': z.looseObject({ name: z.string().nullish() }).nullish(),
					'4': z.looseObject({ name: z.string().nullish() }).nullish(),
					'5': z.looseObject({ name: z.string().nullish() }).nullish(),
					'6': z.looseObject({ name: z.string().nullish() }).nullish(),
					'7': z.looseObject({ name: z.string().nullish() }).nullish(),
					'8': z.looseObject({ name: z.string().nullish() }).nullish(),
					'9': z.looseObject({ name: z.string().nullish() }).nullish(),
					'10': z.looseObject({ name: z.string().nullish() }).nullish(),
					'11': z.looseObject({ name: z.string().nullish() }).nullish(),
					'12': z.looseObject({ name: z.string().nullish() }).nullish(),
					'13': z.looseObject({ name: z.string().nullish() }).nullish(),
					'14': z.looseObject({ name: z.string().nullish() }).nullish(),
				})
				.nullish(),
			isIndoorDefault: z.boolean().nullish(),
			isOutdoorDefault: z.boolean().nullish(),
			dot11be: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		}),
	),
	'wireless.getOrganizationSsidsProfiles': z.lazy(() =>
		z.object({
			items: z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				precedence: z.looseObject({ radius: z.string().nullish() }).nullish(),
				ssid: z
					.looseObject({
						name: z.string().nullish(),
						advertisement: z.looseObject({}).nullish(),
						security: z.looseObject({}).nullish(),
						radius: z.looseObject({}).nullish(),
						addressing: z.looseObject({}).nullish(),
						splash: z.looseObject({}).nullish(),
					})
					.nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.listOrganizationZigbeeDevices': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					network: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					panId: identifier.nullish(),
					channel: z.string().nullish(),
					transmitPowerLevel: numeric.nullish(),
					enrolled: z.boolean().nullish(),
					status: z.string().nullish(),
					gateway: z
						.looseObject({
							name: z.string().nullish(),
							mac: z.string().nullish(),
							serial: z.string().nullish(),
							tags: z.json().nullish(),
						})
						.nullish(),
					counts: z.looseObject({}).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'appliance.getNetworkFirewallL3FirewallRules': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'appliance.updateNetworkFirewallL3FirewallRules': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'appliance.listNetworkFirewallL7FirewallRules': z.lazy(() =>
		z.looseObject({
			rules: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'appliance.updateNetworkFirewallL7FirewallRules': z.lazy(() =>
		z.looseObject({
			rules: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'appliance.updateNetworkRfProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			twoFourGhzSettings: z
				.looseObject({
					minBitrate: numeric.nullish(),
					axEnabled: z.boolean().nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					minBitrate: numeric.nullish(),
					axEnabled: z.boolean().nullish(),
				})
				.nullish(),
			perSsidSettings: z
				.looseObject({
					'1': z.looseObject({}).nullish(),
					'2': z.looseObject({}).nullish(),
					'3': z.looseObject({}).nullish(),
					'4': z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.deleteNetworkRfProfile': z.lazy(() => z.null()),
	'appliance.getNetworkRfProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			twoFourGhzSettings: z
				.looseObject({
					minBitrate: numeric.nullish(),
					axEnabled: z.boolean().nullish(),
				})
				.nullish(),
			fiveGhzSettings: z
				.looseObject({
					minBitrate: numeric.nullish(),
					axEnabled: z.boolean().nullish(),
				})
				.nullish(),
			perSsidSettings: z
				.looseObject({
					'1': z.looseObject({}).nullish(),
					'2': z.looseObject({}).nullish(),
					'3': z.looseObject({}).nullish(),
					'4': z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.updateNetworkSecurityHttpsInspection': z.lazy(() =>
		z.looseObject({
			network: z.looseObject({ id: identifier.nullish() }).nullish(),
			enabled: z.boolean().nullish(),
			allowLists: z
				.looseObject({
					l3: z.array(z.string()).nullish(),
					l7: z.array(z.string()).nullish(),
					applications: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.getNetworkFirewallOneToOneNatRules': z.lazy(() =>
		z.looseObject({
			rules: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
		}),
	),
	'appliance.updateNetworkFirewallOneToOneNatRules': z.lazy(() =>
		z.looseObject({
			rules: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
		}),
	),
	'appliance.listOrganizationSecurityEvents': z.lazy(() =>
		z.object({
			items: z.array(z.record(z.string(), z.json())),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'appliance.httpsiOrganizationSecurity': z.lazy(() =>
		z.array(
			z.looseObject({
				name: z.string().nullish(),
				mac: z.string().nullish(),
				serial: z.string().nullish(),
				certificateInstalled: z.boolean().nullish(),
				httpsiSupported: z.boolean().nullish(),
			}),
		),
	),
	'appliance.listOrganizationUplinkStatuses': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					networkId: identifier.nullish(),
					serial: z.string().nullish(),
					model: z.string().nullish(),
					lastReportedAt: z.string().nullish(),
					highAvailability: z.looseObject({}).nullish(),
					uplinks: z.array(z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.getDevicesStatusesOverview': z.lazy(() =>
		z.looseObject({
			counts: z
				.looseObject({ byStatus: z.looseObject({}).nullish() })
				.nullish(),
		}),
	),
	'organizations.getIntegrationsXdrNetworks': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(
					z.looseObject({
						networkId: identifier.nullish(),
						name: z.string().nullish(),
					}),
				),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.updateNetworksGroup': z.lazy(() =>
		z.looseObject({
			groupId: identifier.nullish(),
			organizationId: identifier.nullish(),
			name: z.string().nullish(),
		}),
	),
	'organizations.deleteNetworksGroup': z.lazy(() => z.null()),
	'wireless.getOrganizationAirMarshalRules': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(z.looseObject({ type: z.string().nullish() })),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getOrganizationZigbeeByNetwork': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					enabled: z.boolean().nullish(),
					iotController: z
						.looseObject({
							name: z.string().nullish(),
							mac: z.string().nullish(),
							serial: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					lockManagement: z
						.looseObject({ status: z.string().nullish() })
						.nullish(),
					defaults: z.looseObject({}).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getOrganizationZigbeeDoorLocks': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					doorLockId: identifier.nullish(),
					name: z.string().nullish(),
					shortId: identifier.nullish(),
					lqi: z.string().nullish(),
					rssi: z.string().nullish(),
					status: z.string().nullish(),
					eui64: z.string().nullish(),
					enrolledAt: z.string().nullish(),
					lastSeenAt: z.string().nullish(),
					network: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					gateway: z
						.looseObject({
							name: z.string().nullish(),
							serial: z.string().nullish(),
						})
						.nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'appliance.getNetworkFirewallOneToManyNatRules': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'appliance.updateNetworkFirewallOneToManyNatRules': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'organizations.getFirmwareUpgradesByDevice': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					serial: z.string().nullish(),
					name: z.string().nullish(),
					deviceStatus: z.string().nullish(),
					checkinFinishedAt: z.string().nullish(),
					checkinStartedAt: z.string().nullish(),
					detailedStatus: z.string().nullish(),
					downloadFinishedAt: z.string().nullish(),
					downloadStartedAt: z.string().nullish(),
					downloadStatus: z.string().nullish(),
					installFinishedAt: z.string().nullish(),
					installStartedAt: z.string().nullish(),
					installStatus: z.string().nullish(),
					verifyFinishedAt: z.string().nullish(),
					verifyStartedAt: z.string().nullish(),
					verifyStatus: z.string().nullish(),
					upgrade: z
						.looseObject({
							status: z.string().nullish(),
							id: identifier.nullish(),
						})
						.nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.getInventoryDevice': z.lazy(() =>
		z.looseObject({
			mac: z.string().nullish(),
			serial: z.string().nullish(),
			name: z.string().nullish(),
			address: z.string().nullish(),
			model: z.string().nullish(),
			sku: z.string().nullish(),
			networkId: identifier.nullish(),
			orderNumber: z.string().nullish(),
			claimedAt: z.string().nullish(),
			licenseExpirationDate: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			productType: z.string().nullish(),
			countryCode: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			eox: z
				.looseObject({
					status: z.string().nullish(),
					endOfSaleAt: z.string().nullish(),
					endOfSupportAt: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.listNetworkContentFilteringCategories': z.lazy(() =>
		z.looseObject({
			categories: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'appliance.listNetworkFirewallFirewalledServices': z.lazy(() =>
		z.array(
			z.looseObject({
				service: z.string().nullish(),
				access: z.string().nullish(),
				allowedIps: z.array(z.string()).nullish(),
			}),
		),
	),
	'switch.deleteNetworkPortSchedule': z.lazy(() => z.null()),
	'switch.updateNetworkPortSchedule': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			portSchedule: z
				.looseObject({
					monday: z.looseObject({}).nullish(),
					tuesday: z.looseObject({}).nullish(),
					wednesday: z.looseObject({}).nullish(),
					thursday: z.looseObject({}).nullish(),
					friday: z.looseObject({}).nullish(),
					saturday: z.looseObject({}).nullish(),
					sunday: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.listEarlyAccessFeaturesOptIns': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			shortName: z.string().nullish(),
			limitScopeToNetworks: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			optOutEligibility: z
				.looseObject({
					eligible: z.boolean().nullish(),
					reason: z.string().nullish(),
					help: z.looseObject({ url: z.string().nullish() }).nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
		}),
	),
	'organizations.createEarlyAccessFeaturesOptIn': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			shortName: z.string().nullish(),
			limitScopeToNetworks: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			optOutEligibility: z
				.looseObject({
					eligible: z.boolean().nullish(),
					reason: z.string().nullish(),
					help: z.looseObject({ url: z.string().nullish() }).nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
		}),
	),
	'switch.listOrganizationRoutingStaticRoutes': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(
					z.looseObject({
						name: z.string().nullish(),
						networkId: identifier.nullish(),
						serial: z.string().nullish(),
					}),
				),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
				errors: z.array(z.looseObject({})).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.updateDeviceAlternateManagementInterfaceIpv6': z.lazy(() =>
		z.looseObject({ addresses: z.array(z.looseObject({})).nullish() }),
	),
	'appliance.updateNetworkFirewallMulticastForwarding': z.lazy(() =>
		z.looseObject({
			network: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
			rules: z
				.array(z.looseObject({ description: z.string().nullish() }))
				.nullish(),
		}),
	),
	'appliance.getNetworkFirewallPortForwardingRules': z.lazy(() =>
		z.looseObject({
			rules: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
		}),
	),
	'appliance.updateNetworkFirewallPortForwardingRules': z.lazy(() =>
		z.looseObject({
			rules: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
		}),
	),
	'appliance.getNetworkStaticRoute': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			ipVersion: numeric.nullish(),
			networkId: identifier.nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
			subnet: z.string().nullish(),
			gatewayIp: z.string().nullish(),
			fixedIpAssignments: z.record(z.string(), z.json()).nullish(),
			reservedIpRanges: z.array(z.looseObject({})).nullish(),
			gatewayVlanId: identifier.nullish(),
			vrf: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'appliance.updateNetworkStaticRoute': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			ipVersion: numeric.nullish(),
			networkId: identifier.nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
			subnet: z.string().nullish(),
			gatewayIp: z.string().nullish(),
			fixedIpAssignments: z.record(z.string(), z.json()).nullish(),
			reservedIpRanges: z.array(z.looseObject({})).nullish(),
			gatewayVlanId: identifier.nullish(),
			vrf: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'appliance.deleteNetworkStaticRoute': z.lazy(() => z.null()),
	'appliance.listOrganizationSecurityIntrusion': z.lazy(() =>
		z.looseObject({ allowedRules: z.array(z.looseObject({})).nullish() }),
	),
	'appliance.updateOrganizationSecurityIntrusion': z.lazy(() =>
		z.looseObject({ allowedRules: z.array(z.looseObject({})).nullish() }),
	),
	'appliance.getNetworkFirewallInboundFirewallRules': z.lazy(() =>
		z.looseObject({
			rules: z.array(z.looseObject({})).nullish(),
			syslogDefaultRule: z.boolean().nullish(),
		}),
	),
	'organizations.listDevicesProvisioningStatuses': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					mac: z.string().nullish(),
					name: z.string().nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					productType: z.string().nullish(),
					serial: z.string().nullish(),
					status: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'appliance.getNetworkFirewallCellularFirewallRules': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'appliance.updateNetworkFirewallCellularFirewallRules': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'appliance.getNetworkTrafficShapingUplinkBandwidth': z.lazy(() =>
		z.looseObject({
			bandwidthLimits: z
				.looseObject({
					wan1: z.looseObject({}).nullish(),
					wan2: z.looseObject({}).nullish(),
					cellular: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.updateNetworkTrafficShapingUplinkBandwidth': z.lazy(() =>
		z.looseObject({
			bandwidthLimits: z
				.looseObject({
					wan1: z.looseObject({}).nullish(),
					wan2: z.looseObject({}).nullish(),
					cellular: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.getNetworkTrafficShapingUplinkSelection': z.lazy(() =>
		z.looseObject({
			activeActiveAutoVpnEnabled: z.boolean().nullish(),
			defaultUplink: z.string().nullish(),
			loadBalancingEnabled: z.boolean().nullish(),
			failoverAndFailback: z
				.looseObject({ immediate: z.looseObject({}).nullish() })
				.nullish(),
			wanTrafficUplinkPreferences: z.array(z.looseObject({})).nullish(),
			vpnTrafficUplinkPreferences: z.array(z.looseObject({})).nullish(),
		}),
	),
	'appliance.updateNetworkTrafficShapingUplinkSelection': z.lazy(() =>
		z.looseObject({
			activeActiveAutoVpnEnabled: z.boolean().nullish(),
			defaultUplink: z.string().nullish(),
			loadBalancingEnabled: z.boolean().nullish(),
			failoverAndFailback: z
				.looseObject({ immediate: z.looseObject({}).nullish() })
				.nullish(),
			wanTrafficUplinkPreferences: z.array(z.looseObject({})).nullish(),
			vpnTrafficUplinkPreferences: z.array(z.looseObject({})).nullish(),
		}),
	),
	'organizations.updateAlertsProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			type: z.string().nullish(),
			enabled: z.boolean().nullish(),
			alertCondition: z
				.looseObject({
					duration: numeric.nullish(),
					window: numeric.nullish(),
					bit_rate_bps: numeric.nullish(),
					interface: z.string().nullish(),
				})
				.nullish(),
			recipients: z
				.looseObject({
					emails: z.array(z.string()).nullish(),
					httpServerIds: z.array(z.string()).nullish(),
				})
				.nullish(),
			networkTags: z.array(z.string()).nullish(),
			description: z.string().nullish(),
		}),
	),
	'organizations.deleteAlertsProfile': z.lazy(() => z.null()),
	'switch.getNetworkAccessPolicy': z.lazy(() =>
		z.looseObject({
			accessPolicyNumber: z.string().nullish(),
			name: z.string().nullish(),
			radiusServers: z.array(z.looseObject({})).nullish(),
			radius: z
				.looseObject({
					criticalAuth: z.looseObject({}).nullish(),
					failedAuthVlanId: identifier.nullish(),
					failedAuthGroupPolicyId: identifier.nullish(),
					failedAuthSgtId: identifier.nullish(),
					reAuthenticationInterval: numeric.nullish(),
					cache: z.looseObject({}).nullish(),
					authentication: z.looseObject({}).nullish(),
					preAuthenticationGroupPolicyId: identifier.nullish(),
				})
				.nullish(),
			enforceRadiusMonitoring: z.boolean().nullish(),
			guestPortBouncing: z.boolean().nullish(),
			radiusTestingEnabled: z.boolean().nullish(),
			radiusCoaSupportEnabled: z.boolean().nullish(),
			radiusAccountingEnabled: z.boolean().nullish(),
			radiusAccountingServers: z.array(z.looseObject({})).nullish(),
			radiusGroupAttribute: z.string().nullish(),
			hostMode: z.string().nullish(),
			accessPolicyType: z.string().nullish(),
			authenticationMethod: z.string().nullish(),
			increaseAccessSpeed: z.boolean().nullish(),
			guestVlanId: identifier.nullish(),
			dot1x: z
				.looseObject({ controlDirection: z.string().nullish() })
				.nullish(),
			voiceVlanClients: z.boolean().nullish(),
			urlRedirectWalledGardenEnabled: z.boolean().nullish(),
			urlRedirectWalledGardenRanges: z.array(z.string()).nullish(),
			counts: z.looseObject({ ports: z.looseObject({}).nullish() }).nullish(),
			guestGroupPolicyId: identifier.nullish(),
			guestSgtId: identifier.nullish(),
		}),
	),
	'switch.updateNetworkAccessPolicy': z.lazy(() =>
		z.looseObject({
			accessPolicyNumber: z.string().nullish(),
			name: z.string().nullish(),
			radiusServers: z.array(z.looseObject({})).nullish(),
			radius: z
				.looseObject({
					criticalAuth: z.looseObject({}).nullish(),
					failedAuthVlanId: identifier.nullish(),
					failedAuthGroupPolicyId: identifier.nullish(),
					failedAuthSgtId: identifier.nullish(),
					reAuthenticationInterval: numeric.nullish(),
					cache: z.looseObject({}).nullish(),
					authentication: z.looseObject({}).nullish(),
					preAuthenticationGroupPolicyId: identifier.nullish(),
				})
				.nullish(),
			enforceRadiusMonitoring: z.boolean().nullish(),
			guestPortBouncing: z.boolean().nullish(),
			radiusTestingEnabled: z.boolean().nullish(),
			radiusCoaSupportEnabled: z.boolean().nullish(),
			radiusAccountingEnabled: z.boolean().nullish(),
			radiusAccountingServers: z.array(z.looseObject({})).nullish(),
			radiusGroupAttribute: z.string().nullish(),
			hostMode: z.string().nullish(),
			accessPolicyType: z.string().nullish(),
			authenticationMethod: z.string().nullish(),
			increaseAccessSpeed: z.boolean().nullish(),
			guestVlanId: identifier.nullish(),
			dot1x: z
				.looseObject({ controlDirection: z.string().nullish() })
				.nullish(),
			voiceVlanClients: z.boolean().nullish(),
			urlRedirectWalledGardenEnabled: z.boolean().nullish(),
			urlRedirectWalledGardenRanges: z.array(z.string()).nullish(),
			counts: z.looseObject({ ports: z.looseObject({}).nullish() }).nullish(),
			guestGroupPolicyId: identifier.nullish(),
			guestSgtId: identifier.nullish(),
		}),
	),
	'switch.deleteNetworkAccessPolicy': z.lazy(() => z.null()),
	'switch.updateNetworkLinkAggregation': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			switchPorts: z
				.array(z.looseObject({ serial: z.string().nullish() }))
				.nullish(),
		}),
	),
	'switch.deleteNetworkLinkAggregation': z.lazy(() => z.null()),
	'organizations.listDevicesAvailabilitiesChangeHistory': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					ts: z.string().nullish(),
					device: z
						.looseObject({
							serial: z.string().nullish(),
							name: z.string().nullish(),
							model: z.string().nullish(),
						})
						.nullish(),
					details: z.looseObject({}).nullish(),
					network: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							url: z.string().nullish(),
							tags: z.json().nullish(),
						})
						.nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'appliance.getNetworkFirewallInboundCellularFirewallRules': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'appliance.updateNetworkFirewallInboundCellularFirewallRules': z.lazy(() =>
		z.looseObject({ rules: z.array(z.looseObject({})).nullish() }),
	),
	'wireless.getNetworkElectronicShelfLabelConfiguredDevices': z.lazy(() =>
		z.array(
			z.looseObject({
				hostname: z.string().nullish(),
				enabled: z.boolean().nullish(),
				mode: z.string().nullish(),
			}),
		),
	),
	'appliance.listNetworkTrafficShapingCustomPerformanceClasses': z.lazy(() =>
		z.array(
			z.looseObject({
				name: z.string().nullish(),
				customPerformanceClassId: identifier.nullish(),
				maxLatency: numeric.nullish(),
				maxJitter: numeric.nullish(),
				maxLossPercentage: numeric.nullish(),
			}),
		),
	),
	'appliance.createNetworkTrafficShapingCustomPerformanceClass': z.lazy(() =>
		z.looseObject({
			name: z.string().nullish(),
			customPerformanceClassId: identifier.nullish(),
			maxLatency: numeric.nullish(),
			maxJitter: numeric.nullish(),
			maxLossPercentage: numeric.nullish(),
		}),
	),
	'organizations.getPolicyObjectsGroup': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			objectIds: z.array(numeric).nullish(),
			networkIds: z.array(z.string()).nullish(),
		}),
	),
	'organizations.updatePolicyObjectsGroup': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			objectIds: z.array(numeric).nullish(),
			networkIds: z.array(z.string()).nullish(),
		}),
	),
	'organizations.deletePolicyObjectsGroup': z.lazy(() => z.null()),
	'switch.getDevicePortsStatusesPackets': z.lazy(() =>
		z.array(
			z.looseObject({
				portId: identifier.nullish(),
				packets: z.array(z.json()).nullish(),
			}),
		),
	),
	'wireless.listNetworkEthernetPortsProfiles': z.lazy(() =>
		z.array(
			z.looseObject({
				profileId: identifier.nullish(),
				name: z.string().nullish(),
				isDefault: z.boolean().nullish(),
				ports: z.array(z.json()).nullish(),
				usbPorts: z.array(z.json()).nullish(),
			}),
		),
	),
	'wireless.createNetworkEthernetPortsProfile': z.lazy(() =>
		z.looseObject({
			profileId: identifier.nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			ports: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
			usbPorts: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		}),
	),
	'appliance.createNetworkDevicesRedundancySwap': z.lazy(() =>
		z.looseObject({
			networkId: identifier.nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			mode: z.string().nullish(),
			designations: z
				.array(z.looseObject({ serial: z.string().nullish() }))
				.nullish(),
			uplink: z
				.looseObject({
					mode: z.string().nullish(),
					interfaces: z.array(z.json()).nullish(),
					sharing: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'switch.addNetworkStack': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			serials: z.array(z.string()).nullish(),
			isMonitorOnly: z.boolean().nullish(),
			virtualMac: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						serial: z.string().nullish(),
						name: z.string().nullish(),
						model: z.string().nullish(),
						mac: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'wireless.getNetworkSsidHotspot20': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			operator: z.looseObject({ name: z.string().nullish() }).nullish(),
			venue: z
				.looseObject({ name: z.string().nullish(), type: z.string().nullish() })
				.nullish(),
			networkAccessType: z.string().nullish(),
			domains: z.array(z.string()).nullish(),
			roamConsortOis: z.array(z.string()).nullish(),
			mccMncs: z.array(z.looseObject({})).nullish(),
			naiRealms: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		}),
	),
	'wireless.updateNetworkSsidHotspot20': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			operator: z.looseObject({ name: z.string().nullish() }).nullish(),
			venue: z
				.looseObject({ name: z.string().nullish(), type: z.string().nullish() })
				.nullish(),
			networkAccessType: z.string().nullish(),
			domains: z.array(z.string()).nullish(),
			roamConsortOis: z.array(z.string()).nullish(),
			mccMncs: z.array(z.looseObject({})).nullish(),
			naiRealms: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		}),
	),
	'wireless.getNetworkSsidOverrides': z.lazy(() =>
		z.looseObject({ ccxNameIeEnabled: z.boolean().nullish() }),
	),
	'wireless.updateNetworkSsidOverrides': z.lazy(() =>
		z.looseObject({ ccxNameIeEnabled: z.boolean().nullish() }),
	),
	'wireless.listNetworkSsidSchedules': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			ranges: z.array(z.looseObject({})).nullish(),
			rangesInSeconds: z.array(z.looseObject({})).nullish(),
		}),
	),
	'wireless.updateNetworkSsidSchedules': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			ranges: z.array(z.looseObject({})).nullish(),
			rangesInSeconds: z.array(z.looseObject({})).nullish(),
		}),
	),
	'switch.getDeviceRoutingInterface': z.lazy(() =>
		z.looseObject({
			interfaceId: identifier.nullish(),
			name: z.string().nullish(),
			mode: z.string().nullish(),
			subnet: z.string().nullish(),
			interfaceIp: z.string().nullish(),
			mtu: numeric.nullish(),
			serial: z.string().nullish(),
			switchPortId: identifier.nullish(),
			multicastRouting: z.string().nullish(),
			vlanId: identifier.nullish(),
			uplinkV4: z.boolean().nullish(),
			uplinkV6: z.boolean().nullish(),
			ospfSettings: z
				.looseObject({
					area: z.string().nullish(),
					cost: numeric.nullish(),
					isPassiveEnabled: z.boolean().nullish(),
					networkType: z.string().nullish(),
				})
				.nullish(),
			ospfV3: z
				.looseObject({
					area: z.string().nullish(),
					cost: numeric.nullish(),
					isPassiveEnabled: z.boolean().nullish(),
					networkType: z.string().nullish(),
				})
				.nullish(),
			ipv6: z
				.looseObject({
					assignmentMode: z.string().nullish(),
					address: z.string().nullish(),
					prefix: z.string().nullish(),
					gateway: z.string().nullish(),
				})
				.nullish(),
			vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
			loopback: z.record(z.string(), z.json()).nullish(),
			bidirectionalForwardingDetection: z
				.looseObject({
					enabled: z.boolean().nullish(),
					intervalInterface: z.looseObject({}).nullish(),
				})
				.nullish(),
			defaultGateway: z.string().nullish(),
		}),
	),
	'switch.updateDeviceRoutingInterface': z.lazy(() =>
		z.looseObject({
			interfaceId: identifier.nullish(),
			name: z.string().nullish(),
			mode: z.string().nullish(),
			subnet: z.string().nullish(),
			interfaceIp: z.string().nullish(),
			mtu: numeric.nullish(),
			serial: z.string().nullish(),
			switchPortId: identifier.nullish(),
			multicastRouting: z.string().nullish(),
			vlanId: identifier.nullish(),
			uplinkV4: z.boolean().nullish(),
			uplinkV6: z.boolean().nullish(),
			ospfSettings: z
				.looseObject({
					area: z.string().nullish(),
					cost: numeric.nullish(),
					isPassiveEnabled: z.boolean().nullish(),
					networkType: z.string().nullish(),
				})
				.nullish(),
			ospfV3: z
				.looseObject({
					area: z.string().nullish(),
					cost: numeric.nullish(),
					isPassiveEnabled: z.boolean().nullish(),
					networkType: z.string().nullish(),
				})
				.nullish(),
			ipv6: z
				.looseObject({
					assignmentMode: z.string().nullish(),
					address: z.string().nullish(),
					prefix: z.string().nullish(),
					gateway: z.string().nullish(),
				})
				.nullish(),
			vrf: z.looseObject({ name: z.string().nullish() }).nullish(),
			loopback: z.record(z.string(), z.json()).nullish(),
			bidirectionalForwardingDetection: z
				.looseObject({
					enabled: z.boolean().nullish(),
					intervalInterface: z.looseObject({}).nullish(),
				})
				.nullish(),
			defaultGateway: z.string().nullish(),
		}),
	),
	'switch.deleteDeviceRoutingInterface': z.lazy(() => z.null()),
	'wireless.getNetworkSsidEapOverride': z.lazy(() =>
		z.looseObject({
			timeout: numeric.nullish(),
			maxRetries: numeric.nullish(),
			identity: z
				.looseObject({ retries: numeric.nullish(), timeout: numeric.nullish() })
				.nullish(),
			eapolKey: z
				.looseObject({
					retries: numeric.nullish(),
					timeoutInMs: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'wireless.updateNetworkSsidEapOverride': z.lazy(() =>
		z.looseObject({
			timeout: numeric.nullish(),
			maxRetries: numeric.nullish(),
			identity: z
				.looseObject({ retries: numeric.nullish(), timeout: numeric.nullish() })
				.nullish(),
			eapolKey: z
				.looseObject({
					retries: numeric.nullish(),
					timeoutInMs: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'wireless.updateNetworkSsidOpenRoaming': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			tenantId: identifier.nullish(),
		}),
	),
	'organizations.getSummaryTopSsidsByUsage': z.lazy(() =>
		z.array(
			z.looseObject({
				name: z.string().nullish(),
				usage: z.looseObject({}).nullish(),
				clients: z.looseObject({}).nullish(),
			}),
		),
	),
	'appliance.listNetworkPrefixesDelegatedStatics': z.lazy(() =>
		z.array(
			z.looseObject({
				staticDelegatedPrefixId: identifier.nullish(),
				prefix: z.string().nullish(),
				origin: z.looseObject({ type: z.string().nullish() }).nullish(),
				description: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		),
	),
	'appliance.createNetworkPrefixesDelegatedStatic': z.lazy(() =>
		z.looseObject({
			staticDelegatedPrefixId: identifier.nullish(),
			prefix: z.string().nullish(),
			origin: z
				.looseObject({
					type: z.string().nullish(),
					interfaces: z.array(z.string()).nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
	),
	'switch.removeNetworkStack': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			serials: z.array(z.string()).nullish(),
			isMonitorOnly: z.boolean().nullish(),
			virtualMac: z.string().nullish(),
			members: z
				.array(
					z.looseObject({
						serial: z.string().nullish(),
						name: z.string().nullish(),
						model: z.string().nullish(),
						mac: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'appliance.getOrganizationDnsLocalRecords': z.lazy(() =>
		z.array(
			z.looseObject({
				recordId: identifier.nullish(),
				hostname: z.string().nullish(),
				address: z.string().nullish(),
				profile: z.looseObject({ id: identifier.nullish() }).nullish(),
			}),
		),
	),
	'appliance.createOrganizationDnsLocalRecord': z.lazy(() =>
		z.array(
			z.looseObject({
				recordId: identifier.nullish(),
				hostname: z.string().nullish(),
				address: z.string().nullish(),
				profile: z.looseObject({ id: identifier.nullish() }).nullish(),
			}),
		),
	),
	'organizations.getSummaryTopClientsByUsage': z.lazy(() =>
		z.array(
			z.looseObject({
				name: z.string().nullish(),
				mac: z.string().nullish(),
				id: identifier.nullish(),
				network: z
					.looseObject({ name: z.string().nullish(), id: identifier.nullish() })
					.nullish(),
				usage: z.looseObject({}).nullish(),
			}),
		),
	),
	'organizations.getSummaryTopDevicesByUsage': z.lazy(() =>
		z.array(
			z.looseObject({
				name: z.string().nullish(),
				model: z.string().nullish(),
				serial: z.string().nullish(),
				mac: z.string().nullish(),
				productType: z.string().nullish(),
				network: z
					.looseObject({ name: z.string().nullish(), id: identifier.nullish() })
					.nullish(),
				usage: z.looseObject({}).nullish(),
				clients: z.looseObject({}).nullish(),
			}),
		),
	),
	'appliance.getOrganizationDnsLocalProfiles': z.lazy(() =>
		z.array(
			z.looseObject({
				profileId: identifier.nullish(),
				name: z.string().nullish(),
			}),
		),
	),
	'appliance.createOrganizationDnsLocalProfile': z.lazy(() =>
		z.looseObject({
			profileId: identifier.nullish(),
			name: z.string().nullish(),
		}),
	),
	'appliance.getOrganizationDnsSplitProfiles': z.lazy(() =>
		z.array(
			z.looseObject({
				profileId: identifier.nullish(),
				name: z.string().nullish(),
				hostnames: z.array(z.string()).nullish(),
				nameservers: z.looseObject({}).nullish(),
			}),
		),
	),
	'appliance.createOrganizationDnsSplitProfile': z.lazy(() =>
		z.looseObject({
			profileId: identifier.nullish(),
			name: z.string().nullish(),
			hostnames: z.array(z.string()).nullish(),
			nameservers: z
				.looseObject({ addresses: z.array(z.string()).nullish() })
				.nullish(),
		}),
	),
	'organizations.createInventoryDevicesSwapsBulk': z.lazy(() =>
		z.looseObject({
			jobId: identifier.nullish(),
			swaps: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'switch.getOrganizationSummaryPowerHistory': z.lazy(() =>
		z.array(
			z.looseObject({ ts: z.string().nullish(), draw: numeric.nullish() }),
		),
	),
	'wireless.listOrganizationRadioRrmByNetwork': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(
					z.looseObject({
						networkId: identifier.nullish(),
						name: z.string().nullish(),
					}),
				),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getOrganizationSsidsOweByNetwork': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(z.looseObject({})),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.updateOrganizationSsidsProfile': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			precedence: z.looseObject({ radius: z.string().nullish() }).nullish(),
			ssid: z
				.looseObject({
					name: z.string().nullish(),
					advertisement: z.looseObject({}).nullish(),
					security: z.looseObject({}).nullish(),
					radius: z.looseObject({}).nullish(),
					addressing: z.looseObject({}).nullish(),
					splash: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'switch.getDeviceRoutingStaticRoute': z.lazy(() =>
		z.looseObject({
			staticRouteId: identifier.nullish(),
			name: z.string().nullish(),
			subnet: z.string().nullish(),
			nextHopIp: z.string().nullish(),
			managementNextHop: z.string().nullish(),
			vrf: z
				.looseObject({
					name: z.string().nullish(),
					leakRouteToDefaultVrf: z.boolean().nullish(),
				})
				.nullish(),
			advertiseViaOspfEnabled: z.boolean().nullish(),
			preferOverOspfRoutesEnabled: z.boolean().nullish(),
		}),
	),
	'switch.updateDeviceRoutingStaticRoute': z.lazy(() =>
		z.looseObject({
			staticRouteId: identifier.nullish(),
			name: z.string().nullish(),
			subnet: z.string().nullish(),
			nextHopIp: z.string().nullish(),
			managementNextHop: z.string().nullish(),
			vrf: z
				.looseObject({
					name: z.string().nullish(),
					leakRouteToDefaultVrf: z.boolean().nullish(),
				})
				.nullish(),
			advertiseViaOspfEnabled: z.boolean().nullish(),
			preferOverOspfRoutesEnabled: z.boolean().nullish(),
		}),
	),
	'switch.deleteDeviceRoutingStaticRoute': z.lazy(() => z.null()),
	'organizations.listSummaryTopNetworksByStatus': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					networkId: identifier.nullish(),
					name: z.string().nullish(),
					url: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					group: z.looseObject({ id: identifier.nullish() }).nullish(),
					clients: z.looseObject({}).nullish(),
					statuses: z.looseObject({}).nullish(),
					devices: z.looseObject({}).nullish(),
					permissions: z.looseObject({}).nullish(),
					productTypes: z.array(z.string()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getOrganizationClientsUsageBySsid': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(z.looseObject({})),
				meta: z
					.looseObject({
						counts: z.looseObject({}).nullish(),
						units: z.looseObject({}).nullish(),
					})
					.nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'appliance.getDevicePrefixesDelegatedVlanAssignments': z.lazy(() =>
		z.array(
			z.looseObject({
				vlan: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				origin: z.looseObject({}).nullish(),
				status: z.string().nullish(),
				ipv6: z.looseObject({}).nullish(),
			}),
		),
	),
	'wireless.getNetworkClientLatencyStats': z.lazy(() =>
		z.looseObject({
			mac: z.string().nullish(),
			latencyStats: z
				.looseObject({
					backgroundTraffic: z.looseObject({}).nullish(),
					bestEffortTraffic: z.looseObject({}).nullish(),
					videoTraffic: z.looseObject({}).nullish(),
					voiceTraffic: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.listDevicesCellularDataProfiles': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
					}),
				),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.getInventoryDevicesEoxOverview': z.lazy(() =>
		z.looseObject({
			counts: z
				.looseObject({ byStatus: z.looseObject({}).nullish() })
				.nullish(),
		}),
	),
	'switch.listOrganizationPortsStatusesBy': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(
					z.looseObject({
						name: z.string().nullish(),
						serial: z.string().nullish(),
						mac: z.string().nullish(),
						model: z.string().nullish(),
					}),
				),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'switch.listNetworkRoutingMulticastRendezvousPoints': z.lazy(() =>
		z.array(
			z.looseObject({
				rendezvousPointId: identifier.nullish(),
				serial: z.string().nullish(),
				interfaceName: z.string().nullish(),
				interfaceIp: z.string().nullish(),
				multicastGroup: z.string().nullish(),
			}),
		),
	),
	'switch.createNetworkRoutingMulticastRendezvousPoint': z.lazy(() =>
		z.looseObject({
			rendezvousPointId: identifier.nullish(),
			serial: z.string().nullish(),
			interfaceName: z.string().nullish(),
			interfaceIp: z.string().nullish(),
			multicastGroup: z.string().nullish(),
		}),
	),
	'wireless.listNetworkSsidBonjourForwarding': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			exception: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			rules: z
				.array(z.looseObject({ description: z.string().nullish() }))
				.nullish(),
		}),
	),
	'wireless.updateNetworkSsidBonjourForwarding': z.lazy(() =>
		z.looseObject({
			enabled: z.boolean().nullish(),
			exception: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
			rules: z
				.array(z.looseObject({ description: z.string().nullish() }))
				.nullish(),
		}),
	),
	'appliance.getOrganizationRoutingVrfsSettings': z.lazy(() =>
		z.looseObject({ enabled: z.boolean().nullish() }),
	),
	'appliance.updateOrganizationRoutingVrfsSettings': z.lazy(() =>
		z.looseObject({ enabled: z.boolean().nullish() }),
	),
	'appliance.getOrganizationUplinksNatByNetwork': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					networkId: identifier.nullish(),
					uplinks: z.array(z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getNetworkClientLatencyHistory': z.lazy(() =>
		z.array(
			z.looseObject({
				t0: numeric.nullish(),
				t1: numeric.nullish(),
				latencyBinsByCategory: z.looseObject({}).nullish(),
			}),
		),
	),
	'organizations.enableIntegrationsXdrNetworks': z.lazy(() =>
		z.looseObject({
			networks: z
				.array(
					z.looseObject({
						networkId: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'organizations.listNetworksGroupsOverviewByGroup': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(z.looseObject({ name: z.string().nullish() })),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.getSummaryTopApplicationsByUsage': z.lazy(() =>
		z.array(
			z.looseObject({
				application: z.string().nullish(),
				total: numeric.nullish(),
				downstream: numeric.nullish(),
				upstream: numeric.nullish(),
				percentage: numeric.nullish(),
			}),
		),
	),
	'wireless.getOrganizationClientsUsageByNetwork': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(z.looseObject({})),
				meta: z
					.looseObject({
						counts: z.looseObject({}).nullish(),
						units: z.looseObject({}).nullish(),
					})
					.nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.listOrganizationSsidsStatusesByDevice': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(
					z.looseObject({
						serial: z.string().nullish(),
						name: z.string().nullish(),
					}),
				),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.getNetworkClientConnectionStats': z.lazy(() =>
		z.looseObject({
			mac: z.string().nullish(),
			connectionStats: z
				.looseObject({
					assoc: numeric.nullish(),
					auth: numeric.nullish(),
					dhcp: numeric.nullish(),
					success: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'appliance.getOrganizationUplinksUsageByNetwork': z.lazy(() =>
		z.array(
			z.looseObject({
				networkId: identifier.nullish(),
				name: z.string().nullish(),
				byUplink: z.array(z.json()).nullish(),
			}),
		),
	),
	'organizations.disableIntegrationsXdrNetworks': z.lazy(() =>
		z.looseObject({
			networks: z
				.array(
					z.looseObject({
						networkId: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'appliance.listOrganizationSecurityIntrusionRules': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
					}),
				),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.listDevicesUplinksAddressesByDevice': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					mac: z.string().nullish(),
					name: z.string().nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					productType: z.string().nullish(),
					serial: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					uplinks: z.array(z.json()).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.getSummaryTopSwitchesByEnergyUsage': z.lazy(() =>
		z.array(
			z.looseObject({
				network: z
					.looseObject({ name: z.string().nullish(), id: identifier.nullish() })
					.nullish(),
				name: z.string().nullish(),
				mac: z.string().nullish(),
				model: z.string().nullish(),
				usage: z.looseObject({}).nullish(),
			}),
		),
	),
	'wireless.listOrganizationClientsOverviewByDevice': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(z.looseObject({ serial: z.string().nullish() })),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.listOrganizationDevicesEthernetStatuses': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					serial: z.string().nullish(),
					name: z.string().nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					power: z.looseObject({}).nullish(),
					ports: z.array(z.json()).nullish(),
					aggregation: z.looseObject({}).nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'appliance.getOrganizationUplinksStatusesOverview': z.lazy(() =>
		z.looseObject({
			counts: z
				.looseObject({ byStatus: z.looseObject({}).nullish() })
				.nullish(),
		}),
	),
	'wireless.listOrganizationSsidsProfilesAssignments': z.lazy(() =>
		z.object({
			items: z.looseObject({
				items: z.array(z.looseObject({})),
				meta: z.looseObject({ counts: z.looseObject({}).nullish() }).nullish(),
			}),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'wireless.createOrganizationSsidsProfilesAssignment': z.lazy(() =>
		z.looseObject({
			ssid: z
				.looseObject({
					id: identifier.nullish(),
					number: numeric.nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			profile: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
			network: z
				.looseObject({
					id: identifier.nullish(),
					encryptedId: identifier.nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'wireless.deleteOrganizationSsidsProfilesAssignments': z.lazy(() => z.null()),
	'wireless.listNetworkClientConnectivityEvents': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					occurredAt: z.string().nullish(),
					band: z.string().nullish(),
					ssidNumber: numeric.nullish(),
					type: z.string().nullish(),
					subtype: z.string().nullish(),
					severity: z.string().nullish(),
					durationMs: numeric.nullish(),
					channel: numeric.nullish(),
					rssi: numeric.nullish(),
					eventData: z.record(z.string(), z.json()).nullish(),
					deviceSerial: z.string().nullish(),
					captureId: identifier.nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'organizations.bulkNetworksGroupAssign': z.lazy(() =>
		z.looseObject({ networkIds: z.array(z.string()).nullish() }),
	),
	'organizations.getSummaryTopAppliancesByUtilization': z.lazy(() =>
		z.array(
			z.looseObject({
				network: z
					.looseObject({ name: z.string().nullish(), id: identifier.nullish() })
					.nullish(),
				name: z.string().nullish(),
				mac: z.string().nullish(),
				serial: z.string().nullish(),
				model: z.string().nullish(),
				utilization: z.looseObject({}).nullish(),
			}),
		),
	),
	'wireless.getOrganizationDevicesPacketLossByDevice': z.lazy(() =>
		z.object({
			items: z.array(
				z.looseObject({
					downstream: z.looseObject({}).nullish(),
					upstream: z.looseObject({}).nullish(),
					network: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					device: z
						.looseObject({
							name: z.string().nullish(),
							serial: z.string().nullish(),
							mac: z.string().nullish(),
						})
						.nullish(),
				}),
			),
			next: z.string().optional(),
			previous: z.string().optional(),
		}),
	),
	'devices.editDetails': z.lazy(() =>
		z.looseObject({
			name: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
			address: z.string().nullish(),
			notes: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			networkId: identifier.nullish(),
			serial: z.string().nullish(),
			model: z.string().nullish(),
			mac: z.string().nullish(),
			lanIp: z.string().nullish(),
			firmware: z.string().nullish(),
			floorPlanId: identifier.nullish(),
			url: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			beaconIdParams: z
				.looseObject({
					uuid: z.string().nullish(),
					major: numeric.nullish(),
					minor: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'networks.editDetails': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			organizationId: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			enrollmentString: z.string().nullish(),
			url: z.string().nullish(),
			notes: z.string().nullish(),
			isBoundToConfigTemplate: z.boolean().nullish(),
		}),
	),
	'organizations.copyConfigTemplate': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			url: z.string().nullish(),
		}),
	),
	'organizations.createConfigTemplate': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			productTypes: z.array(z.string()).nullish(),
			timeZone: z.string().nullish(),
			url: z.string().nullish(),
		}),
	),
};
